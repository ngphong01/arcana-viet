import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { dirname, extname, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { ALL_CARDS, SPREADS, TOPICS } from './src/data/cards.js';
import { buildDeterministicReading, drawRandomSpread, maybeEnhanceWithAI, shuffleDeck } from './src/engine/synthesizer.js';
import { computeBirthProfile } from './src/engine/profile.js';
import { JournalStore } from './src/storage/journal.js';
import {
  RateLimiter,
  applySecurityHeaders,
  getClientIp,
  isLocalOrLanViewer,
  isSameOriginAllowed,
  loadOrCreateSessionSecret,
  resolveSessionContext,
  validateExternalAiBaseUrl
} from './src/security/httpSecurity.js';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PUBLIC_DIR = resolve(__dirname, 'public');
const DEFAULT_JOURNAL_PATH = resolve(__dirname, 'data', 'readings.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.svg']);

function shouldGzip(req) {
  return /\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''));
}

export function getLanUrls(port) {
  const urls = [];
  const nets = networkInterfaces();
  for (const list of Object.values(nets)) {
    for (const iface of list || []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        urls.push(`http://${iface.address}:${port}`);
      }
    }
  }
  return urls;
}

function attachCookieHeader(headers, setCookieHeader) {
  if (setCookieHeader) {
    headers['Set-Cookie'] = setCookieHeader;
  }
}

function sendJson(req, res, statusCode, payload, { setCookieHeader = null, extraHeaders = {} } = {}) {
  const raw = Buffer.from(JSON.stringify(payload), 'utf8');
  const headers = applySecurityHeaders(
    {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    },
    { isHtml: false }
  );
  attachCookieHeader(headers, setCookieHeader);

  if (raw.length > 512 && shouldGzip(req)) {
    const zipped = gzipSync(raw);
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
    res.writeHead(statusCode, headers);
    res.end(zipped);
    return;
  }
  res.writeHead(statusCode, headers);
  res.end(raw);
}

async function readJsonBody(req, limitBytes = 1024 * 64) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk.toString('utf8');
    if (raw.length > limitBytes) {
      throw Object.assign(new Error('Payload quá lớn.'), { statusCode: 413 });
    }
  }
  if (!raw.trim()) return {};
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error('JSON không hợp lệ.'), { statusCode: 400 });
  }
}

async function serveStatic(req, reqPath, res, session) {
  if (reqPath.includes('\0') || reqPath.includes('\\')) {
    sendJson(req, res, 403, { error: 'Forbidden' }, { setCookieHeader: session.setCookieHeader });
    return;
  }

  let decodedPath = reqPath;
  try {
    decodedPath = decodeURIComponent(reqPath);
  } catch {
    sendJson(req, res, 400, { error: 'Bad Request' }, { setCookieHeader: session.setCookieHeader });
    return;
  }

  if (decodedPath.includes('\0') || decodedPath.includes('\\')) {
    sendJson(req, res, 403, { error: 'Forbidden' }, { setCookieHeader: session.setCookieHeader });
    return;
  }

  const cleanPath = decodedPath === '/' ? '/index.html' : decodedPath;
  const rel = normalize(cleanPath).replace(/^(\.\.[/\\])+/, '').replace(/^[/\\]+/, '');
  const fullPath = resolve(PUBLIC_DIR, rel);

  if (fullPath !== PUBLIC_DIR && !fullPath.startsWith(`${PUBLIC_DIR}${sep}`)) {
    sendJson(req, res, 403, { error: 'Forbidden' }, { setCookieHeader: session.setCookieHeader });
    return;
  }

  try {
    const fileInfo = await stat(fullPath);
    if (!fileInfo.isFile()) {
      sendJson(req, res, 404, { error: 'Not Found' }, { setCookieHeader: session.setCookieHeader });
      return;
    }

    const data = await readFile(fullPath);
    const ext = extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const headers = applySecurityHeaders({ 'Content-Type': mime }, { isHtml: ext === '.html' });
    if (ext === '.html') {
      headers['Cache-Control'] = 'no-cache';
      attachCookieHeader(headers, session.setCookieHeader);
    } else if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') {
      headers['Cache-Control'] = 'public, max-age=604800, immutable';
    } else if (ext === '.css' || ext === '.js') {
      headers['Cache-Control'] = 'public, max-age=60';
    }

    if (COMPRESSIBLE_EXTS.has(ext) && data.length > 512 && shouldGzip(req)) {
      const zipped = gzipSync(data);
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
      res.writeHead(200, headers);
      res.end(zipped);
      return;
    }

    res.writeHead(200, headers);
    res.end(data);
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      sendJson(req, res, 404, { error: 'Not Found' }, { setCookieHeader: session.setCookieHeader });
      return;
    }
    sendJson(req, res, 500, { error: 'Internal Server Error' });
  }
}

export function createTarotServer({
  journalPath = DEFAULT_JOURNAL_PATH,
  getPublicUrl = () => process.env.TAROT_PUBLIC_URL || '',
  sessionSecret = process.env.TAROT_SESSION_SECRET || '',
  rateLimitInterpret = 20,
  rateLimitApi = 60
} = {}) {
  const journal = new JournalStore(journalPath);
  const limiter = new RateLimiter();
  const secretPromise = sessionSecret
    ? Promise.resolve(sessionSecret)
    : loadOrCreateSessionSecret(resolve(dirname(journalPath), '.session-secret'));

  const server = createServer(async (req, res) => {
    let url;
    try {
      url = new URL(req.url || '/', 'http://127.0.0.1');
    } catch {
      sendJson(req, res, 400, { error: 'URL không hợp lệ.' });
      return;
    }

    const pathname = url.pathname;
    const secret = await secretPromise;
    const session = resolveSessionContext(req, secret);
    const clientIp = getClientIp(req);

    try {
      if ((req.method === 'POST' || req.method === 'DELETE' || req.method === 'PUT' || req.method === 'PATCH') && !isSameOriginAllowed(req)) {
        sendJson(req, res, 403, { error: 'Từ chối yêu cầu khác nguồn (Cross-Origin).' });
        return;
      }

      if (pathname.startsWith('/api/')) {
        const isInterpret = req.method === 'POST' && pathname === '/api/interpret';
        const limit = isInterpret ? rateLimitInterpret : rateLimitApi;
        const bucketKey = `${isInterpret ? 'interp' : 'api'}:${clientIp}`;
        const rate = limiter.check(bucketKey, limit, 60_000);
        if (!rate.allowed) {
          sendJson(
            req,
            res,
            429,
            { error: 'Thao tác quá nhanh, vui lòng thử lại sau ít giây.' },
            { extraHeaders: { 'Retry-After': String(rate.retryAfterSec) } }
          );
          return;
        }
      }

      if (req.method === 'GET' && pathname === '/api/health') {
        sendJson(req, res, 200, { ok: true, cards: ALL_CARDS.length, spreads: SPREADS.length }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'GET' && pathname === '/api/network') {
        const port = Number(req.socket?.localPort || process.env.PORT || 3456);
        const allowLanInfo = isLocalOrLanViewer(req);
        sendJson(
          req,
          res,
          200,
          {
            localUrl: session.isDirectLocal ? `http://127.0.0.1:${port}` : null,
            lanUrls: allowLanInfo ? getLanUrls(port) : [],
            publicUrl: getPublicUrl() || null
          },
          { setCookieHeader: session.setCookieHeader }
        );
        return;
      }

      if (req.method === 'GET' && pathname === '/api/cards') {
        const arcana = url.searchParams.get('arcana');
        const suit = url.searchParams.get('suit');
        const q = (url.searchParams.get('q') || '').slice(0, 80).trim().toLowerCase();

        const filtered = ALL_CARDS.filter((c) => {
          if (arcana && c.arcana !== arcana) return false;
          if (suit && c.suit !== suit) return false;
          if (q) {
            const hay = `${c.nameVi} ${c.nameEn} ${c.archetype} ${c.keywordsUp.join(' ')}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        sendJson(req, res, 200, { total: filtered.length, cards: filtered }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'GET' && pathname === '/api/meta') {
        sendJson(req, res, 200, { topics: TOPICS, spreads: SPREADS }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/shuffle') {
        const body = await readJsonBody(req);
        const allowReversed = body.allowReversed !== false;
        const deck = shuffleDeck(allowReversed);
        sendJson(req, res, 200, { count: deck.length, deck }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/draw') {
        const body = await readJsonBody(req);
        const allowReversed = body.allowReversed !== false;
        const spreadId = body.spreadId || 'three-card';
        const drawnCards = drawRandomSpread({ spreadId, allowReversed });
        sendJson(req, res, 200, { spreadId, drawnCards }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/profile/preview') {
        const body = await readJsonBody(req);
        const profile = computeBirthProfile({
          fullName: String(body.fullName || '').slice(0, 60),
          birthDate: String(body.birthDate || '').slice(0, 20),
          birthTime: String(body.birthTime || '').slice(0, 10),
          gender: String(body.gender || '').slice(0, 16)
        });
        sendJson(req, res, 200, { profile }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/interpret') {
        const body = await readJsonBody(req);
        const baseReading = buildDeterministicReading({
          question: body.question || '',
          topic: body.topic || 'general',
          spreadId: body.spreadId || 'three-card',
          drawnCards: body.drawnCards || [],
          profile: body.profile || null,
          tone: body.tone || 'empathetic'
        });
        const finalReading = await maybeEnhanceWithAI(baseReading, body.aiConfig || {}, {
          allowServerEnvKeys: session.isDirectLocal,
          allowLocalEndpoints: session.isDirectLocal,
          validateBaseUrl: validateExternalAiBaseUrl
        });

        let saved = null;
        if (body.saveToJournal !== false) {
          saved = await journal.add(finalReading, { ownerId: session.ownerId });
        }

        sendJson(req, res, 200, { reading: finalReading, savedEntry: saved }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'GET' && pathname === '/api/readings') {
        const items = await journal.list({
          ownerId: session.ownerId,
          enforceOwnership: true,
          allowLegacy: session.isDirectLocal
        });
        sendJson(req, res, 200, { total: items.length, readings: items }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'PATCH' && pathname.startsWith('/api/readings/')) {
        let id = '';
        try {
          id = decodeURIComponent(pathname.slice('/api/readings/'.length));
        } catch {
          sendJson(req, res, 400, { error: 'Mã nhật ký không hợp lệ.' }, { setCookieHeader: session.setCookieHeader });
          return;
        }
        if (!id) {
          sendJson(req, res, 400, { error: 'Thiếu mã nhật ký.' }, { setCookieHeader: session.setCookieHeader });
          return;
        }
        const body = await readJsonBody(req);
        const updated = await journal.updateNote(id, body.verificationNote || '', {
          ownerId: session.ownerId,
          enforceOwnership: true,
          allowLegacy: session.isDirectLocal
        });
        sendJson(req, res, updated ? 200 : 404, updated ? { entry: updated } : { error: 'Không tìm thấy bản ghi.' }, {
          setCookieHeader: session.setCookieHeader
        });
        return;
      }

      if (req.method === 'DELETE' && pathname.startsWith('/api/readings/')) {
        let id = '';
        try {
          id = decodeURIComponent(pathname.slice('/api/readings/'.length));
        } catch {
          sendJson(req, res, 400, { error: 'Mã nhật ký không hợp lệ.' }, { setCookieHeader: session.setCookieHeader });
          return;
        }
        if (!id) {
          sendJson(req, res, 400, { error: 'Thiếu mã nhật ký.' }, { setCookieHeader: session.setCookieHeader });
          return;
        }
        const ok = await journal.remove(id, {
          ownerId: session.ownerId,
          enforceOwnership: true,
          allowLegacy: session.isDirectLocal
        });
        sendJson(req, res, ok ? 200 : 404, { deleted: ok }, { setCookieHeader: session.setCookieHeader });
        return;
      }

      if (req.method === 'GET') {
        await serveStatic(req, pathname, res, session);
        return;
      }

      sendJson(req, res, 405, { error: 'Method Not Allowed' });
    } catch (err) {
      const code = err?.statusCode || 400;
      sendJson(req, res, code, { error: err?.message || 'Lỗi xử lý yêu cầu.' });
    }
  });

  server.requestTimeout = 30_000;
  server.headersTimeout = 10_000;
  server.keepAliveTimeout = 5_000;
  return server;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const port = Number(process.env.PORT || 3456);
  const host = process.env.HOST || '0.0.0.0';
  const server = createTarotServer();
  server.listen(port, host, () => {
    const lanList = getLanUrls(port);
    console.log(`Arcana Viet Tarot server running:`);
    console.log(`  Local: http://127.0.0.1:${port}`);
    for (const u of lanList) {
      console.log(`  Wi-Fi/LAN: ${u}`);
    }
  });
}
