import { renderCardBackSvg, renderCardFront } from './cardArt.js';

const QUICK_PROMPTS = [
  'Năng lượng tuần này?',
  'Chuyện tình cảm hiện tại?',
  'Hướng công việc 3 tháng tới?',
  'Tài chính cần lưu ý gì?'
];

const TONE_LABELS = {
  empathetic: 'Sâu sắc & Đồng cảm',
  direct: 'Thẳng thắn & Thực tế',
  mystic: 'Huyền học & Biểu tượng'
};

const REFLECTION_BY_TOPIC = {
  general: 'Nếu bỏ qua nỗi lo nhất thời, bước đi trung thực nhất với lòng mình lúc này là gì?',
  love: 'Điều gì bạn đang mong chờ người kia hiểu, nhưng bản thân lại chưa từng nói thành lời?',
  career: 'Trong 7 ngày tới, đâu là một kỹ năng hoặc đầu việc cụ thể bạn có thể hoàn tất dứt điểm để tạo đà?',
  finance: 'Khoản chi hoặc quyết định tiền bạc nào hiện tại đến từ cảm xúc nhất thời hơn là kế hoạch dài hạn?',
  family: 'Cuộc trò chuyện chân thành nào với người thân bạn đã trì hoãn bấy lâu?',
  business: 'Khách hàng thực sự cần giá trị cốt lõi nào từ sản phẩm của bạn mà bạn có thể làm tốt hơn ngay tuần này?',
  partnership: 'Ranh giới quyền lợi và trách nhiệm nào cần được thống nhất bằng giấy trắng mực đen trước khi đi tiếp?',
  study: 'Thói quen mất tập trung nào đang lấy đi nhiều giờ học sâu nhất của bạn mỗi ngày?',
  health: 'Cơ thể bạn đang phát tín hiệu cần được nghỉ ngơi hay điều chỉnh ở nhịp sinh hoạt nào?'
};

const state = {
  cards: [],
  cardById: new Map(),
  topics: [],
  spreads: [],
  selectedTopic: 'general',
  selectedSpreadId: 'three-card',
  selectedTone: loadToneStorage(),
  allowReversed: true,
  profileEnabled: false,
  soundEnabled: true,
  ambientEnabled: true,
  isShuffling: false,
  shuffledDeck: [],
  fanButtons: [],
  fanWindowStart: 0,
  pickedSlots: [],
  currentReading: null,
  currentSavedId: null,
  journalEntries: [],
  cardDrawCounts: new Map(),
  mobileCenteredIndex: -1,
  libraryFilter: 'all',
  libraryQuery: '',
  aiConfig: loadAiConfig()
};

const el = {
  cosmosCanvas: document.getElementById('cosmosCanvas'),
  navBtns: document.querySelectorAll('.nav-btn[data-tab]'),
  tabPanels: document.querySelectorAll('.tab-panel'),
  ritualControls: document.getElementById('ritualControls'),
  toggleOptionsDrawerBtn: document.getElementById('toggleOptionsDrawerBtn'),
  ritualOptionsDrawer: document.getElementById('ritualOptionsDrawer'),
  topicPills: document.getElementById('topicPills'),
  questionInput: document.getElementById('questionInput'),
  quickPrompts: document.getElementById('quickPrompts'),
  spreadSelect: document.getElementById('spreadSelect'),
  spreadDesc: document.getElementById('spreadDesc'),
  allowReversedToggle: document.getElementById('allowReversedToggle'),
  toggleProfileSwitch: document.getElementById('toggleProfileSwitch'),
  activeProfileSummaryLine: document.getElementById('activeProfileSummaryLine'),
  topProfileBtn: document.getElementById('topProfileBtn'),
  avatarProfileBtn: document.getElementById('avatarProfileBtn'),
  profileModal: document.getElementById('profileModal'),
  closeProfileModal: document.getElementById('closeProfileModal'),
  cancelProfileBtn: document.getElementById('cancelProfileBtn'),
  saveProfileBtn: document.getElementById('saveProfileBtn'),
  profileName: document.getElementById('profileName'),
  profileBirthDate: document.getElementById('profileBirthDate'),
  profileBirthTime: document.getElementById('profileBirthTime'),
  profileGender: document.getElementById('profileGender'),
  prevZodiac: document.getElementById('prevZodiac'),
  prevLifePath: document.getElementById('prevLifePath'),
  prevEastern: document.getElementById('prevEastern'),
  prevBirthCard: document.getElementById('prevBirthCard'),
  shuffleDeckBtn: document.getElementById('shuffleDeckBtn'),
  dailyCardBtn: document.getElementById('dailyCardBtn'),
  quickDrawBtn: document.getElementById('quickDrawBtn'),
  stageEyebrow: document.getElementById('stageEyebrow'),
  stageStatus: document.getElementById('stageStatus'),
  fanTray: document.getElementById('fanTray'),
  shuffleVortex: document.getElementById('shuffleVortex'),
  deckFan: document.getElementById('deckFan'),
  mobileFocusLabel: document.getElementById('mobileFocusLabel'),
  mobilePickCenterBtn: document.getElementById('mobilePickCenterBtn'),
  spreadBoard: document.getElementById('spreadBoard'),
  flipAllBtn: document.getElementById('flipAllBtn'),
  interpretBtn: document.getElementById('interpretBtn'),
  resetReadingBtn: document.getElementById('resetReadingBtn'),
  readingResult: document.getElementById('readingResult'),
  librarySearch: document.getElementById('librarySearch'),
  libraryFilters: document.getElementById('libraryFilters'),
  libraryGrid: document.getElementById('libraryGrid'),
  journalList: document.getElementById('journalList'),
  journalCount: document.getElementById('journalCount'),
  refreshJournalBtn: document.getElementById('refreshJournalBtn'),
  newReadingFromJournalBtn: document.getElementById('newReadingFromJournalBtn'),
  statTotalReadings: document.getElementById('statTotalReadings'),
  statTopCard: document.getElementById('statTopCard'),
  statTopElement: document.getElementById('statTopElement'),
  toneSelectorGrid: document.getElementById('toneSelectorGrid'),
  exportBackupBtn: document.getElementById('exportBackupBtn'),
  importBackupInput: document.getElementById('importBackupInput'),
  cardModal: document.getElementById('cardModal'),
  cardModalBody: document.getElementById('cardModalBody'),
  closeCardModal: document.getElementById('closeCardModal'),
  openAiModalBtn: document.getElementById('openAiModalBtn'),
  aiModal: document.getElementById('aiModal'),
  closeAiModal: document.getElementById('closeAiModal'),
  aiProvider: document.getElementById('aiProvider'),
  aiBaseUrl: document.getElementById('aiBaseUrl'),
  aiModel: document.getElementById('aiModel'),
  aiApiKey: document.getElementById('aiApiKey'),
  saveAiConfigBtn: document.getElementById('saveAiConfigBtn'),
  aiStatusDot: document.getElementById('aiStatusDot'),
  aiModeLabel: document.getElementById('aiModeLabel'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  ambientToggleBtn: document.getElementById('ambientToggleBtn'),
  openShareModalBtn: document.getElementById('openShareModalBtn'),
  shareModal: document.getElementById('shareModal'),
  closeShareModal: document.getElementById('closeShareModal'),
  shareLinksBody: document.getElementById('shareLinksBody')
};

let audioCtx = null;
let noiseBuffer = null;
let lastSweepSoundMs = 0;
let ambientNodes = null;
let ambientBellTimer = null;

function startAmbientMusic() {
  if (!state.ambientEnabled || ambientNodes) return;
  try {
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state === 'suspended') return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.085, now + 2.2);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(290, now);
    lowpass.Q.setValueAtTime(1.4, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.075, now);
    lfoGain.gain.setValueAtTime(135, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start(now);

    lowpass.connect(master);
    master.connect(ctx.destination);

    // Dark D-Aeolian harmonic pad + slow detuned shimmer
    const freqs = [
      { f: 73.42, type: 'triangle', g: 0.48 },
      { f: 110.0, type: 'sine', g: 0.34 },
      { f: 146.83, type: 'sine', g: 0.22 },
      { f: 147.25, type: 'sine', g: 0.18 },
      { f: 174.61, type: 'sine', g: 0.14 }
    ];
    const oscList = freqs.map((item) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = item.type;
      osc.frequency.setValueAtTime(item.f, now);
      g.gain.setValueAtTime(item.g, now);
      osc.connect(g);
      g.connect(lowpass);
      osc.start(now);
      return osc;
    });

    // Echo circuit for sporadic Tibetan singing-bowl chimes
    const bellDelay = ctx.createDelay(1.0);
    bellDelay.delayTime.setValueAtTime(0.44, now);
    const bellFeedback = ctx.createGain();
    bellFeedback.gain.setValueAtTime(0.36, now);
    const bellEchoFilter = ctx.createBiquadFilter();
    bellEchoFilter.type = 'lowpass';
    bellEchoFilter.frequency.setValueAtTime(1350, now);
    bellDelay.connect(bellEchoFilter);
    bellEchoFilter.connect(bellFeedback);
    bellFeedback.connect(bellDelay);
    bellEchoFilter.connect(master);

    const mysticScale = [293.66, 329.63, 349.23, 440.0, 466.16, 523.25, 659.25];
    const triggerMysticBell = () => {
      if (!ambientNodes || !state.ambientEnabled || ctx.state === 'suspended') return;
      const t = ctx.currentTime;
      const note = mysticScale[Math.floor(Math.random() * mysticScale.length)];
      const bell = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const env = ctx.createGain();

      bell.type = 'sine';
      bell.frequency.setValueAtTime(note, t);
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(note * 2.003, t);

      const shimmerGain = ctx.createGain();
      shimmerGain.gain.setValueAtTime(0.22, t);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(env);
      bell.connect(env);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.11, t + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);

      env.connect(master);
      env.connect(bellDelay);
      bell.start(t);
      shimmer.start(t);
      bell.stop(t + 3.5);
      shimmer.stop(t + 3.5);

      ambientBellTimer = setTimeout(triggerMysticBell, 3200 + Math.random() * 2800);
    };

    ambientNodes = { ctx, master, lfo, oscList };
    ambientBellTimer = setTimeout(triggerMysticBell, 1200);
  } catch {}
}

function stopAmbientMusic() {
  if (ambientBellTimer) {
    clearTimeout(ambientBellTimer);
    ambientBellTimer = null;
  }
  if (!ambientNodes) return;
  try {
    const { ctx, master, lfo, oscList } = ambientNodes;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    setTimeout(() => {
      try {
        lfo.stop();
        oscList.forEach((o) => o.stop());
      } catch {}
    }, 520);
  } catch {}
  ambientNodes = null;
}

function ensureAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.14);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function triggerPaperBrush(ctx, startTime, { freq = 2400, q = 1.5, duration = 0.044, peak = 0.18, pitchHz = 0 } = {}) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(freq, startTime);
  filter.Q.setValueAtTime(q, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(peak, startTime + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(startTime);
  src.stop(startTime + duration + 0.01);

  if (pitchHz > 0) {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitchHz, startTime);
    oscGain.gain.setValueAtTime(peak * 0.28, startTime);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.005);
  }
}

function bindFirstGestureAudioUnlock() {
  const unlock = () => {
    const ctx = ensureAudioContext();
    if (ctx && state.ambientEnabled && !ambientNodes) {
      if (ctx.state === 'running') {
        startAmbientMusic();
      } else {
        ctx.resume().then(() => startAmbientMusic()).catch(() => {});
      }
    }
  };
  ['pointerdown', 'mousedown', 'touchend', 'click', 'keydown'].forEach((evt) => {
    window.addEventListener(evt, unlock, { capture: true, passive: true });
  });
}

function playCardTone(kind = 'pick', arcRatio = 0.5) {
  if (!state.soundEnabled) return;
  try {
    if ((kind === 'sweep' || kind === 'tick') && navigator.userActivation && !navigator.userActivation.hasBeenActive && (!audioCtx || audioCtx.state !== 'running')) {
      return;
    }
    const ctx = ensureAudioContext();
    if (!ctx || ctx.state === 'suspended') {
      if (kind !== 'shuffle' && kind !== 'flip' && kind !== 'pick') return;
    }
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === 'sweep' || kind === 'tick') {
      const perfNow = performance.now();
      if (perfNow - lastSweepSoundMs < 24) return;
      lastSweepSoundMs = perfNow;
      const ratio = Math.max(0, Math.min(1, Number(arcRatio) || 0.5));
      triggerPaperBrush(ctx, now, {
        freq: 1850 + ratio * 1550,
        q: 1.45,
        duration: 0.044,
        peak: 0.19,
        pitchHz: 460 + ratio * 320
      });
      return;
    }

    if (kind === 'shuffle') {
      triggerPaperBrush(ctx, now, { freq: 1650, q: 1.3, duration: 0.095, peak: 0.22, pitchHz: 190 });
      return;
    }

    if (kind === 'flip') {
      triggerPaperBrush(ctx, now, { freq: 2700, q: 1.6, duration: 0.085, peak: 0.22, pitchHz: 460 });
      return;
    }

    // 'pick': crisp card snap + subtle chime
    triggerPaperBrush(ctx, now, { freq: 2350, q: 1.7, duration: 0.06, peak: 0.2, pitchHz: 390 });
  } catch {}
}

function playShuffleRitualSound() {
  if (!state.soundEnabled) return;
  try {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const baseNow = ctx.currentTime;

    // 1. Cut & split crisp brush
    triggerPaperBrush(ctx, baseNow + 0.14, { freq: 1950, q: 1.5, duration: 0.068, peak: 0.17 });
    triggerPaperBrush(ctx, baseNow + 0.22, { freq: 2250, q: 1.5, duration: 0.068, peak: 0.17 });

    // 2. Crisp fast riffle bridge bursts
    for (let i = 0; i < 16; i += 1) {
      const t = baseNow + 0.32 + i * 0.019;
      const alt = i % 2 === 0;
      triggerPaperBrush(ctx, t, {
        freq: alt ? 2450 + i * 42 : 2900 + i * 32,
        q: 1.8,
        duration: 0.024,
        peak: 0.15,
        pitchHz: alt ? 320 + i * 10 : 360 + i * 10
      });
    }

    // 3. Final celestial fan-out cascade
    for (let j = 0; j < 6; j += 1) {
      const t = baseNow + 0.68 + j * 0.036;
      triggerPaperBrush(ctx, t, {
        freq: 2050 + j * 280,
        q: 1.6,
        duration: 0.042,
        peak: 0.14,
        pitchHz: 490 + j * 60
      });
    }
  } catch {}
}

function initCosmosCanvas() {
  const canvas = el.cosmosCanvas;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = Array.from({ length: 68 }, (_, idx) => ({
    x: Math.random(),
    y: Math.random(),
    r: idx % 9 === 0 ? 1.7 : 0.7 + Math.random() * 0.9,
    alpha: 0.25 + Math.random() * 0.65,
    speed: 0.006 + Math.random() * 0.014,
    phase: Math.random() * Math.PI * 2,
    gold: idx % 4 === 0
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(0);
  }

  function draw(timeMs) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const twinkle = prefersReduced ? 1 : 0.58 + 0.42 * Math.sin(timeMs * s.speed * 0.1 + s.phase);
      ctx.globalAlpha = s.alpha * twinkle;
      ctx.fillStyle = s.gold ? '#f4d58d' : '#dde4f8';
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  resize();
  window.addEventListener('resize', resize);

  if (!prefersReduced) {
    let raf = 0;
    const tick = (now) => {
      if (!document.hidden) draw(now);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
    });
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadAiConfig() {
  try {
    const raw = localStorage.getItem('arcana_viet_ai_config');
    return raw ? JSON.parse(raw) : { provider: 'local', baseUrl: '', model: '', apiKey: '' };
  } catch {
    return { provider: 'local', baseUrl: '', model: '', apiKey: '' };
  }
}

function saveAiConfig(cfg) {
  state.aiConfig = cfg;
  try { localStorage.setItem('arcana_viet_ai_config', JSON.stringify(cfg)); } catch {}
  updateAiBadge();
}

function loadToneStorage() {
  try {
    const saved = localStorage.getItem('arcana_viet_tone');
    return TONE_LABELS[saved] ? saved : 'empathetic';
  } catch {
    return 'empathetic';
  }
}

function saveToneStorage(tone) {
  state.selectedTone = TONE_LABELS[tone] ? tone : 'empathetic';
  try { localStorage.setItem('arcana_viet_tone', state.selectedTone); } catch {}
  renderToneSelector();
}

function loadProfileStorage() {
  try {
    const raw = localStorage.getItem('arcana_viet_profile');
    return raw ? JSON.parse(raw) : { fullName: '', birthDate: '', birthTime: '', gender: '' };
  } catch {
    return { fullName: '', birthDate: '', birthTime: '', gender: '' };
  }
}

function getCurrentProfileRaw() {
  return {
    fullName: el.profileName.value.trim(),
    birthDate: el.profileBirthDate.value.trim(),
    birthTime: el.profileBirthTime.value.trim(),
    gender: el.profileGender.value
  };
}

function saveProfileStorage(p) {
  try { localStorage.setItem('arcana_viet_profile', JSON.stringify(p)); } catch {}
}

function updateAvatarAndProfileLine() {
  const p = getCurrentProfileRaw();
  const words = p.fullName.split(/\s+/).filter(Boolean);
  let initials = 'AV';
  if (words.length >= 2) {
    initials = `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
  } else if (words.length === 1) {
    initials = words[0].slice(0, 2).toUpperCase();
  }
  el.avatarProfileBtn.textContent = initials;

  const hasInfo = Boolean(p.birthDate || p.fullName);
  if (state.profileEnabled && hasInfo) {
    const parts = [p.fullName, p.birthDate, p.birthTime].filter(Boolean);
    el.activeProfileSummaryLine.textContent = `Đang áp dụng: ${parts.join(' · ')}`;
    el.activeProfileSummaryLine.classList.remove('hidden');
  } else {
    el.activeProfileSummaryLine.classList.add('hidden');
  }
}

let previewTimer = 0;
function scheduleProfilePreview() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(async () => {
    const p = getCurrentProfileRaw();
    if (!p.birthDate) {
      el.prevZodiac.textContent = 'Chưa chọn ngày sinh';
      el.prevLifePath.textContent = '—';
      el.prevEastern.textContent = '—';
      el.prevBirthCard.textContent = '—';
      return;
    }
    try {
      const { profile } = await apiJson('/api/profile/preview', {
        method: 'POST',
        body: JSON.stringify(p)
      });
      el.prevZodiac.textContent = profile?.zodiac?.name || 'Ngày chưa đúng định dạng (DD/MM/YYYY)';
      el.prevLifePath.textContent = profile?.lifePath ? String(profile.lifePath.number) : '—';
      if (profile?.eastern) {
        const lunarStr = profile.lunar
          ? `ÂL ${String(profile.lunar.day).padStart(2, '0')}/${String(profile.lunar.month).padStart(2, '0')}${profile.lunar.leap ? 'N' : ''}`
          : '';
        el.prevEastern.textContent = [profile.eastern.canChi, lunarStr, profile.eastern.napAm].filter(Boolean).join(' · ');
      } else {
        el.prevEastern.textContent = '—';
      }
      el.prevBirthCard.textContent = profile?.birthCard?.nameVi || '—';
    } catch {}
  }, 240);
}

function updateAiBadge() {
  const provider = state.aiConfig.provider || 'local';
  const labels = {
    local: 'Bộ giải nội bộ',
    ollama: 'Bộ giải · Ollama',
    gemini: 'Bộ giải · Gemini',
    openai: 'Bộ giải · OpenAI'
  };
  el.aiModeLabel.textContent = labels[provider] || 'Bộ giải nội bộ';
  el.aiStatusDot.classList.toggle('is-ai', provider !== 'local');
}

async function apiJson(url, options = {}) {
  if (typeof window.__ARCANA_STATIC_API__ === 'function') {
    return window.__ARCANA_STATIC_API__(url, options);
  }
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function getCurrentSpread() {
  return state.spreads.find((s) => s.id === state.selectedSpreadId) || state.spreads[0];
}

function switchTab(target) {
  el.navBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === target));
  el.tabPanels.forEach((p) => p.classList.toggle('is-active', p.id === `tab-${target}`));
  if (target === 'journal' || target === 'library') refreshJournal();
}

function initTabs() {
  el.navBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

function renderTopicPills() {
  el.topicPills.innerHTML = '';
  for (const topic of state.topics) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `topic-pill ${topic.id === state.selectedTopic ? 'is-active' : ''}`;
    btn.textContent = topic.label;
    btn.title = topic.description;
    btn.addEventListener('click', () => {
      state.selectedTopic = topic.id;
      renderTopicPills();
    });
    el.topicPills.appendChild(btn);
  }
}

function renderQuickPrompts() {
  el.quickPrompts.innerHTML = '';
  for (const text of QUICK_PROMPTS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'quick-chip';
    chip.textContent = text;
    chip.addEventListener('click', () => { el.questionInput.value = text; });
    el.quickPrompts.appendChild(chip);
  }
}

function renderToneSelector() {
  if (!el.toneSelectorGrid) return;
  el.toneSelectorGrid.querySelectorAll('.tone-card').forEach((card) => {
    card.classList.toggle('is-active', card.dataset.tone === state.selectedTone);
  });
}

function renderSpreadOptions() {
  el.spreadSelect.innerHTML = '';
  for (const spread of state.spreads) {
    const opt = document.createElement('option');
    opt.value = spread.id;
    opt.textContent = spread.name;
    if (spread.id === state.selectedSpreadId) opt.selected = true;
    el.spreadSelect.appendChild(opt);
  }
  updateSpreadGuide();
}

function updateSpreadGuide() {
  const spread = getCurrentSpread();
  if (!spread) return;
  el.spreadDesc.textContent = spread.description;
}

function preloadCardImage(cardId) {
  const card = state.cardById.get(cardId);
  if (!card?.imageUrl) return;
  const img = new Image();
  img.src = card.imageUrl;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve));
}

async function shuffleNewDeck({ animate = false } = {}) {
  if (state.isShuffling) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shouldAnimate = animate && !prefersReduced && state.fanButtons.length > 0;
  const isMobile = window.innerWidth <= 700;

  if (!shouldAnimate) {
    playCardTone('shuffle');
    const data = await apiJson('/api/shuffle', {
      method: 'POST',
      body: JSON.stringify({ allowReversed: state.allowReversed })
    });
    state.shuffledDeck = data.deck;
    state.pickedSlots = [];
    state.currentReading = null;
    state.currentSavedId = null;
    el.readingResult.classList.add('hidden');
    el.readingResult.classList.remove('is-fading');
    el.readingResult.innerHTML = '';
    buildFanDeckDom();
    layoutFanDeck();
    renderSpreadBoard();
    updateStageControls();
    return;
  }

  state.isShuffling = true;
  el.shuffleDeckBtn.disabled = true;
  el.quickDrawBtn.disabled = true;
  el.resetReadingBtn.disabled = true;
  el.shuffleDeckBtn.textContent = 'Đang xào bài...';
  el.stageEyebrow.textContent = 'NGHI THỨC XÀO BÀI';
  el.stageStatus.textContent = 'Đang tụ năng lượng, tách bài và tráo 78 lá...';

  state.pickedSlots = [];
  state.currentReading = null;
  state.currentSavedId = null;
  el.readingResult.classList.add('hidden');
  el.readingResult.classList.remove('is-fading');
  el.readingResult.innerHTML = '';
  el.fanTray.classList.remove('hidden');
  renderSpreadBoard();
  el.shuffleVortex.classList.add('is-active');
  playCardTone('shuffle');
  playShuffleRitualSound();

  const shufflePromise = apiJson('/api/shuffle', {
    method: 'POST',
    body: JSON.stringify({ allowReversed: state.allowReversed })
  });

  const centerX = Math.max(120, ((el.deckFan.clientWidth || 820) - 78) / 2);

  if (!isMobile) {
    state.fanWindowStart = 0;
    // Nhịp 1: Thu gọn 78 lá vào tâm (chỉ đổi transform/opacity trên GPU)
    for (const entry of state.fanButtons) {
      const distFromMid = Math.abs(entry.index - 38.5);
      const jitter = ((entry.index % 7) - 3) * 0.9;
      entry.btn.classList.remove('is-picked', 'is-fanning', 'is-arc-tucked');
      entry.btn.classList.add('is-shuffling');
      entry.btn.disabled = false;
      entry.btn.style.setProperty('--shuffle-delay', `${Math.round(distFromMid * 0.85)}ms`);
      entry.btn.style.transform = `translate3d(${centerX.toFixed(1)}px, 24px, 0) rotate(${jitter.toFixed(1)}deg)`;
    }
    await sleep(190);

    // Nhịp 2: Tách đôi 2 nửa trái / phải cân đối
    for (const entry of state.fanButtons) {
      const isLeft = entry.index < 39;
      const depthIdx = isLeft ? entry.index : 77 - entry.index;
      const offsetX = isLeft ? centerX - 108 - (depthIdx % 4) * 1.2 : centerX + 108 + (depthIdx % 4) * 1.2;
      const tilt = isLeft ? -13 : 13;
      entry.btn.style.setProperty('--shuffle-delay', `${Math.round((38 - depthIdx) * 0.7)}ms`);
      entry.btn.style.zIndex = String(entry.index + 1);
      entry.btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, 14px, 0) rotate(${tilt}deg) scale(1.02)`;
    }
    await sleep(185);

    // Nhịp 3: Đan xen vào tâm rồi xếp gọn chồng bài chuẩn bị xòe
    for (const entry of state.fanButtons) {
      const isLeft = entry.index < 39;
      const order = isLeft ? entry.index : 77 - entry.index;
      const weaveX = centerX + (isLeft ? -4 : 4);
      const arcDropY = 26 - (order % 5) * 1.8;
      const tilt = isLeft ? -3.2 : 3.2;
      entry.btn.style.setProperty('--shuffle-delay', `${Math.round(order * 1.65)}ms`);
      entry.btn.style.zIndex = String((order * 2) + (isLeft ? 1 : 2));
      entry.btn.style.transform = `translate3d(${weaveX.toFixed(1)}px, ${arcDropY.toFixed(1)}px, 0) rotate(${tilt}deg)`;
    }
    await sleep(225);

    for (const entry of state.fanButtons) {
      entry.btn.style.setProperty('--shuffle-delay', '0ms');
      entry.btn.style.transform = `translate3d(${centerX.toFixed(1)}px, 28px, 0) rotate(0deg)`;
    }
    await sleep(110);
  } else {
    el.stageStatus.textContent = 'Đang tráo 78 lá trên quỹ đạo Ngân Hà...';
    el.deckFan.classList.add('is-mobile-shuffling');
    await sleep(420);
    el.deckFan.classList.remove('is-mobile-shuffling');
  }

  try {
    const data = await shufflePromise;
    state.shuffledDeck = data.deck;
    buildFanDeckDom();

    if (!isMobile) {
      layoutFanDeck({ applyTransform: false });
      for (const entry of state.fanButtons) {
        const spreadDist = Math.abs(entry.index - 38.5);
        entry.btn.classList.remove('is-shuffling');
        entry.btn.classList.add('is-fanning');
        entry.btn.style.removeProperty('--shuffle-delay');
        entry.btn.style.setProperty('--fan-delay', `${Math.round(spreadDist * 2.1)}ms`);
        entry.btn.style.transform = `translate3d(${centerX.toFixed(1)}px, 28px, 0) rotate(0deg)`;
      }
      await nextFrame();
      await nextFrame();
      for (const entry of state.fanButtons) {
        if (entry.btn.dataset.restTransform) {
          entry.btn.style.transform = entry.btn.dataset.restTransform;
        }
      }
      await sleep(340);
      for (const entry of state.fanButtons) {
        entry.btn.classList.remove('is-fanning');
        entry.btn.style.removeProperty('--fan-delay');
      }
    } else {
      layoutFanDeck();
    }
  } finally {
    el.shuffleVortex.classList.remove('is-active');
    state.isShuffling = false;
    el.shuffleDeckBtn.disabled = false;
    el.quickDrawBtn.disabled = false;
    el.resetReadingBtn.disabled = false;
    el.shuffleDeckBtn.textContent = 'Xào lại bộ bài';
    updateStageControls();
  }
}

function buildFanDeckDom() {
  if (state.fanButtons.length === state.shuffledDeck.length && state.fanButtons.length > 0) {
    state.shuffledDeck.forEach((item, index) => {
      const entry = state.fanButtons[index];
      entry.item = item;
      entry.btn.dataset.cardId = item.cardId;
      entry.btn.dataset.deckIdx = String(index);
      entry.btn.disabled = false;
      entry.btn.classList.remove('is-picked', 'is-centered');
    });
    return;
  }

  const backSvg = renderCardBackSvg();
  const frag = document.createDocumentFragment();
  state.fanButtons = [];

  state.shuffledDeck.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fan-card';
    btn.dataset.cardId = item.cardId;
    btn.dataset.deckIdx = String(index);
    btn.style.setProperty('--idx', String(index));
    btn.setAttribute('aria-label', `Lá bài úp số ${index + 1}`);
    btn.innerHTML = backSvg;
    const entry = { btn, item, index };
    btn.addEventListener('click', () => pickCardFromFan(entry.item, btn));
    frag.appendChild(btn);
    state.fanButtons.push(entry);
  });

  el.deckFan.innerHTML = '';
  el.deckFan.appendChild(frag);
}

function updateMobileGalacticArc(silent = false) {
  if (window.innerWidth > 700 || !state.fanButtons.length) return;
  const fanRect = el.deckFan.getBoundingClientRect();
  if (!fanRect.width) return;

  const viewportCenter = fanRect.left + fanRect.width / 2;
  const halfSpan = Math.max(120, fanRect.width * 0.56);
  let bestDist = Infinity;
  let bestEntry = null;

  for (const entry of state.fanButtons) {
    const { btn } = entry;
    if (btn.classList.contains('is-picked')) continue;
    const rect = btn.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const dist = cardCenter - viewportCenter;
    const absDist = Math.abs(dist);

    if (absDist > halfSpan * 1.45) {
      if (btn.dataset.mobileCurved === '1') {
        btn.style.transform = '';
        btn.classList.remove('is-centered');
        btn.dataset.mobileCurved = '';
      }
      continue;
    }

    const norm = Math.max(-1.2, Math.min(1.2, dist / halfSpan));
    const lift = Math.max(0, 1 - Math.abs(norm) * 2.4) * 14;
    const arcY = norm * norm * 16 - lift;
    const rot = norm * 8.5;
    const scale = 1 + Math.max(0, 1 - Math.abs(norm) * 2.2) * 0.14;

    btn.style.transform = `translate3d(0, ${arcY.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    btn.dataset.mobileCurved = '1';
    btn.classList.remove('is-centered');

    if (absDist < bestDist) {
      bestDist = absDist;
      bestEntry = entry;
    }
  }

  if (bestEntry) {
    bestEntry.btn.classList.add('is-centered');
    const num = bestEntry.index + 1;
    if (state.mobileCenteredIndex !== bestEntry.index) {
      state.mobileCenteredIndex = bestEntry.index;
      if (el.mobileFocusLabel) el.mobileFocusLabel.textContent = `Tâm ngân hà · Lá #${num}`;
      if (!silent && !state.isShuffling) playCardTone('sweep', bestEntry.index / Math.max(1, state.fanButtons.length - 1));
    }
  }
}

function layoutFanDeck({ applyTransform = true } = {}) {
  if (!state.fanButtons.length) return;
  const isMobile = window.innerWidth <= 700;
  const topPill = document.getElementById('fanTopPill');
  if (isMobile) {
    if (topPill) topPill.textContent = 'Chọn bài từ bộ Nguyệt Ấn (78 lá)';
    for (const entry of state.fanButtons) {
      entry.btn.style.width = '';
      entry.btn.style.height = '';
      entry.btn.style.zIndex = '';
      entry.btn.classList.remove('is-centered', 'is-arc-tucked');
      if (applyTransform) entry.btn.style.transform = '';
    }
    const maxScroll = Math.max(0, el.deckFan.scrollWidth - el.deckFan.clientWidth);
    if (maxScroll > 0 && el.deckFan.scrollLeft === 0) {
      el.deckFan.scrollLeft = Math.round(maxScroll * 0.5);
    }
    requestAnimationFrame(() => updateMobileGalacticArc(true));
    return;
  }

  const total = state.fanButtons.length;
  const windowSize = Math.min(total, 19);
  const maxStart = Math.max(0, total - windowSize);
  const winStart = Math.max(0, Math.min(state.fanWindowStart || 0, maxStart));
  state.fanWindowStart = winStart;
  const pageIdx = Math.min(4, Math.floor(winStart / 19) + 1);
  if (topPill) topPill.textContent = `Chọn bài từ bộ Nguyệt Ấn (78 lá · Vòng ${pageIdx}/4)`;

  const containerWidth = Math.max(320, el.deckFan.clientWidth || 820);
  const cardWidth = containerWidth < 860 ? 64 : 78;
  const sideMargin = 22;
  const usableSpan = Math.max(220, containerWidth - cardWidth - sideMargin * 2);
  const maxAngle = containerWidth < 860 ? 15 : 19;

  for (const entry of state.fanButtons) {
    const { btn, index } = entry;
    btn.style.width = `${cardWidth}px`;
    btn.style.height = `${Math.round(cardWidth * 1.615)}px`;

    const localIdx = index - winStart;
    if (localIdx < 0 || localIdx >= windowSize) {
      const edgeX = localIdx < 0 ? sideMargin : sideMargin + usableSpan;
      const edgeAngle = localIdx < 0 ? -maxAngle : maxAngle;
      const tuckedTransform = `translate3d(${edgeX.toFixed(1)}px, ${(maxAngle + 10).toFixed(1)}px, 0) rotate(${edgeAngle.toFixed(2)}deg) scale(0.9)`;
      btn.classList.add('is-arc-tucked');
      btn.style.zIndex = '0';
      btn.dataset.restTransform = tuckedTransform;
      btn.dataset.hoverTransform = tuckedTransform;
      if (applyTransform) btn.style.transform = tuckedTransform;
      continue;
    }

    btn.classList.remove('is-arc-tucked');
    const t = windowSize > 1 ? localIdx / (windowSize - 1) : 0.5;
    const norm = t * 2 - 1;
    const x = sideMargin + t * usableSpan;
    const y = norm * norm * 22 + 2;
    const angle = norm * maxAngle;

    btn.style.zIndex = String(localIdx + 2);
    const restTransform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angle.toFixed(2)}deg)`;
    const hoverTransform = `translate3d(${x.toFixed(1)}px, ${(y - 18).toFixed(1)}px, 0) rotate(${(angle * 0.16).toFixed(2)}deg) scale(1.14)`;
    btn.dataset.restTransform = restTransform;
    btn.dataset.hoverTransform = hoverTransform;
    if (applyTransform) btn.style.transform = restTransform;

    if (!btn.dataset.hoverBound) {
      btn.dataset.hoverBound = '1';
      btn.addEventListener('pointerenter', () => {
        if (!state.isShuffling && !btn.classList.contains('is-picked') && btn.dataset.hoverTransform) {
          btn.style.transform = btn.dataset.hoverTransform;
          playCardTone('sweep', index / Math.max(1, total - 1));
        }
      });
      btn.addEventListener('pointerleave', () => {
        if (!state.isShuffling && !btn.classList.contains('is-picked') && btn.dataset.restTransform) {
          btn.style.transform = btn.dataset.restTransform;
        }
      });
    }
  }
}

function pickCardFromFan(deckItem, btnRef) {
  if (state.isShuffling) return;
  const spread = getCurrentSpread();
  if (!spread || state.pickedSlots.length >= spread.count) return;
  if (state.pickedSlots.some((s) => s.cardId === deckItem.cardId)) return;

  playCardTone('pick');
  preloadCardImage(deckItem.cardId);

  if (btnRef) {
    btnRef.classList.add('is-picked');
    btnRef.classList.remove('is-centered');
    btnRef.disabled = true;
  }

  state.pickedSlots.push({
    positionIndex: state.pickedSlots.length,
    cardId: deckItem.cardId,
    reversed: deckItem.reversed,
    flipped: false
  });

  renderSpreadBoard();
  updateStageControls();
  if (window.innerWidth <= 700) {
    requestAnimationFrame(() => updateMobileGalacticArc(true));
  }
}

async function quickDrawRemaining() {
  if (state.isShuffling) return;
  const spread = getCurrentSpread();
  if (!spread) return;
  if (state.shuffledDeck.length === 0) {
    await shuffleNewDeck();
  }

  const pickedSet = new Set(state.pickedSlots.map((s) => s.cardId));
  for (const entry of state.fanButtons) {
    if (state.pickedSlots.length >= spread.count) break;
    if (!pickedSet.has(entry.item.cardId)) {
      pickedSet.add(entry.item.cardId);
      preloadCardImage(entry.item.cardId);
      entry.btn.classList.add('is-picked');
      entry.btn.classList.remove('is-centered');
      entry.btn.disabled = true;
      state.pickedSlots.push({
        positionIndex: state.pickedSlots.length,
        cardId: entry.item.cardId,
        reversed: entry.item.reversed,
        flipped: true
      });
    }
  }

  state.pickedSlots.forEach((s) => {
    s.flipped = true;
    preloadCardImage(s.cardId);
  });

  playCardTone('flip');
  renderSpreadBoard();
  updateStageControls();
  await runInterpretation();
}

function renderSpreadBoard() {
  const spread = getCurrentSpread();
  if (!spread) return;
  el.spreadBoard.dataset.spread = spread.id;
  el.spreadBoard.innerHTML = '';

  const backSvg = renderCardBackSvg();
  const nextPickIdx = state.pickedSlots.length;

  spread.positions.forEach((pos, idx) => {
    const picked = state.pickedSlots[idx];
    const isNextSlot = !picked && idx === nextPickIdx;

    const wrap = document.createElement('div');
    wrap.className = 'slot-wrap';
    wrap.dataset.pos = String(idx);

    const topPill = document.createElement('div');
    topPill.className = `slot-top-pill ${isNextSlot ? 'is-next' : ''}`;
    topPill.textContent = `${idx + 1} · ${pos.title}`;
    wrap.appendChild(topPill);

    const slot = document.createElement('div');
    slot.className = 'card-slot';

    if (!picked) {
      slot.innerHTML = `
        <div class="card-empty ${isNextSlot ? 'is-next' : ''}">
          <span>${isNextSlot ? '+' : idx + 1}</span>
        </div>`;
      wrap.appendChild(slot);

      const label = document.createElement('div');
      label.className = `slot-label ${isNextSlot ? 'is-next' : ''}`;
      label.textContent = isNextSlot ? 'Chờ rút từ bộ 78 lá' : 'Chưa rút';
      wrap.appendChild(label);
    } else {
      const card = state.cardById.get(picked.cardId);
      const card3d = document.createElement('div');
      card3d.className = `tarot-card-3d ${picked.flipped ? 'is-flipped' : ''}`;
      const tilt = ((idx % 3) - 1) * 0.7;
      card3d.style.rotate = `${tilt}deg`;
      card3d.innerHTML = `
        <div class="tarot-face tarot-face-back">${backSvg}</div>
        <div class="tarot-face tarot-face-front">${renderCardFront(card, picked.reversed)}</div>
      `;
      card3d.addEventListener('click', () => {
        picked.flipped = !picked.flipped;
        playCardTone('flip');
        card3d.classList.toggle('is-flipped', picked.flipped);
        const promptRow = wrap.querySelector('.slot-label');
        if (picked.flipped && card) {
          if (promptRow) promptRow.classList.add('hidden');
          if (!wrap.querySelector('.slot-meta')) {
            const meta = document.createElement('div');
            meta.className = 'slot-meta';
            meta.innerHTML = `
              <strong>${escapeHtml(card.nameVi)}</strong>
              <span class="orient-badge ${picked.reversed ? 'is-rev' : 'is-up'}">
                ${picked.reversed ? 'Lá Ngược' : 'Lá Xuôi'}
              </span>
            `;
            wrap.appendChild(meta);
          }
        } else {
          if (promptRow) promptRow.classList.remove('hidden');
          wrap.querySelector('.slot-meta')?.remove();
        }
        updateStageControls();
      });
      slot.appendChild(card3d);
      wrap.appendChild(slot);

      const promptRow = document.createElement('div');
      promptRow.className = `slot-label is-next${picked.flipped ? ' hidden' : ''}`;
      promptRow.textContent = `Nhấp để lật lá thứ ${idx + 1}`;
      wrap.appendChild(promptRow);

      if (picked.flipped && card) {
        const meta = document.createElement('div');
        meta.className = 'slot-meta';
        meta.innerHTML = `
          <strong>${escapeHtml(card.nameVi)}</strong>
          <span class="orient-badge ${picked.reversed ? 'is-rev' : 'is-up'}">
            ${picked.reversed ? 'Lá Ngược' : 'Lá Xuôi'}
          </span>
        `;
        wrap.appendChild(meta);
      }
    }

    el.spreadBoard.appendChild(wrap);
  });
}

function updateStageControls() {
  const spread = getCurrentSpread();
  if (!spread) return;
  const count = state.pickedSlots.length;
  const target = spread.count;
  const allPicked = count === target;
  const allFlipped = allPicked && state.pickedSlots.every((s) => s.flipped);

  el.fanTray.classList.remove('hidden');
  el.fanTray.classList.toggle('is-complete', allPicked);
  el.flipAllBtn.classList.toggle('hidden', !allPicked || allFlipped);
  el.interpretBtn.classList.toggle('hidden', !allFlipped);
  el.resetReadingBtn.classList.toggle('hidden', count === 0);

  const ribbon = document.getElementById('spreadMatRibbon');
  if (ribbon) {
    ribbon.textContent = `✦ ${spread.name} · Đã rút ${count}/${target} lá ✦`;
  }

  if (!allPicked) {
    el.stageEyebrow.textContent = 'BÀN TRẢI BÀI — RÚT LÁ TIẾP THEO';
    const isMobile = window.innerWidth <= 700;
    el.stageStatus.textContent = isMobile
      ? `Chạm "Bốc lá đang soi" (${count}/${target})`
      : `Vị trí "${spread.positions[count].title}" (${count}/${target}) · Rê chuột chọn từ bộ 78 lá`;
  } else if (!allFlipped) {
    el.stageEyebrow.textContent = 'ĐÃ RÚT ĐỦ BÀI — LẬT MỞ LÁ';
    el.stageStatus.textContent = 'Nhấp từng lá trên thảm hoặc bấm "Lật tất cả lá"';
  } else if (!state.currentReading) {
    el.stageEyebrow.textContent = 'SẴN SÀNG LUẬN GIẢI';
    el.stageStatus.textContent = 'Bấm "Mở lời luận giải" để xem luận giải 5 phần';
  } else {
    el.stageEyebrow.textContent = 'HOÀN TẤT TRẢI BÀI — LUẬN GIẢI CHUYÊN SÂU';
    el.stageStatus.textContent = `${state.currentReading.spreadName} · ${state.currentReading.topicLabel}`;
  }
}

async function runInterpretation() {
  const spread = getCurrentSpread();
  if (!spread || state.pickedSlots.length < spread.count) return;

  el.interpretBtn.disabled = true;
  el.interpretBtn.textContent = 'Đang luận giải...';

  try {
    const profilePayload = state.profileEnabled ? getCurrentProfileRaw() : null;
    const payload = {
      question: el.questionInput.value.trim(),
      topic: state.selectedTopic,
      spreadId: spread.id,
      tone: state.selectedTone,
      drawnCards: state.pickedSlots.map((s) => ({ cardId: s.cardId, reversed: s.reversed })),
      profile: profilePayload,
      aiConfig: state.aiConfig,
      saveToJournal: true
    };
    const data = await apiJson('/api/interpret', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    state.currentReading = data.reading;
    state.currentSavedId = data.savedEntry?.id || data.reading?.id || null;
    renderReadingResult(data.reading, state.currentSavedId);
    updateStageControls();
    refreshJournal();
  } catch (err) {
    el.readingResult.classList.remove('hidden');
    el.readingResult.innerHTML = `<div class="special-verdict-box">Lỗi luận giải: ${escapeHtml(err.message)}</div>`;
  } finally {
    el.interpretBtn.disabled = false;
    el.interpretBtn.textContent = 'Mở lời luận giải';
  }
}

function renderParagraphs(text) {
  return String(text || '')
    .split(/\n{2,}|\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('');
}

function renderReadingResult(reading, entryId = null) {
  el.readingResult.classList.remove('hidden');
  const counts = reading.elementAnalysis.counts;
  const total = Math.max(1, reading.cards.length);
  const resolvedEntryId = entryId || reading.id || state.currentSavedId;

  const elementBars = [
    { key: 'fire', name: 'Lửa · Hành động', count: counts.fire },
    { key: 'water', name: 'Nước · Cảm xúc', count: counts.water },
    { key: 'air', name: 'Khí · Tư duy', count: counts.air },
    { key: 'earth', name: 'Đất · Thực tế', count: counts.earth }
  ]
    .map((m) => {
      const pct = Math.round((m.count / total) * 100);
      return `
        <div class="el-meter">
          <div class="el-meter-head"><span>${m.name}</span><strong>${m.count}/${total} (${pct}%)</strong></div>
          <div class="el-track"><div class="el-fill ${m.key}" style="width:${pct}%"></div></div>
        </div>
      `;
    })
    .join('');

  const aiBlock = reading.aiNarrative
    ? `<div class="ai-narrative-box"><strong>Góc nhìn kết nối riêng (${escapeHtml(reading.aiProvider)}):</strong>${renderParagraphs(reading.aiNarrative)}</div>`
    : '';

  const specialBlock = reading.specialSection
    ? `<div class="special-verdict-box"><h4>${escapeHtml(reading.specialSection.title)}</h4>${renderParagraphs(reading.specialSection.body)}</div>`
    : '';

  const p = reading.profile;
  const profileTags = [];
  if (p) {
    if (p.eastern) {
      const lunarTag = p.lunar ? ` · ÂL ${String(p.lunar.day).padStart(2, '0')}/${String(p.lunar.month).padStart(2, '0')}${p.lunar.leap ? 'N' : ''}` : '';
      profileTags.push(`${p.eastern.canChi}${lunarTag} · ${p.eastern.amDuong} · ${p.eastern.napAm}`);
    }
    if (p.zodiac) profileTags.push(`Cung ${p.zodiac.name}`);
    if (p.lifePath) profileTags.push(`Số chủ đạo ${p.lifePath.number}`);
    if (p.birthCard) profileTags.push(`Lá bản mệnh: ${p.birthCard.nameVi}`);
    if (p.birthTime) profileTags.push(`Giờ ${p.birthTime.chi} (${p.birthTime.formatted})`);
  }
  const profileHtml = profileTags.length
    ? `<div class="profile-summary-strip">${profileTags.map((t) => `<span class="profile-tag">${escapeHtml(t)}</span>`).join('')}</div>`
    : '';

  const toneText = TONE_LABELS[reading.tone || state.selectedTone] || TONE_LABELS.empathetic;
  const activeTone = reading.tone || state.selectedTone || 'empathetic';
  const toneChipsHtml = [
    { id: 'empathetic', short: 'Đồng cảm' },
    { id: 'direct', short: 'Thẳng thắn' },
    { id: 'mystic', short: 'Huyền học' }
  ]
    .map((t) => `<button class="tone-chip-btn ${activeTone === t.id ? 'is-active' : ''}" data-inline-tone="${t.id}" type="button">${t.short}</button>`)
    .join('');

  const detailsHtml = reading.cards
    .map((item, idx) => {
      const fullCard = state.cardById.get(item.card.id) || item.card;
      const keywords = item.keywords.map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`).join('');
      const shadowAdvice = item.reversed
        ? `Cẩn trọng rơi vào nhịp cực đoan hoặc tự trì hoãn khi nguyên tố ${fullCard.elementVi} đang đảo chiều.`
        : `Tránh chủ quan quá đà khi mọi dấu hiệu thuận lợi của ${fullCard.nameVi} đang hiện rõ.`;

      return `
        <article class="detail-card-panel">
          <div class="detail-row">
            <div class="detail-thumb">${renderCardFront(fullCard, item.reversed)}</div>
            <div>
              <div class="detail-head">
                <span class="detail-pos">LÁ ${idx + 1} · ${escapeHtml(item.positionTitle)}</span>
                <span class="orient-badge ${item.reversed ? 'is-rev' : 'is-up'}">${escapeHtml(item.reversed ? 'Chiều Ngược (Reversed)' : 'Chiều Xuôi (Upright)')}</span>
              </div>
              <h4 class="detail-title">${escapeHtml(item.card.nameVi)} (${escapeHtml(item.card.nameEn)})</h4>
              <div class="keyword-row">${keywords}</div>
              ${fullCard.scene ? `<div class="scene-callout"><strong>Bối cảnh hình ảnh:</strong> ${escapeHtml(fullCard.scene)}</div>` : ''}
              <div class="detail-narrative">${renderParagraphs(item.interpretation)}</div>
              <div class="blindspot-callout"><strong>3. Điểm mù cần lưu tâm:</strong> ${escapeHtml(shadowAdvice)}</div>
              <div class="personal-callout"><strong>4. Thông điệp &amp; hành động cho bạn:</strong> ${escapeHtml(item.advice)}</div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  const actionsHtml = reading.actionPlan.map((step) => `<li>${escapeHtml(step)}</li>`).join('');
  const reflectionPrompt = REFLECTION_BY_TOPIC[reading.topic] || REFLECTION_BY_TOPIC.general;
  const savedNoteVal = reading.verificationNote || '';

  el.readingResult.innerHTML = `
    <div class="reading-part-card">
      <div class="synthesis-head-row">
        <div>
          <span class="part-eyebrow">PHẦN I</span>
          <h3 class="reading-part-title">Bức Tranh Tổng Quan &amp; Thông Điệp Cốt Lõi</h3>
        </div>
        <div class="reading-badges-row">
          <span class="part-pill">${escapeHtml(reading.topicLabel)}</span>
          <div class="tone-switch-pills" role="group" aria-label="Đổi giọng văn luận giải">${toneChipsHtml}</div>
        </div>
      </div>
      ${profileHtml}
      ${specialBlock}
      <div class="synthesis-text">${renderParagraphs(reading.overallSynthesis)}</div>
      ${aiBlock}
    </div>

    <div>
      <span class="part-eyebrow">PHẦN II</span>
      <h3 class="reading-part-title" style="margin-bottom:12px">Luận Giải Chuyên Sâu Từng Lá Bài Theo Vị Trí</h3>
      <div class="position-cards-detail">${detailsHtml}</div>
    </div>

    <div class="reading-part-card">
      <div>
        <span class="part-eyebrow">PHẦN III</span>
        <h3 class="reading-part-title">Mạch Chuyển Dịch &amp; Cân Bằng Tứ Nguyên Tố</h3>
      </div>
      <p class="field-hint">${escapeHtml(reading.elementAnalysis.summary)}</p>
      <div class="element-bars">${elementBars}</div>
    </div>

    <div class="reading-part-card">
      <div>
        <span class="part-eyebrow">PHẦN IV</span>
        <h3 class="reading-part-title">Khuyến Nghị Hành Động Thực Tế</h3>
      </div>
      <div class="action-plan-box" style="border-top:none; padding-top:0">
        <ul>${actionsHtml}</ul>
      </div>
    </div>

    <div class="reflection-box">
      <span class="part-eyebrow">GỢI Ý SUY NGẪM &amp; GHI CHÚ NGHIỆM LẠI</span>
      <p class="reflection-prompt-text">"${escapeHtml(reflectionPrompt)}"</p>
      <textarea id="readingReflectionInput" placeholder="Viết nhanh suy nghĩ hoặc cảm nhận của bạn lúc này để lưu cùng Nhật ký nghiệm lại...">${escapeHtml(savedNoteVal)}</textarea>
      <div class="reflection-actions">
        ${resolvedEntryId ? '<button id="saveReflectionBtn" class="btn-brass" type="button">Lưu cảm nhận vào Nhật ký</button>' : ''}
        <button id="exportReadingImageBtn" class="btn-outline" type="button">Tải ảnh trải bài (.png)</button>
        <button id="copyReadingBtn" class="btn-outline" type="button">Sao chép toàn bộ bản luận giải</button>
        <button id="resultNewSpreadBtn" class="btn-outline" type="button">Trải ván mới</button>
      </div>
    </div>
  `;

  const saveRefBtn = document.getElementById('saveReflectionBtn');
  const refInput = document.getElementById('readingReflectionInput');
  if (saveRefBtn && refInput && resolvedEntryId) {
    saveRefBtn.addEventListener('click', async () => {
      saveRefBtn.disabled = true;
      try {
        await apiJson(`/api/readings/${encodeURIComponent(resolvedEntryId)}`, {
          method: 'PATCH',
          body: JSON.stringify({ verificationNote: refInput.value })
        });
        saveRefBtn.textContent = 'Đã lưu vào Nhật ký';
        refreshJournal();
        setTimeout(() => { saveRefBtn.textContent = 'Lưu cảm nhận vào Nhật ký'; }, 2000);
      } catch {
        saveRefBtn.textContent = 'Không lưu được';
      } finally {
        saveRefBtn.disabled = false;
      }
    });
  }

  const copyBtn = document.getElementById('copyReadingBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const textParts = [
        `${reading.spreadName} (${reading.topicLabel} · ${toneText})`,
        reading.question ? `Câu hỏi: ${reading.question}` : '',
        reading.specialSection ? `${reading.specialSection.title}\n${reading.specialSection.body}` : '',
        reading.overallSynthesis,
        reading.aiNarrative ? `Góc nhìn kết nối riêng:\n${reading.aiNarrative}` : '',
        ...reading.cards.map((c) => `[${c.positionTitle} · ${c.card.nameVi} (${c.orientationLabel})]\n${c.interpretation}\nChốt hành động: ${c.advice}`),
        `Lộ trình hành động:\n${reading.actionPlan.map((s) => `- ${s}`).join('\n')}`
      ].filter(Boolean).join('\n\n');
      try {
        await navigator.clipboard.writeText(textParts);
        copyBtn.textContent = 'Đã sao chép';
        setTimeout(() => { copyBtn.textContent = 'Sao chép toàn bộ bản luận giải'; }, 1800);
      } catch {
        copyBtn.textContent = 'Không sao chép được';
      }
    });
  }

  el.readingResult.querySelectorAll('[data-inline-tone]').forEach((chip) => {
    chip.addEventListener('click', async () => {
      const nextTone = chip.dataset.inlineTone;
      if (!nextTone || nextTone === activeTone) return;
      saveToneStorage(nextTone);
      chip.textContent = '...';
      try {
        const res = await apiJson('/api/interpret', {
          method: 'POST',
          body: JSON.stringify({
            question: reading.question || '',
            topic: reading.topic || state.selectedTopic,
            spreadId: reading.spreadId || 'three-card',
            tone: nextTone,
            drawnCards: (reading.cards || []).map((c) => ({ cardId: c.card.id, reversed: Boolean(c.reversed) })),
            profile: reading.profile || (state.profileEnabled ? getCurrentProfileRaw() : null),
            aiConfig: state.aiConfig,
            saveToJournal: false
          })
        });
        state.currentReading = { ...res.reading, verificationNote: refInput ? refInput.value : reading.verificationNote };
        renderReadingResult(state.currentReading, resolvedEntryId);
      } catch {
        renderReadingResult(reading, resolvedEntryId);
      }
    });
  });

  const exportImgBtn = document.getElementById('exportReadingImageBtn');
  if (exportImgBtn) {
    exportImgBtn.addEventListener('click', async () => {
      exportImgBtn.disabled = true;
      exportImgBtn.textContent = 'Đang vẽ ảnh...';
      try {
        await exportReadingAsImage(reading, toneText);
        exportImgBtn.textContent = 'Đã tải ảnh PNG';
        setTimeout(() => { exportImgBtn.textContent = 'Tải ảnh trải bài (.png)'; }, 2000);
      } catch {
        exportImgBtn.textContent = 'Lỗi xuất ảnh';
      } finally {
        exportImgBtn.disabled = false;
      }
    });
  }

  const newBtn = document.getElementById('resultNewSpreadBtn');
  if (newBtn) {
    newBtn.addEventListener('click', async () => {
      if (state.isShuffling) return;
      newBtn.disabled = true;
      el.readingResult.classList.add('is-fading');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      await sleep(240);
      await shuffleNewDeck({ animate: true });
    });
  }
}

function renderLibrary() {
  const q = state.libraryQuery.trim().toLowerCase();
  const filtered = state.cards.filter((c) => {
    if (state.libraryFilter === 'major' && c.arcana !== 'major') return false;
    if (['wands', 'cups', 'swords', 'pentacles'].includes(state.libraryFilter) && c.suit !== state.libraryFilter) return false;
    if (q) {
      const hay = `${c.nameVi} ${c.nameEn} ${c.archetype} ${c.keywordsUp.join(' ')} ${c.keywordsRev.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  el.libraryGrid.innerHTML = '';
  if (filtered.length === 0) {
    el.libraryGrid.innerHTML = '<p class="field-hint">Không tìm thấy lá bài khớp với từ khóa này.</p>';
    return;
  }

  const frag = document.createDocumentFragment();
  for (const card of filtered) {
    const drawCount = state.cardDrawCounts.get(card.id) || 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lib-card';
    btn.innerHTML = `
      <div class="lib-card-badges">
        <span class="elem-pill ${escapeHtml(card.element)}">${escapeHtml(card.elementVi)}</span>
        ${drawCount > 0 ? `<span class="draw-count-pill">Rút ${drawCount}×</span>` : ''}
      </div>
      <div class="lib-card-art">${renderCardFront(card, false)}</div>
      <span class="lib-card-name">${escapeHtml(card.nameVi)}</span>
      <span class="lib-card-sub">${escapeHtml(card.nameEn)}</span>
    `;
    btn.addEventListener('click', () => openCardModal(card));
    frag.appendChild(btn);
  }
  el.libraryGrid.appendChild(frag);
}

function openCardModal(card, initialReversed = false, options = {}) {
  let isRev = initialReversed;
  const drawCount = state.cardDrawCounts.get(card.id) || 0;
  const dailyNoteHtml = options.dailyDateLabel
    ? `<div class="daily-badge-banner">
         <span>Lá bài thông điệp ngày <strong>${escapeHtml(options.dailyDateLabel)}</strong> · Gieo theo năng lượng bản mệnh</span>
         <button id="applyDailySpreadBtn" class="btn-brass" type="button" style="padding:5px 12px;font-size:12px">Đưa lên bàn trải 1 lá</button>
       </div>`
    : '';

  const paintModal = () => {
    const activeData = isRev ? card.reversed : card.upright;
    const otherData = isRev ? card.upright : card.reversed;
    const activeKeywords = isRev ? card.keywordsRev : card.keywordsUp;
    const yesNoNote = isRev ? card.yesNo?.rev : card.yesNo?.up;

    const combosHtml = (card.combinations || []).length
      ? `<div class="modal-rich-block">
           <h4>Khi kết hợp với lá khác</h4>
           <div class="combo-chip-list">
             ${card.combinations.map((cb) => `
               <button type="button" class="combo-jump-item" data-combo-card="${escapeHtml(cb.cardId || '')}">
                 <strong>${escapeHtml(cb.cardName)}:</strong> ${escapeHtml(cb.note)}
               </button>
             `).join('')}
           </div>
         </div>`
      : '';

    const faqsHtml = (card.faqs || []).length
      ? `<div class="modal-rich-block">
           <h4>Câu hỏi thường gặp về lá bài</h4>
           <div class="modal-faq-list">
             ${card.faqs.map((fq) => `<div><strong>${escapeHtml(fq.q)}</strong><p>${escapeHtml(fq.a)}</p></div>`).join('')}
           </div>
         </div>`
      : '';

    el.cardModalBody.innerHTML = `
      ${dailyNoteHtml}
      <div class="modal-detail-grid">
        <div>
          <div class="modal-art">${renderCardFront(card, isRev)}</div>
          <div style="margin-top:10px;text-align:center">
            <button id="toggleModalOrientBtn" class="btn-outline" type="button" style="width:100%">
              ${isRev ? 'Đang xem Chiều Ngược · Đổi sang Xuôi' : 'Đang xem Chiều Xuôi · Đổi sang Ngược'}
            </button>
          </div>
          ${yesNoNote ? `<div class="modal-rich-block"><h4>Xu hướng Có / Không (${isRev ? 'Ngược' : 'Xuôi'})</h4><p style="margin:0">${escapeHtml(yesNoNote)}</p></div>` : ''}
        </div>
        <div>
          <span class="detail-pos">${card.arcana === 'major' ? 'Ẩn Chính (Major Arcana)' : `Ẩn Phụ · Bộ ${escapeHtml(card.suitVi)}`} · Nguyên tố ${escapeHtml(card.elementVi)}${card.astrology ? ` · ${escapeHtml(card.astrology)}` : ''}${drawCount > 0 ? ` · Đã rút ${drawCount} lần` : ''}</span>
          <h2 class="section-heading" style="margin-top:4px">${escapeHtml(card.nameVi)} (${escapeHtml(card.nameEn)})</h2>
          <p class="field-hint">${escapeHtml(card.archetype)}</p>

          ${(card.scene || card.generalEnergy) ? `
            <div class="modal-rich-block">
              <h4>Bối cảnh hình ảnh &amp; Năng lượng chung</h4>
              ${card.scene ? `<p style="margin:0 0 8px"><strong>Hình ảnh Rider-Waite:</strong> ${escapeHtml(card.scene)}</p>` : ''}
              ${card.generalEnergy ? `<p style="margin:0"><strong>Ý nghĩa biểu tượng:</strong> ${escapeHtml(card.generalEnergy)}</p>` : ''}
            </div>
          ` : ''}

          <div class="meaning-tabs" style="margin-top:12px">
            <div class="meaning-block">
              <h4>${isRev ? 'Đang xem: Nghĩa Ngược' : 'Đang xem: Nghĩa Xuôi'} · ${escapeHtml(activeKeywords.join(' · '))}</h4>
              <p>${escapeHtml(activeData.summary)}</p>
              ${activeData.love ? `<p><strong>Tình cảm:</strong> ${escapeHtml(activeData.love)}</p>` : ''}
              ${activeData.career ? `<p><strong>Công việc:</strong> ${escapeHtml(activeData.career)}</p>` : ''}
              ${activeData.finance ? `<p><strong>Tài chính:</strong> ${escapeHtml(activeData.finance)}</p>` : ''}
              ${activeData.health ? `<p><strong>Sức khỏe &amp; tinh thần:</strong> ${escapeHtml(activeData.health)}</p>` : ''}
              <p><strong>Lời khuyên:</strong> ${escapeHtml(activeData.advice)}</p>
            </div>
            <div class="meaning-block">
              <h4>Tham chiếu chiều còn lại (${isRev ? 'Xuôi' : 'Ngược'})</h4>
              <p>${escapeHtml(otherData.summary)}</p>
              <p><strong>Lời khuyên:</strong> ${escapeHtml(otherData.advice)}</p>
            </div>
          </div>

          ${combosHtml}
          ${faqsHtml}
        </div>
      </div>
    `;
    const toggleBtn = document.getElementById('toggleModalOrientBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        isRev = !isRev;
        paintModal();
      });
    }
    el.cardModalBody.querySelectorAll('[data-combo-card]').forEach((jumpBtn) => {
      jumpBtn.addEventListener('click', () => {
        const nextCard = state.cardById.get(jumpBtn.dataset.comboCard);
        if (nextCard) openCardModal(nextCard, false);
      });
    });
    const applyDailyBtn = document.getElementById('applyDailySpreadBtn');
    if (applyDailyBtn) {
      applyDailyBtn.addEventListener('click', async () => {
        el.cardModal.classList.add('hidden');
        switchTab('reading');
        state.selectedSpreadId = 'one-card';
        el.spreadSelect.value = 'one-card';
        if (!el.questionInput.value.trim()) {
          el.questionInput.value = `Thông điệp năng lượng ngày ${options.dailyDateLabel}`;
        }
        state.pickedSlots = [{ positionIndex: 0, cardId: card.id, reversed: isRev, flipped: true }];
        state.currentReading = null;
        state.currentSavedId = null;
        state.fanButtons.forEach((b) => {
          const isPicked = b.item.cardId === card.id;
          b.btn.classList.toggle('is-picked', isPicked);
          b.btn.disabled = isPicked;
        });
        renderSpreadBoard();
        updateStageControls();
        await runInterpretation();
      });
    }
  };

  paintModal();
  el.cardModal.classList.remove('hidden');
}

function computeDailyCardSeed() {
  if (!state.cards.length) return null;
  const now = new Date();
  const ymd = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const raw = getCurrentProfileRaw();
  const seedStr = `${ymd}|${raw.fullName || ''}|${raw.birthDate || ''}|arcana-viet`;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const idx = (hash >>> 0) % state.cards.length;
  const rev = state.allowReversed && ((hash >>> 8) & 3) === 0;
  return {
    card: state.cards[idx],
    reversed: rev,
    dateLabel: `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`
  };
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function loadLocalCardImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function exportReadingAsImage(reading, toneText) {
  const cards = (reading.cards || []).slice(0, 5);
  const imgs = await Promise.all(cards.map((c) => loadLocalCardImage(c.card.imageUrl)));

  const W = 1200;
  const H = 820;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0a0405');
  bg.addColorStop(0.55, '#2b0a10');
  bg.addColorStop(1, '#110506');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(212, 174, 98, 0.48)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, W - 40, H - 40);
  ctx.strokeStyle = 'rgba(212, 174, 98, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(30, 30, W - 60, H - 60);

  ctx.fillStyle = '#e5c47b';
  ctx.font = '600 16px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`NGUYỆT ẤN TAROT · BỘ 78 LÁ RIDER-WAITE · ${toneText.toUpperCase()}`, 56, 72);

  ctx.fillStyle = '#f5eee2';
  ctx.font = '700 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${reading.spreadName} — ${reading.topicLabel}`, 56, 114);

  if (reading.question) {
    ctx.fillStyle = '#c5bdb0';
    ctx.font = 'italic 18px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`“${reading.question.slice(0, 92)}”`, 56, 146);
  }

  const slotCount = Math.max(1, cards.length);
  const gap = 24;
  const totalRowW = W - 112;
  const cardW = Math.min(186, Math.floor((totalRowW - gap * (slotCount - 1)) / slotCount));
  const cardH = Math.round(cardW * 1.62);
  const startX = Math.round((W - (cardW * slotCount + gap * (slotCount - 1))) / 2);
  const cardY = 180;

  cards.forEach((c, i) => {
    const x = startX + i * (cardW + gap);
    ctx.save();
    ctx.fillStyle = '#111624';
    ctx.strokeStyle = c.reversed ? 'rgba(235, 138, 124, 0.65)' : 'rgba(212, 174, 98, 0.72)';
    ctx.lineWidth = 2;
    ctx.fillRect(x, cardY, cardW, cardH);
    ctx.strokeRect(x, cardY, cardW, cardH);

    const img = imgs[i];
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(x + 4, cardY + 4, cardW - 8, cardH - 8);
      ctx.clip();
      if (c.reversed) {
        ctx.translate(x + cardW / 2, cardY + cardH / 2);
        ctx.rotate(Math.PI);
        ctx.drawImage(img, -cardW / 2 + 4, -cardH / 2 + 4, cardW - 8, cardH - 8);
      } else {
        ctx.drawImage(img, x + 4, cardY + 4, cardW - 8, cardH - 8);
      }
      ctx.restore();
    }

    ctx.fillStyle = '#d4ae62';
    ctx.font = '600 13px "Be Vietnam Pro", sans-serif';
    ctx.fillText(c.positionTitle.slice(0, 24), x, cardY + cardH + 24);
    ctx.fillStyle = '#f5eee2';
    ctx.font = '700 16px "Be Vietnam Pro", sans-serif';
    ctx.fillText(`${c.card.nameVi} (${c.orientationLabel})`.slice(0, 24), x, cardY + cardH + 46);
    ctx.restore();
  });

  const summaryY = cardY + cardH + 88;
  ctx.fillStyle = 'rgba(212, 174, 98, 0.1)';
  ctx.fillRect(56, summaryY, W - 112, H - summaryY - 52);
  ctx.strokeStyle = 'rgba(212, 174, 98, 0.32)';
  ctx.strokeRect(56, summaryY, W - 112, H - summaryY - 52);

  ctx.fillStyle = '#e5c47b';
  ctx.font = '600 14px "Be Vietnam Pro", sans-serif';
  ctx.fillText(`MẠCH TỔNG QUAN · NGUYÊN TỐ ${String(reading.elementAnalysis?.summary || '').slice(0, 88)}`, 76, summaryY + 32);

  ctx.fillStyle = '#ebe4d6';
  ctx.font = '400 16px "Be Vietnam Pro", sans-serif';
  const leadParagraph = String(reading.overallSynthesis || '').split('\n')[0] || '';
  const lines = wrapCanvasText(ctx, leadParagraph, W - 152).slice(0, 4);
  lines.forEach((ln, idx) => ctx.fillText(ln, 76, summaryY + 66 + idx * 26));

  const actionLine = (reading.actionPlan && reading.actionPlan[0]) ? `Hành động ưu tiên: ${reading.actionPlan[0]}` : '';
  if (actionLine) {
    ctx.fillStyle = '#d4ae62';
    ctx.font = '600 15px "Be Vietnam Pro", sans-serif';
    ctx.fillText(actionLine.slice(0, 108), 76, H - 74);
  }

  const a = document.createElement('a');
  a.download = `arcana-viet-${new Date().toISOString().slice(0, 10)}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();
}

function updateStatsFromJournal(readings) {
  state.journalEntries = readings;
  const cardCounts = new Map();
  const cardNames = new Map();
  const elemCounts = { fire: 0, water: 0, air: 0, earth: 0 };
  const elemLabels = { fire: 'Lửa', water: 'Nước', air: 'Khí', earth: 'Đất' };

  for (const r of readings) {
    for (const c of r.cards || []) {
      const id = c.card?.id;
      if (id) {
        cardCounts.set(id, (cardCounts.get(id) || 0) + 1);
        cardNames.set(id, c.card.nameVi);
      }
      const elem = c.card?.element;
      if (elem && elemCounts[elem] !== undefined) elemCounts[elem] += 1;
    }
  }
  state.cardDrawCounts = cardCounts;

  el.statTotalReadings.textContent = `${readings.length} trải bài`;

  let topCardText = '—';
  let topCardNum = 0;
  for (const [id, cnt] of cardCounts.entries()) {
    if (cnt > topCardNum) {
      topCardNum = cnt;
      topCardText = `${cardNames.get(id)} (${cnt})`;
    }
  }
  el.statTopCard.textContent = topCardText;

  const sortedEl = Object.entries(elemCounts).sort((a, b) => b[1] - a[1]);
  el.statTopElement.textContent = sortedEl[0][1] > 0 ? elemLabels[sortedEl[0][0]] : '—';

  renderLibrary();
}

async function refreshJournal() {
  try {
    const data = await apiJson('/api/readings');
    el.journalCount.textContent = String(data.total);
    updateStatsFromJournal(data.readings || []);

    if (data.readings.length === 0) {
      el.journalList.innerHTML = '<p class="field-hint">Chưa có trải bài nào trong phiên hiện tại. Hoàn thành một lượt rút bài ở Bàn trải bài để lưu vào nhật ký.</p>';
      return;
    }

    el.journalList.innerHTML = '';
    for (const entry of data.readings) {
      const item = document.createElement('div');
      item.className = 'journal-item';
      const dateStr = new Date(entry.createdAt).toLocaleString('vi-VN');
      const chips = (entry.cards || [])
        .map((c) => `<span class="kw-chip"><strong>${escapeHtml(c.positionTitle)}:</strong> ${escapeHtml(c.card.nameVi)} (${escapeHtml(c.orientationLabel)})</span>`)
        .join('');
      const excerpt = String(entry.overallSynthesis || '').split('\n')[0].slice(0, 220);

      item.innerHTML = `
        <div class="journal-item-top">
          <div>
            <div class="journal-meta">${escapeHtml(dateStr)} · ${escapeHtml(entry.topicLabel)} · ${escapeHtml(entry.spreadName)}</div>
            <h3 class="journal-question">${escapeHtml(entry.question || 'Thông điệp tổng quan')}</h3>
            <div class="journal-cards-strip">${chips}</div>
          </div>
          <div class="journal-actions">
            <button class="btn-outline view-entry-btn" type="button">Xem lại</button>
            <button class="btn-outline del-entry-btn" type="button">Xóa</button>
          </div>
        </div>
        ${excerpt ? `<p class="journal-excerpt">${escapeHtml(excerpt)}${excerpt.length >= 220 ? '...' : ''}</p>` : ''}
        <div class="journal-note-block">
          <span class="journal-note-label">NGHIỆM LẠI SAU</span>
          <div class="journal-note-row">
            <input type="text" class="journal-note-input" placeholder="Ghi lại diễn biến thực tế và độ ứng nghiệm..." value="${escapeHtml(entry.verificationNote || '')}" />
            <button class="btn-outline save-note-btn" type="button">Lưu ghi chú</button>
          </div>
        </div>
      `;

      item.querySelector('.view-entry-btn').addEventListener('click', () => {
        state.selectedTopic = entry.topic;
        state.selectedSpreadId = entry.spreadId;
        el.questionInput.value = entry.question || '';
        renderTopicPills();
        renderSpreadOptions();
        state.pickedSlots = (entry.cards || []).map((c) => ({
          positionIndex: c.positionIndex,
          cardId: c.card.id,
          reversed: c.reversed,
          flipped: true
        }));
        state.currentReading = entry;
        state.currentSavedId = entry.id;
        renderSpreadBoard();
        renderReadingResult(entry, entry.id);
        updateStageControls();
        switchTab('reading');
      });

      item.querySelector('.del-entry-btn').addEventListener('click', async () => {
        await apiJson(`/api/readings/${encodeURIComponent(entry.id)}`, { method: 'DELETE' });
        refreshJournal();
      });

      const noteInput = item.querySelector('.journal-note-input');
      const saveNoteBtn = item.querySelector('.save-note-btn');
      saveNoteBtn.addEventListener('click', async () => {
        saveNoteBtn.disabled = true;
        try {
          await apiJson(`/api/readings/${encodeURIComponent(entry.id)}`, {
            method: 'PATCH',
            body: JSON.stringify({ verificationNote: noteInput.value })
          });
          saveNoteBtn.textContent = 'Đã lưu';
          setTimeout(() => { saveNoteBtn.textContent = 'Lưu ghi chú'; }, 1800);
        } catch {
          saveNoteBtn.textContent = 'Lỗi lưu';
        } finally {
          saveNoteBtn.disabled = false;
        }
      });

      el.journalList.appendChild(item);
    }
  } catch (err) {
    el.journalList.innerHTML = `<p class="field-hint">Không tải được nhật ký: ${escapeHtml(err.message)}</p>`;
  }
}

function openProfileModal() {
  scheduleProfilePreview();
  el.profileModal.classList.remove('hidden');
}

function syncAiModalFields() {
  const p = el.aiProvider.value;
  document.getElementById('aiBaseUrlGroup').classList.toggle('hidden', p === 'local' || p === 'gemini');
  document.getElementById('aiModelGroup').classList.toggle('hidden', p === 'local');
  document.getElementById('aiKeyGroup').classList.toggle('hidden', p === 'local' || p === 'ollama');
}

async function openShareModal() {
  el.shareModal.classList.remove('hidden');
  el.shareLinksBody.innerHTML = '<p class="field-hint">Đang kiểm tra địa chỉ mạng...</p>';
  try {
    const net = await apiJson('/api/network');
    const rows = [];
    if (net.localUrl) {
      rows.push(`<div class="share-row"><strong>Trên máy tính này (Local):</strong><code>${escapeHtml(net.localUrl)}</code></div>`);
    }
    if (net.lanUrls?.length) {
      rows.push(`<div class="share-row"><strong>Điện thoại / máy cùng Wi-Fi (không phụ thuộc nhà mạng):</strong>${net.lanUrls.map((u) => `<div><code>${escapeHtml(u)}</code></div>`).join('')}</div>`);
    }
    rows.push(
      net.publicUrl
        ? `<div class="share-row"><strong>Link 4G / Internet công khai (mọi nhà mạng):</strong><code>${escapeHtml(net.publicUrl)}</code></div>`
        : '<div class="share-row"><strong>Link 4G / Internet công khai (mọi nhà mạng):</strong><span class="field-hint">Chạy file START-TAROT-PUBLIC.bat trong thư mục tarot-app để bật link HTTPS trycloudflare.com cho người ngoài mạng truy cập.</span></div>'
    );
    el.shareLinksBody.innerHTML = rows.join('');
  } catch (err) {
    el.shareLinksBody.innerHTML = `<p class="field-hint">Không đọc được địa chỉ mạng: ${escapeHtml(err.message)}</p>`;
  }
}

function bindEvents() {
  if (el.toggleOptionsDrawerBtn && el.ritualOptionsDrawer && el.ritualControls) {
    el.toggleOptionsDrawerBtn.addEventListener('click', () => {
      const opening = el.ritualOptionsDrawer.classList.contains('hidden');
      el.ritualOptionsDrawer.classList.toggle('hidden', !opening);
      el.ritualControls.classList.toggle('is-expanded', opening);
      el.toggleOptionsDrawerBtn.classList.toggle('is-active', opening);
      el.toggleOptionsDrawerBtn.textContent = opening ? 'Thu gọn ▴' : 'Tuỳ chọn ▾';
    });
  }

  el.spreadSelect.addEventListener('change', () => {
    state.selectedSpreadId = el.spreadSelect.value;
    updateSpreadGuide();
    shuffleNewDeck({ animate: false });
  });

  el.allowReversedToggle.addEventListener('change', () => {
    state.allowReversed = el.allowReversedToggle.checked;
    shuffleNewDeck({ animate: false });
  });

  el.toggleProfileSwitch.addEventListener('change', () => {
    state.profileEnabled = el.toggleProfileSwitch.checked;
    updateAvatarAndProfileLine();
    if (state.profileEnabled && !el.profileBirthDate.value.trim()) {
      openProfileModal();
    }
  });

  el.topProfileBtn.addEventListener('click', openProfileModal);
  el.avatarProfileBtn.addEventListener('click', openProfileModal);
  el.closeProfileModal.addEventListener('click', () => el.profileModal.classList.add('hidden'));
  el.cancelProfileBtn.addEventListener('click', () => el.profileModal.classList.add('hidden'));
  el.profileModal.addEventListener('click', (e) => {
    if (e.target === el.profileModal) el.profileModal.classList.add('hidden');
  });

  [el.profileBirthDate, el.profileBirthTime, el.profileGender, el.profileName].forEach((input) => {
    input.addEventListener('input', () => {
      scheduleProfilePreview();
      updateAvatarAndProfileLine();
    });
  });

  el.saveProfileBtn.addEventListener('click', () => {
    const raw = getCurrentProfileRaw();
    saveProfileStorage(raw);
    if (raw.birthDate || raw.fullName) {
      state.profileEnabled = true;
      el.toggleProfileSwitch.checked = true;
    }
    updateAvatarAndProfileLine();
    el.profileModal.classList.add('hidden');
  });

  el.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    el.soundToggleBtn.classList.toggle('is-active', state.soundEnabled);
    if (state.soundEnabled) playCardTone('pick');
  });

  if (el.ambientToggleBtn) {
    el.ambientToggleBtn.addEventListener('click', () => {
      state.ambientEnabled = !state.ambientEnabled;
      el.ambientToggleBtn.classList.toggle('is-active', state.ambientEnabled);
      if (state.ambientEnabled) {
        const ctx = ensureAudioContext();
        if (ctx) ctx.resume().then(() => startAmbientMusic()).catch(() => {});
      } else {
        stopAmbientMusic();
      }
    });
  }

  el.shuffleDeckBtn.addEventListener('click', () => shuffleNewDeck({ animate: true }));
  if (el.dailyCardBtn) {
    el.dailyCardBtn.addEventListener('click', () => {
      const daily = computeDailyCardSeed();
      if (daily?.card) {
        playCardTone('pick');
        openCardModal(daily.card, daily.reversed, { dailyDateLabel: daily.dateLabel });
      }
    });
  }
  el.quickDrawBtn.addEventListener('click', () => quickDrawRemaining());

  const fanPrevBtn = document.getElementById('fanPrevBtn');
  const fanNextBtn = document.getElementById('fanNextBtn');
  const shiftFanWindow = (delta) => {
    if (window.innerWidth <= 700 || state.isShuffling) return;
    const maxStart = Math.max(0, state.fanButtons.length - 19);
    const next = Math.max(0, Math.min(maxStart, (state.fanWindowStart || 0) + delta));
    if (next !== state.fanWindowStart) {
      state.fanWindowStart = next;
      playCardTone('sweep', next / Math.max(1, maxStart));
      layoutFanDeck();
    }
  };
  if (fanPrevBtn) fanPrevBtn.addEventListener('click', () => shiftFanWindow(-19));
  if (fanNextBtn) fanNextBtn.addEventListener('click', () => shiftFanWindow(19));
  if (el.deckFan) {
    el.deckFan.addEventListener('wheel', (e) => {
      if (window.innerWidth <= 700 || state.isShuffling) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 8) {
        e.preventDefault();
        shiftFanWindow(delta > 0 ? 6 : -6);
      }
    }, { passive: false });
  }

  if (el.mobilePickCenterBtn) {
    el.mobilePickCenterBtn.addEventListener('click', () => {
      let target = state.fanButtons[state.mobileCenteredIndex];
      if (!target || target.btn.classList.contains('is-picked')) {
        target = state.fanButtons.find((e) => !e.btn.classList.contains('is-picked'));
      }
      if (target) {
        pickCardFromFan(target.item, target.btn);
      }
    });
  }

  let mobileScrollRaf = 0;
  el.deckFan.addEventListener('scroll', () => {
    if (window.innerWidth > 700) return;
    cancelAnimationFrame(mobileScrollRaf);
    mobileScrollRaf = requestAnimationFrame(() => updateMobileGalacticArc(false));
  }, { passive: true });

  el.flipAllBtn.addEventListener('click', () => {
    state.pickedSlots.forEach((s) => {
      s.flipped = true;
      preloadCardImage(s.cardId);
    });
    playCardTone('flip');
    renderSpreadBoard();
    updateStageControls();
  });

  el.interpretBtn.addEventListener('click', () => runInterpretation());
  el.resetReadingBtn.addEventListener('click', () => shuffleNewDeck({ animate: true }));

  if (typeof ResizeObserver !== 'undefined') {
    let rafId = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => layoutFanDeck());
    });
    ro.observe(el.deckFan);
  } else {
    window.addEventListener('resize', () => layoutFanDeck());
  }

  el.librarySearch.addEventListener('input', () => {
    state.libraryQuery = el.librarySearch.value;
    renderLibrary();
  });

  el.libraryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.libraryFilter = btn.dataset.filter;
      el.libraryFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderLibrary();
    });
  });

  el.refreshJournalBtn.addEventListener('click', () => refreshJournal());
  el.newReadingFromJournalBtn.addEventListener('click', () => {
    switchTab('reading');
    shuffleNewDeck({ animate: true });
  });

  if (el.toneSelectorGrid) {
    el.toneSelectorGrid.querySelectorAll('.tone-card').forEach((card) => {
      card.addEventListener('click', () => saveToneStorage(card.dataset.tone));
    });
  }

  if (el.exportBackupBtn) {
    el.exportBackupBtn.addEventListener('click', () => {
      const bundle = {
        app: 'Nguyệt Ấn Tarot',
        version: 1,
        exportedAt: new Date().toISOString(),
        tone: state.selectedTone,
        profile: getCurrentProfileRaw(),
        readings: state.journalEntries
      };
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nguyet-an-tarot-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  if (el.importBackupInput) {
    el.importBackupInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (parsed.profile && typeof parsed.profile === 'object') {
          el.profileName.value = String(parsed.profile.fullName || '').slice(0, 60);
          el.profileBirthDate.value = String(parsed.profile.birthDate || '').slice(0, 20);
          el.profileBirthTime.value = String(parsed.profile.birthTime || '').slice(0, 10);
          el.profileGender.value = String(parsed.profile.gender || '').slice(0, 16);
          saveProfileStorage(getCurrentProfileRaw());
          updateAvatarAndProfileLine();
        }
        if (parsed.tone && TONE_LABELS[parsed.tone]) {
          saveToneStorage(parsed.tone);
        }
        el.exportBackupBtn.textContent = 'Đã khôi phục cấu hình';
        setTimeout(() => { el.exportBackupBtn.textContent = 'Xuất file JSON'; }, 2200);
      } catch {
        el.exportBackupBtn.textContent = 'File JSON lỗi';
        setTimeout(() => { el.exportBackupBtn.textContent = 'Xuất file JSON'; }, 2200);
      } finally {
        e.target.value = '';
      }
    });
  }

  el.closeCardModal.addEventListener('click', () => el.cardModal.classList.add('hidden'));
  el.cardModal.addEventListener('click', (e) => {
    if (e.target === el.cardModal) el.cardModal.classList.add('hidden');
  });

  el.openAiModalBtn.addEventListener('click', () => {
    el.aiProvider.value = state.aiConfig.provider || 'local';
    el.aiBaseUrl.value = state.aiConfig.baseUrl || '';
    el.aiModel.value = state.aiConfig.model || '';
    el.aiApiKey.value = state.aiConfig.apiKey || '';
    syncAiModalFields();
    el.aiModal.classList.remove('hidden');
  });

  el.aiProvider.addEventListener('change', syncAiModalFields);
  el.closeAiModal.addEventListener('click', () => el.aiModal.classList.add('hidden'));
  el.aiModal.addEventListener('click', (e) => {
    if (e.target === el.aiModal) el.aiModal.classList.add('hidden');
  });

  el.saveAiConfigBtn.addEventListener('click', () => {
    saveAiConfig({
      provider: el.aiProvider.value,
      baseUrl: el.aiBaseUrl.value.trim(),
      model: el.aiModel.value.trim(),
      apiKey: el.aiApiKey.value.trim()
    });
    el.aiModal.classList.add('hidden');
  });

  el.openShareModalBtn.addEventListener('click', () => openShareModal());
  el.closeShareModal.addEventListener('click', () => el.shareModal.classList.add('hidden'));
  el.shareModal.addEventListener('click', (e) => {
    if (e.target === el.shareModal) el.shareModal.classList.add('hidden');
  });
}

async function bootstrap() {
  bindFirstGestureAudioUnlock();
  initCosmosCanvas();
  initTabs();
  updateAiBadge();
  renderToneSelector();
  const savedProfile = loadProfileStorage();
  el.profileName.value = savedProfile.fullName || '';
  el.profileBirthDate.value = savedProfile.birthDate || '';
  el.profileBirthTime.value = savedProfile.birthTime || '';
  el.profileGender.value = savedProfile.gender || '';
  if (savedProfile.birthDate || savedProfile.fullName) {
    state.profileEnabled = true;
    el.toggleProfileSwitch.checked = true;
  }
  updateAvatarAndProfileLine();

  const [metaRes, cardsRes] = await Promise.all([
    apiJson('/api/meta'),
    apiJson('/api/cards')
  ]);

  state.topics = metaRes.topics;
  state.spreads = metaRes.spreads;
  state.cards = cardsRes.cards;
  state.cardById = new Map(cardsRes.cards.map((c) => [c.id, c]));

  renderTopicPills();
  renderQuickPrompts();
  renderSpreadOptions();
  renderLibrary();
  bindEvents();

  await Promise.all([shuffleNewDeck({ animate: false }), refreshJournal()]);
}

bootstrap();
