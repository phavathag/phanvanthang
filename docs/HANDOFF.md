# PHAN VĂN THẮNG — CHECKPOINT BÀN GIAO
Cập nhật: 2026-12-03. Milestone Dev.19.3.2 (chưa phát hành). Đây là điểm khôi phục dự án cho chat mới; không phải bản phê duyệt phát hành.

## 1. Nguồn sự thật
- Repository: https://github.com/phavathag/phanvanthang
- Nhánh: feature/core-learning-020; PR #2: https://github.com/phavathag/phanvanthang/pull/2 (Draft, stacked on feature/alpha-offline-qa / PR #1).
- Lấy HEAD hiện tại từ GitHub, không suy đoán từ ngày hoặc lịch sử chat. Đọc file này tại HEAD, AGENTS.md, README.md, docs/BLUEPRINT.md (MASTER BLUEPRINT V1.0 FINAL bất biến), docs/PROJECT_STATE.md, docs/CONTENT_RULES.md, docs/ROADMAP.md, CHANGELOG.md, docs/RELEASE_QA.md. Đối chiếu push và pull_request CI theo chính SHA. Nếu CI đỏ, đọc log lỗi trước khi thêm tính năng. Chỉ làm thay đổi nhỏ, dùng cập nhật ref CAS, không force, không tự merge/deploy.
- Production: Alpha 0.1.0, GitHub Pages https://phavathag.github.io/phanvanthang/. Không thay đổi. Ngân sách tăng thêm 0đ; không backend, paid API, quảng cáo, bắt buộc tài khoản hoặc tracking. Không commit tiến độ người học, secret, bản sao cá nhân.

## 2. Hiện trạng đã xác minh
- Baseline toàn bộ CI gần nhất đã xác nhận: Dev.19.2 SHA 205a9071cb793e69839dafb2b40177eaedc8a39860a756b470e47d3756f7dba8, push 47027578374, PR 47027585015 đều success. React/TS/Vite/HashRouter, Dexie/Zod, FSRS-6 ts-fsrs 5.4.2, PWA Workbox, Hanzi Writer 3.7.3/data 2.0.1, Playwright, bốn lockfile, offline origin outage, update hai phiên bản, old V3 FSRS parity. 4 bài/24 mục/24 câu/30 glyphs. Nội dung chưa duyệt chuyên gia/HSK/phiên phản biện độc lập. Manifest 56 resources/956017 bytes revision 9fd1825f3e7ab498a4ad4817d5384da9217403daecc5aa0719a187084432b014.
- Dev.19.3 npm bootstrap lỗi edgesOut null. Dev.19.3.1 SHA c808dba26b8846cf53e96c44b9474f4a1b727215752eb62c4a6d8bd84f605914, push 47029372369 và PR 47029378238 test jobs success, Vitest 15/15, 100% lines/statements/functions, 98.24% branches (56/57) CHỈ hai module; npm ci/npm ls --all/audit moderate đạt, 0 findings. Browser jobs in_progress tại lần kiểm tra; kiểm lại trạng thái trực tiếp. Bốn ZIP 15682891648/15681963166/15683745037/15683710059 đã đối chiếu SHA-256/CRC, lock bytes và coverage summaries.
- Dev.19.3.2 tại HEAD: lockfile Vitest 57232 bytes/111 entries SHA-256 a036fc1c8c939f01705222965dc652ee7296f62b5900fe431cd32f5a749bc39c, exact blob 2d0f9831251bf3d9f13baec2252c0b141b9fe9e72cfd7d577864dbd3fd96fc4c; 5 lockfile chính thức, bỏ bootstrap. Thêm ca equal-due sort 16 (chưa chạy khi ghi). Vitest 4.1.12 + coverage-v8 4.1.12 + Vite 7.3.8, package test-only, scoped .npmrc legacy-peer-deps=true; npm ls --all và moderate audit phải đạt. Không hạ ngưỡng coverage hay bỏ tests. App/build ID vẫn Dev.19.2. Blueprint, runtime, schema, catalog, 4 lockfiles cũ giữ nguyên.

## 3. Biên giới an toàn
- React checkpoint chỉ localhost, database pvt-study-preview-v3 riêng; lưu thủ công/opt-in autosave, CAS, fail closed, export JSON. Không mở hoặc nâng DB người học V1/V2/V3 cũ. Không tự restore/migrate/reset hoặc forced reload.
- PWA scope localhost /dist-pwa/, assets local, precache integrity, update waiting. Hanzi yêu cầu secure context, dữ liệu/giấy phép gốc, không chấm điểm HSK hoặc ghi tiến độ luyện nét. Build sealed artifact không phải chữ ký hay approval. 
- Nội dung append-only; giữ IDs/source index/câu hỏi/đáp án cũ; backup ID mới không đọc được trên catalog cũ. Đối chiếu nguồn thật, ghi status source-checked đúng phạm vi; không tuyên bố duyệt chuyên gia. 

## 4. Việc tiếp theo theo thứ tự
1. Kiểm tra CI đúng HEAD Dev.19.3.2: 16 Vitest tests dự kiến, coverage scoped, graph, audit, tất cả Node/FSRS/Python/Playwright và reproducibility. Nếu có lỗi, sửa nhỏ và chạy lại; không coi ngưỡng là số đo.
2. Sau khi xanh, Dev.19.4 Foundation expansion lô 10–20 mục, nguồn từ điển/giáo trình thật, câu hỏi gốc; giữ backup cũ, test compatibility và Hanzi all glyphs. Đánh giá nội dung độc lập, chưa gắn HSK khi chưa đối chiếu đề cương chính thức.
3. Dev.20 Release Candidate: PR #1 QA riêng, device thật (Safari/iPhone/Android/desktop), kế hoạch backup/migration/activation ngoài localhost, kiểm tra hiệu năng và khả năng tiếp cận; không phát hành nếu chưa có lệnh rõ ràng của chủ dự án. Actions warning Node20 deprecation cần đánh giá riêng, không đổi chung với nội dung.
4. Mỗi milestone: cập nhật tài liệu này và PROJECT_STATE/ROADMAP/CHANGELOG; ghi commit, các CI link/trạng thái đã xác minh, blocker và việc tiếp theo. Không tuyên bố chạy test khi chưa chạy.

## 5. Cách tiếp tục trong chat mới
Mở chat mới trong project HSK, giữ nguyên quyền GitHub, dán câu sau:
"Tiếp tục triển khai, khắc phục và cải tiến dự án PHAN VĂN THẮNG https://github.com/phavathag/phanvanthang. Đọc docs/HANDOFF.md trên nhánh feature/core-learning-020, AGENTS.md và tài liệu được dẫn. Kiểm tra HEAD/PR #2/CI đúng SHA rồi thực hiện công việc kế tiếp, commit thay đổi thực tế. Giữ nguyên MASTER BLUEPRINT V1.0 FINAL và dữ liệu học. Không tự merge/deploy. Cập nhật HANDOFF sau mỗi milestone."
Không cần chép toàn bộ chat cũ. GitHub lưu mã nguồn, lịch sử commit và tài liệu; ngữ cảnh hội thoại riêng không được đảm bảo chuyển nguyên vẹn. Nếu chat mới không đọc được repo, cung cấp bản HANDOFF.md và kết nối lại GitHub. Không cung cấp token/secret. Dữ liệu học cá nhân sao lưu bằng JSON riêng trên thiết bị, không đưa lên repo.
