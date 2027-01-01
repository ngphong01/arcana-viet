import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = join(ROOT_DIR, 'public');
const SRC_DIR = join(ROOT_DIR, 'src');
const DIST_DIR = join(ROOT_DIR, 'dist');

async function buildStaticPagesBundle() {
  await rm(DIST_DIR, { recursive: true, force: true });
  await mkdir(join(DIST_DIR, 'engine', 'data'), { recursive: true });
  await mkdir(join(DIST_DIR, 'engine', 'engine'), { recursive: true });

  // 1. Copy public/ -> dist/
  await cp(PUBLIC_DIR, DIST_DIR, { recursive: true });

  // 2. Copy src/data/* & convert keepemberMeanings.json -> browser ES module
  await cp(join(SRC_DIR, 'data', 'majorArcana.js'), join(DIST_DIR, 'engine', 'data', 'majorArcana.js'));
  await cp(join(SRC_DIR, 'data', 'minorArcana.js'), join(DIST_DIR, 'engine', 'data', 'minorArcana.js'));

  const meaningsRaw = await readFile(join(SRC_DIR, 'data', 'keepemberMeanings.json'), 'utf8');
  await writeFile(
    join(DIST_DIR, 'engine', 'data', 'keepemberMeanings.js'),
    `export default ${meaningsRaw.trim()};\n`,
    'utf8'
  );

  let cardsJs = await readFile(join(SRC_DIR, 'data', 'cards.js'), 'utf8');
  cardsJs = cardsJs
    .replace("import { readFileSync } from 'node:fs';\n", "import RICH_MEANINGS from './keepemberMeanings.js';\n")
    .replace("import { readFileSync } from 'node:fs';\r\n", "import RICH_MEANINGS from './keepemberMeanings.js';\n")
    .replace(
      /let RICH_MEANINGS = \{\};[\s\S]*?RICH_MEANINGS = \{\};\r?\n\}/,
      '// Enriched meanings loaded directly from keepemberMeanings.js'
    )
    .replaceAll('`/cards/${card.id}.jpg`', '`./cards/${card.id}.jpg`');
  await writeFile(join(DIST_DIR, 'engine', 'data', 'cards.js'), cardsJs, 'utf8');

  // 3. Copy src/engine/* & replace node:crypto randomInt with Web Crypto CSPRNG
  await cp(join(SRC_DIR, 'engine', 'lunar.js'), join(DIST_DIR, 'engine', 'engine', 'lunar.js'));
  await cp(join(SRC_DIR, 'engine', 'profile.js'), join(DIST_DIR, 'engine', 'engine', 'profile.js'));
  await cp(join(SRC_DIR, 'engine', 'deepNarrator.js'), join(DIST_DIR, 'engine', 'engine', 'deepNarrator.js'));

  let synthJs = await readFile(join(SRC_DIR, 'engine', 'synthesizer.js'), 'utf8');
  const browserRandomHelper = [
    'function randomInt(min, max) {',
    '  const span = max - min;',
    '  const arr = new Uint32Array(1);',
    '  crypto.getRandomValues(arr);',
    '  return min + (arr[0] % span);',
    '}'
  ].join('\n');
  synthJs = synthJs
    .replace("import { randomInt } from 'node:crypto';", browserRandomHelper)
    .replaceAll('`/cards/${r.card.id}.jpg`', '`./cards/${r.card.id}.jpg`');
  await writeFile(join(DIST_DIR, 'engine', 'engine', 'synthesizer.js'), synthJs, 'utf8');

  // 4. Write static-api.js router (runs engine in browser + localStorage Journal)
  const staticApiJs = `import { ALL_CARDS, SPREADS, TOPICS } from './engine/data/cards.js';
import { computeBirthProfile } from './engine/engine/profile.js';
import {
  buildDeterministicReading,
  drawRandomSpread,
  maybeEnhanceWithAI,
  shuffleDeck
} from './engine/engine/synthesizer.js';

const JOURNAL_KEY = 'arcana_viet_static_journal_v1';

function loadStaticJournal() {
  try {
    const raw = localStorage.getItem(JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStaticJournal(items) {
  try {
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(items.slice(0, 120)));
  } catch {}
}

function makeUuid() {
  if (crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return 'r-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

window.__ARCANA_STATIC_API__ = async function staticApiRouter(rawUrl, options = {}) {
  const url = String(rawUrl || '');
  const method = String(options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  if (method === 'GET' && url.startsWith('/api/meta')) {
    return { topics: TOPICS, spreads: SPREADS };
  }

  if (method === 'GET' && url.startsWith('/api/cards')) {
    return { total: ALL_CARDS.length, cards: ALL_CARDS };
  }

  if (method === 'GET' && url.startsWith('/api/network')) {
    const href = window.location.origin + window.location.pathname;
    return { localUrl: null, lanUrls: [], publicUrl: href };
  }

  if (method === 'POST' && url === '/api/shuffle') {
    const deck = shuffleDeck(body.allowReversed !== false);
    return { count: deck.length, deck };
  }

  if (method === 'POST' && url === '/api/draw') {
    const spreadId = body.spreadId || 'three-card';
    return { spreadId, drawnCards: drawRandomSpread({ spreadId, allowReversed: body.allowReversed !== false }) };
  }

  if (method === 'POST' && url === '/api/profile/preview') {
    const profile = computeBirthProfile({
      fullName: String(body.fullName || '').slice(0, 60),
      birthDate: String(body.birthDate || '').slice(0, 20),
      birthTime: String(body.birthTime || '').slice(0, 10),
      gender: String(body.gender || '').slice(0, 16)
    });
    return { profile };
  }

  if (method === 'POST' && url === '/api/interpret') {
    const baseReading = buildDeterministicReading({
      question: body.question || '',
      topic: body.topic || 'general',
      spreadId: body.spreadId || 'three-card',
      drawnCards: body.drawnCards || [],
      profile: body.profile || null,
      tone: body.tone || 'empathetic'
    });
    const finalReading = await maybeEnhanceWithAI(baseReading, body.aiConfig || {}, {
      allowServerEnvKeys: false,
      allowLocalEndpoints: false
    });
    let savedEntry = null;
    if (body.saveToJournal !== false) {
      savedEntry = {
        id: makeUuid(),
        createdAt: new Date().toISOString(),
        ...finalReading,
        verificationNote: ''
      };
      const items = [savedEntry, ...loadStaticJournal()];
      saveStaticJournal(items);
    }
    return { reading: finalReading, savedEntry };
  }

  if (method === 'GET' && url === '/api/readings') {
    const items = loadStaticJournal();
    return { total: items.length, readings: items };
  }

  if (url.startsWith('/api/readings/')) {
    const id = decodeURIComponent(url.slice('/api/readings/'.length));
    const items = loadStaticJournal();
    if (method === 'PATCH') {
      const idx = items.findIndex((x) => x.id === id);
      if (idx === -1) throw new Error('Không tìm thấy bản ghi.');
      items[idx] = { ...items[idx], verificationNote: String(body.verificationNote || '').slice(0, 500) };
      saveStaticJournal(items);
      return { entry: items[idx] };
    }
    if (method === 'DELETE') {
      const next = items.filter((x) => x.id !== id);
      saveStaticJournal(next);
      return { deleted: next.length < items.length };
    }
  }

  throw new Error('Không hỗ trợ endpoint: ' + url);
};
`;
  await writeFile(join(DIST_DIR, 'static-api.js'), staticApiJs, 'utf8');

  // 5. Inject static-api.js before app.js in dist/index.html & drop .nojekyll
  let distHtml = await readFile(join(DIST_DIR, 'index.html'), 'utf8');
  distHtml = distHtml.replace(
    '<script type="module" src="./app.js"></script>',
    '  <script type="module" src="./static-api.js"></script>\n  <script type="module" src="./app.js"></script>'
  );
  await writeFile(join(DIST_DIR, 'index.html'), distHtml, 'utf8');
  await writeFile(join(DIST_DIR, '.nojekyll'), '', 'utf8');

  console.log('Static Pages build complete -> dist/');
}

buildStaticPagesBundle();
