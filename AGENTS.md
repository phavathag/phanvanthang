# Quy tắc AI cho dự án PHAN VĂN THẮNG

- Đọc README.md, docs/BLUEPRINT.md, docs/PROJECT_STATE.md và docs/CONTENT_RULES.md trước khi thay đổi.
- Ngân sách tăng thêm 0đ; một người vận hành; ChatGPT hỗ trợ viết mã và nội dung. GitHub Pages public, GitHub Actions tiêu chuẩn. Không backend, API AI runtime, API trả phí, tài khoản bắt buộc, quảng cáo hay theo dõi.
- Chỉ làm nhiệm vụ nhỏ; tránh viết lại phần không liên quan. Giữ ID bài học, từ vựng và schema sao lưu tương thích; nếu đổi schema, phải có migration và kiểm thử.
- Không bịa nguồn, kiểm thử hoặc tình trạng đã duyệt; phân biệt nội dung tham chiếu, AI tạo và kiến thức chưa xác minh. Không tuyên bố chuyên gia duyệt.
- Không commit khóa API, dữ liệu cá nhân hoặc tệp sao lưu học tập.
- Mọi ảnh giao diện, favicon và icon phải được nhúng SVG/Base64 trong mã nguồn hoặc lưu tệp thật trong repo, dùng đường dẫn tương đối và đưa vào cache shell nếu cần. Không dùng CDN ảnh, icon font từ xa, hotlink hay URL tạm thời. Giữ liên kết nguồn/giấy phép là liên kết tham khảo, không phải tài nguyên hiển thị.
- Kiểm thử logic và nội dung, sau đó kiểm tra trình duyệt nếu có công cụ. Báo cáo trung thực bước nào chưa chạy được.
- Cập nhật docs/PROJECT_STATE.md, docs/ROADMAP.md và CHANGELOG.md khi hoàn thành. Chủ dự án quyết định merge/deploy.