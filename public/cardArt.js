// Trình dựng mặt trước lá bài thật (1909 Rider-Waite-Smith JPEG) và SVG nhẹ tham chiếu symbol chung

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderCardBackSvg() {
  return '<svg viewBox="0 0 200 320" aria-hidden="true"><use href="#card-back-symbol" /></svg>';
}

export function renderCardFront(card, reversed = false) {
  const src = esc(card.imageUrl || `/cards/${card.id}.jpg`);
  const alt = esc(`${card.nameVi} (${card.nameEn})`);
  return `<img class="tarot-real-img ${reversed ? 'is-reversed' : ''}" src="${src}" alt="${alt}" loading="lazy" decoding="async" />`;
}

export function renderCardFrontSvg(card, reversed = false) {
  return renderCardFront(card, reversed);
}
