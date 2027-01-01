import { readFileSync } from 'node:fs';
import { MAJOR_ARCANA } from './majorArcana.js';
import { MINOR_ARCANA } from './minorArcana.js';

let RICH_MEANINGS = {};
try {
  const raw = readFileSync(new URL('./keepemberMeanings.json', import.meta.url), 'utf8');
  RICH_MEANINGS = JSON.parse(raw);
} catch {
  RICH_MEANINGS = {};
}

function cleanYesNoText(text = '') {
  const s = String(text || '').trim();
  if (!s) return '';
  return s
    .replace(/^(Có|Không|Trung tính|Có thể)\s+\1([.\s,]|$)/i, '$1$2')
    .replace(/^(Không)\s+(Chưa\.)/i, '$1 — $2')
    .trim();
}

export const ALL_CARDS = [...MAJOR_ARCANA, ...MINOR_ARCANA].map((card) => {
  const rich = RICH_MEANINGS[card.id] || null;
  if (!rich) {
    return {
      ...card,
      imageUrl: `/cards/${card.id}.jpg`
    };
  }

  const upAdvice = rich.advice?.up || card.upright.advice;
  const revAdvice = rich.advice?.rev || card.reversed.advice;

  return {
    ...card,
    astrology: rich.astrology || '',
    scene: rich.scene || '',
    generalEnergy: rich.generalEnergy || '',
    yesNo: {
      up: cleanYesNoText(rich.yesNo?.up),
      rev: cleanYesNoText(rich.yesNo?.rev)
    },
    combinations: Array.isArray(rich.combinations) ? rich.combinations : [],
    faqs: Array.isArray(rich.faqs) ? rich.faqs : [],
    keywordsUp: rich.keywordsUp?.length ? rich.keywordsUp : card.keywordsUp,
    keywordsRev: rich.keywordsRev?.length ? rich.keywordsRev : card.keywordsRev,
    upright: {
      ...card.upright,
      summary: rich.uprightSummary || card.upright.summary,
      love: rich.love?.up || card.upright.love,
      career: rich.career?.up || card.upright.career,
      finance: rich.finance?.up || card.upright.finance,
      health: rich.health?.up || '',
      advice: upAdvice
    },
    reversed: {
      ...card.reversed,
      summary: rich.reversedSummary || card.reversed.summary,
      love: rich.love?.rev || card.reversed.love || card.upright.love,
      career: rich.career?.rev || card.reversed.career || card.upright.career,
      finance: rich.finance?.rev || card.reversed.finance || card.upright.finance,
      health: rich.health?.rev || '',
      advice: revAdvice
    },
    imageUrl: `/cards/${card.id}.jpg`
  };
});

export const CARD_BY_ID = new Map(ALL_CARDS.map((card) => [card.id, card]));

export const TOPICS = [
  { id: 'general', label: 'Tổng quan', description: 'Bức tranh toàn cảnh và lời khuyên định hướng' },
  { id: 'love', label: 'Tình yêu', description: 'Trái tim, mối quan hệ và cảm xúc đôi bên' },
  { id: 'career', label: 'Công việc', description: 'Sự nghiệp, đồng nghiệp và hướng phát triển' },
  { id: 'finance', label: 'Tài chính', description: 'Tiền bạc, đầu tư, tích lũy và rủi ro' },
  { id: 'family', label: 'Gia đạo', description: 'Gia đình, tổ ấm và gắn kết người thân' },
  { id: 'business', label: 'Kinh doanh', description: 'Làm ăn, khách hàng, sản phẩm và cơ hội' },
  { id: 'partnership', label: 'Hợp tác', description: 'Đối tác, hợp đồng và phân chia quyền lợi' },
  { id: 'study', label: 'Học tập', description: 'Thi cử, nghiên cứu, kỹ năng và tri thức' },
  { id: 'health', label: 'Sức khỏe', description: 'Thân thể, nhịp sinh hoạt và cân bằng tinh thần' }
];

export const SPREADS = [
  {
    id: 'one-card',
    name: '1 Lá · Thông Điệp Trọng Tâm',
    count: 1,
    description: 'Gọn, đi thẳng trọng tâm cho thông điệp ngày mới hoặc một câu hỏi đơn.',
    positions: [
      { index: 0, role: 'core', title: 'Thông Điệp Trọng Tâm', prompt: 'Năng lượng chủ đạo và lời nhắn trực diện nhất ngay lúc này.' }
    ]
  },
  {
    id: 'yes-no',
    name: '1 Lá · Có Hay Không (Có Điều Kiện)',
    count: 1,
    description: 'Đưa ra xu hướng Có / Không / Chờ thêm kèm điều kiện cần lưu ý trước khi chốt.',
    positions: [
      { index: 0, role: 'verdict', title: 'Xu Hướng Quyết Định', prompt: 'Lá bài cân đo khả năng thuận lợi hay cản trở của câu hỏi.' }
    ]
  },
  {
    id: 'three-card',
    name: '3 Lá · Dòng Thời Gian',
    count: 3,
    description: 'Nhìn rõ mạch diễn biến từ nguyên nhân nền tảng đến hiện tại và xu hướng sắp tới.',
    positions: [
      { index: 0, role: 'past', title: 'Quá Khứ / Nền Tảng', prompt: 'Nguyên nhân, bối cảnh hoặc thói quen dẫn bạn tới tình huống hôm nay.' },
      { index: 1, role: 'present', title: 'Hiện Tại / Trọng Tâm', prompt: 'Điều đang diễn ra rõ nhất và nút thắt chính ngay lúc này.' },
      { index: 2, role: 'future', title: 'Tương Lai / Xu Hướng', prompt: 'Hướng mở ra sắp tới nếu bạn tiếp tục giữ quỹ đạo hiện tại.' }
    ]
  },
  {
    id: 'problem-solve',
    name: '3 Lá · Gỡ Một Vấn Đề',
    count: 3,
    description: 'Soi thẳng vào một khúc mắc cụ thể: bản chất, lực cản chính và cách tháo gỡ.',
    positions: [
      { index: 0, role: 'situation', title: 'Tình Huống Thực Tế', prompt: 'Bản chất thật sự của vấn đề bạn đang đối diện.' },
      { index: 1, role: 'obstacle', title: 'Trở Ngại / Nút Thắt', prompt: 'Điểm vướng lớn nhất khiến mọi thứ chưa thông suốt.' },
      { index: 2, role: 'advice', title: 'Hướng Tháo Gỡ', prompt: 'Cách hành xử khôn ngoan nhất để mở nút thắt.' }
    ]
  },
  {
    id: 'two-people',
    name: '5 Lá · Hai Người & Kết Nối',
    count: 5,
    description: 'Đọc tâm ý hai phía, sợi dây liên kết, thử thách ngầm và hướng đi chung.',
    positions: [
      { index: 0, role: 'self', title: '1. Tâm Thế Của Bạn', prompt: 'Cảm xúc, kỳ vọng và góc nhìn của bạn trong mối quan hệ.' },
      { index: 1, role: 'other', title: '2. Tâm Thế Người Ấy', prompt: 'Điều đối phương đang nghĩ, cảm nhận hoặc giấu kín.' },
      { index: 2, role: 'bridge', title: '3. Sợi Dây Kết Nối', prompt: 'Điểm chung hoặc lực hút giữ hai người cạnh nhau.' },
      { index: 3, role: 'obstacle', title: '4. Thử Thách Cần Vượt', prompt: 'Khoảng cách, hiểu lầm hoặc rào cản giữa hai phía.' },
      { index: 4, role: 'outcome', title: '5. Hướng Đi Sắp Tới', prompt: 'Chiều hướng tự nhiên của mối quan hệ thời gian tới.' }
    ]
  },
  {
    id: 'five-card',
    name: '5 Lá · Mục Tiêu & Chinh Phục',
    count: 5,
    description: 'Hoạch định con đường đạt mục tiêu: hiện trạng, thế mạnh, lực cản, bước đi và kết quả.',
    positions: [
      { index: 0, role: 'situation', title: '1. Hiện Trạng Ban Đầu', prompt: 'Điểm xuất phát và nguồn lực thật bạn đang có.' },
      { index: 1, role: 'strength', title: '2. Điểm Mạnh Hỗ Trợ', prompt: 'Lợi thế nội tại hoặc sự trợ giúp bạn có thể tận dụng.' },
      { index: 2, role: 'obstacle', title: '3. Lực Cản / Rủi Ro', prompt: 'Điều dễ kéo chậm tiến độ hoặc làm chệch kế hoạch.' },
      { index: 3, role: 'advice', title: '4. Bước Đi Quyết Định', prompt: 'Hành động cụ thể nên ưu tiên để xoay chuyển cục diện.' },
      { index: 4, role: 'outcome', title: '5. Kết Quả Tiềm Năng', prompt: 'Thành quả khả dĩ nếu bạn giữ đúng kỷ luật hành động.' }
    ]
  },
  {
    id: 'two-choices',
    name: '6 Lá · So Sánh Hai Lựa Chọn',
    count: 6,
    description: 'Đặt hai phương án A và B lên bàn cân để thấy rõ cái giá, lợi ích và kết cục từng hướng.',
    positions: [
      { index: 0, role: 'optionA', title: '1. Hướng A · Hiện Tại', prompt: 'Bức tranh nếu bạn chọn đi theo phương án A.' },
      { index: 1, role: 'outcomeA', title: '2. Hướng A · Kết Quả', prompt: 'Hệ quả và thành tựu khi theo phương án A.' },
      { index: 2, role: 'optionB', title: '3. Hướng B · Hiện Tại', prompt: 'Bức tranh nếu bạn chọn rẽ sang phương án B.' },
      { index: 3, role: 'outcomeB', title: '4. Hướng B · Kết Quả', prompt: 'Hệ quả và thành tựu khi theo phương án B.' },
      { index: 4, role: 'inner', title: '5. Nỗi Sợ / Mong Muốn Ẩn', prompt: 'Động lực thầm kín đang chi phối quyết định của bạn.' },
      { index: 5, role: 'advice', title: '6. Lời Khuyên Chọn Lựa', prompt: 'Nguyên tắc cốt lõi giúp bạn chọn không hối tiếc.' }
    ]
  },
  {
    id: 'horseshoe',
    name: '7 Lá · Móng Ngựa Toàn Cảnh',
    count: 7,
    description: 'Nhìn trọn chuỗi từ gốc rễ quá khứ, yếu tố ẩn, ngoại cảnh tới hành động và đích đến.',
    positions: [
      { index: 0, role: 'past', title: '1. Gốc Rễ Quá Khứ', prompt: 'Sự kiện nền tảng dẫn tới tình huống hiện tại.' },
      { index: 1, role: 'present', title: '2. Tình Thế Hiện Tại', prompt: 'Trạng thái thực tế ngay lúc này.' },
      { index: 2, role: 'hidden', title: '3. Yếu Tố Ẩn Giấu', prompt: 'Điều chưa lộ diện hoặc diễn biến ngầm sau hậu trường.' },
      { index: 3, role: 'obstacle', title: '4. Trở Ngại Chính', prompt: 'Thử thách cần kiên định vượt qua.' },
      { index: 4, role: 'environment', title: '5. Ảnh Hưởng Ngoại Cảnh', prompt: 'Tác động từ người xung quanh và môi trường.' },
      { index: 5, role: 'advice', title: '6. Hành Động Khuyến Nghị', prompt: 'Nước đi khôn ngoan nhất bạn nên làm.' },
      { index: 6, role: 'outcome', title: '7. Kết Cục Tổng Hợp', prompt: 'Bức tranh kết quả cuối chặng đường.' }
    ]
  },
  {
    id: 'celtic-cross',
    name: '10 Lá · Celtic Cross Cổ Điển',
    count: 10,
    description: 'Trải bài toàn diện bậc nhất cho những quyết định lớn cần soi chiếu cả nội tâm lẫn ngoại cảnh.',
    positions: [
      { index: 0, role: 'present', title: '1. Tâm Điểm Hiện Tại', prompt: 'Vị trí và năng lượng cốt lõi của bạn ngay bây giờ.' },
      { index: 1, role: 'obstacle', title: '2. Yếu Tố Giao Cắt', prompt: 'Điều đang thúc đẩy hoặc cản ngang tâm điểm.' },
      { index: 2, role: 'hidden', title: '3. Gốc Rễ Tiềm Thức', prompt: 'Nền tảng sâu xa, bài học hoặc động cơ ẩn.' },
      { index: 3, role: 'past', title: '4. Quá Khứ Vừa Qua', prompt: 'Sự kiện vừa đi qua vẫn còn ảnh hưởng.' },
      { index: 4, role: 'goal', title: '5. Khát Vọng / Mục Tiêu', prompt: 'Điều bạn đang hướng tới hoặc kết quả lý tưởng.' },
      { index: 5, role: 'nearFuture', title: '6. Tương Lai Gần', prompt: 'Diễn biến đầu tiên chuẩn bị xuất hiện.' },
      { index: 6, role: 'self', title: '7. Thái Độ Bản Thân', prompt: 'Cách bạn đang nhìn nhận vấn đề và nội lực cá nhân.' },
      { index: 7, role: 'environment', title: '8. Môi Trường Xung Quanh', prompt: 'Ảnh hưởng từ con người, hoàn cảnh bên ngoài.' },
      { index: 8, role: 'inner', title: '9. Hy Vọng & Nỗi Sợ', prompt: 'Điều bạn mong chờ nhất lẫn điều khiến bạn e ngại.' },
      { index: 9, role: 'outcome', title: '10. Tổng Kết Hành Trình', prompt: 'Kết cục tổng hợp của toàn bộ chu kỳ này.' }
    ]
  },
  {
    id: 'year-ahead',
    name: '13 Lá · Vòng Tròn 12 Tháng Tới',
    count: 13,
    description: 'Một lá chủ đề xuyên suốt cả năm kết hợp 12 lá đại diện cho từng tháng sắp tới.',
    positions: [
      { index: 0, role: 'core', title: 'Chủ Đề Cả Năm', prompt: 'Sợi chỉ đỏ xuyên suốt chu kỳ 12 tháng tới.' },
      { index: 1, role: 'month', title: 'Tháng 1', prompt: 'Nhịp khởi động chu kỳ đầu tiên.' },
      { index: 2, role: 'month', title: 'Tháng 2', prompt: 'Xu hướng và lưu ý tháng thứ 2.' },
      { index: 3, role: 'month', title: 'Tháng 3', prompt: 'Xu hướng và lưu ý tháng thứ 3.' },
      { index: 4, role: 'month', title: 'Tháng 4', prompt: 'Xu hướng và lưu ý tháng thứ 4.' },
      { index: 5, role: 'month', title: 'Tháng 5', prompt: 'Xu hướng và lưu ý tháng thứ 5.' },
      { index: 6, role: 'month', title: 'Tháng 6', prompt: 'Điểm xoay giữa chu kỳ.' },
      { index: 7, role: 'month', title: 'Tháng 7', prompt: 'Xu hướng và lưu ý tháng thứ 7.' },
      { index: 8, role: 'month', title: 'Tháng 8', prompt: 'Xu hướng và lưu ý tháng thứ 8.' },
      { index: 9, role: 'month', title: 'Tháng 9', prompt: 'Xu hướng và lưu ý tháng thứ 9.' },
      { index: 10, role: 'month', title: 'Tháng 10', prompt: 'Xu hướng và lưu ý tháng thứ 10.' },
      { index: 11, role: 'month', title: 'Tháng 11', prompt: 'Chặng gom kết quả cuối chu kỳ.' },
      { index: 12, role: 'month', title: 'Tháng 12', prompt: 'Tổng kết và khép lại vòng tròn 12 tháng.' }
    ]
  }
];

export const SPREAD_BY_ID = new Map(SPREADS.map((s) => [s.id, s]));
