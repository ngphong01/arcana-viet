import { randomInt } from 'node:crypto';
import { ALL_CARDS, CARD_BY_ID, SPREAD_BY_ID, TOPICS } from '../data/cards.js';
import { computeBirthProfile, crossAnalyzeProfile } from './profile.js';
import {
  buildDeepCardNarrative,
  buildDeepSynthesis,
  buildSpecialSpreadSection,
  buildThreeHorizonActionPlan
} from './deepNarrator.js';

const ELEMENT_LABELS = {
  fire: 'Lửa (Hành động · Ý chí)',
  water: 'Nước (Cảm xúc · Trực giác)',
  air: 'Khí (Lý trí · Giao tiếp)',
  earth: 'Đất (Thực tế · Tài chính)'
};

const TOPIC_MAP = new Map(TOPICS.map((t) => [t.id, t]));

/**
 * Xáo trộn 78 lá bài bằng Fisher-Yates kết hợp randomInt an toàn.
 */
export function shuffleDeck(allowReversed = true) {
  const deck = ALL_CARDS.map((card) => ({
    cardId: card.id,
    reversed: allowReversed ? randomInt(0, 100) < 32 : false
  }));

  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(0, i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function drawRandomSpread({ spreadId = 'three-card', allowReversed = true } = {}) {
  const spread = SPREAD_BY_ID.get(spreadId) || SPREAD_BY_ID.get('three-card');
  const shuffled = shuffleDeck(allowReversed);
  return shuffled.slice(0, spread.count).map((pick, idx) => ({
    positionIndex: idx,
    cardId: pick.cardId,
    reversed: pick.reversed
  }));
}

function analyzeElements(resolvedCards) {
  const counts = { fire: 0, water: 0, air: 0, earth: 0 };
  let majorCount = 0;
  let reversedCount = 0;

  for (const item of resolvedCards) {
    counts[item.card.element] = (counts[item.card.element] || 0) + 1;
    if (item.card.arcana === 'major') majorCount += 1;
    if (item.reversed) reversedCount += 1;
  }

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const [topEl, topCount] = sorted[0];
  const missing = sorted.filter(([, count]) => count === 0).map(([el]) => el);

  const notes = [];
  if (topCount >= Math.max(2, Math.ceil(resolvedCards.length / 2))) {
    notes.push(`Nguyên tố ${ELEMENT_LABELS[topEl]} chiếm ưu thế (${topCount}/${resolvedCards.length} lá), cho thấy nhịp vấn đề đang xoay mạnh quanh trục năng lượng này.`);
  } else {
    notes.push('Các nguyên tố phân bổ tương đối cân bằng, cho thấy tình huống chịu tác động đồng thời từ cả lý trí, cảm xúc lẫn hoàn cảnh thực tế.');
  }

  if (majorCount >= Math.ceil(resolvedCards.length * 0.5) && resolvedCards.length >= 3) {
    notes.push(`Có tới ${majorCount}/${resolvedCards.length} lá Ẩn Chính — đây không chỉ là chuyện vụn vặt hàng ngày mà là bước ngoặt hoặc bài học trưởng thành quan trọng.`);
  } else if (majorCount === 0 && resolvedCards.length >= 3) {
    notes.push('Toàn bộ là các lá Ẩn Phụ: tình huống hoàn toàn nằm trong tầm tay điều chỉnh bằng hành động và lựa chọn hàng ngày của bạn.');
  }

  if (reversedCount > resolvedCards.length / 2) {
    notes.push(`Tỉ lệ lá ngược cao (${reversedCount}/${resolvedCards.length}) phản ánh năng lượng đang bị dồn nén bên trong, trì hoãn hoặc cần tháo gỡ nút thắt cũ trước khi tiến nhanh.`);
  }

  if (missing.length > 0 && resolvedCards.length >= 3) {
    const missingNames = missing.map((el) => ELEMENT_LABELS[el].split(' ')[0]).join(', ');
    notes.push(`Yếu tố vắng mặt trong trải bài: ${missingNames} — đây là góc nhìn bạn có thể đang vô tình bỏ quên.`);
  }

  return {
    counts,
    majorCount,
    reversedCount,
    dominantElement: topEl,
    summary: notes.join(' ')
  };
}

function detectPatterns(resolvedCards) {
  const rankFreq = new Map();
  const suitFreq = new Map();

  for (const item of resolvedCards) {
    if (item.card.arcana === 'minor') {
      rankFreq.set(item.card.number, (rankFreq.get(item.card.number) || 0) + 1);
      suitFreq.set(item.card.suitVi, (suitFreq.get(item.card.suitVi) || 0) + 1);
    }
  }

  const patterns = [];
  for (const [rank, count] of rankFreq.entries()) {
    if (count >= 2) {
      const rankMeaning = {
        1: 'nhiều lá Át báo hiệu cánh cửa khởi đầu mới đồng loạt mở ra',
        2: 'nhiều lá số 2 nhấn mạnh bài toán cân bằng, hợp tác hoặc lựa chọn đôi ngả',
        3: 'nhiều lá số 3 cho thấy sự tăng trưởng ban đầu và vai trò của cộng tác',
        4: 'nhiều lá số 4 nói về nhu cầu ổn định nền tảng hoặc thoát khỏi sự đóng khung',
        5: 'nhiều lá số 5 chỉ ra giai đoạn cọ xát, thử thách giúp bứt khỏi vùng cũ',
        6: 'nhiều lá số 6 mang thông điệp điều hòa, trao nhận và ghi nhận công sức',
        7: 'nhiều lá số 7 nhắc bạn kiểm định lại chiến lược và sự kiên định',
        8: 'nhiều lá số 8 nhấn mạnh nhịp chuyển động nhanh và tính kỷ luật',
        9: 'nhiều lá số 9 cho thấy chặng gần về đích, cần độ chín nội tâm',
        10: 'nhiều lá số 10 báo hiệu điểm khép lại chu kỳ để sang vòng mới'
      }[rank] || `sự lặp lại ở bậc ${rank} nhấn mạnh một chủ đề xuyên suốt`;
      patterns.push(`Xuất hiện ${count} lá mang số ${rank}: ${rankMeaning}.`);
    }
  }

  for (const [suitVi, count] of suitFreq.entries()) {
    if (count >= 3) {
      patterns.push(`Bộ ${suitVi} xuất hiện dày (${count} lá), cho thấy trọng tâm câu chuyện nghiêng hẳn về khía cạnh này.`);
    }
  }

  return patterns;
}

const TONE_MODES = new Set(['empathetic', 'direct', 'mystic']);

function buildToneClosing(tone, resolved, elementAnalysis) {
  const safeTone = TONE_MODES.has(tone) ? tone : 'empathetic';
  const lastCard = resolved[resolved.length - 1];
  const dominant = ELEMENT_LABELS[elementAnalysis.dominantElement] || 'tổng hợp';

  if (safeTone === 'direct') {
    return `\n\n[Góc nhìn thẳng thắn & thực tế]: Trọng tâm lúc này không nằm ở suy đoán thêm mà ở khâu thực thi theo ${lastCard.card.nameVi}: ${lastCard.advice} Hãy chọn một việc nhỏ đo lường được và làm xong ngay trong 48 giờ tới.`;
  }
  if (safeTone === 'mystic') {
    return `\n\n[Nhịp biểu tượng & nguyên tố]: Dòng chảy ${dominant} đang dẫn dắt toàn bộ trải bài tiến về thông điệp của ${lastCard.card.nameVi} (${lastCard.orientationLabel}). Khi giữ tâm tĩnh lại đúng lúc, bạn sẽ tự nhận ra tín hiệu đồng bộ thay vì phải gượng ép kết quả.`;
  }
  return `\n\n[Lời nhắn đồng cảm]: Dù nhịp bài có lúc chững hoặc căng, mọi tín hiệu đều đang mời bạn đi chậm lại một nhịp cùng năng lượng của ${lastCard.card.nameVi} — lắng nghe cảm xúc thật của mình trước khi bước tiếp.`;
}

/**
 * Tạo bài luận giải chuyên sâu đa tầng từ bộ bài đã chọn.
 */
export function buildDeterministicReading({
  question = '',
  topic = 'general',
  spreadId = 'three-card',
  drawnCards = [],
  profile: rawProfile = null,
  tone = 'empathetic'
}) {
  const selectedTone = TONE_MODES.has(tone) ? tone : 'empathetic';
  const spread = SPREAD_BY_ID.get(spreadId) || SPREAD_BY_ID.get('three-card');
  const topicMeta = TOPIC_MAP.get(topic) || TOPICS[0];

  if (!Array.isArray(drawnCards) || drawnCards.length === 0) {
    throw new Error('Cần ít nhất 1 lá bài để luận giải.');
  }
  if (drawnCards.length > 12) {
    throw new Error('Số lượng lá bài vượt quá giới hạn một trải bài.');
  }

  const safeQuestion = String(question || '').slice(0, 400);
  const safeProfileInput = rawProfile && typeof rawProfile === 'object'
    ? {
        fullName: String(rawProfile.fullName || '').slice(0, 60),
        birthDate: String(rawProfile.birthDate || '').slice(0, 20),
        birthTime: String(rawProfile.birthTime || '').slice(0, 10),
        gender: String(rawProfile.gender || '').slice(0, 16)
      }
    : {};

  const seenIds = new Set();
  const resolved = drawnCards.map((entry, idx) => {
    const card = CARD_BY_ID.get(entry.cardId);
    if (!card) {
      throw new Error(`Không tìm thấy lá bài với mã "${entry.cardId}".`);
    }
    if (seenIds.has(card.id)) {
      throw new Error(`Lá bài "${card.nameVi}" bị trùng lặp trong cùng một trải bài.`);
    }
    seenIds.add(card.id);

    const position = spread.positions[idx] || {
      index: idx,
      role: 'core',
      title: `Vị trí ${idx + 1}`,
      prompt: 'Thông điệp bổ sung cho trải bài.'
    };

    const orientationData = entry.reversed ? card.reversed : card.upright;
    const keywords = entry.reversed ? card.keywordsRev : card.keywordsUp;

    const baseEntry = {
      positionIndex: position.index,
      positionRole: position.role || 'core',
      positionTitle: position.title,
      positionPrompt: position.prompt,
      reversed: Boolean(entry.reversed),
      orientationLabel: entry.reversed ? 'Ngược' : 'Xuôi',
      keywords,
      advice: orientationData.advice,
      card
    };

    return {
      ...baseEntry,
      interpretation: buildDeepCardNarrative(baseEntry, topicMeta.id)
    };
  });

  const elementAnalysis = analyzeElements(resolved);
  const patterns = detectPatterns(resolved);
  const profile = computeBirthProfile(safeProfileInput);
  const profileAnalysis = crossAnalyzeProfile(profile, elementAnalysis, resolved);
  const specialSection = buildSpecialSpreadSection(spread.id, resolved, topicMeta.id);

  const overallSynthesis = buildDeepSynthesis({
    question: safeQuestion.trim(),
    topicLabel: topicMeta.label,
    spreadName: spread.name,
    resolved,
    elementAnalysis,
    patterns,
    profileAnalysis,
    specialSection
  }) + buildToneClosing(selectedTone, resolved, elementAnalysis);

  const actionPlan = buildThreeHorizonActionPlan(resolved);

  return {
    question: safeQuestion.trim(),
    topic: topicMeta.id,
    topicLabel: topicMeta.label,
    spreadId: spread.id,
    spreadName: spread.name,
    tone: selectedTone,
    cards: resolved.map((r) => ({
      positionIndex: r.positionIndex,
      positionRole: r.positionRole,
      positionTitle: r.positionTitle,
      positionPrompt: r.positionPrompt,
      reversed: r.reversed,
      orientationLabel: r.orientationLabel,
      keywords: r.keywords,
      interpretation: r.interpretation,
      advice: r.advice,
      card: {
        id: r.card.id,
        number: r.card.number,
        roman: r.card.roman,
        nameEn: r.card.nameEn,
        nameVi: r.card.nameVi,
        arcana: r.card.arcana,
        suit: r.card.suit,
        suitVi: r.card.suitVi || null,
        element: r.card.element,
        elementVi: r.card.elementVi,
        archetype: r.card.archetype,
        imageUrl: r.card.imageUrl
      }
    })),
    elementAnalysis,
    patterns,
    profile,
    profileAnalysis,
    specialSection,
    overallSynthesis,
    actionPlan,
    aiEnhanced: false,
    aiProvider: 'local-engine'
  };
}

/**
 * Tùy chọn mở rộng luận giải bằng AI (OpenAI-compatible / Gemini / Ollama).
 * Nếu không cấu hình hoặc gọi lỗi, giữ nguyên bản luận giải chuyên sâu nội bộ.
 */
export async function maybeEnhanceWithAI(reading, aiConfig = {}, options = {}) {
  const {
    allowServerEnvKeys = false,
    allowLocalEndpoints = false,
    validateBaseUrl = null
  } = options;

  const provider = String(
    aiConfig.provider || (allowServerEnvKeys ? process.env.TAROT_AI_PROVIDER || '' : '')
  ).trim().toLowerCase();
  const apiKey = String(
    aiConfig.apiKey ||
    (allowServerEnvKeys
      ? process.env.TAROT_AI_API_KEY || process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY || ''
      : '')
  ).trim();
  const rawBaseUrl = String(
    aiConfig.baseUrl || (allowServerEnvKeys ? process.env.TAROT_AI_BASE_URL || '' : '')
  ).trim();
  const model = String(
    aiConfig.model || (allowServerEnvKeys ? process.env.TAROT_AI_MODEL || '' : '')
  ).trim().slice(0, 80);

  if (!provider || provider === 'none' || provider === 'local') {
    return reading;
  }

  if (provider === 'ollama' && !allowLocalEndpoints) {
    return reading;
  }

  let safeBaseUrl = rawBaseUrl;
  if (provider === 'openai' && rawBaseUrl && !allowLocalEndpoints && validateBaseUrl) {
    safeBaseUrl = await validateBaseUrl(rawBaseUrl);
  }

  const cardLines = reading.cards
    .map((c) => `- [${c.positionTitle}] ${c.card.nameVi} (${c.card.nameEn}, ${c.orientationLabel}) — Từ khóa: ${c.keywords.join(', ')}`)
    .join('\n');

  const systemPrompt = 'Bạn là chuyên gia luận giải Tarot chuẩn Rider-Waite nói tiếng Việt tự nhiên, sâu sắc, thực tế, không mê tín cực đoan. Chỉ phân tích ĐÚNG các lá bài đã được rút sẵn bên dưới, tuyệt đối KHÔNG bịa thêm lá bài khác, KHÔNG dùng markdown (**/#). Viết khoảng 250-350 từ nối liền mạch các vị trí với nhau.';
  const profileBlock = reading.profileAnalysis ? `\nHồ sơ người xem: ${reading.profileAnalysis}` : '';
  const userPrompt = `Chủ đề: ${reading.topicLabel}\nCâu hỏi: ${reading.question || 'Thông điệp tổng quan lúc này'}\nKiểu trải: ${reading.spreadName}${profileBlock}\nCác lá đã rút từ bộ 78 lá thật:\n${cardLines}\n\nHãy viết đoạn kết nối chuyên sâu giữa các lá trên gắn với đúng câu hỏi người xem.`;

  try {
    let aiText = '';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 22000);

    try {
      if (provider === 'ollama') {
        const endpoint = `${(safeBaseUrl || 'http://127.0.0.1:11434').replace(/\/+$/, '')}/api/chat`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'error',
          signal: controller.signal,
          body: JSON.stringify({
            model: model || 'qwen2.5:7b',
            stream: false,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ]
          })
        });
        if (res.ok) {
          const data = await res.json();
          aiText = data?.message?.content?.trim() || '';
        }
      } else if (provider === 'gemini' && apiKey) {
        const targetModel = model || 'gemini-2.5-flash';
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'error',
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }]
          })
        });
        if (res.ok) {
          const data = await res.json();
          aiText = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim() || '';
        }
      } else if (provider === 'openai' && apiKey) {
        const endpoint = `${(safeBaseUrl || 'https://api.openai.com/v1').replace(/\/+$/, '')}/chat/completions`;
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`
          },
          redirect: 'error',
          signal: controller.signal,
          body: JSON.stringify({
            model: model || 'gpt-4o-mini',
            temperature: 0.7,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ]
          })
        });
        if (res.ok) {
          const data = await res.json();
          aiText = data?.choices?.[0]?.message?.content?.trim() || '';
        }
      }
    } finally {
      clearTimeout(timer);
    }

    if (aiText) {
      const cleanAi = aiText.replace(/\*\*(.*?)\*\*/g, '$1').replace(/^#{1,4}\s*/gm, '').trim();
      return {
        ...reading,
        aiNarrative: cleanAi,
        aiEnhanced: true,
        aiProvider: provider
      };
    }
  } catch {
    // Fall back silently to deep deterministic reading when external AI is unreachable.
  }

  return reading;
}
