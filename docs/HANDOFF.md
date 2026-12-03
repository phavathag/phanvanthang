# Bàn giao dự án PHAN VĂN THẮNG

Cập nhật 2026-12-03, milestone Dev.19.3 (chưa phát hành).

- Repo: https://github.com/phavathag/phanvanthang
- Nhánh làm việc: feature/core-learning-020; PR #2 Draft, phụ thuộc PR #1 feature/alpha-offline-qa. Không merge/deploy nếu chưa có lệnh rõ ràng của chủ dự án.
- Trước khi tiếp tục: đọc AGENTS.md, docs/BLUEPRINT.md (MASTER BLUEPRINT V1.0 FINAL bất biến), docs/PROJECT_STATE.md, docs/CONTENT_RULES.md, docs/ROADMAP.md, CHANGELOG.md và docs/RELEASE_QA.md. Lấy HEAD hiện tại từ PR, tra push + pull_request CI đúng SHA, đọc log lỗi trước khi sửa. Không mặc định trạng thái của CI trong tài liệu là hiện tại.
- Baseline đã xác minh: Dev.19.2 SHA 205a9071cb793e69839dafb2b40177eaedc8a39860a756b470e47d3756f7dba8, push 47027578374, PR 47027585015 đều xanh. React/TS/Vite/HashRouter, Dexie/Zod, ts-fsrs 5.4.2 FSRS-6, vite-plugin-pwa/Workbox, Hanzi Writer 3.7.3/data 2.0.1, Playwright, bốn lockfile đã đạt QA cách ly. Không dùng backend/CDN runtime/paid API, chi phí tăng thêm 0đ.
- Dev.19.2: hai bài số đếm 0–11, tổng 4 bài/24 mục/24 câu/30 chữ Hán; CI đã xác minh old backup V1/V2/V3, real FSRS history parity, unlock, all glyphs, offline/update, reproducible artifact và 4 audit 0 findings. Giữ nguyên bài cũ/schema. Chưa chuyên gia/phiên phản biện độc lập hoặc mapping HSK.
- Dev.19.3: package test-only architecture-preview/unit-tests pin Vitest 4.1.12 + coverage-v8 4.1.12 + Vite 7.3.8, 15 tests actual study-store/FSRS session, coverage scoped 2 modules (80/80/80/65). CI bootstrap lockfile thứ năm; local registry DNS EAI_AGAIN. Cần kiểm CI đúng HEAD, xử lý lỗi thực tế, thu lock từ hai log/ZIP, đối chiếu SHA-256 và commit, bỏ bootstrap. Không tuyên bố CI/coverage đạt trước khi đọc log. Bốn lockfile cũ và runtime không đổi.
- Lưu trữ React chỉ bật localhost, database pvt-study-preview-v3 độc lập, lưu chủ động/opt-in autosave, CAS, fail closed, JSON export. Không mở/upgrade DB người học cũ; PWA scope riêng /dist-pwa/ trên localhost. Không tự migrate/restore/reset hoặc forced reload. Thiết bị thật và kích hoạt ngoài localhost pending.
- Sau khi Dev.19.3 xanh: khóa lockfile Vitest, xác minh coverage/audit và test cũ; tiếp theo Dev.19.4 Foundation expansion rồi Dev.20 Release Candidate. Tiếp tục mở rộng Foundation theo lô nhỏ và nguồn thật; không thêm schema/IDs cũ nếu không có migration. PR #1 vẫn cần nghiệm thu độc lập. Production Alpha 0.1.0 không thay đổi.
- Báo cáo chỉ những kiểm thử thực sự chạy; ghi SHA, link CI và blocker. Nếu đổi chat, dán URL repo và yêu cầu đọc tài liệu này, tiếp tục từ HEAD thực tế, không hỏi lại thông tin đã có.
