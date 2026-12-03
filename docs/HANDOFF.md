# Bàn giao dự án PHAN VĂN THẮNG

Cập nhật 2026-12-03, milestone Dev.19.2 (chưa phát hành).

- Repo: https://github.com/phavathag/phanvanthang
- Nhánh làm việc: feature/core-learning-020; PR #2 Draft, phụ thuộc PR #1 feature/alpha-offline-qa. Không merge/deploy nếu chưa có lệnh rõ ràng của chủ dự án.
- Trước khi tiếp tục: đọc AGENTS.md, docs/BLUEPRINT.md (MASTER BLUEPRINT V1.0 FINAL bất biến), docs/PROJECT_STATE.md, docs/CONTENT_RULES.md, docs/ROADMAP.md, CHANGELOG.md và docs/RELEASE_QA.md. Lấy HEAD hiện tại từ PR, tra push + pull_request CI đúng SHA, đọc log lỗi trước khi sửa. Không mặc định trạng thái của CI trong tài liệu là hiện tại.
- Baseline đã xác minh: Dev.19.1 SHA 4c346432628f9e19629dccef3272bf51b23d6f6d067caad08e92eb2959b4b897, push 47025804045, PR 47025810858 đều xanh. React/TS/Vite/HashRouter, Dexie/Zod, ts-fsrs 5.4.2 FSRS-6, vite-plugin-pwa/Workbox, Hanzi Writer 3.7.3/data 2.0.1, Playwright, bốn lockfile đã đạt QA cách ly. Không dùng backend/CDN runtime/paid API, chi phí tăng thêm 0đ.
- Dev.19.2: hai bài mới số đếm 0–11; tổng 4 bài/24 mục/24 câu/30 chữ Hán. Giữ nguyên hai bài cũ và schema. CI mới phải nghiệm thu old backup V1/V2/V3, unlock, all glyphs, offline/update, reproducible artifact và audit. Không coi nội dung đã chuyên gia duyệt hoặc đã xác minh HSK. Kiểm thử mới chưa nghiệm thu khi ghi bàn giao.
- Lưu trữ React chỉ bật localhost, database pvt-study-preview-v3 độc lập, lưu chủ động/opt-in autosave, CAS, fail closed, JSON export. Không mở/upgrade DB người học cũ; PWA scope riêng /dist-pwa/ trên localhost. Không tự migrate/restore/reset hoặc forced reload. Thiết bị thật và kích hoạt ngoài localhost pending.
- Sau khi Dev.19.2 xanh: Dev.19.3 tích hợp Vitest (pin dependency, lockfile thật, không bỏ test cũ), rồi Dev.20 Release Candidate. Tiếp tục mở rộng Foundation theo lô nhỏ và nguồn thật; không thêm schema/IDs cũ nếu không có migration. PR #1 vẫn cần nghiệm thu độc lập. Production Alpha 0.1.0 không thay đổi.
- Báo cáo chỉ những kiểm thử thực sự chạy; ghi SHA, link CI và blocker. Nếu đổi chat, dán URL repo và yêu cầu đọc tài liệu này, tiếp tục từ HEAD thực tế, không hỏi lại thông tin đã có.
