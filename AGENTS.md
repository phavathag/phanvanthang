# Quy tắc AI cho dự án PHAN VĂN THẮNG

- Đọc README.md, docs/BLUEPRINT.md, docs/PROJECT_STATE.md và docs/CONTENT_RULES.md trước khi thay đổi.
- Ngân sách tăng thêm 0đ; một người vận hành; ChatGPT hỗ trợ viết mã và nội dung. GitHub Pages public, GitHub Actions tiêu chuẩn. Không backend, API AI runtime, API trả phí, tài khoản bắt buộc, quảng cáo hay theo dõi.
- Chỉ làm nhiệm vụ nhỏ; tránh viết lại phần không liên quan. Giữ ID bài học, từ vựng và schema sao lưu tương thích; nếu đổi schema, phải có migration và kiểm thử.
- Không bịa nguồn, kiểm thử hoặc tình trạng đã duyệt; phân biệt nội dung tham chiếu, AI tạo và kiến thức chưa xác minh. Không tuyên bố chuyên gia duyệt.
- Không commit khóa API, dữ liệu cá nhân hoặc tệp sao lưu học tập.
- Kiểm thử logic và nội dung, sau đó kiểm tra trình duyệt nếu có công cụ. Báo cáo trung thực bước nào chưa chạy được.
- Cập nhật docs/PROJECT_STATE.md, docs/ROADMAP.md và CHANGELOG.md khi hoàn thành. Chủ dự án quyết định merge/deploy.
- Giữ README/HANDOFF/PROJECT_STATE/ROADMAP/CHANGELOG gọn và nhất quán: HANDOFF chỉ ghi trạng thái hiện tại, CI, gate và bước tiếp; chi tiết vào tài liệu nhiệm vụ. Dẫn link commit cố định cho lịch sử, không tạo bản sao toàn văn mới chỉ để lưu nhật ký. Khi dọn tệp, kiểm exact SHA, tham chiếu và pin, giữ khả năng phục hồi; không xóa nguồn/chứng cứ/fixture còn dùng, không rewrite history/force push.
- Overlay độ bao phủ HSK1 từ CT13 dùng chung `scripts/check-hsk1-coverage-chain.mjs`; không tạo checker riêng mới nếu schema chung đáp ứng. P/S/G chỉ là thiết kế biên tập, không phải điểm hoặc nghiệm thu.
