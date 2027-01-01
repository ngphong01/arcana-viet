import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { constants } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_CARDS, SPREADS, TOPICS } from '../src/data/cards.js';
import { buildDeterministicReading, drawRandomSpread, shuffleDeck } from '../src/engine/synthesizer.js';
import { computeBirthProfile, crossAnalyzeProfile } from '../src/engine/profile.js';
import { JournalStore } from '../src/storage/journal.js';
import { createTarotServer } from '../server.js';
import { renderCardBackSvg, renderCardFrontSvg } from '../public/cardArt.js';

test('dataset contains complete 78 unique Rider-Waite cards', () => {
  assert.equal(ALL_CARDS.length, 78);
  const ids = new Set(ALL_CARDS.map((c) => c.id));
  assert.equal(ids.size, 78);

  const major = ALL_CARDS.filter((c) => c.arcana === 'major');
  const minor = ALL_CARDS.filter((c) => c.arcana === 'minor');
  assert.equal(major.length, 22);
  assert.equal(minor.length, 56);

  for (const card of ALL_CARDS) {
    assert.ok(card.nameVi && card.nameEn && card.roman, `Missing identity on ${card.id}`);
    assert.ok(card.keywordsUp.length >= 3, `Missing upright keywords on ${card.id}`);
    assert.ok(card.keywordsRev.length >= 3, `Missing reversed keywords on ${card.id}`);
    assert.ok(card.upright.summary && card.upright.love && card.upright.career && card.upright.finance && card.upright.advice);
    assert.ok(card.reversed.summary && card.reversed.advice);
  }
});

test('shuffleDeck and drawRandomSpread produce unique cards and respect orientation flag', () => {
  const uprightOnly = shuffleDeck(false);
  assert.equal(uprightOnly.length, 78);
  assert.equal(new Set(uprightOnly.map((c) => c.cardId)).size, 78);
  assert.ok(uprightOnly.every((c) => c.reversed === false));

  for (const spread of SPREADS) {
    const drawn = drawRandomSpread({ spreadId: spread.id, allowReversed: true });
    assert.equal(drawn.length, spread.count);
    assert.equal(new Set(drawn.map((d) => d.cardId)).size, spread.count);
  }
});

test('buildDeterministicReading generates contextual synthesis and rejects duplicate cards', () => {
  const reading = buildDeterministicReading({
    question: 'Thang nay cong viec the nao?',
    topic: 'career',
    spreadId: 'three-card',
    drawnCards: [
      { cardId: 'major-1', reversed: false },
      { cardId: 'wands-6', reversed: false },
      { cardId: 'pentacles-8', reversed: true }
    ]
  });

  assert.equal(reading.cards.length, 3);
  assert.equal(reading.topic, 'career');
  assert.ok(reading.overallSynthesis.includes('Nhà Ảo Thuật'));
  assert.equal(reading.actionPlan.length, 3);
  assert.equal(reading.elementAnalysis.counts.fire, 1);
  assert.equal(reading.elementAnalysis.counts.air, 1);
  assert.equal(reading.elementAnalysis.counts.earth, 1);

  assert.throws(() => {
    buildDeterministicReading({
      spreadId: 'three-card',
      drawnCards: [
        { cardId: 'major-0', reversed: false },
        { cardId: 'major-0', reversed: true }
      ]
    });
  }, /trùng lặp/);
});

test('JournalStore persists, lists, and deletes entries cleanly', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'tarot-journal-'));
  try {
    const store = new JournalStore(join(dir, 'readings.json'));
    const entry = await store.add({ question: 'Test', topic: 'general', cards: [] });
    let list = await store.list();
    assert.equal(list.length, 1);
    assert.equal(list[0].id, entry.id);

    const removed = await store.remove(entry.id);
    assert.equal(removed, true);
    list = await store.list();
    assert.equal(list.length, 0);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('HTTP server serves UI and full Tarot API flow', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'tarot-http-'));
  const server = createTarotServer({ journalPath: join(dir, 'readings.json') });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const base = `http://127.0.0.1:${addr.port}`;

  try {
    const healthRes = await fetch(`${base}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.cards, 78);

    const netRes = await fetch(`${base}/api/network`);
    assert.equal(netRes.status, 200);
    const net = await netRes.json();
    assert.ok(Array.isArray(net.lanUrls));

    const homeRes = await fetch(`${base}/`);
    assert.equal(homeRes.status, 200);
    const html = await homeRes.text();
    assert.ok(html.includes('Nguyệt Ấn Tarot'));

    const drawRes = await fetch(`${base}/api/draw`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ spreadId: 'three-card', allowReversed: true })
    });
    assert.equal(drawRes.status, 200);
    const drawData = await drawRes.json();
    assert.equal(drawData.drawnCards.length, 3);

    const interpRes = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Kiem tra tinh cam',
        topic: 'love',
        spreadId: 'three-card',
        drawnCards: drawData.drawnCards,
        saveToJournal: true
      })
    });
    assert.equal(interpRes.status, 200);
    const interpData = await interpRes.json();
    assert.equal(interpData.reading.cards.length, 3);
    assert.ok(interpData.savedEntry?.id);

    const listRes = await fetch(`${base}/api/readings`);
    const listData = await listRes.json();
    assert.equal(listData.total, 1);

    const delRes = await fetch(`${base}/api/readings/${encodeURIComponent(interpData.savedEntry.id)}`, {
      method: 'DELETE'
    });
    assert.equal(delRes.status, 200);

    const imgRes = await fetch(`${base}/cards/major-0.jpg`);
    assert.equal(imgRes.status, 200);
    assert.equal(imgRes.headers.get('content-type'), 'image/jpeg');
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(dir, { recursive: true, force: true });
  }
});

test('all 78 Rider-Waite JPEG card images exist on disk with unique content', async () => {
  const cardsDir = fileURLToPath(new URL('../public/cards/', import.meta.url));
  const hashes = new Set();
  for (const card of ALL_CARDS) {
    assert.equal(card.imageUrl, `/cards/${card.id}.jpg`);
    const filePath = join(cardsDir, `${card.id}.jpg`);
    await access(filePath, constants.R_OK);
    const bytes = await readFile(filePath);
    hashes.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(hashes.size, 78);
});

test('computeBirthProfile calculates Life Path, Birth Card, Zodiac, Can Chi, and hour branch', () => {
  const profile = computeBirthProfile({
    fullName: 'Minh',
    birthDate: '14/05/1998',
    birthTime: '08:30',
    gender: 'female'
  });
  assert.equal(profile.eastern.canChi, 'Mậu Dần');
  assert.equal(profile.eastern.napAm, 'Thành Đầu Thổ');
  assert.equal(profile.eastern.nguHanh, 'Thổ');
  assert.equal(profile.eastern.amDuong, 'Dương Nữ');
  assert.equal(profile.zodiac.name, 'Kim Ngưu');
  assert.equal(profile.lifePath.number, 1);
  assert.equal(profile.birthCard.id, 'major-10');
  assert.equal(profile.birthTime.chi, 'Thìn');

  const reading = buildDeterministicReading({
    question: 'Cong viec sap toi',
    topic: 'career',
    spreadId: 'three-card',
    drawnCards: [
      { cardId: 'major-19', reversed: false },
      { cardId: 'pentacles-8', reversed: false },
      { cardId: 'major-10', reversed: false }
    ],
    profile: { fullName: 'Minh', birthDate: '14/05/1998', birthTime: '08:30', gender: 'female' }
  });
  assert.ok(reading.profileAnalysis.includes('Mậu Dần'));
  assert.ok(reading.profileAnalysis.includes('xuất hiện trực tiếp'));
  assert.ok(reading.overallSynthesis.includes('Số chủ đạo 1'));

  // Sinh trước Lập Xuân / Tết Âm lịch: 20/01/1998 Dương lịch phải tính về 22/12 Đinh Sửu (Giản Hạ Thủy), không nhầm sang Mậu Dần
  const preSpring = computeBirthProfile({
    fullName: 'Lan',
    birthDate: '20/01/1998',
    gender: 'female'
  });
  assert.equal(preSpring.lunar.day, 22);
  assert.equal(preSpring.lunar.month, 12);
  assert.equal(preSpring.lunar.year, 1997);
  assert.equal(preSpring.eastern.canChi, 'Đinh Sửu');
  assert.equal(preSpring.eastern.napAm, 'Giản Hạ Thủy');
  assert.equal(preSpring.eastern.shiftedByLapXuan, true);
});

test('deep reading provides 9 topics, 10 spreads, and multi-paragraph deep narrative', () => {
  assert.equal(TOPICS.length, 9);
  assert.equal(SPREADS.length, 10);

  const yesNo = buildDeterministicReading({
    question: 'Tôi có nên nhận lời mời hợp tác này không?',
    topic: 'partnership',
    spreadId: 'yes-no',
    drawnCards: [{ cardId: 'major-19', reversed: false }]
  });
  assert.ok(yesNo.specialSection.title.includes('CÓ'));
  assert.ok(yesNo.cards[0].interpretation.length > 420);
  assert.ok(yesNo.overallSynthesis.length > 350);

  const twoChoices = buildDeterministicReading({
    question: 'Chọn việc A hay B?',
    topic: 'career',
    spreadId: 'two-choices',
    drawnCards: [
      { cardId: 'wands-3', reversed: false },
      { cardId: 'wands-6', reversed: false },
      { cardId: 'cups-4', reversed: true },
      { cardId: 'swords-8', reversed: false },
      { cardId: 'major-9', reversed: false },
      { cardId: 'major-11', reversed: false }
    ]
  });
  assert.ok(twoChoices.specialSection.title.includes('Hướng A vs Hướng B'));
});

test('cardArt renders valid SVG symbol ref and real img markup', () => {
  const back = renderCardBackSvg();
  assert.ok(back.includes('<svg') && back.includes('#card-back-symbol') && back.includes('</svg>'));
  for (const card of ALL_CARDS) {
    const up = renderCardFrontSvg(card, false);
    const rev = renderCardFrontSvg(card, true);
    const escapedName = card.nameVi.replace(/&/g, '&amp;');
    assert.ok(up.includes('<img') && up.includes(`/cards/${card.id}.jpg`) && up.includes(escapedName), `img missing ${card.id}`);
    assert.ok(rev.includes('is-reversed'));
  }
});

test('security: headers, CSP, session isolation, SSRF protection, LAN IP hiding, CORS & rate limiting', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'tarot-sec-'));
  const server = createTarotServer({
    journalPath: join(dir, 'readings.json'),
    sessionSecret: 'test-secret-0123456789abcdef0123456789abcdef',
    rateLimitInterpret: 3,
    rateLimitApi: 30
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const base = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. HTML Security headers + CSP
    const homeRes = await fetch(`${base}/`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    assert.equal(homeRes.status, 200);
    assert.equal(homeRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(homeRes.headers.get('x-frame-options'), 'DENY');
    assert.equal(homeRes.headers.get('referrer-policy'), 'no-referrer');
    const csp = homeRes.headers.get('content-security-policy') || '';
    assert.ok(csp.includes("script-src 'self'"));

    // 2. Session isolation across external Cloudflare users vs host
    const hostAdd = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Host private question',
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-0', reversed: false }],
        saveToJournal: true
      })
    });
    assert.equal(hostAdd.status, 200);
    const hostEntry = (await hostAdd.json()).savedEntry;

    const guestInit = await fetch(`${base}/api/readings`, {
      headers: {
        'CF-Connecting-IP': '203.0.113.55',
        'X-Forwarded-Proto': 'https'
      }
    });
    assert.equal(guestInit.status, 200);
    const guestCookie = (guestInit.headers.get('set-cookie') || '').split(';')[0];
    assert.ok(guestCookie.startsWith('arcana_sid='));
    assert.ok((guestInit.headers.get('set-cookie') || '').includes('HttpOnly'));
    const guestList = await guestInit.json();
    assert.equal(guestList.total, 0);

    // Guest cannot delete host entry
    const guestDelHost = await fetch(`${base}/api/readings/${encodeURIComponent(hostEntry.id)}`, {
      method: 'DELETE',
      headers: {
        'CF-Connecting-IP': '203.0.113.55',
        Cookie: guestCookie
      }
    });
    assert.equal(guestDelHost.status, 404);

    // 3. /api/network must NOT leak internal LAN/local IPs to remote tunnel viewers
    const remoteNet = await fetch(`${base}/api/network`, {
      headers: { 'CF-Connecting-IP': '203.0.113.55' }
    });
    const remoteNetData = await remoteNet.json();
    assert.equal(remoteNetData.localUrl, null);
    assert.deepEqual(remoteNetData.lanUrls, []);

    // 4. Cross-Origin mutation guard (CSRF)
    const csrfRes = await fetch(`${base}/api/shuffle`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://evil-site.example'
      },
      body: JSON.stringify({ allowReversed: true })
    });
    assert.equal(csrfRes.status, 403);

    // 5. Path traversal guard
    const travRes = await fetch(`${base}/..%5cserver.js`);
    assert.equal(travRes.status, 403);

    // 6. SSRF block on remote custom baseUrl + per-IP rate limiting on /api/interpret
    const ssrf1 = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.99',
        Cookie: guestCookie
      },
      body: JSON.stringify({
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-1', reversed: false }],
        aiConfig: { provider: 'openai', apiKey: 'sk-test', baseUrl: 'http://127.0.0.1:9999/v1' }
      })
    });
    assert.equal(ssrf1.status, 400);

    const ssrf2 = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.99',
        Cookie: guestCookie
      },
      body: JSON.stringify({
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-2', reversed: false }],
        aiConfig: { provider: 'openai', apiKey: 'sk-test', baseUrl: 'https://169.254.169.254/latest' }
      })
    });
    assert.equal(ssrf2.status, 400);

    // 3rd request allowed, 4th triggers HTTP 429 rate limit for 203.0.113.99
    const ok3 = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.99',
        Cookie: guestCookie
      },
      body: JSON.stringify({
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-3', reversed: false }],
        saveToJournal: false
      })
    });
    assert.equal(ok3.status, 200);

    const limited4 = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '203.0.113.99',
        Cookie: guestCookie
      },
      body: JSON.stringify({
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-4', reversed: false }],
        saveToJournal: false
      })
    });
    assert.equal(limited4.status, 429);
    assert.ok(Number(limited4.headers.get('retry-after')) >= 1);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(dir, { recursive: true, force: true });
  }
});

test('reading tones, profile preview endpoint, and journal verificationNote PATCH isolation', async () => {
  const direct = buildDeterministicReading({
    question: 'Kế hoạch Q2 có ổn không?',
    topic: 'career',
    spreadId: 'one-card',
    drawnCards: [{ cardId: 'major-1', reversed: false }],
    tone: 'direct'
  });
  const mystic = buildDeterministicReading({
    question: 'Kế hoạch Q2 có ổn không?',
    topic: 'career',
    spreadId: 'one-card',
    drawnCards: [{ cardId: 'major-1', reversed: false }],
    tone: 'mystic'
  });
  assert.equal(direct.tone, 'direct');
  assert.equal(mystic.tone, 'mystic');
  assert.notEqual(direct.overallSynthesis, mystic.overallSynthesis);
  assert.ok(direct.overallSynthesis.includes('[Góc nhìn thẳng thắn & thực tế]'));
  assert.ok(mystic.overallSynthesis.includes('[Nhịp biểu tượng & nguyên tố]'));

  const dir = await mkdtemp(join(tmpdir(), 'tarot-arcana-v2-'));
  const server = createTarotServer({
    journalPath: join(dir, 'readings.json'),
    sessionSecret: 'test-secret-0123456789abcdef0123456789abcdef',
    rateLimitInterpret: 20,
    rateLimitApi: 60
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const base = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. Live profile preview calculation
    const previewRes = await fetch(`${base}/api/profile/preview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Nguyễn Minh An',
        birthDate: '20/01/1998',
        birthTime: '08:30',
        gender: 'female'
      })
    });
    assert.equal(previewRes.status, 200);
    const previewJson = await previewRes.json();
    assert.ok(previewJson.profile);
    assert.equal(previewJson.profile.eastern.canChi, 'Đinh Sửu');
    assert.ok(previewJson.profile.zodiac?.name);
    assert.ok(previewJson.profile.lifePath?.number >= 1);

    // 2. Host creates an entry with tone=direct and updates verificationNote via PATCH
    const createRes = await fetch(`${base}/api/interpret`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Thử giọng văn thẳng thắn',
        topic: 'work',
        spreadId: 'one-card',
        drawnCards: [{ cardId: 'major-0', reversed: false }],
        tone: 'direct',
        saveToJournal: true
      })
    });
    assert.equal(createRes.status, 200);
    const created = await createRes.json();
    assert.equal(created.reading.tone, 'direct');
    assert.ok(created.savedEntry?.id);

    const entryId = created.savedEntry.id;
    const noteText = 'Đúng 80% — dự án ký hợp đồng sau 5 ngày.';
    const patchRes = await fetch(`${base}/api/readings/${encodeURIComponent(entryId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ verificationNote: noteText })
    });
    assert.equal(patchRes.status, 200);
    const patched = await patchRes.json();
    assert.equal(patched.entry.verificationNote, noteText);

    const listRes = await fetch(`${base}/api/readings`);
    const listJson = await listRes.json();
    assert.equal(listJson.readings[0].verificationNote, noteText);

    // 3. Cross-session guest cannot PATCH host's entry (404)
    const guestInit = await fetch(`${base}/api/readings`, {
      headers: { 'CF-Connecting-IP': '198.51.100.42', 'X-Forwarded-Proto': 'https' }
    });
    const guestCookie = (guestInit.headers.get('set-cookie') || '').split(';')[0];
    assert.ok(guestCookie.startsWith('arcana_sid='));

    const attackPatch = await fetch(`${base}/api/readings/${encodeURIComponent(entryId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'CF-Connecting-IP': '198.51.100.42',
        Cookie: guestCookie
      },
      body: JSON.stringify({ verificationNote: 'Tampered note' })
    });
    assert.equal(attackPatch.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await rm(dir, { recursive: true, force: true });
  }
});
