import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { lookup } from 'node:dns/promises';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

export const SESSION_COOKIE_NAME = 'arcana_sid';
const HOST_SESSION_ID = 'local-host';

export function normalizeIp(raw = '') {
  const s = String(raw || '').trim();
  if (s.startsWith('::ffff:')) return s.slice(7);
  return s;
}

export function isLoopbackIp(ip) {
  const clean = normalizeIp(ip);
  return clean === '127.0.0.1' || clean === '::1';
}

export function isPrivateOrReservedIp(ip) {
  const clean = normalizeIp(ip).toLowerCase();
  if (!clean) return true;
  if (clean === '::1' || clean === '::' || (clean.includes(':') && (clean.startsWith('fe80:') || clean.startsWith('fc') || clean.startsWith('fd')))) {
    return true;
  }
  const parts = clean.split('.').map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return false;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a >= 224) return true;
  return false;
}

/**
 * Chỉ coi là kết nối nội bộ trực tiếp nếu socket là loopback VÀ không đi qua reverse proxy / tunnel (như cloudflared).
 */
export function isDirectLoopbackRequest(req) {
  const remoteIp = normalizeIp(req.socket?.remoteAddress || '');
  if (!isLoopbackIp(remoteIp)) return false;

  const hasProxyHeaders = Boolean(
    req.headers['cf-connecting-ip'] ||
    req.headers['cf-ray'] ||
    req.headers['x-forwarded-for'] ||
    req.headers['x-real-ip']
  );
  if (hasProxyHeaders) return false;

  const hostHeader = String(req.headers.host || '').split(':')[0].toLowerCase();
  return hostHeader === '127.0.0.1' || hostHeader === 'localhost' || hostHeader === '[::1]';
}

export function getClientIp(req) {
  const remoteIp = normalizeIp(req.socket?.remoteAddress || '');
  if (isLoopbackIp(remoteIp)) {
    const cfIp = normalizeIp(req.headers['cf-connecting-ip'] || '');
    if (cfIp) return cfIp;
    const xff = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (xff) return normalizeIp(xff);
  }
  return remoteIp || 'unknown';
}

export function isLocalOrLanViewer(req) {
  if (isDirectLoopbackRequest(req)) return true;
  const hasTunnelHeaders = Boolean(req.headers['cf-connecting-ip'] || req.headers['cf-ray']);
  if (hasTunnelHeaders) return false;
  const hostHeader = String(req.headers.host || '').split(':')[0].toLowerCase();
  if (hostHeader.endsWith('.trycloudflare.com')) return false;
  return isPrivateOrReservedIp(getClientIp(req));
}

export async function loadOrCreateSessionSecret(secretPath) {
  try {
    const existing = (await readFile(secretPath, 'utf8')).trim();
    if (existing.length >= 32) return existing;
  } catch (err) {
    if (!err || err.code !== 'ENOENT') throw err;
  }
  await mkdir(dirname(secretPath), { recursive: true });
  const generated = randomBytes(32).toString('hex');
  await writeFile(secretPath, `${generated}\n`, { encoding: 'utf8', mode: 0o600 });
  return generated;
}

function parseCookies(cookieHeader = '') {
  const map = new Map();
  for (const part of String(cookieHeader || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) map.set(key, val);
  }
  return map;
}

function signSessionId(sid, secret) {
  return createHmac('sha256', secret).update(sid).digest('hex').slice(0, 32);
}

function verifySignedSessionToken(token, secret) {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const sid = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!/^[a-zA-Z0-9_-]{16,64}$/.test(sid) || !/^[a-f0-9]{32}$/.test(sig)) return null;
  const expected = signSessionId(sid, secret);
  try {
    const a = Buffer.from(sig, 'utf8');
    const b = Buffer.from(expected, 'utf8');
    if (a.length === b.length && timingSafeEqual(a, b)) return sid;
  } catch {}
  return null;
}

export function resolveSessionContext(req, secret) {
  const directLocal = isDirectLoopbackRequest(req);
  const cookies = parseCookies(req.headers.cookie);
  const verifiedSid = verifySignedSessionToken(cookies.get(SESSION_COOKIE_NAME), secret);

  if (verifiedSid) {
    return { ownerId: verifiedSid, isDirectLocal: directLocal, setCookieHeader: null };
  }

  // Giữ tương thích cho script/CLI gọi trực tiếp loopback 127.0.0.1 không kèm cookie
  if (directLocal && !String(req.headers['user-agent'] || '').includes('Mozilla')) {
    return { ownerId: HOST_SESSION_ID, isDirectLocal: true, setCookieHeader: null };
  }

  const newSid = randomBytes(18).toString('base64url');
  const signed = `${newSid}.${signSessionId(newSid, secret)}`;
  const isHttps = String(req.headers['x-forwarded-proto'] || '').toLowerCase() === 'https';
  const cookieFlags = [
    `${SESSION_COOKIE_NAME}=${signed}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    'Max-Age=2592000',
    isHttps ? 'Secure' : ''
  ]
    .filter(Boolean)
    .join('; ');

  return {
    ownerId: newSid,
    isDirectLocal: directLocal,
    setCookieHeader: cookieFlags
  };
}

/**
 * Chặn SSRF qua aiConfig.baseUrl bằng cách chỉ cho phép HTTPS ra host công khai.
 */
export async function validateExternalAiBaseUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(String(rawUrl || '').trim());
  } catch {
    throw Object.assign(new Error('Endpoint AI không đúng định dạng URL.'), { statusCode: 400 });
  }

  if (parsed.protocol !== 'https:') {
    throw Object.assign(new Error('Endpoint AI ngoài bắt buộc dùng giao thức HTTPS.'), { statusCode: 400 });
  }

  const hostname = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) {
    throw Object.assign(new Error('Không cho phép trỏ Endpoint AI về tên miền nội bộ.'), { statusCode: 400 });
  }

  if (isPrivateOrReservedIp(hostname)) {
    throw Object.assign(new Error('Không cho phép trỏ Endpoint AI về địa chỉ IP nội bộ.'), { statusCode: 400 });
  }

  try {
    const records = await lookup(hostname, { all: true });
    if (!records.length || records.some((r) => isPrivateOrReservedIp(r.address))) {
      throw Object.assign(new Error('Tên miền AI phân giải ra địa chỉ IP nội bộ không hợp lệ.'), { statusCode: 400 });
    }
  } catch (err) {
    if (err?.statusCode) throw err;
    throw Object.assign(new Error('Không phân giải được tên miền Endpoint AI.'), { statusCode: 400 });
  }

  return parsed.toString().replace(/\/+$/, '');
}

export function isSameOriginAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const parsedOrigin = new URL(origin);
    const reqHost = String(req.headers.host || '').toLowerCase();
    return reqHost && parsedOrigin.host.toLowerCase() === reqHost;
  } catch {
    return false;
  }
}

export function applySecurityHeaders(headers, { isHtml = false } = {}) {
  headers['X-Content-Type-Options'] = 'nosniff';
  headers['X-Frame-Options'] = 'DENY';
  headers['Referrer-Policy'] = 'no-referrer';
  headers['Permissions-Policy'] = 'camera=(), microphone=(), geolocation=()';
  headers['Cross-Origin-Resource-Policy'] = 'same-origin';
  headers['X-Permitted-Cross-Domain-Policies'] = 'none';
  if (isHtml) {
    headers['Content-Security-Policy'] = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'"
    ].join('; ');
  }
  return headers;
}

export class RateLimiter {
  constructor() {
    this.buckets = new Map();
    this.lastSweep = Date.now();
  }

  check(key, limit, windowMs = 60_000) {
    const now = Date.now();
    if (now - this.lastSweep > windowMs) {
      for (const [k, entry] of this.buckets.entries()) {
        if (entry.resetAt <= now) this.buckets.delete(k);
      }
      this.lastSweep = now;
    }

    const current = this.buckets.get(key);
    if (!current || current.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSec: 0 };
    }

    if (current.count >= limit) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
      };
    }

    current.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  }
}
