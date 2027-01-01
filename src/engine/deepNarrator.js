// Bo sinh luan giai sau da tang (multi-layer narrative) cho 78 la bai & 10 kieu trai

const ELEMENT_CHARACTER = {
  fire: {
    name: 'Lửa',
    energy: 'nhiệt huyết, tốc độ quyết định, cái tôi chủ động và khát khao bứt phá',
    gift: 'dám khởi xướng và truyền lửa hành động',
    trap: 'nóng vội, phản ứng bốc đồng hoặc đốt cháy giai đoạn khi nền móng chưa vững'
  },
  water: {
    name: 'Nước',
    energy: 'chiều sâu cảm xúc, trực giác, sự gắn kết và những dòng chảy tâm lý ngầm',
    gift: 'thấu cảm tinh tế, chữa lành và đọc được ẩn ý sau lời nói',
    trap: 'suy diễn theo nỗi sợ, nhạy cảm quá mức hoặc níu giữ cảm xúc cũ'
  },
  air: {
    name: 'Khí',
    energy: 'lý trí phân tích, sự thật thẳng thắn, lời nói giao tiếp và các quyết định rạch ròi',
    gift: 'nhìn xuyên nhiễu loạn để gọi đúng bản chất vấn đề',
    trap: 'suy nghĩ quá nhiều dẫn đến tự trói, hoặc lời nói sắc bén gây tổn thương'
  },
  earth: {
    name: 'Đất',
    energy: 'thực tế hữu hình, tiền bạc, sức bền công việc, kỷ luật và giá trị lâu dài',
    gift: 'biến ý tưởng thành kết quả đo lường được và giữ nền an toàn',
    trap: 'bảo thủ ngại đổi mới, lo toan vật chất quá mức hoặc bám chặt vùng an toàn'
  }
};

const TOPIC_LENSES = {
  general: {
    label: 'Tổng quan',
    frame: 'bức tranh tổng thể cuộc sống và nhịp chuyển động hiện tại',
    watch: 'sự mất cân bằng giữa điều bạn muốn kiểm soát và diễn biến tự nhiên'
  },
  love: {
    label: 'Tình yêu',
    frame: 'nhịp cảm xúc, sự tin cậy, ranh giới và kỳ vọng giữa hai người',
    watch: 'xu hướng đoán ý nhau trong im lặng thay vì đối thoại chân thành'
  },
  career: {
    label: 'Công việc',
    frame: 'vị thế chuyên môn, mối quan hệ đồng nghiệp/cấp trên và bước tiến sự nghiệp',
    watch: 'việc dàn trải sức lực vào việc phụ mà bỏ lỡ đòn bẩy sự nghiệp chính'
  },
  finance: {
    label: 'Tài chính',
    frame: 'dòng tiền vào - ra, kỷ luật tích lũy, công nợ và mức độ an toàn vốn',
    watch: 'quyết định xuống tiền theo cảm xúc nhất thời hoặc thiếu phương án dự phòng'
  },
  family: {
    label: 'Gia đạo',
    frame: 'hòa khí trong nhà, trách nhiệm giữa các thế hệ và cảm giác bình an nơi tổ ấm',
    watch: 'áp lực im lặng gánh vác một mình hoặc sự khác biệt quan điểm chưa được nói ra'
  },
  business: {
    label: 'Kinh doanh',
    frame: 'nhu cầu khách hàng, sản phẩm cốt lõi, dòng tiền vận hành và thời điểm mở rộng',
    watch: 'mở rộng quy mô quá nhanh trước khi kiểm chứng biên lợi nhuận thật'
  },
  partnership: {
    label: 'Hợp tác',
    frame: 'mức độ đồng thuận mục tiêu, sự minh bạch quyền lợi và độ tin cậy của đối tác',
    watch: 'nể nang ban đầu dẫn đến thiếu cam kết bằng văn bản hoặc điều khoản rõ ràng'
  },
  study: {
    label: 'Học tập',
    frame: 'khả năng tiếp thu, phương pháp tự rèn luyện, tâm lý thi cử và định hướng chuyên sâu',
    watch: 'học dàn trải thiếu hệ thống hoặc tự gây áp lực thành tích thái quá'
  },
  health: {
    label: 'Sức khỏe',
    frame: 'mức năng lượng thể chất, chất lượng giấc ngủ, căng thẳng thần kinh và nhịp phục hồi',
    watch: 'cố chạy quá sức mà phớt lờ những tín hiệu mệt mỏi sớm của cơ thể'
  }
};

const ROLE_FRAMING = {
  core: 'Ở vị trí thông điệp trung tâm, lá bài đóng vai trò như tấm gương phản chiếu trực diện điều bạn cần nhìn nhận rõ nhất hôm nay.',
  verdict: 'Đặt tại vị trí chốt xu hướng Có/Không, lá bài cân đo mức độ thuận lợi của thời điểm và điều kiện đi kèm.',
  past: 'Nằm ở tầng quá khứ - nền tảng, lá bài chỉ ra chuỗi thói quen, lựa chọn hoặc sự kiện đã âm thầm định hình nên cục diện hiện tại.',
  present: 'Tại tâm điểm hiện tại, lá bài mô tả chính xác trạng thái năng lượng đang vận hành rõ rệt nhất quanh bạn ngay lúc này.',
  future: 'Ở vị trí xu hướng sắp tới, lá bài phác họa kịch bản tự nhiên sẽ mở ra nếu bạn giữ nguyên nhịp hành xử hiện tại.',
  situation: 'Ở vị trí tình huống thực tế, lá bài bóc tách lớp vỏ bề ngoài để phơi bày bản chất thật sự của câu chuyện.',
  obstacle: 'Khi rơi vào vị trí trở ngại / giao cắt, lá bài không phải bản án xấu mà chỉ đúng điểm nghẽn đang rút cạn năng lượng hoặc cản bước tiến của bạn.',
  advice: 'Ở vị trí lời khuyên hành động, lá bài chỉ ra thái độ và nước đi khôn ngoan nhất giúp bạn lật ngược thế chủ động.',
  strength: 'Nằm ở vị trí điểm mạnh hỗ trợ, lá bài nhắc bạn nhìn lại lợi thế sẵn có mà đôi khi chính bạn đang đánh giá thấp.',
  self: 'Ở vị trí tâm thế bản thân, lá bài phản ánh lăng kính nội tâm, kỳ vọng thầm kín và cách bạn đang tự định vị mình.',
  other: 'Ở vị trí đối phương, lá bài hé lộ động lực, nỗi bận tâm và cách người kia đang nhìn nhận kết nối này.',
  bridge: 'Tại điểm kết nối giữa hai phía, lá bài cho thấy chất keo gắn kết thật sự đang giữ hai người ở lại cùng một câu chuyện.',
  outcome: 'Tại vị trí kết quả tiềm năng, lá bài tổng hợp hệ quả tự nhiên khi các yếu tố trước đó gặp nhau.',
  optionA: 'Ở nhánh Hướng A, lá bài phác họa trạng thái thực tế và áp lực bạn sẽ gặp ngay khi bước vào lựa chọn đầu tiên.',
  outcomeA: 'Tại đích đến của Hướng A, lá bài cho thấy trái ngọt lẫn cái giá dài hạn nếu bạn đi trọn con đường này.',
  optionB: 'Ở nhánh Hướng B, lá bài mô tả nhịp điệu và thử thách đặc trưng của phương án thay thế.',
  outcomeB: 'Tại đích đến của Hướng B, lá bài hé lộ bức tranh kết quả nếu bạn quyết định rẽ sang hướng này.',
  hidden: 'Ở tầng yếu tố ẩn giấu, lá bài vén màn những động cơ ngầm, thông tin chưa công khai hoặc nỗi sợ vô thức đang chi phối cục diện.',
  environment: 'Ở vị trí môi trường ngoại cảnh, lá bài cho thấy sức ảnh hưởng từ gia đình, đồng nghiệp, thị trường hoặc hoàn cảnh khách quan.',
  goal: 'Ở vị trí khát vọng / mục tiêu, lá bài phản ánh chuẩn mực lý tưởng cao nhất mà bạn đang âm thầm hướng tới.',
  nearFuture: 'Tại mốc tương lai gần, lá bài báo hiệu tín hiệu hoặc cơ hội đầu tiên chuẩn bị gõ cửa trong vài tuần tới.',
  inner: 'Ở tầng hy vọng & nỗi sợ, lá bài chạm vào hai thái cực cảm xúc đang kéo bạn đi ngược chiều nhau bên trong.',
  month: 'Là lá đại diện cho một chặng tháng riêng biệt, lá bài đánh dấu chủ đề nổi bật, cơ hội cần nắm và điểm cần giữ nhịp trong giai đoạn này.'
};

function getTopicContextParagraph(card, reversed, topicId) {
  const o = reversed ? card.reversed : card.upright;
  const loveTxt = o.love || card.upright.love;
  const careerTxt = o.career || card.upright.career;
  const financeTxt = o.finance || card.upright.finance;
  const healthTxt = o.health || '';
  switch (topicId) {
    case 'love':
      return loveTxt;
    case 'career':
      return careerTxt;
    case 'finance':
      return financeTxt;
    case 'family':
      return `Áp dụng vào gia đạo: ${loveTxt} Đồng thời về mặt trách nhiệm thực tế trong nhà, ${o.advice.charAt(0).toLowerCase() + o.advice.slice(1)}`;
    case 'business':
      return `Trong kinh doanh & khách hàng: ${careerTxt} Xét về dòng tiền vận hành, ${financeTxt}`;
    case 'partnership':
      return `Ở góc độ hợp tác & đối tác: ${careerTxt} Lưu ý về niềm tin và sự đồng thuận đôi bên: ${loveTxt}`;
    case 'study':
      return `Đối với học tập & rèn kỹ năng: ${careerTxt} Điều cốt lõi giúp giữ nhịp tập trung là: ${o.advice}`;
    case 'health':
      return healthTxt
        ? `${healthTxt} Lời khuyên điều chỉnh: ${o.advice}`
        : `Soi chiếu vào sức khỏe & tinh thần: Trạng thái ${card.elementVi} (${reversed ? 'đang bị nghẽn hoặc quá tải' : 'đang lưu thông rõ nét'}) nhắc bạn chú ý tới nhịp sinh hoạt; ${o.advice}`;
    default:
      return `${careerTxt} Về đời sống tình cảm xung quanh, ${loveTxt.charAt(0).toLowerCase() + loveTxt.slice(1)}`;
  }
}

export function buildDeepCardNarrative(entry, topicId) {
  const { card, reversed, positionRole, positionTitle } = entry;
  const o = reversed ? card.reversed : card.upright;
  const elInfo = ELEMENT_CHARACTER[card.element] || ELEMENT_CHARACTER.air;
  const lens = TOPIC_LENSES[topicId] || TOPIC_LENSES.general;
  const roleDesc = ROLE_FRAMING[positionRole] || ROLE_FRAMING.core;
  const keywords = (reversed ? card.keywordsRev : card.keywordsUp).join(', ');

  const layer1 = `${card.nameVi} (${card.nameEn}) mang khí chất của nguyên mẫu "${card.archetype}" thuộc nguyên tố ${elInfo.name} (${elInfo.energy}). ${
    card.arcana === 'major'
      ? 'Vì đây là lá Ẩn Chính (Major Arcana), thông điệp không chỉ dừng ở một sự việc nhỏ trong ngày mà chạm tới bước ngoặt nhận thức hoặc bài học trưởng thành mang tính bước chuyển.'
      : `Là lá Ẩn Phụ thuộc bộ ${card.suitVi}, lá bài phản ánh trực tiếp những hành xử, quyết định và biến chuyển cụ thể hoàn toàn nằm trong tầm tay điều chỉnh của bạn.`
  }`;

  const layer2 = `${roleDesc} Khi ở chiều ${reversed ? 'Ngược' : 'Xuôi'} với các từ khóa [${keywords}], ${o.summary}`;

  const topicParagraph = getTopicContextParagraph(card, reversed, topicId);
  const layer3 = `Xét theo chủ đề ${lens.label} (${lens.frame}): ${topicParagraph}`;

  const shadowNote = reversed
    ? `Điểm cảnh giác khi lá lật Ngược: Năng lượng ${elInfo.name} đang có dấu hiệu ${elInfo.trap}, khiến bạn dễ rơi vào ${lens.watch}.`
    : `Điểm tận dụng khi lá đứng Xuôi: Thế mạnh tự nhiên của lá này là ${elInfo.gift} — miễn là bạn không để ${lens.watch} làm loãng trọng tâm.`;

  const layer4 = `${shadowNote} Gợi ý thực hành tại vị trí "${positionTitle}": ${o.advice}`;

  return [layer1, layer2, layer3, layer4].join('\n\n');
}

export function computeYesNoVerdict(entry) {
  const { card, reversed } = entry;
  const richYesNo = reversed ? card.yesNo?.rev : card.yesNo?.up;
  if (richYesNo) {
    const low = richYesNo.toLowerCase();
    const verdict = low.startsWith('có thể')
      ? 'CÓ THỂ — TÙY ĐIỀU KIỆN'
      : low.startsWith('có')
        ? 'CÓ — THUẬN LỢI'
        : low.startsWith('không')
          ? 'KHÔNG / CHƯA NÊN'
          : 'TRUNG TÍNH — CẦN CÂN NHẮC';
    return { verdict, detail: richYesNo };
  }

  // Fallback baseline if card lacks yesNo text
  const brightIds = new Set([
    'major-1', 'major-3', 'major-6', 'major-7', 'major-8', 'major-10', 'major-14', 'major-17', 'major-19', 'major-21',
    'wands-1', 'wands-3', 'wands-4', 'wands-6', 'wands-8', 'cups-1', 'cups-2', 'cups-3', 'cups-6', 'cups-9', 'cups-10',
    'swords-1', 'swords-6', 'pentacles-1', 'pentacles-3', 'pentacles-6', 'pentacles-8', 'pentacles-9', 'pentacles-10'
  ]);
  const cautionIds = new Set([
    'major-12', 'major-15', 'major-16', 'major-18',
    'wands-5', 'wands-10', 'cups-4', 'cups-5', 'cups-7', 'swords-2', 'swords-3', 'swords-5', 'swords-7', 'swords-8', 'swords-9', 'swords-10', 'pentacles-5'
  ]);

  let verdict = 'CÂN NHẮC CÓ ĐIỀU KIỆN';
  let detail = '';

  if (brightIds.has(card.id) && !reversed) {
    verdict = 'CÓ — THUẬN LỢI';
    detail = `${card.nameVi} đứng Xuôi nghiêng mạnh về câu trả lời CÓ. Thời cơ và nội lực đang ủng hộ, miễn là bạn triển khai dứt khoát theo lời khuyên: ${card.upright.advice}`;
  } else if (brightIds.has(card.id) && reversed) {
    verdict = 'CÓ NHƯNG CHƯA CHÍN MUỒI';
    detail = `Bản chất cơ hội của ${card.nameVi} là tích cực, nhưng chiều Ngược báo hiệu thời điểm chưa thật sự tròn trịa hoặc còn vướng một khâu chuẩn bị. Hãy gỡ nút thắt trước khi chốt hẳn.`;
  } else if (cautionIds.has(card.id) && !reversed) {
    verdict = 'CHƯA NÊN / NGHIÊNG VỀ KHÔNG';
    detail = `${card.nameVi} (Xuôi) phát tín hiệu cảnh báo lực cản hoặc cái giá quá cao ở thời điểm hiện tại. Tạm hoãn hoặc đổi phương án sẽ an toàn hơn cố ép.`;
  } else if (cautionIds.has(card.id) && reversed) {
    verdict = 'KHÔNG — CẦN DỪNG LẠI ĐIỀU CHỈNH';
    detail = `${card.nameVi} (Ngược) cho thấy rủi ro còn nằm ở chỗ thiếu dữ kiện hoặc áp lực tâm lý chưa thông. Chưa nên bấm nút ngay lúc này.`;
  } else {
    verdict = reversed ? 'CHỜ THÊM DỮ KIỆN (NGHIÊNG VỀ TẠM HOÃN)' : 'CÓ — CẦN GIỮ KỶ LUẬT';
    detail = `${card.nameVi} mang tính trung tính phụ thuộc vào cách bạn thực thi. Kết quả nghiêng về thành công nếu bạn kiểm soát tốt yếu tố ${card.elementVi} và làm đúng từng bước.`;
  }

  return { verdict, detail };
}

export function buildSpecialSpreadSection(spreadId, resolved, topicId) {
  if (spreadId === 'yes-no' && resolved.length === 1) {
    const yn = computeYesNoVerdict(resolved[0]);
    return {
      title: `Kết luận Có / Không: ${yn.verdict}`,
      body: yn.detail
    };
  }

  if (spreadId === 'two-choices' && resolved.length === 6) {
    const [a1, a2, b1, b2, inner, advice] = resolved;
    const score = (c) => (c.reversed ? 0 : 2) + (c.card.arcana === 'major' ? 1 : 0);
    const scoreA = score(a1) + score(a2);
    const scoreB = score(b1) + score(b2);
    const lean = scoreA > scoreB
      ? 'Xét về độ thông suốt năng lượng, Hướng A đang mở sáng và ít lực cản hơn.'
      : scoreB > scoreA
        ? 'Xét về độ thông suốt năng lượng, Hướng B đang có độ mở và đà phát triển tốt hơn.'
        : 'Cả Hướng A và Hướng B đều ngang sức — quyết định cuối nằm ở giá trị bạn ưu tiên hơn (an toàn hay bứt phá).';

    return {
      title: 'So sánh trực tiếp Hướng A vs Hướng B',
      body: [
        `• Hướng A (${a1.card.nameVi} ${a1.orientationLabel} → ${a2.card.nameVi} ${a2.orientationLabel}): Mở đầu bằng "${a1.keywords.slice(0, 2).join(', ')}" và dẫn tới kết quả mang màu sắc "${a2.keywords.slice(0, 2).join(', ')}".`,
        `• Hướng B (${b1.card.nameVi} ${b1.orientationLabel} → ${b2.card.nameVi} ${b2.orientationLabel}): Mở đầu bằng "${b1.keywords.slice(0, 2).join(', ')}" và dẫn tới kết quả "${b2.keywords.slice(0, 2).join(', ')}".`,
        `• Động lực ẩn (${inner.card.nameVi}) & Lời khuyên chốt (${advice.card.nameVi}): ${lean} ${advice.advice}`
      ].join('\n')
    };
  }

  if (spreadId === 'year-ahead' && resolved.length === 13) {
    const theme = resolved[0];
    const q1 = resolved.slice(1, 4).map((c) => `${c.positionTitle}: ${c.card.nameVi} (${c.orientationLabel})`).join(' · ');
    const q2 = resolved.slice(4, 7).map((c) => `${c.positionTitle}: ${c.card.nameVi} (${c.orientationLabel})`).join(' · ');
    const q3 = resolved.slice(7, 10).map((c) => `${c.positionTitle}: ${c.card.nameVi} (${c.orientationLabel})`).join(' · ');
    const q4 = resolved.slice(10, 13).map((c) => `${c.positionTitle}: ${c.card.nameVi} (${c.orientationLabel})`).join(' · ');
    return {
      title: `Nhịp 4 Quý trong 12 tháng tới (Chủ đề năm: ${theme.card.nameVi})`,
      body: [
        `• Quý I (Khởi động): ${q1}`,
        `• Quý II (Tăng tốc & điều chỉnh): ${q2}`,
        `• Quý III (Chuyển giao & thử lửa): ${q3}`,
        `• Quý IV (Thu hoạch & khép vòng): ${q4}`
      ].join('\n')
    };
  }

  if (spreadId === 'two-people' && resolved.length === 5) {
    const [self, other, bridge, obstacle, outcome] = resolved;
    return {
      title: 'Tổng hợp động lực giữa Hai Người',
      body: `Bạn bước vào với tâm thế ${self.card.nameVi} (${self.orientationLabel}), còn phía đối phương mang năng lượng ${other.card.nameVi} (${other.orientationLabel}). Điểm gắn kết nằm ở ${bridge.card.nameVi}, trong khi nút thắt cần cùng tháo là ${obstacle.card.nameVi}. Nếu cả hai giữ được sự lắng nghe thẳng thắn, quỹ đạo tự nhiên sẽ tiến về ${outcome.card.nameVi} (${outcome.orientationLabel}).`
    };
  }

  void topicId;
  return null;
}

export function buildDeepSynthesis({
  question,
  topicLabel,
  spreadName,
  resolved,
  elementAnalysis,
  patterns,
  profileAnalysis,
  specialSection
}) {
  const first = resolved[0];
  const last = resolved[resolved.length - 1];
  const mid = resolved[Math.floor(resolved.length / 2)];
  const lens = TOPIC_LENSES[Object.keys(TOPIC_LENSES).find((k) => TOPIC_LENSES[k].label === topicLabel)] || TOPIC_LENSES.general;

  const qPrefix = question
    ? `Đối với câu hỏi "${question}" thuộc khía cạnh ${topicLabel}`
    : `Trong phiên trải ${spreadName} thuộc khía cạnh ${topicLabel}`;

  const p1 = resolved.length === 1
    ? `${qPrefix}, lá ${first.card.nameVi} (${first.orientationLabel}) đứng một mình làm điểm neo duy nhất — thông điệp cô đọng vào đúng ${first.keywords.slice(0, 3).join(', ')}. ${(first.reversed ? first.card.reversed.summary : first.card.upright.summary)}`
    : `${qPrefix}, mạch câu chuyện mở ra từ ${first.card.nameVi} (${first.orientationLabel}) — mang dấu ấn "${first.keywords.slice(0, 2).join(', ')}" — đi qua điểm xoay ở ${mid.positionTitle} (${mid.card.nameVi} ${mid.orientationLabel}) và hội tụ về đích tại ${last.positionTitle} với ${last.card.nameVi} (${last.orientationLabel}). Điều này cho thấy câu chuyện đang dịch chuyển từ trạng thái "${first.keywords[0]}" sang bài toán "${last.keywords[0]}", xoay quanh ${lens.frame}.`;

  // Phan tich tuong tac nguyen to giua cac la
  const counts = elementAnalysis.counts;
  const pairs = [];
  if (counts.fire > 0 && counts.water > 0) {
    pairs.push('Trải bài có cả Lửa và Nước cùng xuất hiện: một bên thôi thúc hành động nhanh, bên kia lại do dự vì cảm xúc hoặc ký ức — cần tách bạch cảm tính khỏi quyết định thực tế.');
  }
  if (counts.air > 0 && counts.earth > 0) {
    pairs.push('Sự kết hợp giữa Khí và Đất cho thấy tư duy chiến lược đang tìm cách bám rễ vào kế hoạch tiền bạc/công việc cụ thể; ý tưởng chỉ có giá trị khi đi kèm con số đo lường được.');
  }
  if (counts.fire > 0 && counts.air > 0 && counts.earth === 0) {
    pairs.push('Lửa và Khí bốc lên mạnh nhưng thiếu Đất: nhiều ý tưởng và nhiệt huyết, song cần chú ý khâu thực thi chi tiết kẻo "đầu voi đuôi chuột".');
  }
  if (counts.water > 0 && counts.earth > 0 && counts.fire === 0) {
    pairs.push('Nước và Đất tạo nhịp êm, bền nhưng thiếu Lửa thúc đẩy: dễ chần chừ trong vùng an toàn quá lâu; cần tự tạo một cú hích hành động nhỏ.');
  }

  const p2 = [elementAnalysis.summary, ...pairs, ...patterns].filter(Boolean).join(' ');

  const drawnIds = new Set(resolved.map((r) => r.card.id));
  const comboNotes = [];
  for (const r of resolved) {
    for (const comb of r.card.combinations || []) {
      if (comb.cardId && comb.cardId !== r.card.id && drawnIds.has(comb.cardId) && comb.note) {
        const key = [r.card.id, comb.cardId].sort().join(':');
        if (!comboNotes.some((c) => c.key === key)) {
          comboNotes.push({ key, text: `${r.card.nameVi} × ${comb.cardName}: ${comb.note}` });
        }
      }
    }
  }
  const pCombos = comboNotes.length
    ? `Cộng hưởng cặp lá xuất hiện cùng lúc: ${comboNotes.slice(0, 3).map((c) => c.text).join(' ')}`
    : '';

  const reversedList = resolved.filter((r) => r.reversed);
  const blindspotCard = reversedList[0] || mid;
  const blindspotEl = ELEMENT_CHARACTER[blindspotCard.card.element] || ELEMENT_CHARACTER.air;
  const pBridge = resolved.length >= 3
    ? `Điểm chuyển hóa then chốt: Từ nền tảng ${first.card.nameVi} (${first.card.archetype}), nút xoay nằm ở ${mid.positionTitle} với ${mid.card.nameVi} (${mid.orientationLabel}) — đòi hỏi bạn giữ vững ${
        (ELEMENT_CHARACTER[mid.card.element] || ELEMENT_CHARACTER.air).gift
      } thay vì sa vào ${blindspotEl.trap} như cảnh báo của ${blindspotCard.card.nameVi}. Trong bối cảnh ${lens.label}, hãy đặc biệt đề phòng ${lens.watch} để hướng tới kết quả ${last.card.nameVi} một cách chủ động.`
    : `Điểm nhấn thực tế trong khía cạnh ${lens.label}: Tập trung phát huy ${(ELEMENT_CHARACTER[first.card.element] || ELEMENT_CHARACTER.air).gift} và tránh ${lens.watch}.`;

  const p3 = profileAnalysis ? `Đối chiếu hồ sơ bản mệnh: ${profileAnalysis}` : '';

  return [p1, p2, pCombos, pBridge, p3].filter(Boolean).join('\n\n');
}

export function buildThreeHorizonActionPlan(resolved) {
  const first = resolved[0];
  const mid = resolved[Math.floor(resolved.length / 2)];
  const last = resolved[resolved.length - 1];
  const reversedCards = resolved.filter((r) => r.reversed);
  const avoidTarget = reversedCards[0] || mid;
  const avoidEl = ELEMENT_CHARACTER[avoidTarget.card.element] || ELEMENT_CHARACTER.air;

  return [
    `Trong 48 giờ tới (Từ lá mở đầu ${first.card.nameVi}): ${first.advice}`,
    `Trong 2–4 tuần tới (Hướng về đích ${last.card.nameVi}): ${last.advice}`,
    `Điều cần tránh (Cảnh báo từ ${avoidTarget.card.nameVi} ${avoidTarget.orientationLabel}): Tránh rơi vào trạng thái ${avoidEl.trap}; kiểm chứng thông tin thực tế trước khi đưa ra cam kết lớn.`
  ];
}
