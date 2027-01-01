import { CARD_BY_ID } from '../data/cards.js';
import { getBaziAndLunarInfo } from './lunar.js';

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const CAN_POLARITY = ['Dương', 'Âm', 'Dương', 'Âm', 'Dương', 'Âm', 'Dương', 'Âm', 'Dương', 'Âm'];

// 30 căp Lục Thập Hoa Giáp Nạp Âm (chu kỳ 60 năm, mỗi cặp 2 năm liền kề)
const NAP_AM_30 = [
  ['Hải Trung Kim', 'Kim'],
  ['Lư Trung Hỏa', 'Hỏa'],
  ['Đại Lâm Mộc', 'Mộc'],
  ['Lộ Bàng Thổ', 'Thổ'],
  ['Kiếm Phong Kim', 'Kim'],
  ['Sơn Đầu Hỏa', 'Hỏa'],
  ['Giản Hạ Thủy', 'Thủy'],
  ['Thành Đầu Thổ', 'Thổ'],
  ['Bạch Lạp Kim', 'Kim'],
  ['Dương Liễu Mộc', 'Mộc'],
  ['Tuyền Trung Thủy', 'Thủy'],
  ['Ốc Thượng Thổ', 'Thổ'],
  ['Tích Lịch Hỏa', 'Hỏa'],
  ['Tùng Bách Mộc', 'Mộc'],
  ['Trường Lưu Thủy', 'Thủy'],
  ['Sa Trung Kim', 'Kim'],
  ['Sơn Hạ Hỏa', 'Hỏa'],
  ['Bình Địa Mộc', 'Mộc'],
  ['Bích Thượng Thổ', 'Thổ'],
  ['Kim Bạch Kim', 'Kim'],
  ['Phúc Đăng Hỏa', 'Hỏa'],
  ['Thiên Hà Thủy', 'Thủy'],
  ['Đại Trạch Thổ', 'Thổ'],
  ['Thoa Xuyến Kim', 'Kim'],
  ['Tang Đố Mộc', 'Mộc'],
  ['Đại Khê Thủy', 'Thủy'],
  ['Sa Trung Thổ', 'Thổ'],
  ['Thiên Thượng Hỏa', 'Hỏa'],
  ['Thạch Lựu Mộc', 'Mộc'],
  ['Đại Hải Thủy', 'Thủy']
];

const LIFE_PATH_NOTES = {
  1: 'Tự chủ, tiên phong, thích tự mở đường đi riêng.',
  2: 'Nhạy bén cảm xúc, giỏi hòa giải, đề cao sự đồng hành.',
  3: 'Sáng tạo, giao tiếp cuốn hút, dễ truyền cảm hứng.',
  4: 'Thực tế, kỷ luật, xây nền tảng bền vững từng bước.',
  5: 'Ưa trải nghiệm, linh hoạt, thích ứng nhanh với biến động.',
  6: 'Trách nhiệm, ấm áp, hướng về gia đình và sự chăm lo.',
  7: 'Sâu sắc, thích chiêm nghiệm, tìm chân lý và bản chất sự việc.',
  8: 'Thực thi mạnh mẽ, tư duy quản trị và tham vọng thành tựu.',
  9: 'Bao dung, tầm nhìn rộng, hướng tới giá trị cộng đồng.',
  11: 'Con số bậc thầy (11): trực giác rất nhạy, dễ nhận tín hiệu tinh tế.',
  22: 'Con số bậc thầy (22): tầm nhìn kiến tạo lớn đi kèm năng lực hiện thực hóa.',
  33: 'Con số bậc thầy (33): năng lượng chữa lành và nâng đỡ tập thể.'
};

const HOUR_BRANCH_NOTES = [
  { chi: 'Tý', range: '23:00 - 00:59', element: 'Thủy', note: 'Giờ Tý thuộc Thủy, thiên về trực giác sâu và suy nghĩ thầm lặng.' },
  { chi: 'Sửu', range: '01:00 - 02:59', element: 'Thổ', note: 'Giờ Sửu thuộc Thổ, bền bỉ, kiên trì và thực tế.' },
  { chi: 'Dần', range: '03:00 - 04:59', element: 'Mộc', note: 'Giờ Dần thuộc Mộc, khí dương khởi phát, quyết đoán.' },
  { chi: 'Mão', range: '05:00 - 06:59', element: 'Mộc', note: 'Giờ Mão thuộc Mộc, tinh tế, mềm dẻo và nhạy cảm.' },
  { chi: 'Thìn', range: '07:00 - 08:59', element: 'Thổ', note: 'Giờ Thìn thuộc Thổ, tầm nhìn rộng, dễ xoay chuyển cục diện.' },
  { chi: 'Tỵ', range: '09:00 - 10:59', element: 'Hỏa', note: 'Giờ Tỵ thuộc Hỏa, sắc sảo, linh hoạt và giàu ý tưởng.' },
  { chi: 'Ngọ', range: '11:00 - 12:59', element: 'Hỏa', note: 'Giờ Ngọ cực Hỏa, nhiệt huyết cao, hành động trực diện.' },
  { chi: 'Mùi', range: '13:00 - 14:59', element: 'Thổ', note: 'Giờ Mùi thuộc Thổ, ôn hòa, cân nhắc kỹ trước khi chọn.' },
  { chi: 'Thân', range: '15:00 - 16:59', element: 'Kim', note: 'Giờ Thân thuộc Kim, đầu óc nhanh nhạy, giỏi xoay xở.' },
  { chi: 'Dậu', range: '17:00 - 18:59', element: 'Kim', note: 'Giờ Dậu thuộc Kim, chỉn chu, rõ ràng trắng đen.' },
  { chi: 'Tuất', range: '19:00 - 20:59', element: 'Thổ', note: 'Giờ Tuất thuộc Thổ, trọng chữ tín và tinh thần bảo vệ.' },
  { chi: 'Hợi', range: '21:00 - 22:59', element: 'Thủy', note: 'Giờ Hợi thuộc Thủy, giàu cảm xúc, giàu lòng trắc ẩn.' }
];

// Map Ngu Hanh ban menh -> Tarot element tuong ung
const NGU_HANH_TO_TAROT = {
  Hỏa: 'fire',
  Thủy: 'water',
  Mộc: 'air',
  Kim: 'air',
  Thổ: 'earth'
};

const TAROT_ELEMENT_VI = {
  fire: 'Lửa',
  water: 'Nước',
  air: 'Khí',
  earth: 'Đất'
};

export function parseBirthDate(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;

  let day, month, year;
  let m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (m) {
    year = Number(m[1]);
    month = Number(m[2]);
    day = Number(m[3]);
  } else {
    m = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (m) {
      day = Number(m[1]);
      month = Number(m[2]);
      year = Number(m[3]);
    } else if (/^\d{4}$/.test(s)) {
      year = Number(s);
      month = null;
      day = null;
    } else {
      return null;
    }
  }

  if (!Number.isInteger(year) || year < 1900 || year > 2100) return null;
  if (month !== null && (month < 1 || month > 12 || day < 1 || day > 31)) return null;
  if (month !== null) {
    const dt = new Date(Date.UTC(year, month - 1, day));
    if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) {
      return null;
    }
  }
  return { day, month, year };
}

export function parseBirthTime(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  const m = s.match(/^(\d{1,2})(?:[:hH](\d{1,2}))?$/);
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2] ?? 0);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  const branchIdx = Math.floor(((hour + 1) % 24) / 2);
  const branch = HOUR_BRANCH_NOTES[branchIdx];
  return {
    formatted: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
    ...branch
  };
}

function reduceDigits(n, keepMaster = true) {
  let val = Number(n);
  while (val > 9) {
    if (keepMaster && (val === 11 || val === 22 || val === 33)) break;
    val = String(val).split('').reduce((acc, ch) => acc + Number(ch), 0);
  }
  return val;
}

export function getWesternZodiac(day, month) {
  if (!day || !month) return null;
  const signs = [
    { name: 'Ma Kết', end: [1, 19], element: 'earth', elementVi: 'Đất' },
    { name: 'Bảo Bình', end: [2, 18], element: 'air', elementVi: 'Khí' },
    { name: 'Song Ngư', end: [3, 20], element: 'water', elementVi: 'Nước' },
    { name: 'Bạch Dương', end: [4, 19], element: 'fire', elementVi: 'Lửa' },
    { name: 'Kim Ngưu', end: [5, 20], element: 'earth', elementVi: 'Đất' },
    { name: 'Song Tử', end: [6, 20], element: 'air', elementVi: 'Khí' },
    { name: 'Cự Giải', end: [7, 22], element: 'water', elementVi: 'Nước' },
    { name: 'Sư Tử', end: [8, 22], element: 'fire', elementVi: 'Lửa' },
    { name: 'Xử Nữ', end: [9, 22], element: 'earth', elementVi: 'Đất' },
    { name: 'Thiên Bình', end: [10, 22], element: 'air', elementVi: 'Khí' },
    { name: 'Bọ Cạp', end: [11, 21], element: 'water', elementVi: 'Nước' },
    { name: 'Nhân Mã', end: [12, 21], element: 'fire', elementVi: 'Lửa' },
    { name: 'Ma Kết', end: [12, 31], element: 'earth', elementVi: 'Đất' }
  ];
  for (const s of signs) {
    if (month < s.end[0] || (month === s.end[0] && day <= s.end[1])) {
      return { name: s.name, element: s.element, elementVi: s.elementVi };
    }
  }
  return null;
}

export function getCanChiAndMenh(year, gender = '') {
  const canIdx = ((year + 6) % 10 + 10) % 10;
  const chiIdx = ((year + 8) % 12 + 12) % 12;
  const sexagenaryIdx = ((year - 1984) % 60 + 60) % 60;
  const napAm = NAP_AM_30[Math.floor(sexagenaryIdx / 2)];
  const polarity = CAN_POLARITY[canIdx];
  const genderLabel = gender === 'male' ? 'Nam' : gender === 'female' ? 'Nữ' : '';
  const amDuong = genderLabel ? `${polarity} ${genderLabel}` : polarity;

  return {
    canChi: `${CAN[canIdx]} ${CHI[chiIdx]}`,
    napAm: napAm[0],
    nguHanh: napAm[1],
    tarotElement: NGU_HANH_TO_TAROT[napAm[1]] || 'earth',
    amDuong
  };
}

export function computeBirthProfile(input = {}) {
  const fullName = String(input.fullName || '').trim();
  const gender = ['male', 'female', 'other'].includes(input.gender) ? input.gender : '';
  const parsedDate = parseBirthDate(input.birthDate);
  const parsedTime = parseBirthTime(input.birthTime);

  if (!fullName && !parsedDate && !parsedTime && !gender) {
    return null;
  }

  let lifePath = null;
  let birthCard = null;
  let zodiac = null;
  let eastern = null;
  let lunar = null;
  let dateDisplay = '';

  if (parsedDate) {
    const { day, month, year } = parsedDate;

    if (day && month) {
      dateDisplay = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
      const astro = getBaziAndLunarInfo(day, month, year);
      lunar = astro.lunar;
      eastern = getCanChiAndMenh(astro.baziYear, gender);
      eastern.lunarYearCanChi = getCanChiAndMenh(lunar.year, gender).canChi;
      eastern.baziYear = astro.baziYear;
      eastern.shiftedByLapXuan = astro.baziYear !== year;

      const digitsSum = `${String(day).padStart(2, '0')}${String(month).padStart(2, '0')}${year}`
        .split('')
        .reduce((acc, ch) => acc + Number(ch), 0);
      const lp = reduceDigits(digitsSum, true);
      lifePath = { number: lp, note: LIFE_PATH_NOTES[lp] || LIFE_PATH_NOTES[reduceDigits(lp, false)] };

      let arcSum = day + month + year;
      while (arcSum > 21) {
        arcSum = String(arcSum).split('').reduce((acc, ch) => acc + Number(ch), 0);
      }
      if (arcSum === 22) arcSum = 0;
      const card = CARD_BY_ID.get(`major-${arcSum}`);
      if (card) {
        birthCard = {
          id: card.id,
          nameVi: card.nameVi,
          nameEn: card.nameEn,
          element: card.element,
          elementVi: card.elementVi,
          archetype: card.archetype
        };
      }
      zodiac = getWesternZodiac(day, month);
    } else {
      eastern = getCanChiAndMenh(year, gender);
      dateDisplay = `Năm ${year}`;
    }
  }

  return {
    fullName,
    gender,
    genderVi: gender === 'male' ? 'Nam' : gender === 'female' ? 'Nữ' : gender === 'other' ? 'Khác' : '',
    birthDate: dateDisplay,
    lunar,
    birthTime: parsedTime,
    lifePath,
    birthCard,
    zodiac,
    eastern
  };
}

export function crossAnalyzeProfile(profile, elementAnalysis, drawnCards = []) {
  if (!profile) return null;

  const lines = [];
  const personName = profile.fullName || 'Bạn';
  const domEl = elementAnalysis?.dominantElement;
  const domElVi = TAROT_ELEMENT_VI[domEl] || '';

  if (profile.eastern) {
    const eastEl = profile.eastern.tarotElement;
    const lunarStr = profile.lunar
      ? ` (Âm lịch ${String(profile.lunar.day).padStart(2, '0')}/${String(profile.lunar.month).padStart(2, '0')}${profile.lunar.leap ? ' nhuận' : ''} năm ${profile.eastern.lunarYearCanChi}${profile.eastern.shiftedByLapXuan ? ' · sinh trước Lập Xuân' : ''})`
      : '';
    lines.push(
      `${personName} tuổi ${profile.eastern.canChi} (${profile.eastern.amDuong})${lunarStr}, mệnh ${profile.eastern.napAm} (hành ${profile.eastern.nguHanh}).`
    );
    if (domEl && eastEl === domEl) {
      lines.push(
        `Năng lượng trải bài nghiêng về nguyên tố ${domElVi} — đồng điệu trực tiếp với bản mệnh ${profile.eastern.nguHanh}, giúp bạn nắm bắt tình huống thuận tay và tự tin.`
      );
    } else if (
      (eastEl === 'water' && domEl === 'fire') ||
      (eastEl === 'fire' && domEl === 'water')
    ) {
      lines.push(
        `Mệnh ${profile.eastern.nguHanh} gặp trải bài vượng ${domElVi} tạo thế Thủy - Hỏa cọ xát: dễ nôn nóng hoặc giằng co giữa cảm xúc và hành động; cần chậm lại một nhịp trước khi chốt quyết định.`
      );
    } else if (domEl) {
      lines.push(
        `Trải bài nổi bật nguyên tố ${domElVi} bổ sung góc nhìn mới cho bản mệnh ${profile.eastern.nguHanh}, nhắc bạn tận dụng thêm tính chất ${domElVi} vào cách xử lý vấn đề.`
      );
    }
  }

  if (profile.zodiac) {
    lines.push(`Cung ${profile.zodiac.name} (nguyên tố ${profile.zodiac.elementVi}).`);
  }

  if (profile.lifePath) {
    lines.push(`Số chủ đạo ${profile.lifePath.number}: ${profile.lifePath.note}`);
  }

  if (profile.birthCard) {
    const drewBirthCard = drawnCards.some((c) => c.card?.id === profile.birthCard.id);
    lines.push(
      `Lá Tarot Bản Mệnh của bạn là ${profile.birthCard.nameVi} (${profile.birthCard.nameEn})${
        drewBirthCard ? ' — đặc biệt lá này vừa xuất hiện trực tiếp trong trải bài hôm nay, báo hiệu bài học cốt lõi của riêng bạn đang kích hoạt mạnh.' : '.'
      }`
    );
  }

  if (profile.birthTime) {
    lines.push(`Giờ sinh ${profile.birthTime.formatted} (Giờ ${profile.birthTime.chi} · ${profile.birthTime.range}): ${profile.birthTime.note}`);
  }

  return lines.join(' ');
}
