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

## V0.2.0-dev.3 – Multi-Lesson Engine
- Giao diện chung cho catalog nhiều bài; mở khóa tuần tự sau khi xem đủ từ và đạt bài kiểm tra trong luồng học; truy cập URL trực tiếp cũng kiểm tra mở khóa.
- Bài 02 thử nghiệm: Xưng hô và giới thiệu tên (6 từ, 6 câu hỏi). Bài 01 giữ nguyên. Chữ Hán, Pinyin và nghĩa bài 02 được đối chiếu Chinese Tools, MDBG/CC-CEDICT và Cambridge; ví dụ/câu hỏi tự biên soạn, chưa chuyên gia duyệt, chưa đối chiếu đề cương HSK.
- V2 đọc và chuyển dữ liệu v1 vào bộ nhớ, ghi vào kho riêng pvt-learning-v2 khi có thay đổi; giữ nguyên kho v1. V2 đọc backup v1/v2. Không đồng bộ ngược V2 sang v1. Reset V2 không xóa V1. Nếu dữ liệu lưu không hợp lệ, không ghi đè và cảnh báo chỉ lưu trong phiên.
- Sổ tay lỗi sai hiển thị câu sai trong lần làm bài có dữ liệu chi tiết gần nhất của từng bài; không suy đoán lỗi từ lịch sử V1.
- Kiểm thử 27/27 logic (gồm mock localStorage), 11/11 luồng giao diện Chromium memory-only, TypeScript strict và đồng bộ HTML đạt. Thử HTTP bị ERR_BLOCKED_BY_ADMINISTRATOR; kiểm thử IndexedDB thực, reload, offline, backup/restore và Safari chưa nghiệm thu. CI đã có bài kiểm tra migration IndexedDB; chưa chạy trên GitHub.

## V0.2.0-dev.4 – Exercise Engine
- Mục Kiểm tra → Luyện tập đa dạng; chỉ luyện bài đã mở khóa và xem đủ từ. Bộ sinh bài và chấm đáp án TypeScript dùng catalog hiện có, xáo trộn xác định theo seed.
- Ghép từ/nghĩa, nhận diện Pinyin, nhập chữ Hán, nghe chọn nghĩa bằng giọng Quan thoại cục bộ. Bài 02 có thêm sắp xếp câu đã dạy trong phần intro; không thêm từ vựng mới. Không yêu cầu phân biệt từ đồng âm chỉ qua âm thanh. Câu gõ chấm khớp chữ giản thể, ghép/sắp xếp tính đúng khi tất cả đúng; có thể bỏ qua.
- Điểm luyện tập chỉ tồn tại trong phiên, không sửa điểm kiểm tra, mở khóa bài, sổ tay lỗi sai, lịch ôn hoặc schema V2. Không tuyên bố đánh giá phát âm/HSK. Bài tập AI thử nghiệm chưa chuyên gia duyệt.
- Kiểm thử: TypeScript strict, đồng bộ HTML đạt; 34/34 kiểm thử Node (13 Alpha + 14 Core + 7 Exercise), 18/18 luồng Chromium memory-only, TTS có/không có giọng được mô phỏng, chưa xác minh âm thanh thật. Chạy `node --experimental-strip-types --test tests/core.test.mjs tests/exercises.test.mjs` cùng bộ Alpha. HTTP localhost vẫn bị chặn, CI/Safari/IndexedDB/offline thực tế chưa nghiệm thu.

## V0.2.0-dev.5 – FSRS foundation
- Official vendored ts-fsrs 5.4.2, MIT; migration model and adapter. Existing HTML and storage stay Dev.4.
- Local regression 34/34 and model 6/6 passed. Official compile/adapter tests pending. Run `node scripts/test-fsrs.mjs` with TypeScript 5.8.3 on PATH. See [FSRS integration](docs/FSRS_INTEGRATION.md).

## Dev.6 – Review state and CI repair
- Verified all 21 vendored upstream files byte-for-byte using Git SHA-1 blob hashes against UPSTREAM.json. Terminal DNS still blocks npm/raw GitHub. Run 46939141422 failed at checkout (remote commit ref not found); rerun accepted, still queued at inspection.
- Added pure V3 review transactions, legacy backup migration, full review history and actual due-card counts. No browser storage writes or UI changes yet. Correctly distinguish upstream log.due (previous review timestamp after first review) from previousDue and nextDue.
- TypeScript strict and 18/18 model/state tests passed locally (6 prior + 12 new), using a deliberately mocked scheduler for state tests, not FSRS math. Added actual-upstream V3 comparison test to CI; not run yet.
- CI now pins Ubuntu 24.04, checks out named ref and verifies exact expected SHA before tests, so it cannot report success on the wrong revision. This is an attempted checkout repair, not confirmed. Main remains unchanged; no release.

## 2026-12-03 – Dev.7: khắc phục CI và nghiệm thu checkout
- Run 46941376971 lỗi `fatal: mismatched algorithms: client sha1; server sha256` trước khi chạy test. Commit c9ce978 thay checkout@v4 bằng Git init đúng object format, fetch commit cụ thể hoặc ref rồi xác minh chính xác SHA, không lưu token. Hai khối workflow khớp script.
- Kiểm thử lại đúng script đã commit (hash kiểm tra nội dung de4392b6): Git 2.47.3, SHA-1/SHA-256, 7/7 đạt. Thêm tests/checkout-regression.py và kiểm tra script/workflow không lệch. TypeScript 5.8.3 strict, sync-core --check, 34/34 regression cũ và 18/18 model/state đều đạt cục bộ; tổng 59/59. Chưa chạy thư viện FSRS thật.
- Chưa có CI mới cho c9ce978 tại thời điểm kiểm tra; npm/raw GitHub/codeload không tải được vào terminal. Ưu tiên mở PR Core dựa trên PR #1 để kích hoạt nghiệm thu; không merge/deploy trước khi chủ dự án duyệt. UI và kho dữ liệu vẫn Dev.4. Mục tiêu kế tiếp: CI xanh, upstream suite, UI/storage V3, offline/Safari. Không phát sinh chi phí.

## Dev.8 – V3 atomic storage and CI follow-up
- At inspection, PR #2 is draft and open, PR #1 still open, main unchanged; no CI run for the two Dev.7 repair commits. Do not rerun old broken revisions. If no automatic run is created, owner can make a small manual commit directly to feature/core-learning-020 via GitHub UI (for example append a dated QA request to docs/PROJECT_STATE.md), then inspect Actions for that exact new SHA. No need to merge/deploy.
- Add src/review/storage.ts: isolated pvt-learning-v3 IndexedDB backend, single read/write transaction, validate full snapshot, compare-and-swap revision, explicit conflict/blocked/corrupt error, legacy loaded read-only only when no V3 exists. No writes to V1/V2. Restoration also checks revision. UI remains Dev.4; do not activate until upstream scheduler and browser QA pass.
- Local verified: dependency files core/model/state/catalog match repository hashes recorded previously. TypeScript strict and ESM emit pass, model/state/store tests 28/28 (18 previous plus 10 new), with in-memory atomic backend fixture; no claim of actual IndexedDB success. Added six isolated real IndexedDB browser checks to CI, Python syntax and ESM build pass; execution pending because Chromium local/synthetic HTTPS navigation blocked by administrator. Direct npm/codeload/CDN transfer still unavailable. Official FSRS compile/runtime not yet executed. No release.

## 2026-12-03 – Dev.9: FSRS runtime build
- GitHub run 46948031186 verified SHA-256 checkout, core sync/typecheck, alpha tests and 49/49 core/review tests. Browser job succeeded including actual HTTP/IndexedDB reload, offline navigation, backup/restore, legacy preservation and six isolated V3 IndexedDB checks. The test job stopped only at TS2339 Error.captureStackTrace. https://github.com/phavathag/phanvanthang/actions/runs/46948031186
- Add optional V8 ErrorConstructor declaration outside vendored sources, types:[] and deterministic browser bundle. All 21 upstream files verified byte-for-byte; actual FSRS comparison and bundled runtime 8/8 tests passed locally with TypeScript 5.8.3 / Node 22.16.0. Bundle runs without runtime dependencies; build command `node scripts/test-fsrs.mjs --bundle output.js` (new output path only). Library is unmodified. No claim that this new commit has passed remote CI yet.
- The standalone runtime is not loaded by index.html; existing V2 UI remains intact. Next: connect UI/atomic V3 storage in a separate small change, test actual rating/restore/offline flows, Safari on device. PR #2 stays draft, main unchanged. No merge/deploy.

## Dev.10 – Smart Review session and panel
- Dev.9 commit e200c883 completed; real FSRS tests rerun locally (8/8). Added review session controller and isolated DOM panel; reveal before rating, real FSRS previews, save-before-advance, duplicate-submit guard, conflict lock, retry on failed persistence, free review without scheduling changes. The panel is not mounted in production index.html; V2 remains active there.
- TypeScript strict and 15/15 actual-FSRS/bundle/session tests passed locally, including seven new session tests using the transactional memory fixture. Chromium offline isolated panel tests 5/5 passed using system Chromium and memory fixture. Added panel browser test to CI. Prior run 46948031186 separately passed real IndexedDB V3 checks; combined panel+IndexedDB application integration, new remote CI and Safari remain unverified. No merge/deploy.

## Dev.11 – Isolated full V3 application preview
- Added deterministic build-v3-preview.mjs: build a separate static output directory from the existing verified application template and official FSRS bundle, with distinct preview banner, manifest and scoped cache including review-runtime.js. Does not modify root index.html or publish to Pages. Build: `node scripts/build-v3-preview.mjs preview-v3` with pinned TypeScript 5.8.3; output directory must not exist. Serve via HTTP (localhost) for IndexedDB and PWA. Avoid learning in V2 and V3 concurrently: legacy import is one way, no backward sync.
- V3 preview connects all five screens to a single revision-checked snapshot, real FSRS Smart Review, read-only legacy loading, learning/assessment, preferences, V3 JSON export/restore/reset and stale-session safeguards. Fail closed on unavailable/corrupt storage. Keep existing content and IDs. No V1/V2 writes by preview code.
- Local: exact root template/core sync verified, 13/13 Alpha + 49/49 core/review + 15/15 real FSRS/bundle/session tests passed. Six full app Chromium flows passed with actual FSRS and a simulated persistence fixture, including preservation of review history during quiz and backup round trip. Generated bundle 130598 bytes. Local HTTP and file navigation blocked by administrator, so real integrated V3 IndexedDB/PWA not yet verified. CI adds full real browser integration check and generates preview artifact only after success. Existing Dev.10 Actions run 46950843688 reported success at run level; job details were incomplete at inspection. No merge/deploy; PR #2 stays draft. Safari/device QA pending.

## Dev.12 – Release integrity and browser QA
- Dev.11 push run 46988047862 passed all jobs, including full HTTP/IndexedDB/PWA V3 integration and preview artifact 15663516875 (86,617 bytes). PR run 46988057213 passed test job but browser smoke failed because a substring locator matched both `Tên` and `Tên là (trong giới thiệu)`. Replaced four choice/token selectors with exact accessible-name matching; no answer/content changes.
- Add deterministic release metadata and content-addressed scoped V3 cache, SHA-256 integrity on runtime script and precached requests, and recovery only with matching bytes. Active worker serves its own cached release; no forced activation. Existing root V2 files unchanged. Seven new simulated worker/release Node tests passed locally. Integrated generator and browser checks need new CI confirmation. Added WebKit integration QA to CI (not equivalent to physical iPhone Safari testing).
- Downloaded and inspected Dev.11 CI ZIP, five required files present. New Dev.12 output adds release.json. Preview artifact only after browser checks pass. Main and existing learner data remain untouched; no merge or deploy. Existing static architecture remains an interim solution; React/Vite migration pending.


## 2026-12-03 – Dev.13: release candidate QA gate (chưa phát hành)
- Xác minh đúng Dev.12 SHA a69c5dde: CI PR 46989708960 và push 46989699843 đều fail ở WebKit offline reload. Job Node đạt 84/84 (20 + 49 + 15), checkout SHA-256, TypeScript strict và đồng bộ core đạt. Chromium đầy đủ, IndexedDB, panel và V3 PWA đạt. WebKit đã qua sáu luồng V3 học/FSRS/backup/restore, rồi báo `Page.reload: WebKit encountered an internal error` sau set_offline(True). Artifact bị skip. Không kết luận lỗi chỉ thuộc Playwright.
- Dev.13 bổ sung HTTP no-store, kiểm tra SHA-256 thực của bốn tài nguyên trong CacheStorage, dừng origin và xác minh socket từ chối kết nối, tải lại và truy cập URL mới khi origin ngừng hoạt động trên Chromium/WebKit. Chromium giữ thêm kiểm thử offline emulation; WebKit dùng ngắt origin thực thay vì emulation. Không skip, retry bỏ qua hoặc continue-on-error. Chưa chạy toàn bộ bản sửa mới trên CI. Cục bộ chỉ xác nhận helper HTTP trả no-store và origin thật sự dừng; không có WebKit cục bộ, GitHub DNS bị chặn.
- Bản dựng vẫn chỉ là dev.13-preview. Xem [cổng nghiệm thu RC](docs/RELEASE_QA.md). Chưa đổi schema, ID, dữ liệu, vendor, kiến trúc mục tiêu hay production. Giữ PR #2 draft và PR #1 chưa merge; không deploy. Ưu tiên nghiệm thu kỹ thuật trước khi mở rộng giáo trình.


## 2026-12-03 – Dev.14: release hardening (chưa phát hành)
- Dev.13 SHA 5dafa850a1e84cb9bbc5a63f8bf01feabfc4351e0efcc4ff1babc103ea3394a6: push 46990436020 và PR 46990443439 đều success; Node/Chromium/WebKit/IndexedDB/FSRS/PWA và upload artifact đạt. WebKit dùng origin outage thật, không kết luận đã sửa lỗi offline emulation.
- Tải hai ZIP 15663624201 và 15662359432 (88,233 bytes mỗi tệp); SHA-256 ZIP khớp metadata GitHub; kiểm tra CRC, kích thước và SHA-256 năm tài nguyên, sáu tệp giải nén giống từng byte. Release revision 805c6643d5177f594e668eb6cecf8196f42df5b2408e315e08b743f555bfbc94. ZIP hash khác nhau; không dùng ZIP hash làm tiêu chí tái lập nội dung.
- Dev.14 thêm verifier ZIP/thư mục, test từ chối dữ liệu sai, CI build lần hai và so sánh toàn bộ sáu tệp trước upload. Verifier chạy cục bộ thành công trên hai ZIP Dev.13; CI Dev.14 chưa xác nhận tại thời điểm commit.
- PR #1 không có workflow push/PR trả về cho SHA hiện tại; chưa nghiệm thu riêng. PR #2 vẫn draft, production/Blueprint/schema/giáo trình giữ nguyên. Thiết bị thật, kiến trúc mục tiêu và chủ dự án duyệt phát hành còn pending.


## 2026-12-03 – Dev.15: architecture foundation (chưa phát hành)
- Dev.14 SHA 159e95d4178b9298b0f3cc14af53abb7c7021017b654b8fc1124d0b46e14ca9f: push 47005334712 và PR 47005342073 đều success, 84/84 Node, 7/7 verifier, Chromium/WebKit/FSRS/IndexedDB/PWA, build tái lập và upload đạt. Artifact 15671461861 và 15671064322, 88,224 bytes mỗi ZIP; xác minh metadata, chưa tải ZIP Dev.14 riêng.
- Dev.15 thêm architecture-preview độc lập với React 19.3.1, React Router 7.18.7 HashRouter, Vite 7.3.8 và TypeScript 5.8.3, CSS theo Blueprint, năm route, catalog Foundation đọc qua readCatalog và bài thử chấm bằng gradeLesson trong bộ nhớ. Không đọc/ghi learner storage, không giả thống kê, chưa nối FSRS/PWA/backup trong preview mới. Root app, V3 preview, vendor, schema và nội dung giữ nguyên.
- DNS npm cục bộ EAI_AGAIN. Phiên bản dependency trực tiếp cố định theo npm registry công khai; chưa có lockfile thực. CI tạo lockfile nếu thiếu, npm ci --ignore-scripts, strict typecheck/build, Playwright Chromium/WebKit dưới subpath và kiểm tra không truy cập storage. Upload artifact kiến trúc riêng gồm dist và lockfile khi đạt. Cần đưa lockfile đã tạo thực vào repo trong lượt tiếp theo để npm ci tái lập hoàn toàn; không tự động push từ CI. CI Dev.15 chưa nghiệm thu tại thời điểm commit.
- Tiếp theo: khóa dependency, audit, tích hợp Dexie/Zod với transaction/revision V3 và kiểm thử tương thích trước khi nối UI. PR #1 CI riêng và thiết bị vật lý còn pending. Không merge/deploy.


## 2026-12-03 – Dev.15.1: architecture build repair (chưa phát hành)
- Dev.15 SHA 1ff881754bb92dd8c2e6a2256348bfe8809fd54f9da4c9fae309936d3d85ee64: CI push 47006981511 hoàn thành test job, V3 browser/PWA/reproducibility và upload artifact 15672302322; npm install/ci React/Vite thành công (24 package). Build dừng ở TS6133 tham số i không dùng tại core/learning.ts:70; chưa chạy browser React. PR run 47006989038 chưa hoàn thành tại lúc đọc.
- Dev.15.1 chỉ bỏ tham số i trong callback find của planner và đồng bộ đoạn JS sinh trong index.html; không đổi điều kiện, nội dung học, ID, schema hay thuật toán. Giữ strict/noUnusedLocals/noUnusedParameters. V3 preview có thể đổi revision do byte HTML khác, không đổi chức năng. Preview kiến trúc version 0.2.0-dev.15.1.
- CI tách artifact lockfile trước build, ghi hash và các chunk base64 của lockfile (nguồn registry công khai đã kiểm tra) để thu nhận qua connector dù build fail. npm ci và audit high; không skip kiểm thử. Chưa có lockfile trong repo, chưa chạy CI Dev.15.1 tại thời điểm commit. Tiếp theo lấy lockfile thực, xác nhận build và audit rồi mới tích hợp Dexie/Zod. Main/Blueprint/PR #1 giữ nguyên, PR #2 draft; không merge/deploy.


## 2026-12-03 – Dev.15.2: dependency lock and reproducibility (chưa phát hành)
- Dev.15.1 SHA 6619f58827f07e67bee58a02a7e5304c81f9a9730a4a0331c12132ffa14da8c6: push 47007407496 và PR 47007412234 đều success tất cả job. Vite build thành công, Chromium/WebKit QA năm route, catalog/Pinyin, quiz/reset, deep link, invalid route và storage isolation đạt. npm audit báo 0 vulnerabilities tại hai lượt CI. V3 regression, FSRS/IndexedDB/PWA và build tái lập đạt. Artifact kiến trúc 15673392774 và 15672417621; xác minh metadata, chưa tải ZIP riêng.
- Khôi phục chính xác package-lock.json từ hai log CI: 39,092 bytes, 74 mục dependency, byte giống nhau; tính SHA-256 độc lập khớp 4d11596f0a1dc6dc1c66ca2dde4f1497ffe9fe76fd374e76fb16a850803ad304. Root dependencies khớp package.json. Đưa lockfile nguyên vẹn vào repo, giữ app version Dev.15.1 vì chỉ gia cố build. CI bỏ tự sinh lockfile/log bootstrap, dùng verifier nguồn/integrity và npm ci, so sánh hai lần build React trước upload. CI Dev.15.2 chưa xác nhận tại lúc commit.
- Thêm docs/ARCHITECTURE_DATA_LAYER.md: hợp đồng tích hợp Dexie/Zod tiếp theo, dùng QA DB riêng để tránh nâng version IndexedDB thật ngoài ý muốn; tái sử dụng AtomicBackend/createReviewStore và migration V3. Chưa triển khai Dexie/Zod. Production, Blueprint, schema, UI và giáo trình giữ nguyên; PR #1/thiết bị thật còn pending. Không merge/deploy.


## 2026-12-03 – Dev.16: Dexie/Zod data-layer QA (chưa phát hành)
- Dev.15.2 SHA cbb2218d41f3047aeb6b6a88e7ab073db269fa0ec5041717e3f743afe98b4444: push 47008021471 và PR 47008028006 đều success, lockfile verifier/npm ci, React build tái lập, Chromium/WebKit, audit và V3 FSRS/IndexedDB/PWA regression đạt.
- Dev.16 thêm package architecture-preview/data-layer độc lập, Dexie 4.4.7 và Zod 4.6.7 pinned (npm public metadata). AtomicBackend sử dụng transaction rw, outbound key state; Zod kiểm tra hình dạng snapshot nhưng giữ dữ liệu nguyên bản, createReviewStore/readV3Backup tiếp tục kiểm tra ngữ nghĩa, CAS và migration. Adapter chỉ mở tên DB pvt-data-qa-UUID trên localhost; không nâng version DB V3 thật. React learner shell và lockfile đã nghiệm thu không đổi.
- Thêm QA Playwright native vs Dexie trên context riêng với backup V1/V2 tổng hợp, không ghi khi migrate, stale revision hai tab, rollback, bốn mức FSRS thật từ runtime upstream đã kiểm tra, V3 JSON restore/reload, dữ liệu cũ bất biến, lỗi snapshot fail closed và so sánh state hai backend. Chưa chạy QA mới tại lúc commit.
- npm cục bộ vẫn EAI_AGAIN (đã thử npm view); CI bootstrap lockfile riêng, kiểm tra nguồn/integrity, lưu artifact/log hash, npm ci, typecheck/build, browser test và audit. Chưa có lockfile data layer trong repo; cần thu nhận thực tế sau CI. Không đưa QA harness vào production, không tích hợp persistence thật khi chưa nghiệm thu, không merge/deploy. Blueprint, schema, content, PR #1 giữ nguyên.


## 2026-12-03 – Dev.16.1: data-layer hardening and read-only backup viewer (chưa phát hành)
- Dev.16 SHA a68fb168af3154b66d83515fa14dfde109853d7c6178901ab7161f93907614ea: Push 47008927745 và PR 47008933229 đều success toàn bộ job. Native/Dexie cho V3 state giống nhau ở Chromium/WebKit; V1/V2 migration, stale revision, rollback, bốn rating FSRS thật, JSON restore, reload, corrupt fail-closed và bảo toàn legacy đạt. Audit cả hai package báo 0 vulnerabilities tại thời điểm CI.
- Thu nhận lockfile QA từ hai CI giống từng byte (35991 bytes, 67 dependency entries), SHA-256 tính lại khớp e93ccd79f5e37e929912667bc46cabee034866fa4befa42cc546b8d25202f787. Commit lockfile chính thức, bỏ bootstrap, verifier registry/integrity, npm ci và gate build QA tái lập. React lockfile/package không đổi.
- Bổ sung test Promise.allSettled hai kết nối DB ghi cạnh tranh cùng revision, đúng một CAS thắng, lịch sử/thẻ FSRS bất biến; thêm lỗi kiểu reviewLog. Chưa chạy CI mới lúc commit.
- React Preview thêm chức năng đọc bản sao V1/V2/V3 tự chọn, tối đa 5 MiB, dùng readV3Backup/reviewStats hiện có. Hôm nay/Ôn tập/Cá nhân hiển thị dữ liệu bản sao trong bộ nhớ, giữ bản hợp lệ khi tệp lỗi, xóa chủ động/reload. Không đọc/ghi kho, không tải file lên mạng, không chấm lịch ôn hoặc phục hồi thật. Thêm browser QA với fixture tổng hợp, runtime FSRS thật và storage bị chặn. Chưa nghiệm thu CI Dev.16.1.
- Tạm giữ package versions cũ để bảo toàn lockfile; nhãn UI theo milestone Dev.16.1. Adapter Dexie vẫn localhost/QA, chưa nối persistence thật. Blueprint, content, schema, PR #1 và production không đổi; không merge/deploy. Thiết bị vật lý còn pending.


## 2026-12-03 – Dev.17: interactive learning workspace (chưa phát hành)
- Dev.16.1 SHA 10f257f586fffd9836e78b8a1664aca79aedcfa765a1fdcd08c853dd8a2976ff: push 47010290258 và PR 47010297634 success toàn bộ job. React backup viewer V1/V2/V3, invalid/oversize, route/clear/reload; hai lockfile, reproducibility, concurrent CAS đúng một winner, FSRS unchanged, native/Dexie equivalent trên Chromium/WebKit; cả hai npm audit báo 0 vulnerabilities tại thời điểm CI.
- Dev.17 thêm route phiên học thử trong React, không thay đổi năm route chính. Learning Planner dùng projection due-date của V3 chỉ trong bộ nhớ; enrollWord, isUnlocked, recordAttempt và mistakeNotebook tái sử dụng core. Memory CAS store kiểm tra revision, clone/validate và không ghi nếu transform lỗi; phiên bắt đầu trống hoặc sao chép bản JSON đã kiểm tra, bản gốc không đổi.
- Smart Review dùng createReviewSession từ bundle upstream đã kiểm tra bằng scripts/test-fsrs.mjs. Build/dev sinh runtime từ mã nguồn đã pin, không CDN/thuật toán giả, kèm license; free practice không ghi lịch. Phiên hỗ trợ bốn mức FSRS, reveal, xuất V3 JSON và cảnh báo kết thúc/reload. Chưa kích hoạt Dexie trên UI hay đọc/ghi learner DB; chưa PWA React. Hai lockfile không đổi, package metadata giữ nguyên, UI label Dev.17.
- Bổ sung browser QA tests/learning-browser.py cho planner, unlock, quiz/mistakes, 4 ratings, free review, export/import, bản sao độc lập, storage forbidden, cả Chromium/WebKit. CI Dev.17 chưa nghiệm thu lúc commit. Không sửa Blueprint, giáo trình, schema, vendor hoặc production; PR #1 và thiết bị vật lý còn pending. Không merge/deploy.


## 2026-12-03 – Dev.17.1: explicit persistent learning checkpoint (chưa phát hành)
- Dev.17 SHA 32f60ec3bdcc8c47baa9215b6a322bb1af54758880e758d3ae01d6e726a79ea9: push 47011102836 và PR 47011110381 đều success toàn bộ job. React learning workspace, planner, enrollment/unlock, assessment/mistakes, four FSRS ratings, free review, JSON export/import, copy isolation, storage forbidden, Chromium/WebKit đạt; reproducibility và hai audit (0 vulnerabilities tại CI) đạt.
- Dev.17.1 thêm checkpoint lưu/mở tiến độ chủ động qua Dexie/Zod + createReviewStore, tên DB cố định pvt-study-preview-v3 trên localhost. Lazy import chỉ khi người học chọn lưu/mở; không đọc hoặc ghi pvt-learning-v1/v2/v3, không tự migrate, không ghi localStorage. Backup viewer vẫn chỉ đọc; phiên trong bộ nhớ là bản làm việc riêng.
- Checkpoint CAS dùng revision đã mở/lưu. Phiên trống không ghi đè bản đã tồn tại; xung đột hoặc dữ liệu hỏng bị từ chối, giữ RAM để xuất JSON. Trạng thái hiển thị bản đã lưu và thay đổi chưa lưu; cảnh báo unload khi chưa lưu. Chưa autosave; không đảm bảo trình duyệt giữ storage vĩnh viễn. Cần backup JSON và thiết bị thật trước khi kích hoạt ngoài localhost.
- Dùng hai package/lockfile đã có, CI cài data-layer trước React build để bundle lazy chunk; thêm giấy phép Dexie/Zod vào build. Thêm tests/checkpoint-browser.py kiểm tra lưu chủ động, FSRS reload, stale/fresh conflict, corrupt fail closed, giữ V1/V2/V3 tổng hợp; giữ regression storage forbidden. CI Dev.17.1 chưa nghiệm thu tại commit. Không thay đổi Blueprint, schema, giáo trình, vendor, production hay PR #1. Không merge/deploy.


## 2026-12-03 – Dev.17.2: opt-in autosave hardening (chưa phát hành)
- Dev.17.1 SHA fde5ba8ab225fd98a0e3acd213a95a3ae7fe61c7861550055c47d41045f697ae: push 47012021083 success; PR 47012023608 chưa xác nhận success tại lúc commit. Push log xác nhận Chromium/WebKit lưu/mở checkpoint, FSRS reload, stale/fresh CAS rejection, RAM recovery, corrupt fail closed, legacy unchanged; reproducibility và hai audit báo 0 vulnerabilities tại lượt chạy.
- Tự động lưu mặc định tắt, chỉ bật sau khi đã lưu thủ công hoặc mở checkpoint hợp lệ. Chỉ áp dụng phiên hiện tại trên localhost; không tự mở DB khi tải app. Debounce 1 giây theo revision, guard trên Routes, một write in flight và ghi đúng revision RAM đã chụp. Thay đổi mới trong lúc ghi vẫn dirty; không ghi lại khi không có thay đổi. Tắt hoặc kết thúc phiên hủy lịch chưa bắt đầu; giao dịch đã bắt đầu không bị hủy tùy tiện.
- Lỗi storage/CAS tự tắt autosave, không tự retry/rebase/overwrite; giữ RAM và JSON export. Có trạng thái lưu toàn cục, cảnh báo unload khi dirty hoặc đang ghi, cho phép lưu thủ công. Chưa đảm bảo lưu khi trình duyệt/OS tắt đột ngột, không đồng bộ nhiều thiết bị, không kích hoạt ngoài localhost.
- Mở rộng tests/checkpoint-browser.py với opt-in/off, lưu khi đổi route, reload mặc định tắt, stale conflict và corrupt pause, bảo toàn FSRS/RAM. CI Dev.17.2 chưa nghiệm thu lúc commit. Hai lockfile, Blueprint, schema, content, vendor, legacy DB, production và PR #1 giữ nguyên; không merge/deploy.


## 2026-12-03 – Dev.18: isolated React PWA integration (chưa phát hành)
- Dev.17.2 SHA 6c1875baa8d75b7488156ecc5cd722f297eef232aa41406c9033c932d29400d8: push 47012916123 và PR 47012923712 đều success toàn bộ job; log PR xác nhận autosave opt-in, cross-route, reload/off, conflict/corrupt pause và FSRS/RAM preserved ở Chromium/WebKit. Hai audit báo 0 vulnerabilities tại CI.
- Dev.18 thêm package build PWA riêng (vite-plugin-pwa 1.3.0 + Vite 7.3.8), build dist-pwa không thay thế dist hay V3. Plugin generateSW Workbox, manifest tương đối và logo SVG hiện có; thủ công đăng ký worker chỉ localhost và đường dẫn /dist-pwa/, scope chính xác. Precache shell/chunks bao gồm lazy Dexie/Zod, CSS, manifest, logo, license. Không runtime CDN/backend, không auto skipWaiting/reload, không xóa cache ứng dụng khác; báo bản update đang chờ và yêu cầu lưu/đóng mọi tab. Chưa nghiệm thu chuyển phiên bản thật hoặc cài đặt thiết bị.
- DNS npm cục bộ EAI_AGAIN; phiên bản plugin có thật theo npm versions và release upstream. CI sinh lockfile package PWA riêng nếu thiếu, verify public registry/integrity, lưu artifact trước build; npm ci, build hai lần, SHA-256 precache thực và QA origin outage Chromium/WebKit (fresh URL, lazy chunk, FSRS, autosave/reload/JSON), audit và artifact riêng. Chưa có lockfile PWA commit, chưa xác nhận CI Dev.18. Hai lockfile React/data, Blueprint, schema, giáo trình, legacy DB, production và PR #1 giữ nguyên. Không merge/deploy.


## 2026-12-03 – Dev.18.1: PWA update and build-chain security hardening (chưa phát hành)
- Dev.18 SHA 62090abcd6d3bc0aafc619784966f5060b945f2582bb904fb510703a60698d9b: push 47013541242 và PR 47013548168 đều success. Log xác nhận scope, manifest, precache SHA-256, build tái lập, origin outage thật, lazy Dexie, FSRS/autosave/reload/JSON trên Chromium/WebKit. React/data audit 0; PWA audit báo 4 moderate (glob/minimatch/Workbox chain), cổng high cũ vẫn pass. Không coi PWA đã sạch lỗ hổng.
- Đã tải 4 ZIP artifact Dev.18 (15674763184, 15674943992, 15676390452, 15675158808), kiểm SHA-256/CRC bằng Python; từng cặp nội dung giống từng byte. Lockfile 213241 bytes, 383 dependency entries, SHA-256 c6c6a325758cec7294dd5bab2c908588e8f922a962a9631de1c950fbd9984dbc, nguồn/integrity hợp lệ. Lock cũ lưu ngoài repo để đối chứng, không commit dependency tree có cảnh báo. Connector ghi text không nhận đường dẫn file cục bộ trực tiếp; CI mới xuất chunk public lockfile để thu nhận lock đã sửa.
- Thử override phạm vi workbox-build -> glob 14.0.7 -> minimatch 11.0.9 (phiên bản có thật, tham chiếu GHSA-3g3m-2fjr-6pw4, GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4, GHSA-qxr8-q827-836c và upstream Workbox issue #3599). Không npm audit fix --force. Cổng verifier khóa hai version gián tiếp, npm audit moderate; CI phải xác minh tương thích major và không còn moderate+ trước upload. Chưa xác nhận đã xử lý lỗ hổng hoặc build thành công. PWA lockfile mới sẽ được tạo và kiểm tra trong CI, không bịa.
- Thêm build ID, nút kiểm tra update (không forced reload), fixture build thứ hai chỉ dùng QA. Browser QA hai version cùng scope: phiên RAM chưa lưu giữ nguyên khi update waiting, tab thứ hai vẫn bản cũ, lưu trước đóng tất cả tab, activate mới, origin outage, mở lại JSON V3/FSRS nguyên vẹn, cache mới đúng SHA-256 và sentinel cache ngoài scope không đổi. Chưa chạy CI Dev.18.1 tại commit.
- Blueprint, giáo trình, hai lockfile React/data, schema, production và PR #1 giữ nguyên. Persistence/PWA vẫn localhost-only, chưa nghiệm thu thiết bị vật lý. Không merge/deploy.
