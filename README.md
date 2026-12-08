# PHAN VĂN THẮNG – Nền tảng tự học tiếng Trung
Website: https://phavathag.github.io/phanvanthang/

Dự án giáo dục miễn phí, một người vận hành cùng ChatGPT. Thiết kế chính thức: [MASTER BLUEPRINT V1.0 FINAL](docs/BLUEPRINT.md). Production hiện là V0.1.0 Alpha trên main. Nhánh `feature/core-learning-020` (PR #2 Draft) chứa V0.2.0 DEV; chưa được phê duyệt phát hành. Giáo trình chưa được chuyên gia tiếng Trung kiểm duyệt.

## Bắt đầu tại đây (DEV — 2026-12-08)

- [HANDOFF — điểm tiếp nối](docs/HANDOFF.md): đọc trước khi tiếp tục. Dev.20.97, PR #2 Draft; không merge/deploy/import. CI #946/#947 exact QA-only parent PASS; [issue #3](https://github.com/phavathag/phanvanthang/issues/3) mitigation verified, historical #944 failure retained; tracking open. [I3 evidence](docs/HSK1_EARLY_EVIDENCE_I3.md): 71/50 early occurrence rows, 135 links, 8 grammar candidates; CI I3 pending (Dev.20.97 unchanged).
- [PROJECT_STATE](docs/PROJECT_STATE.md) · [ROADMAP](docs/ROADMAP.md) · [CHANGELOG](CHANGELOG.md) · [AGENTS](AGENTS.md) · [CONTENT_RULES](docs/CONTENT_RULES.md).
- HSK1: [baseline 59 mục](docs/HSK1_COMMUNICATIVE_COVERAGE.json), [CT08–11](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.md), [CT12](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.md), [CT13](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT13.json). [CT14 overlay](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT14.json), [CT15 overlay](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT15.json), [CT16 overlay](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT16.json): 59P/0S/0G, mọi mục có thiết kế trực tiếp từng phần; không phải năng lực người học hay tỷ lệ hoàn thành HSK1. [CT13 nội dung và bộ thực hành](docs/HSK1_TASK_BRIDGE_11.md); [CT14 phản biện và bộ thực hành](docs/HSK1_TASK_BRIDGE_12.md), chưa audio/duyệt. [CT15 phản biện và bộ thực hành ăn uống/nấu ăn](docs/HSK1_TASK_BRIDGE_13.md), chưa audio/duyệt; [CT16 phản biện và bộ thực hành trường/sau giờ](docs/HSK1_TASK_BRIDGE_14.md), chưa audio/duyệt; [audit chiều sâu 59 mục](docs/HSK1_COMMUNICATIVE_RESIDUAL_AUDIT.md): 11 A / 48 B, không nâng P; [trình tự HSK1 V1](docs/HSK1_CURRICULUM_SEQUENCE.md): 41 buổi giới thiệu 300 mục, 246 nhận đọc, 100 chữ viết chung HSK1–2, 74 R1 và 59 mục giao tiếp; chưa nhập. [P01/P02 draft](docs/HSK1_SEQUENCE_P01_P02.md): 17 từ/17 bài nhận diện; R2 rà nguồn/Pinyin ứng viên, 8 thẻ chuyển giao, chưa phản biện độc lập hoặc nhập. [P03/P04 draft](docs/HSK1_SEQUENCE_P03_P04.md): 16 từ/31 dòng/16 câu nhận diện/8 thẻ, R2 thêm 4 phiếu đọc/10 kiểm tra dữ kiện/5 kiểm tra ngữ pháp; 92/300 mục có nội dung ban đầu, chưa nhập. [P05/P06 draft](docs/HSK1_SEQUENCE_P05_P06.md): 16 từ/28 dòng/16 khóa ổn định; R2 mốc chung/10 thẻ, 4 phiếu đọc/12 checks/3 grammar checks, 11 chữ viết ôn. 108/300 mục có nội dung ban đầu, chưa nhập. [P07/P08 draft](docs/HSK1_SEQUENCE_P07_P08.md): 17 từ/33 dòng/17 mẫu số/4 bài nửa, 17 bài nhận diện/10 thẻ/2 mốc/4 phiếu đọc/12 checks/6 grammar checks. R2 cùng phía biên soạn; 125/300 mục có nội dung ban đầu, chưa nhập. [P09/P10 draft](docs/HSK1_SEQUENCE_P09_P10.md): 16 từ/39 dòng/16 khóa, R2 5 sửa cú pháp thời lượng/18 mẫu giờ, thời lượng, thứ tự/7 bài phân biệt/3 bài chức năng/10 thẻ/4 phiếu đọc/14 checks/7 grammar checks. 141/300 mục có nội dung ban đầu, chưa nhập. [P11/P12 draft](docs/HSK1_SEQUENCE_P11_P12.md): 16 từ/45 dòng/16 khóa, R2 29 mẫu lịch-năm-buổi/2 sớm-muộn/2 hỏi lại/2 đối chiếu ngữ pháp/10 thẻ/5 phiếu đọc/15 checks/5 grammar checks. 157/300 mục có nội dung ban đầu, chưa nhập. [P13/P14 R2](docs/HSK1_SEQUENCE_P13_P14.md#10-r2--rà-soát-sinh-hoạt-và-việc-học): 17 từ/9 nhận đọc/2 viết, 45 dòng/17 khóa, 12 thẻ/5 phiếu/17 checks, 174/300 nội dung ban đầu; [P15/P16 R2](docs/HSK1_SEQUENCE_P15_P16.md#10-r2--rà-soát-năng-lực-và-lời-đề-nghị): 17 từ/13 nhận đọc/4 viết, 46 dòng/17 khóa, 16 thẻ/8 cặp, 2 bài vật chỉ, 5 phiếu/16 checks, 10 R1 checks; 191/300 nội dung ban đầu, chưa nhập. [P17/P18 R2](docs/HSK1_SEQUENCE_P17_P18.md#10-r2--rà-soát-cảm-xúc-nhu-cầu-và-điện-thoại): 16 từ/12 nhận đọc/2 viết, 55 dòng/16 khóa, 20 thẻ/10 cặp, 8 phiếu/26 checks, 15 R1 checks/10 checkpoint; 207/300 nội dung ban đầu, chưa nhập. [P19/P20 R2](docs/HSK1_SEQUENCE_P19_P20.md#10-r2--rà-soát-thể-của-hành-động-và-ăn-uống): 13 từ/13 nhận đọc/2 viết, 69 dòng/13 khóa, 15 mẫu ranh giới 了, 杯/10 lượt, 22 thẻ/11 cặp, 10 phiếu/37 checks, 19 R1 checks/10 checkpoint; 220/300 nội dung ban đầu, chưa nhập. [P21/P22 R2](docs/HSK1_SEQUENCE_P21_P22.md#10-r2--rà-soát-ba-bữa-sở-thích-và-nấu-ăn): 16 từ/8 nhận đọc/1 viết, 77 dòng/16 khóa, 26 thẻ/13 cặp, 14 phiếu/49 checks, 12 R1 checks/3 checkpoint, 23 kiểm tra ranh giới chọn, thực đơn đảo nhãn và ghi chú văn hóa; 236/300 nội dung ban đầu, chưa nhập. [P23/P24 R2](docs/HSK1_SEQUENCE_P23_P24.md#10-r2--rà-soát-mua-hàng-giá-và-lượng-từ): 17 từ/13 nhận đọc/1 viết, 92 dòng/17 khóa, 26 thẻ/13 cặp, 14 phiếu/55 checks, 16 R1 checks/3 checkpoint, tổng giá và tồn hàng, ẩn ghi chú đọc; 253/300 nội dung ban đầu, chưa nhập. [P25/P26 R2](docs/HSK1_SEQUENCE_P25_P26.md): 15 từ/17 nhận đọc/1 viết, 96 dòng/15 khóa, 32 thẻ/16 cặp, 17 phiếu/65 checks, 16 R1 checks/3 checkpoint, giờ đến có buổi sáng, có/không đi taxi, sở hữu và giá; 268/300 nội dung ban đầu, chưa nhập. [P27/P28 R2](docs/HSK1_SEQUENCE_P27_P28.md): 12 từ/9 nhận đọc/0 viết, 74 dòng/12 khóa, 26 thẻ/13 cặp, 15 phiếu/59 checks, 6 R1 checks/1 checkpoint; 280/300 nội dung ban đầu, chưa nhập. [P29/P30 R2](docs/HSK1_SEQUENCE_P29_P30.md): 15 từ/9 nhận đọc/0 viết, 86 dòng/15 khóa, 30 thẻ/15 cặp, 19 phiếu/64 checks, 6 R1 checks/1 checkpoint; 1 ngoại lệ cụm nhiệm vụ 多休息, 1 chỉnh Pinyin D50; 295/300 nội dung ban đầu, chưa nhập. [P31 R2](docs/HSK1_SEQUENCE_P31.md): 5 từ/6 nhận đọc/2 viết chung HSK1–2, 54 dòng/5 khóa, 2 demo ly hợp có chiếu ví dụ, 18 thẻ/9 cặp, 14 phiếu/48 checks, 10 R1 checks/2 checkpoint, 15 đối chiếu; 300/300 nội dung ban đầu theo sequence, chưa nhập; kế hoạch 246 nhận đọc, 95/100 viết chung (5 deferred). [Inventory I1](docs/HSK1_SEQUENCE_INVENTORY_AUDIT.md): 300/300 mục thực tế, không thiếu/trùng; 175 nhận đọc/45 viết chung explicit P (71/50 early mới xác minh kế hoạch), 66/74 R1 có structured checks, 38/59 task tags, overlay 59P/0S/0G không đổi; 3 Pinyin/17 metadata/12 association cần phân loại. [I2 đối soát](docs/HSK1_SEQUENCE_SOURCE_RECONCILIATION.md): 241/241 P locator/reading, 24/24 entry mặt chữ, 3 Pinyin/17 metadata/12 association đã phân loại; đề xuất chưa áp dụng, không đổi blob ghim. Tiếp theo audit evidence 10 buổi đầu/R1 sau exact I2 CI; chưa nghiệm thu.
- [Bản đồ ngân hàng nghe/đọc](docs/HSK1_PILOT_TASK_MAP.md) · [Bản đồ giao tiếp](docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md) · [HSK1 review gate](docs/HSK1_REVIEW_GATE.md). Không import khi chưa qua gate.
- [DEVICE_QA](docs/DEVICE_QA.md) · [RC_ACCEPTANCE](docs/RC_ACCEPTANCE.md) · [RELEASE_QA](docs/RELEASE_QA.md) · [MIGRATION_PREFLIGHT](docs/MIGRATION_PREFLIGHT.md). Candidate Dev.20.19 ghim riêng, Dev.20.20 kit riêng; không trộn artifact hoặc tự đổi candidate.
- React/TypeScript/Vite, local/offline-first; FSRS-6, Dexie/Zod, PWA và Hanzi Writer. Không backend, API trả phí, tài khoản bắt buộc, quảng cáo hoặc tracking. Tệp nguồn riêng, backup, báo cáo, gói neutral và receipt giữ ngoài repo. Không coi CI là nghiệm thu thiết bị, âm thanh hoặc chuyên gia.

Kiểm tra overlay tích lũy bằng `node scripts/check-hsk1-coverage-chain.mjs --self-test` (Node 22); chỉ kiểm cấu trúc và mã ghim. CI chạy các kiểm thử cũ, không thay dữ liệu người học.

## Vận hành Alpha (hướng dẫn lịch sử, không áp dụng cho React DEV)
- Website tĩnh, HTML/CSS/JavaScript, không cần npm install, backend hay API trả phí.
- GitHub Pages: Deploy from a branch, main, /(root). Giữ nguyên .nojekyll.
- Kiểm tra logic: Node.js 22, chạy `node --test tests/alpha.test.mjs`.
- Kiểm thử trình duyệt (chỉ công cụ phát triển, không phụ thuộc runtime): `python -m pip install playwright==1.57.0`, `python -m playwright install chromium`, `python tests/browser_smoke.py`. Dùng `--memory-only` nếu localhost bị chặn; chế độ này không kiểm tra lưu bền vững/offline thật.
- Để thử PWA, mở website qua HTTPS, chờ Service Worker hoạt động, tải lại rồi thử chế độ máy bay. Tính năng chỉ được nghiệm thu sau khi thử trên thiết bị thật.
- Lưu tiến độ cục bộ, xuất JSON trong Cá nhân trước khi xóa dữ liệu trình duyệt. Không tải tệp sao lưu lên GitHub.

Xem [trạng thái](docs/PROJECT_STATE.md), [kế hoạch](docs/ROADMAP.md), [quy tắc nội dung](docs/CONTENT_RULES.md) và [quy tắc AI](AGENTS.md).


## Tra cứu lịch sử

Bản đầy đủ ngay trước lần dọn dẹp: commit [ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/HANDOFF.md). Không tạo thêm bản sao toàn văn trong cây hiện hành; các liên kết cố định giữ nguyên dữ liệu lịch sử. [README nguyên văn](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md). Các heading cũ bên dưới giữ để điều hướng; không lấy trạng thái lịch sử làm HEAD.

## V0.2 Core – nhánh phát triển (lịch sử, không phải trạng thái HEAD)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#v02-core--nh%C3%A1nh-ph%C3%A1t-tri%E1%BB%83n-l%E1%BB%8Bch-s%E1%BB%AD-kh%C3%B4ng-ph%E1%BA%A3i-tr%E1%BA%A1ng-th%C3%A1i-head).

## V0.2.0-dev.2 – tích hợp Alpha UI

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#v020-dev2--t%C3%ADch-h%E1%BB%A3p-alpha-ui).

## V0.2.0-dev.3 – Multi-Lesson Engine

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#v020-dev3--multi-lesson-engine).

## V0.2.0-dev.4 – Exercise Engine

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#v020-dev4--exercise-engine).

## V0.2.0-dev.5 – FSRS foundation

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#v020-dev5--fsrs-foundation).

## Dev.6 – Review state and CI repair

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev6--review-state-and-ci-repair).

## 2026-12-03 – Dev.7: khắc phục CI và nghiệm thu checkout

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev7-kh%E1%BA%AFc-ph%E1%BB%A5c-ci-v%C3%A0-nghi%E1%BB%87m-thu-checkout).

## Dev.8 – V3 atomic storage and CI follow-up

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev8--v3-atomic-storage-and-ci-follow-up).

## 2026-12-03 – Dev.9: FSRS runtime build

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev9-fsrs-runtime-build).

## Dev.10 – Smart Review session and panel

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev10--smart-review-session-and-panel).

## Dev.11 – Isolated full V3 application preview

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev11--isolated-full-v3-application-preview).

## Dev.12 – Release integrity and browser QA

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev12--release-integrity-and-browser-qa).

## 2026-12-03 – Dev.13: release candidate QA gate (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev13-release-candidate-qa-gate-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.14: release hardening (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev14-release-hardening-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.15: architecture foundation (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev15-architecture-foundation-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.15.1: architecture build repair (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev151-architecture-build-repair-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.15.2: dependency lock and reproducibility (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev152-dependency-lock-and-reproducibility-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.16: Dexie/Zod data-layer QA (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev16-dexiezod-data-layer-qa-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.16.1: data-layer hardening and read-only backup viewer (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev161-data-layer-hardening-and-read-only-backup-viewer-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.17: interactive learning workspace (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev17-interactive-learning-workspace-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.17.1: explicit persistent learning checkpoint (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev171-explicit-persistent-learning-checkpoint-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.17.2: opt-in autosave hardening (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev172-opt-in-autosave-hardening-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.18: isolated React PWA integration (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev18-isolated-react-pwa-integration-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.18.1: PWA update and build-chain security hardening (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev181-pwa-update-and-build-chain-security-hardening-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.18.2: locked PWA toolchain and release integrity (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev182-locked-pwa-toolchain-and-release-integrity-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19: Hanzi Writer practice (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev19-hanzi-writer-practice-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19.1: locked Hanzi toolchain and glyph integrity (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev191-locked-hanzi-toolchain-and-glyph-integrity-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19.2: Foundation numbers 0–11 (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev192-foundation-numbers-011-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19.3: isolated Vitest integration (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev193-isolated-vitest-integration-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19.3.1: Vitest npm resolver compatibility (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev1931-vitest-npm-resolver-compatibility-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## 2026-12-03 – Dev.19.3.2: locked Vitest and durable handoff (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#2026-12-03--dev1932-locked-vitest-and-durable-handoff-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.19.4 – Foundation expansion (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev194--foundation-expansion-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.19.4.1 — HSK reference audit (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev1941--hsk-reference-audit-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.0 — RC preparation (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev200--rc-preparation-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.1 — CI runtime hardening (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev201--ci-runtime-hardening-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.2 — Artifact pair verification (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev202--artifact-pair-verification-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.3 — PWA upload readback gate (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev203--pwa-upload-readback-gate-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.4 — All artifact upload readback (2026-12-03, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev204--all-artifact-upload-readback-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.5 – checkpoint QA (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev205--checkpoint-qa-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.6 – Kiểm tra trước chuyển phiên bản (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev206--ki%E1%BB%83m-tra-tr%C6%B0%E1%BB%9Bc-chuy%E1%BB%83n-phi%C3%AAn-b%E1%BA%A3n-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.7 – Diễn tập nhập và lưu backup (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev207--di%E1%BB%85n-t%E1%BA%ADp-nh%E1%BA%ADp-v%C3%A0-l%C6%B0u-backup-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.8 – Kiểm tra backup nghiêm ngặt trong preview (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev208--ki%E1%BB%83m-tra-backup-nghi%C3%AAm-ng%E1%BA%B7t-trong-preview-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.9 – Checkpoint preview fail closed (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev209--checkpoint-preview-fail-closed-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.10 — thử bản PWA đã xác minh trên máy tính

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2010--th%E1%BB%AD-b%E1%BA%A3n-pwa-%C4%91%C3%A3-x%C3%A1c-minh-tr%C3%AAn-m%C3%A1y-t%C3%ADnh).

## Dev.20.11 — Bộ dữ liệu tổng hợp để kiểm thử máy thật

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2011--b%E1%BB%99-d%E1%BB%AF-li%E1%BB%87u-t%E1%BB%95ng-h%E1%BB%A3p-%C4%91%E1%BB%83-ki%E1%BB%83m-th%E1%BB%AD-m%C3%A1y-th%E1%BA%ADt).

## Dev.20.12 — Báo lỗi giáo trình (preview, chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2012--b%C3%A1o-l%E1%BB%97i-gi%C3%A1o-tr%C3%ACnh-preview-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.13 — tiếp tục bài đã gặp đủ từ nhưng chưa hoàn thành (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2013--ti%E1%BA%BFp-t%E1%BB%A5c-b%C3%A0i-%C4%91%C3%A3-g%E1%BA%B7p-%C4%91%E1%BB%A7-t%E1%BB%AB-nh%C6%B0ng-ch%C6%B0a-ho%C3%A0n-th%C3%A0nh-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.14 — nghe từ vựng TTS cục bộ (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2014--nghe-t%E1%BB%AB-v%E1%BB%B1ng-tts-c%E1%BB%A5c-b%E1%BB%99-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.15 — tự nhớ lại trong Sổ tay lỗi sai (chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2015--t%E1%BB%B1-nh%E1%BB%9B-l%E1%BA%A1i-trong-s%E1%BB%95-tay-l%E1%BB%97i-sai-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.16 — nghe mẫu sau khi mở đáp án thẻ ôn FSRS (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2016--nghe-m%E1%BA%ABu-sau-khi-m%E1%BB%9F-%C4%91%C3%A1p-%C3%A1n-th%E1%BA%BB-%C3%B4n-fsrs-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.17 — điều hướng câu chưa trả lời và phản hồi kiểm tra (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2017--%C4%91i%E1%BB%81u-h%C6%B0%E1%BB%9Bng-c%C3%A2u-ch%C6%B0a-tr%E1%BA%A3-l%E1%BB%9Di-v%C3%A0-ph%E1%BA%A3n-h%E1%BB%93i-ki%E1%BB%83m-tra-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.18 — focus kết quả và làm lại bài kiểm tra (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2018--focus-k%E1%BA%BFt-qu%E1%BA%A3-v%C3%A0-l%C3%A0m-l%E1%BA%A1i-b%C3%A0i-ki%E1%BB%83m-tra-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.19 — focus điều hướng Smart Review (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2019--focus-%C4%91i%E1%BB%81u-h%C6%B0%E1%BB%9Bng-smart-review-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).

## Dev.20.19 — ghim candidate đã qua CI và rút gọn bàn giao (2026-12-03; chưa phát hành)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/README.md#dev2019--ghim-candidate-%C4%91%C3%A3-qua-ci-v%C3%A0-r%C3%BAt-g%E1%BB%8Dn-b%C3%A0n-giao-2026-12-03-ch%C6%B0a-ph%C3%A1t-h%C3%A0nh).
