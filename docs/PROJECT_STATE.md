# PROJECT_STATE

## Ngày 2026-12-02
- Repository chuẩn: phavathag/phanvanthang. Không dùng đường dẫn cũ phavathag-debug.
- GitHub Pages build từ main, /(root). Workflow pages build and deployment run 46924391548 đã completed/success trên commit 114fba47196fa69efb79dd75868a845d8fdd9299144fd1365d43b73b3eb3abdb. Chưa xác minh truy cập URL trực tiếp bằng trình duyệt.
- Phần mềm live theo commit trên: Alpha 0.1.0 (index.html độc lập, một bài chào hỏi, sáu mẫu từ, SRS đơn giản, schema backup v1).
- Đề xuất 0.1.1: bổ sung manifest, biểu tượng SVG sử dụng logo pastel hiện có, Service Worker giới hạn phạm vi dự án, trạng thái offline trong Cá nhân và bộ regression test Node.js.
- Kiểm thử bản 0.1.1 cục bộ: 9/9 đạt (cú pháp, nội dung/ID, schema, lịch ôn, giả lập Service Worker). Chưa kiểm thử trình duyệt thực tế do môi trường chặn file/localhost. Chưa xác nhận cài PWA iOS, hoạt động ngoại tuyến trên Safari hay CI của nhánh mới.
- Giữ nguyên dữ liệu bài học, ID, storage key và schema. Không có React/TS/Vite/FSRS thực tế ở Alpha. Không tuyên bố đã hoàn thành chúng.
- Chỉ merge/deploy sau khi chủ dự án kiểm tra PR, sau đó kiểm tra Actions và website trên iPhone.

## Việc tiếp theo
1. Nghiệm thu PWA và sao lưu/phục hồi trên thiết bị.
2. Xây core theo kiến trúc mục tiêu trên nhánh riêng; bảo đảm tương thích dữ liệu.
3. Bổ sung bài nhập môn Pinyin và thanh điệu có nguồn đối chiếu. Chưa mở rộng HSK 1 trước khi nền tảng ổn định.
