// Static Framework, Builder & Diagnostic Data Module — Cẩm Nang Kỹ Năng Sống v16.4.0
(function (global) {
  'use strict';

    const PILLAR_DEFAULT_DEPTH = {
      eq: { before: 'Phản ứng theo bản năng cảm xúc tức thời rồi hối hận về sau.', after: 'Tạo khoảng dừng có ý thức, gọi tên cảm xúc và hành động theo giá trị cốt lõi.', edge: 'Kỹ năng cảm xúc cần luyện từng chút qua tình huống nhỏ hàng ngày, không thể thay đổi ngay chỉ sau một lần đọc.' },
      comm: { before: 'Nói vòng vo, ngại va chạm hoặc ngược lại chỉ trích trực diện gây căng thẳng.', after: 'Trình bày thẳng thắn dựa trên sự thật, tôn trọng đối phương và chốt bước hành động rõ ràng.', edge: 'Luôn điều chỉnh tông giọng theo bối cảnh văn hóa và mức độ thân thiết — giữ vững nguyên tắc nhưng linh hoạt cách diễn đạt.' },
      think: { before: 'Tin ngay cảm tính ban đầu hoặc xử lý triệu chứng bề nổi khiến lỗi lặp lại.', after: 'Đặt câu hỏi phản biện, truy tìm nguyên nhân gốc rễ và so sánh ít nhất 3 phương án khách quan.', edge: 'Tránh "tê liệt vì phân tích quá kỹ" (analysis paralysis): với quyết định nhỏ có thể sửa sai, hãy quyết nhanh và học từ thực tế.' },
      time: { before: 'Làm việc đa nhiệm theo cảm hứng, bị cuốn vào thông báo và việc khẩn cấp của người khác.', after: 'Bảo vệ khung giờ tập trung sâu cho 1–3 việc quan trọng nhất trong ngày.', edge: 'Năng lượng sinh học mỗi người khác nhau — hãy điều chỉnh độ dài phiên làm việc (25p hay 45p) khớp với nhịp tỉnh táo của riêng bạn.' },
      finance: { before: 'Chi tiêu không kế hoạch, đầu tư theo đám đông FOMO mà chưa có tấm đệm dự phòng.', after: 'Ưu tiên lá chắn an toàn trước, tích lũy tự động đều đặn và kiểm soát rủi ro bằng số liệu.', edge: 'Mọi tỷ lệ tài chính (50/30/20 hay 28/36) đều là khung chuẩn tham chiếu — cần linh hoạt điều chỉnh theo quy mô gia đình và giai đoạn thu nhập.' },
      health: { before: 'Bỏ bê giấc ngủ, xử lý sự cố theo mẹo truyền miệng thiếu căn cứ y khoa.', after: 'Duy trì nền tảng ăn–ngủ–vận động khoa học và nắm vững quy trình sơ cứu/an toàn chuẩn.', edge: 'Mọi tình huống khẩn cấp y tế đều cần gọi 115 sớm nhất có thể; kiến thức trong cẩm nang không thay thế chỉ định của bác sĩ.' },
      learn: { before: 'Đọc lướt thụ động, chép nguyên văn và học dồn một đêm rồi quên sạch sau 1 tuần.', after: 'Học chủ động có mục tiêu, tự diễn đạt lại bằng lời của mình và ôn ngắt quãng 1–3–7–21 ngày.', edge: 'Hiệu quả nhất là chọn đúng 1 kỹ năng ưu tiên áp dụng ngay trong tháng thay vì ôm đồm học cùng lúc quá nhiều mảng.' },
      legal: { before: 'Ký giấy tờ theo niềm tin miệng, bỏ qua kiểm tra bảo hiểm/thuế và chia sẻ dữ liệu thiếu kiểm soát.', after: 'Luôn kiểm tra văn bản, lưu chứng cứ số minh bạch và xác minh qua kênh chính thức.', edge: 'Các quy định pháp luật, mức lương tối thiểu vùng và biểu thuế có thể cập nhật theo từng năm — luôn đối chiếu văn bản mới nhất khi xử lý vụ việc lớn.' }
    };

    function getLessonStages(l) {
      if (l.stages && l.stages.length) return l.stages;
      const map = {
        'eq-1': ['early', 'growth'], 'eq-2': ['early', 'growth', 'family'], 'eq-3': ['early', 'growth'], 'eq-4': ['growth', 'family'],
        'comm-1': ['early', 'growth', 'family'], 'comm-2': ['growth', 'family'], 'comm-3': ['early', 'growth'], 'comm-4': ['early', 'growth'],
        'think-1': ['early', 'growth'], 'think-2': ['early', 'growth'], 'think-3': ['growth', 'family'], 'think-4': ['growth', 'family'],
        'time-1': ['early', 'growth'], 'time-2': ['early', 'growth'], 'time-3': ['early', 'growth'], 'time-4': ['early', 'growth'],
        'fin-1': ['early', 'growth'], 'fin-2': ['early', 'growth', 'family'], 'fin-3': ['growth', 'family'], 'fin-4': ['early', 'growth', 'family'],
        'health-1': ['early', 'growth', 'family'], 'health-2': ['early', 'growth', 'family'], 'health-3': ['early', 'growth', 'family'], 'health-4': ['early', 'growth', 'family'],
        'learn-1': ['early', 'growth'], 'learn-2': ['early', 'growth'], 'learn-3': ['early', 'growth'], 'learn-4': ['early', 'growth'],
        'legal-1': ['early', 'growth', 'family'], 'legal-2': ['early', 'growth', 'family'], 'legal-3': ['early', 'growth'], 'legal-4': ['early', 'growth', 'family']
      };
      return map[l.id] || ['early', 'growth'];
    }

    // Interactive Framework Builder Config (Tier 3)
    const BUILDER_CONFIG = {
      nvc: {
        fields: [
          { id: 'f1', label: '1. Quan sát khách quan (Sự việc cụ thể, không phán xét)', ph: 'VD: Hai tuần nay bản báo cáo số liệu thường được gửi vào chiều thứ Hai' },
          { id: 'f2', label: '2. Cảm xúc của bạn', ph: 'VD: khá lo lắng và bị động' },
          { id: 'f3', label: '3. Nhu cầu cốt lõi', ph: 'VD: đủ 3 tiếng kiểm tra chéo trước cuộc họp sáng thứ Ba' },
          { id: 'f4', label: '4. Đề nghị cụ thể, khả thi', ph: 'VD: gửi bản nháp trước 16h thứ Sáu hàng tuần được không?' }
        ],
        sample: ['Hai tuần gần đây file số liệu thường được gửi sau 14h thứ Hai', 'khá lo lắng và bị động về thời gian', 'có ít nhất 3 tiếng đối chiếu số liệu trước buổi họp sáng thứ Ba', 'chúng ta thống nhất gửi bản nháp trước 16h thứ Sáu hàng tuần được không?'],
        compose: (v) => `Chào bạn, mình muốn trao đổi thẳng thắn một chút để hai bên phối hợp mượt hơn:\n\nKhi thấy ${v[0] || '[sự việc cụ thể]'}, mình cảm thấy ${v[1] || '[cảm xúc của bạn]'} vì mình rất cần ${v[2] || '[nhu cầu cốt lõi]'}.\n\nVì vậy, ${v[3] || '[đề nghị cụ thể của bạn]'} Cảm ơn bạn nhiều nhé!`
      },
      star: {
        fields: [
          { id: 'f1', label: 'S — Bối cảnh (Situation)', ph: 'VD: Quý 3 năm ngoái, tỷ lệ khách hàng quay lại của nhóm giảm 12%' },
          { id: 'f2', label: 'T — Nhiệm vụ được giao (Task)', ph: 'VD: Tôi được giao tìm nguyên nhân và cải thiện chỉ số này trong 90 ngày' },
          { id: 'f3', label: 'A — Hành động cụ thể CỦA BẠN (Action)', ph: 'VD: Tôi trực tiếp phỏng vấn 30 khách hàng, sửa quy trình onboarding và tự động hóa nhắc lịch' },
          { id: 'f4', label: 'R — Kết quả đo bằng số liệu (Result)', ph: 'VD: Tỷ lệ quay lại tăng 18% sau 4 tháng và tiết kiệm 5 giờ thao tác mỗi tuần' }
        ],
        sample: ['Quý 3 năm ngoái, tỷ lệ khách hàng quay lại của sản phẩm giảm 12% so với mục tiêu', 'Tôi được giao phân tích nguyên nhân gốc rễ và cải thiện chỉ số này trong 1 quý', 'Tôi trực tiếp khảo sát 30 khách hàng rời bỏ, rút gọn 5 bước hướng dẫn ban đầu xuống còn 2 bước và thiết lập chuỗi email hỗ trợ tự động', 'Sau 4 tháng, tỷ lệ giữ chân tăng thêm 18% và đội CSKH giảm được 25% số yêu cầu hỗ trợ lặp lại'],
        compose: (v) => `• Bối cảnh (S): ${v[0] || '[Bối cảnh]'}.\n• Nhiệm vụ (T): ${v[1] || '[Nhiệm vụ]'}.\n• Hành động của tôi (A): ${v[2] || '[Hành động cụ thể bạn đã làm]'}.\n• Kết quả đạt được (R): ${v[3] || '[Kết quả đo đếm bằng số liệu]'}.`
      },
      smart: {
        fields: [
          { id: 'f1', label: 'S — Mục tiêu cụ thể (Specific)', ph: 'VD: Đạt chứng chỉ tiếng Anh giao tiếp công việc (IELTS 6.5)' },
          { id: 'f2', label: 'M — Chỉ số đo lường (Measurable)', ph: 'VD: Hoàn thành 20 từ vựng, 2 bài nghe và 1 bài viết mỗi tuần' },
          { id: 'f3', label: 'A — Hành động khả thi hàng ngày (Achievable)', ph: 'VD: Dành cố định 45 phút mỗi tối từ 20h00–20h45' },
          { id: 'f4', label: 'R — Lý do phù hợp (Relevant)', ph: 'VD: Phục vụ trực tiếp mục tiêu ứng tuyển vị trí quản lý dự án quốc tế' },
          { id: 'f5', label: 'T — Thời hạn hoàn thành (Time-bound)', ph: 'VD: Ngày 30/09/2027' }
        ],
        sample: ['Đạt IELTS 6.5 và tự tin thuyết trình báo cáo công việc bằng tiếng Anh', 'Học 20 từ vựng chuyên ngành, luyện 2 bài nghe và viết 1 email/báo cáo mỗi tuần', 'Duy trì đều đặn 45 phút mỗi tối từ 20h00–20h45 (nghỉ Chủ nhật)', 'Phục vụ trực tiếp lộ trình thăng tiến lên vị trí Trưởng nhóm dự án trong năm tới', 'Ngày 30/09/2027'],
        compose: (v) => `BẢN CAM KẾT MỤC TIÊU S.M.A.R.T\nĐến hạn ${v[4] || '[Ngày hoàn thành]'}, tôi cam kết hoàn thành mục tiêu: ${v[0] || '[Mục tiêu cụ thể]'}.\n• Cách đo lường: ${v[1] || '[Chỉ số cụ thể]'}.\n• Nhịp hành động khả thi: ${v[2] || '[Thói quen hàng ngày]'}.\n• Ý nghĩa cốt lõi: ${v[3] || '[Vì sao mục tiêu này quan trọng]'}.`
      }
    };

    Object.assign(BUILDER_CONFIG, {
      bluf: {
        fields: [
          { id: 'f1', label: '1. Tiêu đề ngắn gọn (Mục đích + Hạn chót)', ph: 'VD: [Cần duyệt trước 16h thứ Năm] Đề xuất chọn nhà cung cấp B' },
          { id: 'f2', label: '2. Kết luận / Yêu cầu chính (2 dòng đầu - BLUF)', ph: 'VD: Em đề xuất chọn nhà cung cấp B (tiết kiệm 15% chi phí, giao sớm hơn 3 ngày) và kính nhờ anh/chị phê duyệt.' },
          { id: 'f3', label: '3. 2–3 luận điểm / số liệu chứng minh', ph: 'VD: (1) Giá thấp hơn 15%; (2) Đã kiểm chứng mẫu thử đạt chuẩn; (3) Bảo hành 12 tháng.' },
          { id: 'f4', label: '4. Bước tiếp theo (Ai làm gì, khi nào)', ph: 'VD: Nếu anh/chị đồng ý, em sẽ ký đơn đặt hàng vào sáng thứ Sáu.' }
        ],
        sample: ['[Cần duyệt trước 16h thứ Năm] Đề xuất chọn nhà cung cấp B cho sự kiện Q4', 'Em kính đề xuất chọn nhà cung cấp B (tiết kiệm 15% ngân sách và giao hàng sớm hơn 3 ngày) và nhờ anh/chị phê duyệt trước 16h thứ Năm.', '- Chi phí: 85 triệu (thấp hơn nhà cung cấp A 15 triệu)\n- Tiến độ: Giao trước sự kiện 5 ngày\n- Chất lượng: Mẫu thử đã được bộ phận vận hành nghiệm thu đạt chuẩn', 'Ngay sau khi nhận phê duyệt của anh/chị, em sẽ tiến hành ký hợp đồng vào 9h sáng thứ Sáu.'],
        compose: (v) => `Tiêu đề: ${v[0] || '[Tiêu đề rõ mục đích + Hạn chót]'}\n\nKính gửi anh/chị,\n\n${v[1] || '[Kết luận / Yêu cầu hành động ngay 2 dòng đầu]'}\n\nCăn cứ chính:\n${v[2] || '[2–3 gạch đầu dòng số liệu ngắn gọn]'}\n\nBước tiếp theo: ${v[3] || '[Ai làm gì, khi nào]'}\n\nTrân trọng cảm ơn!`
      },
      whys: {
        fields: [
          { id: 'f1', label: 'Vấn đề bề nổi đang lặp lại', ph: 'VD: Tôi thường xuyên đi làm muộn vào sáng thứ Hai' },
          { id: 'f2', label: 'Tại sao 1 & Tại sao 2?', ph: 'VD: Dậy trễ 30 phút vì đêm Chủ nhật khó ngủ đến tận 1h sáng' },
          { id: 'f3', label: 'Tại sao 3 & Nguyên nhân gốc rễ', ph: 'VD: Cầm điện thoại trên giường lướt mạng vì lo âu chưa lên lịch tuần mới' },
          { id: 'f4', label: 'Hành động sửa hệ thống ở tầng gốc rễ', ph: 'VD: Dành 15 phút chiều Chủ nhật lên lịch tuần và sạc điện thoại ngoài phòng ngủ' }
        ],
        sample: ['Thường xuyên đi làm muộn vào sáng thứ Hai', 'Tắt báo thức ngủ tiếp 30 phút vì đêm Chủ nhật trằn trọc đến 1h sáng mới ngủ được', 'Cầm điện thoại lướt mạng trên giường do lo lắng chưa chuẩn bị danh sách công việc tuần mới', 'Cố định 15 phút lúc 17h Chủ nhật lập Ma trận Eisenhower cho tuần mới và đặt bộ sạc điện thoại ở bàn làm việc ngoài phòng ngủ'],
        compose: (v) => `PHÂN TÍCH NGUYÊN NHÂN GỐC RỄ (5 WHYS)\n• Vấn đề bề nổi: ${v[0] || '[Mô tả sự cố]'}\n• Chuỗi nguyên nhân (Tại sao 1–2): ${v[1] || '[Tầng nguyên nhân trung gian]'}\n• Nguyên nhân gốc rễ (Tại sao 3–5): ${v[2] || '[Nút thắt cốt lõi]'}\n→ HÀNH ĐỘNG SỬA HỆ THỐNG: ${v[3] || '[Giải pháp triệt để ở tầng gốc]'}`
      }
    });

    const DIAGNOSTIC_QUESTIONS = [
      { p: 'eq', q: 'Khi gặp tình huống gây tức giận/áp lực, tôi thường dừng lại bình tĩnh trước khi phản ứng.' },
      { p: 'eq', q: 'Tôi nhận biết sớm dấu hiệu quá tải/kiệt sức và chủ động nghỉ ngơi hợp lý.' },
      { p: 'comm', q: 'Tôi lắng nghe trọn vẹn không ngắt lời và biết góp ý thẳng thắn mà không công kích.' },
      { p: 'comm', q: 'Tôi biết từ chối lịch sự khi quá tải và tự tin trình bày thành tựu bản thân.' },
      { p: 'think', q: 'Tôi luôn kiểm chứng nguồn tin trước khi tin hoặc chia sẻ thông tin quan trọng.' },
      { p: 'think', q: 'Khi sự cố lặp lại, tôi tìm nguyên nhân gốc rễ hệ thống thay vì chỉ xử lý bề nổi.' },
      { p: 'time', q: 'Tôi chủ động dành khung giờ cố định mỗi tuần cho các việc Quan trọng nhưng chưa khẩn (Góc 2).' },
      { p: 'time', q: 'Tôi giữ được mạch tập trung sâu (ít bị cuốn vào thông báo điện thoại) khi làm việc chính.' },
      { p: 'finance', q: 'Tôi luôn trích tiết kiệm/đầu tư trước khi chi tiêu và có kế hoạch Quỹ khẩn cấp 3–6 tháng.' },
      { p: 'finance', q: 'Tôi kiểm soát tốt thẻ tín dụng/khoản vay, không chi vượt khả năng thanh toán.' },
      { p: 'health', q: 'Tôi duy trì giấc ngủ 7–8h, ăn uống cân bằng và vận động đều đặn hàng tuần.' },
      { p: 'health', q: 'Tôi nắm rõ quy trình sơ cứu cơ bản (F.A.S.T, bỏng, CPR) và cảnh giác tốt với lừa đảo số.' },
      { p: 'learn', q: 'Khi học điều mới, tôi ghi chép tóm tắt bằng lời của mình và ôn lại ngắt quãng thay vì đọc lướt.' },
      { p: 'learn', q: 'Tôi có phương pháp chia nhỏ kỹ năng mới để tự học và thực hành hiệu quả.' },
      { p: 'legal', q: 'Tôi đọc kỹ điều khoản hợp đồng (lao động/thuê nhà) và luôn lưu bằng chứng văn bản/ảnh chụp.' },
      { p: 'legal', q: 'Tôi chủ động kiểm tra BHXH (VssID), hiểu thuế TNCN và bảo mật dữ liệu khi dùng AI.' }
    ];

  global.KNS_FRAMEWORK_DATA = {
    PILLAR_DEFAULT_DEPTH,
    getLessonStages,
    BUILDER_CONFIG,
    DIAGNOSTIC_QUESTIONS
  };
})(window);
