# PHAN VĂN THẮNG – Nền tảng tự học tiếng Trung
Website: https://phavathag.github.io/phanvanthang/

Dự án giáo dục miễn phí, một người vận hành cùng ChatGPT. Thiết kế chính thức: [MASTER BLUEPRINT V1.0 FINAL](docs/BLUEPRINT.md). Bản Alpha 0.1.1 đang được đề xuất trong nhánh phát triển; bản phát hành hiện tại trên main là 0.1.0. Giáo trình chưa được chuyên gia tiếng Trung kiểm duyệt.

## Vận hành
- Website tĩnh, HTML/CSS/JavaScript, không cần npm install, backend hay API trả phí.
- GitHub Pages: Deploy from a branch, main, /(root). Giữ nguyên .nojekyll.
- Kiểm tra logic: Node.js 22, chạy `node --test tests/alpha.test.mjs`.
- Để thử PWA, mở website qua HTTPS, chờ Service Worker hoạt động, tải lại rồi thử chế độ máy bay. Tính năng chỉ được nghiệm thu sau khi thử trên thiết bị thật.
- Lưu tiến độ cục bộ, xuất JSON trong Cá nhân trước khi xóa dữ liệu trình duyệt. Không tải tệp sao lưu lên GitHub.

Xem [trạng thái](docs/PROJECT_STATE.md), [kế hoạch](docs/ROADMAP.md), [quy tắc nội dung](docs/CONTENT_RULES.md) và [quy tắc AI](AGENTS.md).
