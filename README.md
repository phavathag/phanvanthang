# PHAN VĂN THẮNG – Nền tảng tự học tiếng Trung
Website: https://phavathag.github.io/phanvanthang/

Dự án giáo dục miễn phí, một người vận hành cùng ChatGPT. Thiết kế chính thức: [MASTER BLUEPRINT V1.0 FINAL](docs/BLUEPRINT.md). Bản Alpha 0.1.1 đang được đề xuất trong nhánh phát triển; bản phát hành hiện tại trên main là 0.1.0. Giáo trình chưa được chuyên gia tiếng Trung kiểm duyệt.

## Vận hành
- Website tĩnh, HTML/CSS/JavaScript, không cần npm install, backend hay API trả phí.
- GitHub Pages: Deploy from a branch, main, /(root). Giữ nguyên .nojekyll.
- Kiểm tra logic: Node.js 22, chạy `node --test tests/alpha.test.mjs`.
- Kiểm thử trình duyệt (chỉ công cụ phát triển, không phụ thuộc runtime): `python -m pip install playwright==1.57.0`, `python -m playwright install chromium`, `python tests/browser_smoke.py`. Dùng `--memory-only` nếu localhost bị chặn; chế độ này không kiểm tra lưu bền vững/offline thật.
- Để thử PWA, mở website qua HTTPS, chờ Service Worker hoạt động, tải lại rồi thử chế độ máy bay. Tính năng chỉ được nghiệm thu sau khi thử trên thiết bị thật.
- Lưu tiến độ cục bộ, xuất JSON trong Cá nhân trước khi xóa dữ liệu trình duyệt. Không tải tệp sao lưu lên GitHub.

Xem [trạng thái](docs/PROJECT_STATE.md), [kế hoạch](docs/ROADMAP.md), [quy tắc nội dung](docs/CONTENT_RULES.md) và [quy tắc AI](AGENTS.md).

## V0.2 Core – nhánh phát triển
- `content/foundation.json`: bản trích xuất nguyên vẹn của bài nhập môn Alpha; test kiểm tra không lệch nội dung. Alpha hiện vẫn dùng dữ liệu inline.
- `src/core/learning.ts`: kiểm tra catalog, kế hoạch học theo thời gian, chấm trắc nghiệm, chuyển đổi backup v1 sang mô hình v2 trong bộ nhớ. Chưa ghi đè dữ liệu hay kết nối UI.
- Kiểm tra: `tsc -p tsconfig.core.json` (TypeScript 5.8.3), `node --experimental-strip-types --test tests/core.test.mjs` (Node.js 22). CI cài TypeScript phiên bản cố định, chỉ dùng khi phát triển.
- PR V0.2 phụ thuộc nhánh PR #1. Không phát hành trước khi PR #1 được nghiệm thu. React/Vite/Zod/Dexie/FSRS chưa tích hợp; npm bị lỗi DNS trong môi trường cục bộ.

## V0.2.0-dev.2 – tích hợp Alpha UI
- Website phát triển dùng catalog JSON và Core TypeScript đã biên dịch, nhúng vào index.html để giữ khả năng chạy độc lập; không cần thư viện runtime hoặc API.
- Sau khi sửa giáo trình/core: dùng TypeScript 5.8.3, chạy `node scripts/sync-core.mjs` rồi `node scripts/sync-core.mjs --check`. CI kiểm tra tệp HTML sinh ra không bị lệch. UI Alpha hiện chỉ hỗ trợ đúng foundation-01.
- Kế hoạch hôm nay dùng tiến độ thực, gợi ý từ mới/ôn đến hạn; chấm bài dùng gradeLesson. Chưa tự động điều phối toàn bộ buổi học. Lưu trữ vẫn dùng schema v1; migration v2 chỉ dùng trong bộ nhớ để tính kế hoạch. Không đổi kho IndexedDB.
- Kiểm thử cục bộ: 21/21 Node, TypeScript strict và kiểm tra build đạt; 8/8 Chromium chế độ memory-only đạt. HTTP localhost bị chặn; chưa kiểm thử IndexedDB, offline thật, backup/restore qua HTTP và Safari/iPhone. Không phát hành trước khi nghiệm thu.
