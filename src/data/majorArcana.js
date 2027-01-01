// 22 la An Chinh (Major Arcana) chuan Rider-Waite
export const MAJOR_ARCANA = [
  {
    id: 'major-0',
    number: 0,
    roman: '0',
    nameEn: 'The Fool',
    nameVi: 'Kẻ Khờ',
    arcana: 'major',
    suit: 'major',
    element: 'air',
    elementVi: 'Khí',
    archetype: 'Khởi đầu thuần khiết & Bước nhảy niềm tin',
    keywordsUp: ['khởi đầu mới', 'tự do', 'ngây thơ', 'phiêu lưu', 'tiềm năng vô hạn'],
    keywordsRev: ['liều lĩnh', 'thiếu kế hoạch', 'sợ hãi bước đi', 'ngây ngô', 'trì hoãn'],
    upright: {
      summary: 'Một chương mới đang mở ra trước mắt với trang giấy hoàn toàn trắng. Lá bài khuyến khích bạn bước ra khỏi vùng an toàn với tâm thế cởi mở, không bị gánh nặng quá khứ kìm chân.',
      love: 'Tình cảm chớm nở đầy hứng khởi, tự nhiên và không ràng buộc. Nếu đang độc thân, hãy mở lòng đón một kết nối bất ngờ.',
      career: 'Thời điểm thuận lợi để thử sức ở lĩnh vực mới, khởi nghiệp hoặc nhận dự án chưa từng làm. Đừng đợi hoàn hảo mới bắt đầu.',
      finance: 'Có cơ hội chi tiêu cho trải nghiệm hoặc học hỏi mới; cần giữ một khoản dự phòng thay vì dốc hết vốn theo cảm hứng.',
      advice: 'Hãy tin vào trực giác và bước đi bước đầu tiên, nhưng vẫn nhìn kỹ mặt đất dưới chân.'
    },
    reversed: {
      summary: 'Sự bốc đồng hoặc nỗi sợ vô hình đang khiến bạn đứng chững lại trước ngưỡng cửa thay đổi. Có thể bạn đang bỏ qua những cảnh báo thực tế rõ ràng.',
      love: 'Dễ rơi vào mối quan hệ thiếu cam kết, hoặc vì sợ tổn thương mà không dám mở lòng.',
      career: 'Thiếu chuẩn bị kỹ lưỡng dẫn đến sai sót sơ đẳng, hoặc chần chừ quá lâu khiến cơ hội trôi qua.',
      finance: 'Cẩn trọng với các quyết định đầu tư theo phong trào và chi tiêu thiếu kiểm soát.',
      advice: 'Kiểm tra lại kế hoạch và các rủi ro thực tế trước khi đưa ra cam kết lớn.'
    }
  },
  {
    id: 'major-1',
    number: 1,
    roman: 'I',
    nameEn: 'The Magician',
    nameVi: 'Nhà Ảo Thuật',
    arcana: 'major',
    suit: 'major',
    element: 'air',
    elementVi: 'Khí',
    archetype: 'Ý chí chủ động & Hiện thực hóa nguồn lực',
    keywordsUp: ['ý chí', 'kỹ năng', 'tập trung', 'hành động', 'hiện thực hóa'],
    keywordsRev: ['thao túng', 'tự nghi ngờ', 'phân tán năng lượng', 'ảo tưởng', 'lời nói suông'],
    upright: {
      summary: 'Bạn đã có đủ công cụ, kiến thức và nguồn lực trong tay để biến ý tưởng thành kết quả cụ thể. Điều còn thiếu duy nhất là sự tập trung và hành động dứt khoát.',
      love: 'Sức hút cá nhân mạnh mẽ và giao tiếp khéo léo. Hãy chủ động bày tỏ thay vì chờ đối phương đoán ý.',
      career: 'Giai đoạn tỏa sáng năng lực chuyên môn, đàm phán thuận lợi, dễ thuyết phục đối tác hoặc cấp trên.',
      finance: 'Khả năng xoay xở và tạo ra dòng tiền từ kỹ năng riêng rất tốt; thời điểm tốt để thương lượng thu nhập.',
      advice: 'Tập trung toàn lực vào một mục tiêu ưu tiên và bắt tay thực thi ngay hôm nay.'
    },
    reversed: {
      summary: 'Năng lượng đang bị phân tán hoặc có dấu hiệu thiếu trung thực trong giao tiếp. Cũng có thể bạn đang tự hạ thấp năng lực vốn có của mình.',
      love: 'Cẩn thận lời hứa hẹn thiếu thực chất hoặc trò chơi tâm lý giữa hai người.',
      career: 'Ý tưởng hay nhưng thiếu kỷ luật triển khai; coi chừng đồng nghiệp hoặc đối tác đánh bóng tên tuổi quá mức.',
      finance: 'Tránh các lời mời gọi lợi nhuận cao bất thường; đọc kỹ điều khoản trước khi ký.',
      advice: 'Rà soát lại động cơ thật sự và giữ sự minh bạch tuyệt đối trong từng hành động.'
    }
  },
  {
    id: 'major-2',
    number: 2,
    roman: 'II',
    nameEn: 'The High Priestess',
    nameVi: 'Nữ Tư Tế',
    arcana: 'major',
    suit: 'major',
    element: 'water',
    elementVi: 'Nước',
    archetype: 'Trực giác sâu sắc & Tri thức ẩn giấu',
    keywordsUp: ['trực giác', 'bí mật', 'tĩnh lặng', 'nội tâm', 'chờ đợi đúng lúc'],
    keywordsRev: ['bỏ qua trực giác', 'tin đồn', 'bề mặt', 'bí mật bị lộ', 'bất an'],
    upright: {
      summary: 'Chưa phải lúc hành động ồn ào. Câu trả lời nằm sau bức màn im lặng và tiếng nói bên trong bạn; những dữ kiện quan trọng vẫn chưa lộ diện hết.',
      love: 'Kết nối mang tính tâm giao, cảm nhận qua ánh nhìn nhiều hơn lời nói. Đừng vội ép câu trả lời rõ ràng ngay lập tức.',
      career: 'Quan sát kỹ môi trường xung quanh trước khi phát biểu. Có thông tin hậu trường chưa được công khai.',
      finance: 'Giữ kín kế hoạch tài chính cá nhân, không nên chia sẻ dự định đầu tư với quá nhiều người.',
      advice: 'Lùi lại một bước, lắng nghe trực giác và chờ bức tranh toàn cảnh sáng tỏ hơn.'
    },
    reversed: {
      summary: 'Bạn đang phớt lờ cảm giác mách bảo của bản thân để chạy theo tiếng ồn bên ngoài, hoặc một bí mật khó chịu sắp bị phơi bày.',
      love: 'Sự che giấu hoặc hiểu lầm âm ỉ khiến khoảng cách tăng lên; cần nói thật với chính cảm xúc của mình.',
      career: 'Thiếu thông tin cốt lõi nhưng vẫn vội vàng quyết định; cẩn thận chuyện thị phi nơi công sở.',
      finance: 'Chú ý các khoản phí ẩn hoặc thông tin tài chính chưa minh bạch.',
      advice: 'Tạm dừng tìm kiếm lời khuyên từ quá nhiều phía và kiểm chứng lại sự thật.'
    }
  },
  {
    id: 'major-3',
    number: 3,
    roman: 'III',
    nameEn: 'The Empress',
    nameVi: 'Nữ Hoàng',
    arcana: 'major',
    suit: 'major',
    element: 'earth',
    elementVi: 'Đất',
    archetype: 'Sinh sôi, Nuôi dưỡng & Sự trù phú',
    keywordsUp: ['trù phú', 'sáng tạo', 'nuôi dưỡng', 'vẻ đẹp', 'tình thương'],
    keywordsRev: ['cạn kiệt', 'bỏ bê bản thân', 'kiểm soát quá mức', 'trì trệ sáng tạo', 'lệ thuộc'],
    upright: {
      summary: 'Nguồn năng lượng ấm áp, sáng tạo và thịnh vượng đang bao bọc lấy bạn. Mọi hạt giống bạn chăm chút bằng sự kiên nhẫn đều có cơ hội đơm hoa kết trái.',
      love: 'Mối quan hệ tràn đầy sự quan tâm, ấm áp và gắn kết sâu sắc; rất thuận lợi cho gia đình và sự chăm sóc nhau.',
      career: 'Ý tưởng sáng tạo tuôn chảy, môi trường làm việc hài hòa, dự án tăng trưởng tự nhiên và bền vững.',
      finance: 'Dòng tiền ổn định, có lộc về tài sản, thưởng hoặc thành quả từ việc đầu tư dài hạn.',
      advice: 'Hãy chăm sóc bản thân tốt hơn và nuôi dưỡng những điều mang lại giá trị lâu dài.'
    },
    reversed: {
      summary: 'Bạn đang cho đi quá nhiều mà quên nạp lại năng lượng cho chính mình, hoặc đang cố kiểm soát người khác dưới danh nghĩa quan tâm.',
      love: 'Cảm giác ngột ngạt vì kỳ vọng hoặc sự phụ thuộc cảm xúc; cần trả lại không gian riêng cho cả hai.',
      career: 'Bí ý tưởng, quá tải công việc chăm lo cho người khác mà bỏ dở phần việc cốt lõi của mình.',
      finance: 'Chi tiêu theo cảm xúc để tự an ủi khiến ngân sách bị hao hụt.',
      advice: 'Đặt ranh giới lành mạnh và ưu tiên phục hồi thể chất lẫn tinh thần.'
    }
  },
  {
    id: 'major-4',
    number: 4,
    roman: 'IV',
    nameEn: 'The Emperor',
    nameVi: 'Hoàng Đế',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Cấu trúc, Kỷ luật & Quyền uy vững chắc',
    keywordsUp: ['kỷ luật', 'cấu trúc', 'lãnh đạo', 'ổn định', 'bảo vệ'],
    keywordsRev: ['độc đoán', 'cứng nhắc', 'thiếu kỷ luật', 'tranh quyền', 'bảo thủ'],
    upright: {
      summary: 'Tình huống đòi hỏi lý trí sắc bén, kỷ luật thép và một bộ khung quy tắc rõ ràng. Khi bạn thiết lập được trật tự, mọi thứ sẽ đi vào quỹ đạo an toàn.',
      love: 'Mối quan hệ đề cao sự tin cậy, trách nhiệm và bảo vệ. Tuy nhiên cần chú ý đừng quá khô khan khi thể hiện tình cảm.',
      career: 'Cơ hội nắm vai trò dẫn dắt, thiết lập quy trình hoặc nhận được sự nâng đỡ từ người có thẩm quyền.',
      finance: 'Quản trị ngân sách chặt chẽ, ưu tiên tích lũy và tài sản an toàn thay vì mạo hiểm.',
      advice: 'Xây dựng kế hoạch từng bước rõ ràng và giữ vững nguyên tắc bạn đã đề ra.'
    },
    reversed: {
      summary: 'Sự cứng nhắc, áp đặt hoặc ngược lại là thiếu hẳn tính kỷ luật đang gây ra xung đột. Đừng nhầm lẫn giữa kiểm soát và lãnh đạo.',
      love: 'Cái tôi quá lớn hoặc áp lực kiểm soát khiến đối phương mệt mỏi.',
      career: 'Mâu thuẫn với cấp trên, quy trình rườm rà hoặc thiếu quyết đoán khi cần đứng mũi chịu sào.',
      finance: 'Kế hoạch tài chính lỏng lẻo hoặc cố chấp giữ một phương án thua lỗ.',
      advice: 'Học cách linh hoạt lắng nghe và phân chia trách nhiệm thay vì ôm đồm hoặc áp đặt.'
    }
  },
  {
    id: 'major-5',
    number: 5,
    roman: 'V',
    nameEn: 'The Hierophant',
    nameVi: 'Giáo Hoàng',
    arcana: 'major',
    suit: 'major',
    element: 'earth',
    elementVi: 'Đất',
    archetype: 'Truyền thống, Chuẩn mực & Người dẫn đường',
    keywordsUp: ['truyền thống', 'học hỏi', 'cố vấn', 'cam kết', 'giá trị cốt lõi'],
    keywordsRev: ['phá vỡ khuôn mẫu', 'giáo điều', 'nổi loạn', 'lời khuyên sai', 'hoài nghi'],
    upright: {
      summary: 'Hãy tôn trọng quy trình bài bản, giá trị đạo đức và tìm đến người thầy hoặc chuyên gia có kinh nghiệm. Con đường chính thống sẽ giúp bạn đi xa và ít rủi ro.',
      love: 'Xu hướng hướng tới mối quan hệ nghiêm túc, có cam kết rõ ràng hoặc được gia đình hai bên ủng hộ.',
      career: 'Phù hợp với việc học nâng cao, lấy chứng chỉ, làm việc trong tổ chức quy củ hoặc tìm mentor hướng dẫn.',
      finance: 'Đi theo kênh đầu tư chính thống, minh bạch pháp lý và tích lũy bền bỉ.',
      advice: 'Tìm lời khuyên từ người đi trước đáng tin cậy và tôn trọng cam kết của chính mình.'
    },
    reversed: {
      summary: 'Những khuôn mẫu cũ kỹ không còn phù hợp nữa. Bạn cần tự tư duy độc lập thay vì làm theo thói quen hay áp lực đám đông.',
      love: 'Khác biệt về quan điểm sống, văn hóa hoặc không muốn đi theo lộ trình truyền thống.',
      career: 'Đã đến lúc thử phương pháp làm việc mới, thoát khỏi lối mòn hành chính rập khuôn.',
      finance: 'Không nên mù quáng nghe theo "chuyên gia" tự phong mà không tự kiểm chứng.',
      advice: 'Giữ lại giá trị cốt lõi thật sự có ích và mạnh dạn bỏ qua hình thức sáo rỗng.'
    }
  },
  {
    id: 'major-6',
    number: 6,
    roman: 'VI',
    nameEn: 'The Lovers',
    nameVi: 'Đôi Tình Nhân',
    arcana: 'major',
    suit: 'major',
    element: 'air',
    elementVi: 'Khí',
    archetype: 'Sự hòa hợp & Lựa chọn từ trái tim',
    keywordsUp: ['tình yêu', 'hòa hợp', 'lựa chọn', 'đồng điệu', 'cam kết'],
    keywordsRev: ['mất cân bằng', 'do dự', 'bất đồng giá trị', 'cám dỗ', 'rạn nứt'],
    upright: {
      summary: 'Một sự kết nối sâu sắc hoặc một ngã rẽ quan trọng đòi hỏi bạn phải chọn điều phù hợp với giá trị sống thật của mình, không phải chọn cho có.',
      love: 'Sự thu hút mạnh mẽ cả về cảm xúc lẫn tinh thần, hai người hiểu và chọn đồng hành cùng nhau.',
      career: 'Hợp tác ăn ý với cộng sự, hoặc đứng trước hai lựa chọn nghề nghiệp cần cân nhắc bằng cả tâm huyết.',
      finance: 'Hợp tác tài chính minh bạch và đôi bên cùng có lợi; cân nhắc kỹ khi chọn phương án chi tiêu lớn.',
      advice: 'Chọn con đường khiến bạn tự hào và bình yên với lương tâm của mình.'
    },
    reversed: {
      summary: 'Sự giằng co nội tâm hoặc lệch pha về giá trị đang tạo ra khoảng cách. Tránh quyết định vội vàng chỉ để né tránh cảm giác khó xử.',
      love: 'Hiểu lầm, thiếu đồng thuận về định hướng tương lai hoặc có yếu tố thứ ba gây phân tâm.',
      career: 'Bất đồng với đối tác hoặc làm công việc đi ngược lại đam mê khiến động lực suy giảm.',
      finance: 'Tránh hùn hạp vốn khi chưa thống nhất rõ quyền lợi và trách nhiệm.',
      advice: 'Đối thoại thẳng thắn để xác định hai bên có thật sự nhìn về một hướng hay không.'
    }
  },
  {
    id: 'major-7',
    number: 7,
    roman: 'VII',
    nameEn: 'The Chariot',
    nameVi: 'Cỗ Xe Chiến Thắng',
    arcana: 'major',
    suit: 'major',
    element: 'water',
    elementVi: 'Nước',
    archetype: 'Quyết tâm vượt chướng ngại & Bứt tốc',
    keywordsUp: ['chiến thắng', 'quyết tâm', 'tiến lên', 'kiểm soát', 'bứt phá'],
    keywordsRev: ['mất lái', 'nóng vội', 'bế tắc', 'thiếu định hướng', 'kiệt sức'],
    upright: {
      summary: 'Thành công đến từ bản lĩnh giữ vững tay lái giữa hai luồng lực đối lập. Hãy tiến thẳng về phía trước với sự tập trung cao độ.',
      love: 'Mối quan hệ tiến triển nhanh khi cả hai biết vượt qua cái tôi để cùng hướng về mục tiêu chung.',
      career: 'Đột phá mạnh mẽ, hoàn thành mục tiêu khó, có thể liên quan đến đi công tác hoặc chuyển đổi vị trí cao hơn.',
      finance: 'Vượt qua giai đoạn chật vật nhờ kỷ luật và sự chủ động tìm kiếm nguồn thu mới.',
      advice: 'Giữ mắt trên mục tiêu, siết chặt kỷ luật và đừng để những xao nhãng nhỏ làm chệch hướng.'
    },
    reversed: {
      summary: 'Bạn đang cố ép mọi thứ chạy quá nhanh trong khi bánh lái chưa vững, dẫn đến cảm giác mất kiểm soát hoặc giậm chân tại chỗ.',
      love: 'Hai người kéo về hai hướng khác nhau, ai cũng muốn thắng trong cuộc tranh luận.',
      career: 'Chạy theo quá nhiều mục tiêu cùng lúc khiến tiến độ bị rối loạn hoặc trì hoãn kế hoạch di chuyển.',
      finance: 'Tránh vung tay quá trán hoặc chạy theo mục tiêu lợi nhuận ngắn hạn đầy rủi ro.',
      advice: 'Giảm tốc độ một nhịp để chỉnh lại hướng đi trước khi tiếp tục tăng ga.'
    }
  },
  {
    id: 'major-8',
    number: 8,
    roman: 'VIII',
    nameEn: 'Strength',
    nameVi: 'Sức Mạnh Nội Tâm',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Nhu thắng cương & Lòng can đảm điềm tĩnh',
    keywordsUp: ['kiên nhẫn', 'can đảm', 'tự chủ', 'dịu dàng', 'bản lĩnh'],
    keywordsRev: ['tự ti', 'nóng giận', 'yếu lòng', 'kiệt sức', 'mất tự chủ'],
    upright: {
      summary: 'Sức mạnh thật sự không nằm ở sự gồng mình hay đối đầu gay gắt, mà ở sự điềm tĩnh, lòng bao dung và khả năng làm chủ cảm xúc của chính bạn.',
      love: 'Sự kiên nhẫn và dịu dàng giúp hóa giải những khúc mắc sâu nhất giữa hai người.',
      career: 'Bạn đủ bản lĩnh xử lý tình huống khó mà không cần gây hấn; thái độ điềm đạm giúp ghi điểm lớn.',
      finance: 'Kiểm soát tốt ham muốn mua sắm bốc đồng, vững vàng trước biến động ngắn hạn.',
      advice: 'Tiếp cận vấn đề bằng sự mềm mỏng nhưng kiên định; bạn mạnh mẽ hơn bạn nghĩ.'
    },
    reversed: {
      summary: 'Nỗi nghi ngờ bản thân hoặc cơn giận bị dồn nén đang rút cạn nội lực của bạn. Đừng tự trách mình quá khắc nghiệt.',
      love: 'Dễ phản ứng thái quá vì tổn thương cũ hoặc thiếu tự tin vào giá trị của bản thân.',
      career: 'Áp lực kéo dài khiến bạn mất kiên nhẫn, dễ bỏ cuộc ngay trước lúc sắp đạt kết quả.',
      finance: 'Cảm xúc bất ổn có thể kéo theo quyết định tài chính thiếu sáng suốt.',
      advice: 'Nghỉ ngơi đúng nghĩa và thừa nhận giới hạn hiện tại để hồi phục sức bền.'
    }
  },
  {
    id: 'major-9',
    number: 9,
    roman: 'IX',
    nameEn: 'The Hermit',
    nameVi: 'Ẩn Sĩ',
    arcana: 'major',
    suit: 'major',
    element: 'earth',
    elementVi: 'Đất',
    archetype: 'Soi chiếu nội tâm & Tìm chân lý riêng',
    keywordsUp: ['chiêm nghiệm', 'tĩnh tại', 'tìm kiếm chân lý', 'trưởng thành', 'độc lập'],
    keywordsRev: ['cô lập', 'thu mình quá mức', 'cô đơn', 'trốn tránh', 'cố chấp'],
    upright: {
      summary: 'Đây là khoảng lặng cần thiết để bạn tách khỏi ồn ào bên ngoài và tự hỏi điều gì thật sự có ý nghĩa với mình. Ngọn đèn soi đường nằm ngay trong trải nghiệm của bạn.',
      love: 'Cần thời gian riêng để hiểu rõ mình muốn gì trước khi bước vào hoặc đào sâu một mối quan hệ.',
      career: 'Phù hợp cho nghiên cứu chuyên sâu, làm việc độc lập, đánh giá lại lộ trình sự nghiệp dài hạn.',
      finance: 'Sống tối giản, rà soát kỹ từng khoản chi và tránh các cuộc vui tốn kém vô bổ.',
      advice: 'Dành thời gian yên tĩnh một mình mỗi ngày để nghe rõ câu trả lời từ bên trong.'
    },
    reversed: {
      summary: 'Khoảng lặng đang biến thành sự cô lập hoặc trốn tránh thực tế. Cũng có thể bạn đang cố chấp khước từ sự giúp đỡ chân thành xung quanh.',
      love: 'Cảm giác cô đơn ngay trong mối quan hệ hoặc tự đóng cửa trái tim quá chặt.',
      career: 'Tự làm một mình gây chậm tiến độ; nên chủ động trao đổi với đồng đội hoặc chuyên gia.',
      finance: 'Tránh giấu giếm rắc rối tài chính mà không tìm phương án xử lý.',
      advice: 'Bước ra ngoài kết nối lại với một người bạn đáng tin cậy.'
    }
  },
  {
    id: 'major-10',
    number: 10,
    roman: 'X',
    nameEn: 'Wheel of Fortune',
    nameVi: 'Bánh Xe Vận Mệnh',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Chu kỳ xoay chuyển & Thời cơ bất ngờ',
    keywordsUp: ['bước ngoặt', 'cơ hội', 'chu kỳ mới', 'thích nghi', 'vận may'],
    keywordsRev: ['trì trệ', 'biến cố bất ngờ', 'kháng cự thay đổi', 'lặp lại sai lầm'],
    upright: {
      summary: 'Vòng quay hoàn cảnh đang chuyển dịch mạnh mẽ. Một cơ hội bất ngờ hoặc bước ngoặt tự nhiên sắp đưa tình huống sang chương mới thuận lợi hơn.',
      love: 'Cuộc gặp gỡ tình cờ định mệnh hoặc sự xoay chuyển tích cực trong mối quan hệ hiện tại.',
      career: 'Thay đổi cơ cấu, cơ hội mới xuất hiện đột ngột; người linh hoạt nắm bắt nhanh sẽ thắng thế.',
      finance: 'Có biến động tích cực về thu nhập hoặc vận may bất ngờ, nhưng vẫn nhớ mọi chu kỳ đều có lên xuống.',
      advice: 'Đón nhận sự thay đổi với tâm thế cởi mở và chuẩn bị sẵn sàng hành động khi thời cơ tới.'
    },
    reversed: {
      summary: 'Chu kỳ đang tạm chững hoặc xuất hiện trục trặc ngoài dự tính. Đừng cố chống lại dòng chảy mà hãy xem bạn đang lặp lại bài học cũ nào.',
      love: 'Vòng lặp cãi vã cũ quay lại vì nguyên nhân gốc rễ chưa được giải quyết.',
      career: 'Kế hoạch bị dời lịch bởi yếu tố khách quan; cần phương án dự phòng B.',
      finance: 'Biến động chi phí ngoài dự kiến; tuyệt đối không đánh cược liều lĩnh lúc này.',
      advice: 'Giữ tâm vững vàng ở tâm bánh xe, chờ cơn sóng ngắn qua đi rồi điều chỉnh.'
    }
  },
  {
    id: 'major-11',
    number: 11,
    roman: 'XI',
    nameEn: 'Justice',
    nameVi: 'Công Lý',
    arcana: 'major',
    suit: 'major',
    element: 'air',
    elementVi: 'Khí',
    archetype: 'Công bằng, Nhân quả & Trách nhiệm minh bạch',
    keywordsUp: ['công bằng', 'sự thật', 'nhân quả', 'pháp lý', 'cân bằng'],
    keywordsRev: ['thiên vị', 'né tránh trách nhiệm', 'bất công', 'sai lệch sự thật'],
    upright: {
      summary: 'Mọi việc được đặt lên bàn cân khách quan. Bạn sẽ nhận đúng phần quả tương ứng với những gì đã gieo; giấy tờ, hợp đồng và sự trung thực giữ vai trò then chốt.',
      love: 'Sự bình đẳng, tôn trọng và sòng phẳng về cảm xúc giúp mối quan hệ bền chặt.',
      career: 'Đánh giá công bằng, ký kết hợp đồng thuận lợi, giải quyết dứt điểm tranh chấp nếu có.',
      finance: 'Rõ ràng sổ sách, thuế má, công nợ; cân đối thu chi chính xác từng con số.',
      advice: 'Nhìn nhận sự việc không thiên vị và chịu trách nhiệm trọn vẹn cho lựa chọn của mình.'
    },
    reversed: {
      summary: 'Có sự mất cân bằng, phán xét cảm tính hoặc né tránh nhìn thẳng vào phần lỗi của một phía. Giấy tờ pháp lý cần kiểm tra cực kỳ kỹ.',
      love: 'Cán cân cho - nhận bị lệch, một người gánh vác hoặc chịu thiệt thòi quá nhiều.',
      career: 'Đánh giá thiếu khách quan hoặc sơ hở trong điều khoản hợp đồng.',
      finance: 'Cẩn thận tranh chấp tiền bạc, thiếu minh bạch hóa đơn hoặc nợ đọng.',
      advice: 'Làm rõ sự thật bằng chứng cứ cụ thể và tự điều chỉnh lại phần chưa công bằng.'
    }
  },
  {
    id: 'major-12',
    number: 12,
    roman: 'XII',
    nameEn: 'The Hanged Man',
    nameVi: 'Người Treo Ngược',
    arcana: 'major',
    suit: 'major',
    element: 'water',
    elementVi: 'Nước',
    archetype: 'Tạm dừng chủ động & Đổi góc nhìn',
    keywordsUp: ['đổi góc nhìn', 'tạm dừng', 'buông bỏ kiểm soát', 'chờ chín muồi', 'nhẫn nại'],
    keywordsRev: ['mắc kẹt vô ích', 'trì hoãn', 'hy sinh mù quáng', 'cố chấp'],
    upright: {
      summary: 'Tiến tới lúc này không giải quyết được vấn đề; ngược lại, chủ động tạm dừng và đảo ngược góc nhìn sẽ giúp bạn thấy lối thoát mà trước giờ bị bỏ sót.',
      love: 'Đừng thúc ép tiến độ; hãy thử đặt mình vào vị trí của đối phương để hiểu điều họ đang gánh.',
      career: 'Dự án tạm chững là dịp quý giá để tái thiết kế tư duy, tìm hướng tiếp cận hoàn toàn mới.',
      finance: 'Chờ thời điểm tốt hơn trước khi xuống tiền; chấp nhận giữ nguyên hiện trạng an toàn.',
      advice: 'Ngừng vùng vẫy trong phương án cũ và thử nhìn bài toán theo chiều ngược lại.'
    },
    reversed: {
      summary: 'Bạn đang mắc kẹt trong thế chờ đợi thụ động hoặc hy sinh quyền lợi bản thân một cách không cần thiết mà chẳng đổi lại sự thay đổi nào.',
      love: 'Chịu đựng một mối quan hệ không lối thoát chỉ vì sợ thay đổi.',
      career: 'Trì trệ kéo dài do thiếu quyết đoán cắt bỏ phần việc vô ích.',
      finance: 'Vốn bị chôn quá lâu ở nơi không sinh lời; cần xem xét cơ cấu lại.',
      advice: 'Xác định hạn chót cho việc chờ đợi và sẵn sàng tự giải thoát mình khỏi thế bế tắc.'
    }
  },
  {
    id: 'major-13',
    number: 13,
    roman: 'XIII',
    nameEn: 'Death',
    nameVi: 'Sự Chuyển Hóa',
    arcana: 'major',
    suit: 'major',
    element: 'water',
    elementVi: 'Nước',
    archetype: 'Kết thúc tất yếu & Tái sinh triệt để',
    keywordsUp: ['chuyển hóa', 'khép lại chương cũ', 'tái sinh', 'buông bỏ', 'lột xác'],
    keywordsRev: ['níu kéo quá khứ', 'sợ thay đổi', 'kết thúc dang dở', 'trì trệ'],
    upright: {
      summary: 'Một giai đoạn, thói quen hoặc hình thái cũ đã đi đến điểm kết thúc tự nhiên. Chỉ khi bạn buông tay hẳn khỏi điều đã qua, bình minh mới mới thật sự mọc lên.',
      love: 'Kết thúc một kiểu tương tác cũ kỹ để mối quan hệ bước sang tầng sâu mới, hoặc khép lại điều không còn phù hợp.',
      career: 'Chuyển việc, đổi hướng nghề nghiệp hoặc đóng hẳn một dự án lỗi thời để bắt đầu lại tinh gọn hơn.',
      finance: 'Cắt lỗ dứt khoát, thanh lý khoản mục không hiệu quả và tái lập cấu trúc tài chính.',
      advice: 'Đừng sợ sự kết thúc; hãy dọn sạch chỗ cho phiên bản trưởng thành hơn của chính bạn.'
    },
    reversed: {
      summary: 'Sự níu kéo những điều đã hết hạn sử dụng chỉ làm quá trình chuyển đổi kéo dài và mệt mỏi thêm.',
      love: 'Vương vấn người cũ hoặc giữ một mối quan hệ chỉ còn vỏ bọc thói quen.',
      career: 'Bám víu vào công việc đã mất động lực vì ngại bước sang môi trường mới.',
      finance: 'Ngại cắt bỏ chi phí thừa hoặc giữ mãi tài sản đang mất giá.',
      advice: 'Thừa nhận điều gì đã thật sự kết thúc và cho phép bản thân khép lại nó.'
    }
  },
  {
    id: 'major-14',
    number: 14,
    roman: 'XIV',
    nameEn: 'Temperance',
    nameVi: 'Sự Điều Độ',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Dung hòa đối cực & Chữa lành từng nhịp',
    keywordsUp: ['cân bằng', 'chữa lành', 'kiên nhẫn', 'hòa quyện', 'trung dung'],
    keywordsRev: ['thái quá', 'mất cân bằng', 'nóng vội', 'xung đột nội tâm'],
    upright: {
      summary: 'Mọi thứ đang dần đi vào thế quân bình êm dịu. Hãy pha trộn hai yếu tố tưởng chừng đối lập một cách khéo léo và kiên nhẫn, đừng đẩy thái cực quá mức.',
      love: 'Mối quan hệ êm đềm, thấu hiểu và biết nhường nhịn nhau đúng lúc.',
      career: 'Cân bằng tốt giữa công việc và đời sống; phối hợp mượt mà giữa các bộ phận khác nhau.',
      finance: 'Phân bổ tiền hợp lý giữa chi tiêu, tiết kiệm và đầu tư dài hạn.',
      advice: 'Giữ nhịp độ ổn định, tránh cực đoan và tin vào tiến trình chữa lành tự nhiên.'
    },
    reversed: {
      summary: 'Nhịp sống hoặc cảm xúc đang nghiêng hẳn về một thái cực — làm quá sức, chi quá tay, hoặc mất kiên nhẫn muốn có kết quả tức thì.',
      love: 'Phản ứng bốc đồng, thiếu sự lắng nghe khiến không khí căng thẳng.',
      career: 'Mất cân bằng công việc - nghỉ ngơi, hoặc bất đồng cách làm với đồng đội.',
      finance: 'Thu chi lệch pha rõ rệt; cần siết lại các khoản phát sinh thất thường.',
      advice: 'Rút bớt một phần cực đoan trong lịch trình hôm nay để lấy lại thế cân bằng.'
    }
  },
  {
    id: 'major-15',
    number: 15,
    roman: 'XV',
    nameEn: 'The Devil',
    nameVi: 'Ác Quỷ & Ràng Buộc',
    arcana: 'major',
    suit: 'major',
    element: 'earth',
    elementVi: 'Đất',
    archetype: 'Dục vọng, Thói quen trói buộc & Bóng tối bản ngã',
    keywordsUp: ['ràng buộc', 'cám dỗ', 'ám ảnh', 'vật chất', 'nhận diện bóng tối'],
    keywordsRev: ['giải thoát', 'thức tỉnh', 'phá xiềng xích', 'lấy lại tự chủ'],
    upright: {
      summary: 'Bạn có thể đang tự trói mình vào một thói quen, nỗi sợ, hoặc ham muốn ngắn hạn nào đó. Hãy nhìn kỹ sợi dây xích — nó lỏng hơn bạn tưởng rất nhiều.',
      love: 'Sức hút mãnh liệt nhưng dễ kèm theo ghen tuông, kiểm soát hoặc lệ thuộc cảm xúc.',
      career: 'Làm việc vì áp lực tiền bạc hoặc danh vọng đến mức đánh mất tự do cá nhân.',
      finance: 'Cẩn thận bẫy nợ tiêu dùng, mua sắm bù đắp cảm xúc hoặc đầu tư vì lòng tham.',
      advice: 'Gọi đúng tên thứ đang điều khiển mình và nhận ra bạn luôn có quyền tháo dây bước đi.'
    },
    reversed: {
      summary: 'Thời khắc bừng tỉnh và cắt đứt khỏi những ràng buộc độc hại. Bạn bắt đầu lấy lại quyền làm chủ suy nghĩ và lựa chọn của mình.',
      love: 'Thoát khỏi vòng lặp quan hệ mệt mỏi hoặc nhận ra ranh giới lành mạnh cần thiết.',
      career: 'Từ chối môi trường áp bức hoặc từ bỏ thói quen làm việc tự hủy hoại sức khỏe.',
      finance: 'Bắt đầu trả dứt nợ xấu và kiểm soát lại ham muốn chi tiêu.',
      advice: 'Kiên quyết giữ vững quyết tâm vừa mới giải phóng, đừng quay lại thói quen cũ.'
    }
  },
  {
    id: 'major-16',
    number: 16,
    roman: 'XVI',
    nameEn: 'The Tower',
    nameVi: 'Ngọn Tháp',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Sụp đổ cấu trúc giả tạo & Sự thật chớp nhoáng',
    keywordsUp: ['biến động đột ngột', 'phá vỡ ảo tưởng', 'thức tỉnh', 'tái cấu trúc'],
    keywordsRev: ['trì hoãn sụp đổ', 'giảm chấn', 'sợ đối mặt sự thật', 'thay đổi ngầm'],
    upright: {
      summary: 'Một biến cố hoặc sự thật bất ngờ làm lung lay nền tảng vốn không còn vững chắc. Dù gây sốc ban đầu, cú chấn động này quét sạch lớp vỏ giả tạo để bạn xây lại từ nền đất thật.',
      love: 'Cuộc nói chuyện phơi bày sự thật hoặc biến cố buộc hai người phải đối diện với thực chất mối quan hệ.',
      career: 'Thay đổi tổ chức bất ngờ, dự án vỡ kế hoạch buộc bạn phải xoay trục nhanh chóng.',
      finance: 'Biến động chi phí hoặc thị trường bất ngờ; ưu tiên bảo toàn phần gốc an toàn.',
      advice: 'Đừng cố giữ bức tường đang đổ; hãy đứng vững, chấp nhận sự thật và dọn nền xây mới.'
    },
    reversed: {
      summary: 'Bạn đang cảm nhận rõ sự rạn nứt bên trong nhưng vẫn cố gồng giữ vẻ ngoài bình yên, hoặc cú va chạm đã được giảm nhẹ phần nào.',
      love: 'Né tránh cuộc đối thoại khó vì sợ làm vỡ hiện trạng mong manh.',
      career: 'Thay đổi đang diễn ra âm thầm; chủ động điều chỉnh sớm sẽ tránh được cú sốc lớn.',
      finance: 'Có dấu hiệu cảnh báo sớm về dòng tiền — hãy xử lý ngay trước khi quá muộn.',
      advice: 'Chủ động tháo dỡ những phần mục ruỗng thay vì chờ biến cố bắt buộc.'
    }
  },
  {
    id: 'major-17',
    number: 17,
    roman: 'XVII',
    nameEn: 'The Star',
    nameVi: 'Ngôi Sao Hy Vọng',
    arcana: 'major',
    suit: 'major',
    element: 'air',
    elementVi: 'Khí',
    archetype: 'Hy vọng, Phục hồi & Ánh sáng dẫn đường',
    keywordsUp: ['hy vọng', 'chữa lành', 'cảm hứng', 'bình yên', 'niềm tin'],
    keywordsRev: ['nản lòng', 'mất niềm tin', 'kỳ vọng xa thực tế', 'mệt mỏi tinh thần'],
    upright: {
      summary: 'Sau cơn bão là bầu trời quang đãng đầy sao. Lá bài mang tới sự chữa lành dịu dàng, niềm tin trong trẻo và dấu hiệu rõ ràng rằng bạn đang đi đúng hướng.',
      love: 'Tình cảm chân thành, cởi mở và đầy sự nâng đỡ; vết thương cũ dần khép lại.',
      career: 'Nguồn cảm hứng mới trở lại, nhận được sự ghi nhận tích cực và tầm nhìn dài hạn sáng sủa.',
      finance: 'Tài chính dần phục hồi ổn định, mở ra cơ hội tăng trưởng nhẹ nhàng nhưng chắc chắn.',
      advice: 'Giữ vững niềm tin, sống chân thật và tiếp tục bước theo ánh sáng lý tưởng của bạn.'
    },
    reversed: {
      summary: 'Sự mệt mỏi kéo dài làm ngọn lửa hy vọng tạm mờ đi, hoặc bạn đang đặt kỳ vọng quá xa rời thực tế hiện tại.',
      love: 'Cảm giác hụt hẫng vì đối phương không giống hình mẫu bạn tưởng tượng.',
      career: 'Mất động lực tạm thời do chưa thấy kết quả ngay; cần chia nhỏ mục tiêu để lấy lại hứng khởi.',
      finance: 'Tránh đầu tư theo giấc mơ viển vông thiếu cơ sở.',
      advice: 'Tự chăm sóc tâm trí và tìm lại niềm vui từ những tiến bộ nhỏ nhất.'
    }
  },
  {
    id: 'major-18',
    number: 18,
    roman: 'XVIII',
    nameEn: 'The Moon',
    nameVi: 'Mặt Trăng',
    arcana: 'major',
    suit: 'major',
    element: 'water',
    elementVi: 'Nước',
    archetype: 'Sương mù vô thức, Ảo ảnh & Nỗi sợ mơ hồ',
    keywordsUp: ['mơ hồ', 'trực giác', 'nỗi sợ ẩn', 'giấc mơ', 'chưa rõ ràng'],
    keywordsRev: ['sương mù tan', 'sự thật lộ diện', 'vượt qua lo âu', 'hiểu nhầm được gỡ'],
    upright: {
      summary: 'Con đường phía trước đang phủ sương mù khiến bóng tối trông lớn hơn sự thật. Chưa nên vội kết luận hay hành động lớn khi thông tin còn nhập nhằng.',
      love: 'Nỗi bất an hoặc nghi ngờ không rõ nguyên do dễ tạo ra kịch bản tiêu cực trong đầu.',
      career: 'Thiếu dữ kiện minh bạch, dễ hiểu lầm ý định của người khác; cần kiểm chứng mọi thứ bằng văn bản.',
      finance: 'Cảnh giác với thông tin mập mờ, lời hứa thiếu rõ ràng hoặc rủi ro ẩn.',
      advice: 'Đi chậm từng bước, tách biệt nỗi sợ tưởng tượng khỏi bằng chứng thực tế.'
    },
    reversed: {
      summary: 'Màn sương bắt đầu tan dần. Những điều mập mờ, hiểu nhầm hoặc bí mật đang lộ sáng để bạn xử lý dứt điểm.',
      love: 'Sự thật được nói ra giúp giải tỏa nghi ngờ đeo bám bấy lâu.',
      career: 'Lộ ra điểm bất thường trong kế hoạch hoặc nhận diện được ai thật lòng cộng tác.',
      finance: 'Phát hiện kịp thời sai sót hoặc khoản chi rò rỉ.',
      advice: 'Giữ bình tĩnh đón nhận sự thật vừa hé lộ và điều chỉnh kế hoạch cho rõ ràng.'
    }
  },
  {
    id: 'major-19',
    number: 19,
    roman: 'XIX',
    nameEn: 'The Sun',
    nameVi: 'Mặt Trời',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Rực rỡ, Minh bạch & Thành công trọn vẹn',
    keywordsUp: ['niềm vui', 'thành công', 'rõ ràng', 'sức sống', 'hạnh phúc'],
    keywordsRev: ['trì hoãn niềm vui', 'cái tôi quá lớn', 'kỳ vọng thái quá', 'thành công nhỏ hơn dự kiến'],
    upright: {
      summary: 'Lá bài rực rỡ bậc nhất bộ bài báo hiệu sự rõ ràng, ấm áp và thành quả xứng đáng. Mọi u ám tan biến, nhường chỗ cho năng lượng sống dồi dào và sự tự tin.',
      love: 'Tình cảm vui vẻ, chân thành, không giấu giếm; rất thuận lợi cho kỷ niệm đẹp và sự gắn bó lâu dài.',
      career: 'Thành tích nổi bật, được công nhận công khai, hợp tác thuận buồm xuôi gió.',
      finance: 'Tài chính khởi sắc rõ rệt, lợi nhuận tốt hoặc nhận tin vui tiền bạc.',
      advice: 'Hãy tận hưởng thành quả một cách cởi mở và lan tỏa năng lượng tích cực xung quanh.'
    },
    reversed: {
      summary: 'Ánh sáng vẫn ở đó nhưng bị che bớt bởi mây mỏng — thành công đến chậm hơn mong đợi hoặc cái tôi khiến bạn chưa thấy đủ.',
      love: 'Vui nhưng đôi lúc trẻ con, dễ tự ái vì chuyện nhỏ.',
      career: 'Kết quả tích cực nhưng chưa đạt đỉnh cao như kỳ vọng, hoặc thiếu sự khiêm tốn cần thiết.',
      finance: 'Có thu nhập nhưng cần tránh phô trương chi tiêu quá đà.',
      advice: 'Trân trọng điều tốt đẹp đang có và điều chỉnh lại kỳ vọng thực tế.'
    }
  },
  {
    id: 'major-20',
    number: 20,
    roman: 'XX',
    nameEn: 'Judgement',
    nameVi: 'Sự Phán Xét & Thức Tỉnh',
    arcana: 'major',
    suit: 'major',
    element: 'fire',
    elementVi: 'Lửa',
    archetype: 'Tiếng gọi thức tỉnh & Bước ngoặt nâng cấp',
    keywordsUp: ['thức tỉnh', 'tiếng gọi', 'tha thứ', 'đánh giá lại', 'bước sang trang'],
    keywordsRev: ['tự phán xét nặng nề', 'bỏ lỡ tiếng gọi', 'hoài nghi bản thân', 'trì hoãn quyết định'],
    upright: {
      summary: 'Thời khắc nhìn lại toàn bộ chặng đường đã qua, tha thứ cho sai lầm cũ và đáp lại tiếng gọi lớn hơn dành cho tương lai của bạn.',
      love: 'Cơ hội làm mới mối quan hệ từ sự thấu hiểu sâu sắc, hoặc khép lại dứt khoát để bước tiếp thanh thản.',
      career: 'Tìm thấy công việc đúng thiên hướng, nhận kết quả đánh giá quan trọng hoặc bước lên tầm cao mới.',
      finance: 'Tổng kết các quyết định cũ để cơ cấu lại tài sản khôn ngoan hơn.',
      advice: 'Lắng nghe tiếng gọi rõ ràng nhất của lý tưởng và dũng cảm đưa ra quyết định lớn.'
    },
    reversed: {
      summary: 'Bạn đang tự chỉ trích bản thân quá gay gắt về chuyện cũ, hoặc chần chừ không dám trả lời cơ hội rõ ràng đang gõ cửa.',
      love: 'Nhắc đi nhắc lại lỗi lầm quá khứ khiến hiện tại không thể nhẹ nhàng.',
      career: 'Sợ thất bại nên né tránh thử thách nâng cấp sự nghiệp.',
      finance: 'Tiếc nuối cơ hội đã qua làm ảnh hưởng tới sự tỉnh táo hiện tại.',
      advice: 'Ngừng tự trách, rút ra bài học cốt lõi rồi khép lại quá khứ.'
    }
  },
  {
    id: 'major-21',
    number: 21,
    roman: 'XXI',
    nameEn: 'The World',
    nameVi: 'Thế Giới Trọn Vẹn',
    arcana: 'major',
    suit: 'major',
    element: 'earth',
    elementVi: 'Đất',
    archetype: 'Hoàn tất chu kỳ & Viên mãn toàn cầu',
    keywordsUp: ['hoàn thành', 'viên mãn', 'hòa nhập', 'thành tựu', 'mở rộng tầm nhìn'],
    keywordsRev: ['chưa trọn vẹn', 'thiếu bước cuối', 'trì hoãn kết thúc', 'ngại mở rộng'],
    upright: {
      summary: 'Một chu kỳ lớn khép lại bằng sự trọn vẹn và hài hòa. Bạn đã tích lũy đủ trải nghiệm để sẵn sàng bước lên một vòng xoắn ốc phát triển cao hơn.',
      love: 'Sự gắn kết trọn vẹn, trưởng thành và bình an bên nhau; có thể tính chuyện đường dài.',
      career: 'Hoàn thành xuất sắc dự án lớn, mở rộng hợp tác quốc tế, du học hoặc công việc xuyên biên giới.',
      finance: 'Đạt mục tiêu tài chính quan trọng, nền tảng vững vàng để mở rộng sang kênh mới.',
      advice: 'Ăn mừng chặng đường vừa hoàn thành và chuẩn bị tâm thế cho hành trình rộng lớn tiếp theo.'
    },
    reversed: {
      summary: 'Mọi thứ đã đi được 90% chặng đường nhưng vẫn còn một mảnh ghép cuối chưa khép kín khiến bạn chưa thật sự nhẹ nhõm.',
      love: 'Còn điều chưa nói hết hoặc một cam kết nhỏ còn bỏ ngỏ.',
      career: 'Dự án sắp xong nhưng vướng khâu hoàn thiện cuối cùng; đừng bỏ dở ngay vạch đích.',
      finance: 'Chờ tất toán hoặc hoàn tất thủ tục còn sót.',
      advice: 'Rà lại chi tiết cuối cùng còn dang dở và hoàn thành dứt điểm trước khi mở việc mới.'
    }
  }
];
