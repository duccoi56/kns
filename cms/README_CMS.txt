KIẾN TRÚC NỘI DUNG TÁCH RỜI (HEADLESS CMS · V7.0)
==================================================
Thư mục cms/ chứa toàn bộ dữ liệu tri thức tách rời khỏi index.html để thuận tiện bảo trì định kỳ hàng năm (tháng 1 hàng năm đối với thuế TNCN, lương tối thiểu vùng, BHXH/BHTN và hướng dẫn y khoa):

- cms/manifest_cms.json : Phiên bản (7.0.1), ngày rà soát & chính sách biên tập minh bạch.
- cms/pillars/*.json    : 8 tệp JSON riêng cho 8 trụ cột (64 chuyên đề 5 tầng, tách rõ prerequisites DAG không vòng lặp và related).
- cms/scenarios.json    : 16 kịch bản mô phỏng phân nhánh thật (3 vòng · 112 nút đi tới được 100% · chấm điểm 3 trục).
- cms/quizzes.json      : 120 câu trắc nghiệm vùng xám 4 phương án tự nhiên (không độn đuôi, cân bằng A/B/C/D).
- cms/ecosystem.json    : 24 mẫu văn bản, 15 Situation Hub, 6 Persona Packs, 4 Guided Tracks, 30 thuật ngữ, khối hằng số LEGAL_2026 & đường dây nóng hỗ trợ tâm lý Việt Nam.
- cms/validate_cms.js   : Kiểm định tự động 64/64 chuyên đề, DAG bài tiên quyết, cân bằng Quiz/Scenario, 100% nút kịch bản đi tới được, 0 chuỗi markdown sót và 0 nhãn số liệu lỗi thời.
- cms/build_from_cms.js : Chạy lệnh "node cms/build_from_cms.js" để kiểm định QA, xuất assets/content.json và tự động cập nhật mã băm cache vào sw.js.
