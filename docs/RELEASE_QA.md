# V0.2 Release Candidate – QA gate

Status: Dev.19.3.2 preview, test jobs verified on the recorded source SHA; full browser/PWA CI and physical device acceptance pending. Not a release candidate approved for publication.
Blueprint V1.0 FINAL remains unchanged. This gate does not replace its target architecture.

## Verified baseline (Dev.12)
- Commit: a69c5ddecfb956d083226533a0a4c67f82857f575a4c5543b4b96b7aea5e30f7.
- [Push CI](https://github.com/phavathag/phanvanthang/actions/runs/46989699843) and [PR CI](https://github.com/phavathag/phanvanthang/actions/runs/46989708960): both failed WebKit offline reload.
- Node: 84/84 passed. SHA-256 checkout, TypeScript strict, FSRS actual upstream, Chromium HTTP, V3 IndexedDB, migration, backup/restore, PWA: passed on baseline.
- WebKit: six V3 flows passed; Playwright offline emulation then failed at reload. Root cause not established. No Dev.12 artifact.

## Verified baseline (Dev.13)
- SHA 5dafa850a1e84cb9bbc5a63f8bf01feabfc4351e0efcc4ff1babc103ea3394a6.
- [Push CI](https://github.com/phavathag/phanvanthang/actions/runs/46990436020) and [PR CI](https://github.com/phavathag/phanvanthang/actions/runs/46990443439): all jobs passed, including real origin outage on both engines.
- Downloaded artifact IDs 15663624201 and 15662359432; ZIP SHA-256 matched provider metadata. All six extracted files byte-identical, five resource hashes and sizes verified. Revision 805c6643d5177f594e668eb6cecf8196f42df5b2408e315e08b743f555bfbc94.
- Dev.14 adds automated verification before upload. Run `python3 scripts/verify-preview.py preview.zip --compare second.zip` for independent package comparison. This verifies consistency, not publisher authenticity; obtain packages from trusted GitHub runs.

## Verified baseline (Dev.14)
- SHA 159e95d4178b9298b0f3cc14af53abb7c7021017b654b8fc1124d0b46e14ca9f: [push](https://github.com/phavathag/phanvanthang/actions/runs/47005334712) and [PR](https://github.com/phavathag/phanvanthang/actions/runs/47005342073) passed all jobs including reproducibility before upload. Artifacts 15671461861 and 15671064322; metadata inspected, independent ZIP download pending.
- Dev.15 architecture preview is isolated and deliberately does not replace V3. It is not a release candidate. It must eventually pass all V3 safety gates before release; no storage, FSRS or offline claims for this shell.

## Verified baseline (Dev.15.1)
- Both [push](https://github.com/phavathag/phanvanthang/actions/runs/47007407496) and [PR](https://github.com/phavathag/phanvanthang/actions/runs/47007412234) passed all jobs, React build and both browser engines. npm audit reported 0 vulnerabilities at those runs.
- Architecture preview artifacts 15673392774 and 15672417621. Lockfile bytes from both CI logs match independently computed SHA-256 4d11596f0a1dc6dc1c66ca2dde4f1497ffe9fe76fd374e76fb16a850803ad304. Dev.15.2 commits the verified lock and adds a reproducibility gate; no learner storage in React yet.
- Data integration contract: [ARCHITECTURE_DATA_LAYER.md](ARCHITECTURE_DATA_LAYER.md).

## Verified baseline (Dev.15.2)
- [Push #24](https://github.com/phavathag/phanvanthang/actions/runs/47008021471) and [PR #25](https://github.com/phavathag/phanvanthang/actions/runs/47008028006): all jobs passed, including the committed architecture lock and reproducible React build.
- Dev.16 adds a separate synthetic Dexie/Zod test package. No real learner database upgrade, no activation, no release claims until the adapter contract and new lockfile are verified.

## Verified baseline (Dev.16)
- [Push #26](https://github.com/phavathag/phanvanthang/actions/runs/47008927745) and [PR #27](https://github.com/phavathag/phanvanthang/actions/runs/47008933229): all jobs passed, including native/Dexie contract equivalence, real FSRS history, legacy preservation, both browser engines and audit.
- Dev.16.1 commits the QA lockfile and adds concurrent CAS, reproducibility and memory-only JSON viewer gates. No real storage activation. CI pending at commit.

## Verified baseline (Dev.16.1)
- [Push #28](https://github.com/phavathag/phanvanthang/actions/runs/47010290258) and [PR #29](https://github.com/phavathag/phanvanthang/actions/runs/47010297634) all jobs passed; concurrent CAS and backup viewer verified in both engines; both lockfiles reproducible and audit reported zero vulnerabilities at those runs.
- Dev.17 adds an isolated interactive memory workspace and actual FSRS runtime; browser QA pending. No persistence activation or React PWA release yet.

## Verified baseline (Dev.17)
- [Push #30](https://github.com/phavathag/phanvanthang/actions/runs/47011102836) and [PR #31](https://github.com/phavathag/phanvanthang/actions/runs/47011110381) passed all jobs including memory workspace, actual FSRS ratings, export/import and copy isolation on both engines.
- Dev.17.1 adds explicit localhost-only checkpoints in a new database; verification of reload, CAS, corruption rejection and legacy isolation pending. Real migration, React PWA and device QA remain gates.

## Verified baseline (Dev.17.1)
- [Push #32](https://github.com/phavathag/phanvanthang/actions/runs/47012021083) passed all jobs; both engines verified explicit checkpoints and FSRS reload, stale/fresh rejection, corrupt fail-closed, RAM recovery and legacy isolation. [PR #33](https://github.com/phavathag/phanvanthang/actions/runs/47012023608) not yet confirmed successful at commit.
- Dev.17.2 adds opt-in session autosave and error pause gates. No production activation; device and React PWA checks pending.

## Verified baseline (Dev.17.2)
- [Push #34](https://github.com/phavathag/phanvanthang/actions/runs/47012916123) and [PR #35](https://github.com/phavathag/phanvanthang/actions/runs/47012923712) passed; PR logs confirm both engines passed opt-in autosave, cross-route, conflict/corrupt pause and FSRS/RAM preservation.
- Dev.18 adds an isolated React PWA. New gates: real lockfile, reproducible build, exact scoped precache bytes, origin outage on both engines including lazy persistence, autosave/reload/JSON. Pending actual multi-version update and physical-device install tests. No production activation.

## Verified baseline (Dev.18)
- [Push #36](https://github.com/phavathag/phanvanthang/actions/runs/47013541242) and [PR #37](https://github.com/phavathag/phanvanthang/actions/runs/47013548168) passed; actual offline learning, lazy Dexie, FSRS/autosave/reload and cache hash gates on both engines. Four ZIPs independently downloaded and CRC/hash verified; two extracted build sets and both 383-entry lockfiles byte-identical. PWA audit reported four moderate findings; not a clean audit.
- Dev.18.1 attempts scoped overrides, raises PWA audit gate to moderate, adds genuine two-release update QA. Lockfile regeneration/recovery and compatibility/security/update acceptance pending. No release approval.

## Verified baseline (Dev.18.1)
- [Push #38](https://github.com/phavathag/phanvanthang/actions/runs/47014568906) and [PR #39](https://github.com/phavathag/phanvanthang/actions/runs/47014578871) passed all jobs including real offline learning, update waiting/all-tabs-close, V3/FSRS preservation and exact cache bytes in both engines. All three npm audits reported zero findings at these runs.
- Four ZIPs downloaded and independently checked: 15676138981, 15676024785, 15673964983, 15674389549. All 17 extracted PWA artifact files identical between runs. Lockfile bytes match both logs and all ZIPs: 208587 bytes, 373 entries, SHA-256 3b139916c347ec4f3005e3a8120d61d536db0865320129b87320c1d2602abf38.
- Dev.18.2 commits the verified lockfile, removes bootstrap, and adds deterministic artifact manifest/ZIP verifier and unit tests. New CI pending. Manifest is not a signature; retain device and migration/release approval gates.

## Verified baseline (Dev.18.2)
- [Push #40](https://github.com/phavathag/phanvanthang/actions/runs/47015419227) and [PR #41](https://github.com/phavathag/phanvanthang/actions/runs/47015425337) passed all jobs, audit and sealed manifest (17 files, 832794 bytes, revision f53a5fff699855422e599e99ffa7c87405374262fe3645b0abf26c387392053e). Artifact metadata verified; ZIPs not independently downloaded in this revision.
- Dev.19 adds on-demand Hanzi Writer, upstream license/provenance, and actual pointer stroke gestures under normal and PWA offline builds. Fourth lockfile bootstrap and new CI pending. No official writing grade or learner schema change. Device touch testing and release approval pending.

## Verified baseline (Dev.19)
- [Push #42](https://github.com/phavathag/phanvanthang/actions/runs/47016927519) and [PR #43](https://github.com/phavathag/phanvanthang/actions/runs/47016934143) passed all jobs, Hanzi real gestures normal/offline on both engines, exact glyph/license bytes, no storage/CDN, PWA update and all four audits (0 findings at CI).
- Four ZIPs independently checked: 15678246185, 15676422357, 15677407241, 15678266548. Both PWA artifacts contain the same 45 resources (933356 bytes), manifest revision 5fff8fac13055c4b80d0b214cf706baeec10a80838b021ac0b1316ca14083fe6. Hanzi lockfile 999 bytes, 2 dependencies, SHA-256 39ed051ba00575d32dd3af8d8892eef3fabce76e908f979f5bd51165681937f6.
- Dev.19.1 commits exact Hanzi lock, checks index/glyph hash at runtime, adds all-glyph and corrupt-file recovery QA. New CI pending; device touch, migration/activation and release approval gates remain.

## Verified baseline (Dev.19.1)
- [Push #44](https://github.com/phavathag/phanvanthang/actions/runs/47025804045) and [PR #45](https://github.com/phavathag/phanvanthang/actions/runs/47025810858) passed all jobs including all 19 glyphs, corrupt/missing rejection and explicit reload, offline and two-version updates; four audit gates reported zero findings at CI. Manifest 45 resources/934894 bytes, revision 4106951160885e5c59f8d1314c2633c04bb3363d5874a718437d2e889cc6283f.
- Dev.19.2 appends numbers 0–11 in two new units, retaining all old lesson/question/source objects, changes legacy cache revision and adds old-catalog fixture, V1/V2 and actual FSRS V3 browser compatibility tests. New CI and physical-device tests pending. No expert/HSK review, no production release approval.

## Verified baseline (Dev.19.2)
- [Push #46](https://github.com/phavathag/phanvanthang/actions/runs/47027578374) and [PR #47](https://github.com/phavathag/phanvanthang/actions/runs/47027585015) passed all jobs; old two-lesson V3 with actual FSRS history, continuation/unlock of units 3/4, 30 glyphs, corruption/recovery and two-version offline update on both engines. All four audits reported zero findings at CI. Manifest 56 resources/956017 bytes, revision 9fd1825f3e7ab498a4ad4817d5384da9217403daecc5aa0719a187084432b014. ZIPs not independently downloaded this time.
- Dev.19.3 adds isolated Vitest 4.1.12 test-only package, real workspace/session regression and V8 coverage threshold scoped to two modules. Fifth lockfile bootstrap and new coverage/audit acceptance pending. Existing regression/browser tests remain mandatory. No release approval.

## Required on exact candidate SHA
- [ ] PR #1 regression CI confirmed; PR #2 remains stacked on PR #1.
- [ ] Push and PR jobs test the same recorded candidate head SHA and complete successfully.
- [ ] Node regression, pinned FSRS upstream integrity and TypeScript build pass.
- [ ] Chromium and WebKit exercise actual HTTP, legacy V2 read-only migration, FSRS review, free practice, lesson/quiz, V3 backup/reset/restore, reload.
- [ ] Browser CacheStorage bytes match release.json SHA-256. Origin stopped and socket refuses connections. Both engines reload and navigate to a fresh query URL without origin; saved state and FSRS remain accessible. Chromium additionally passes offline emulation.
- [ ] Artifact produced only after browser gate; verify all four assets and sw.js hashes and file lengths against release.json; reproduce build twice from same inputs.
- [ ] Run physical device checks below; do not treat Linux WebKit as iPhone Safari.
- [ ] Record unresolved activation, migration, device, accessibility, content and HSK-review gaps. React/Vite/Dexie/Zod/FSRS/Hanzi Writer/Workbox exist in isolated preview; this is not evidence of production activation or full Blueprint completion.
- [ ] Owner explicitly approves merge order and release. No publish from this checklist.

## Device checklist (isolated preview, synthetic learner data only)
Use an owner-approved HTTPS preview or a local HTTPS test host with a separate origin. Do not replace the public website or clear real learner data. Export existing learner data separately before any version switch. Record build revision, OS, browser version, date, result and error text. Do not upload actual learner backups.

| Case | iPhone Safari | Android Chrome | Desktop |
|---|---|---|---|
| Open all five screens and check mobile layout | Pending | Pending | Pending |
| Learn, quiz, FSRS four ratings, reload | Pending | Pending | Pending |
| Export synthetic JSON, reset test data, restore | Pending | Pending | Pending |
| Install/add to home screen where supported | Pending | Pending | Pending |
| Wait for SW control, airplane mode, reload and reopen | Pending | Pending | Pending |
| Offline review, reload, reconnect and verify history | Pending | Pending | Pending |
| Two tabs: conflicting writes fail closed | Pending | Pending | Pending |
| Existing legacy data retained; malformed import rejected | Pending | Pending | Pending |
| Update with previous preview cached; no mixed runtime | Pending | Pending | Pending |

Stop release if any data loss, broken navigation, stale mixed release or critical offline failure occurs. Content expansion follows technical gates and CONTENT_RULES.md; no expert approval or HSK coverage claims without evidence.

Dev.19.3 push lock bootstrap failed with npm Arborist edgesOut null; all preceding test steps passed. Dev.19.3.1 scopes legacy-peer-deps to isolated Vitest, mandates npm ls --all, retains exact versions, registry integrity, coverage and audit. New CI acceptance pending. Do not treat this workaround as successful until tested.

## Verified Vitest baseline (Dev.19.3.1 test jobs)
- [Push #50](https://github.com/phavathag/phanvanthang/actions/runs/47029372369) and [PR #51](https://github.com/phavathag/phanvanthang/actions/runs/47029378238) test jobs passed: npm ci, npm ls --all, 15/15 Vitest, two modules with 100% lines/statements/functions and 98.24% branches, moderate audit 0 findings. Browser jobs were still in progress at verification. Four ZIPs independently verified, identical lockfile and coverage summaries; lock SHA-256 a036fc1c8c939f01705222965dc652ee7296f62b5900fe431cd32f5a749bc39c, 57232 bytes/111 entries.
- Dev.19.3.2 commits the exact fifth lockfile, removes bootstrap and adds equal-due tie-break regression. New CI and physical-device acceptance pending. No release approval.

## Dev.19.3.2 – exact-source-SHA QA checkpoint (2026-12-03)
- Dev.19.3.1 SHA c808dba26b8846cf53e96c44b9474f4a1b727215752eb62c4a6d8bd84f605914: [push #50](https://github.com/phavathag/phanvanthang/actions/runs/47029372369) và [PR #51](https://github.com/phavathag/phanvanthang/actions/runs/47029378238) đều completed/success, xác minh lại qua metadata run. Đây là baseline CI đầy đủ gần nhất tại lần kiểm tra.
- Dev.19.3.2 SHA 6aaedb9a7423a8fb586fc3e1e2be09716b8bbf1211499b1794b0c589a155ae91: HEAD nhánh và head_sha PR #2 trùng; metadata [push #52](https://github.com/phavathag/phanvanthang/actions/runs/47029958705) và [PR #53](https://github.com/phavathag/phanvanthang/actions/runs/47029963904) cùng head_sha này. Test jobs [143992094817](https://github.com/phavathag/phanvanthang/actions/runs/47029958705/job/143992094817) và [143992112509](https://github.com/phavathag/phanvanthang/actions/runs/47029963904/job/143992112509) completed/success; log mỗi job ghi Verified revision đúng SHA (sha256), 7/7 checkout, Python 7 và 9 tests, Node 20/20 + 52/52 + 15/15, TypeScript strict/sync, FSRS, npm ci với lock đã commit, npm ls --all, Vitest 16/16 (2 files), audit 0 vulnerabilities. V8 đo 100% statements/branches/functions/lines ở hai module study-store.ts và review/session.ts, không đại diện toàn ứng dụng. Không tải/đối chiếu ZIP mới ở lần này.
- Hai browser jobs 143992094974 (push) và 143992112082 (PR) vẫn in_progress tại lần kiểm tra; checkout, browser smoke, V3 trên Chromium/WebKit và Foundation expansion đã báo success ở step metadata, các cổng Hanzi/PWA/reproducibility cuối chưa hoàn tất. Không có kết luận toàn CI cho Dev.19.3.2.
- Checkpoint này chỉ cập nhật tài liệu nghiệm thu, không sửa Blueprint, catalog, quiz, IDs, schema, runtime, 5 lockfile, test/CI workflow, production hoặc dữ liệu học. PR #2 Draft, không merge/deploy. Không mở rộng Dev.19.4 trước khi cả hai CI của SHA được kiểm tra và CI của HEAD mới (nếu đã có) đều xanh. Nếu trạng thái không đổi, không tạo thêm commit chỉ để lặp lại pending. Nếu CI đỏ, đọc log và sửa nguyên nhân trước.

## Dev.19.4 – Foundation expansion (2026-12-03, chưa phát hành)
- Dev.19.3.2 source SHA 6aaedb9a7423a8fb586fc3e1e2be09716b8bbf1211499b1794b0c589a155ae91: push #52/PR #53 completed/success. Documentation checkpoint SHA 3160b9e6b903a4bc9e7f73276024e04c8a02e8da38c465d19fc94552b3eb00b3: [push #54](https://github.com/phavathag/phanvanthang/actions/runs/47030516455), [PR #55](https://github.com/phavathag/phanvanthang/actions/runs/47030522623) completed/success; HEAD and PR #2 matched this SHA before expansion.
- Append Foundation 05/06, 12 words and 12 original questions, total 6 lessons/36 words/36 questions/45 unique Han glyphs. Existing four lessons and eight source entries preserved; exact Dev.19.2 catalog fixture. New lexical sources recorded; not independently reviewed, no expert or official HSK claim.
- Regenerate embedded catalog by replacing only exact prior JSON anchor; retain core. Add two Node regression cases and extend browser contract from two- and four-lesson synthetic V3 backups with real FSRS history. Hanzi generator and existing all-glyph gates derive from catalog. PWA build ID and update test changed to dev.19.4; no schema, dependency or Blueprint changes.
- Static JS structural checks passed (append-only, distinct readings/meanings, question references/answer bounds, glyph count). Local git DNS blocked; Node/TypeScript/Playwright and new CI not yet run/verified. No release, no merge/deploy.

## Dev.19.4.1 — HSK reference audit (2026-12-03, chưa phát hành)
- Dev.19.4 SHA eedf45e16cbc860490cb1b0a9c535512ea95e2a68b9fe053d330e92cb86a0b7e: [push #56](https://github.com/phavathag/phanvanthang/actions/runs/47034001512) và [PR #57](https://github.com/phavathag/phanvanthang/actions/runs/47034008840) completed/success (run metadata đúng head_sha; cả test và browser jobs success). Không tải ZIP hoặc kiểm thiết bị thật.
- Dev.19.4.1: đối chiếu tệp dự án hsk3_all.json cục bộ (SHA-256 87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1). 10920 rows/IDs duy nhất, counts 300/200/500/1000/1600/1800/5520 đúng metadata; đây là nguồn tham chiếu Flexi Classes do chủ dự án cung cấp, không phải đề cương chính thức hoặc giấy phép tái phân phối. Không commit tệp nguồn.
- Dùng projection id/hanzi/pinyin chép từ catalog HEAD để chạy audit cục bộ: 36 mục có 32 exact, 2 normalized, 1 pinyin-mismatch (不客气: thanh gốc vs biến điệu), 1 unmatched (十一 là số ghép). 12 mục Foundation 05/06 có 11 exact + 1 normalized (女儿 dấu nháy thẳng/cong), tất cả unique và reference level 1; không tự gắn nhãn HSK. Giữ nguyên mọi lesson/word/question ID, nghĩa, Pinyin, đáp án, số lượng 6/36/36/45 và source indices. Không tự sửa hai mục cũ.
- Bổ sung audit-hsk-reference.py chỉ đọc JSON, xác minh metadata/ID, phân biệt exact/normalized/ambiguous/pinyin-mismatch/unmatched, giữ thanh điệu, không tự chọn khi trùng, xuất JSON có SHA-256 và mã thoát strict. Không mạng/backend, không ghi vào catalog hay DB. 6/6 tests Python tổng hợp thực sự chạy đạt cục bộ; blob mã/test trong Git tree khớp từng byte với tệp đã chạy. Thêm CI test synthetic, không phụ thuộc tệp HSK cá nhân. CI HEAD mới chưa nghiệm thu.
- Rà soát AI trong cùng phiên (không gọi là phản biện độc lập/chuyên gia). Hai URL nguồn mới index 8 và 11 không truy xuất được trực tiếp; thay bằng trang có nội dung đã lập chỉ mục xác nhận từ và Pinyin, giữ index; nguồn 9 có kết quả lập chỉ mục, 10/12 đọc được trực tiếp. Không khẳng định URL cũ chết hoặc mọi URL mở được trên thiết bị. Đồng bộ JSON nhúng trong HTML; chỉ metadata nguồn thay đổi, không đổi lesson. Xem docs/HSK_REFERENCE_AUDIT.md.
- MASTER BLUEPRINT, schema, 5 lockfiles, runtime preview build ID dev.19.4, main/PR #1/production giữ nguyên. PR #2 Draft; không merge/deploy. Dev.20 chỉ chuẩn bị khi CI xanh; vẫn cần phản biện độc lập, nguồn HSK chính thức, giấy phép, thiết bị thật, kế hoạch migration/activation, khả năng tiếp cận và owner approval.

## Dev.20.0 — RC preparation (2026-12-03, chưa phát hành)
- Dev.19.4.1 SHA 4ffc6e708bfbc594a22dd06a9f439f947491cb2f7922830622aa378863b9e417: [push #58](https://github.com/phavathag/phanvanthang/actions/runs/47035031390), [PR #59](https://github.com/phavathag/phanvanthang/actions/runs/47035038242) completed/success, head_sha đúng, 4/4 test/browser jobs success. Push log test job 144008974110 ghi exact revision, Python HSK audit 6 tests, Node 20/54/15 tests, 2 Vitest files và coverage 100% chỉ scope hai module, audit 0. Browser job 144008974489 ghi 45 glyphs/83140 bytes upstream, backup hai/bốn bài tiếp tục đủ sáu bài, CAS/autosave, hai engine offline và waiting update; 4 audit gates browser 0 vulnerabilities. PWA manifest revision 231b15df2b1c66b81f126c068ff2039cbce7364fc49fc37bfc9d4232bb3b32f5, 71 files/998536 bytes, seal/verify đạt. Chưa tải ZIP riêng.
- Dev.20.0 (RC preparation, chưa phải RC được nghiệm thu): sửa nhãn React cũ DEV.19.2 thành DEV.20.0, PWA IDs dev.20.0/dev.20.0-update-qa. Thêm nút skip-to-main đầu thứ tự Tab không đổi HashRouter, giữ focus tự nhiên lần mở đầu (kể cả StrictMode), focus/scroll main và document title theo heading khi đổi pathname, landmark có tên. Pinyin có language tag zh-Latn-pinyin, nhóm nút có role group, nhãn nút luyện viết tiếng Việt không gắn lang chữ Hán cho cả nút. CSS reflow/wrap, focus-visible không bị trạng thái selected che. Không đổi dữ liệu hay logic học.
- Thêm tests/accessibility-browser.py vào browser job, chạy hai engine trên build thường: 320 CSS px, một h1/main, title, skip Tab/Enter, HashRouter/history, focus, aria-current/pressed, language, chiều cao nút/nav tối thiểu 44 CSS px (mục tiêu nội bộ), mô phỏng tăng root font-size 200% trên bài 06. Không phải chứng nhận WCAG, native zoom hay screen-reader QA. Git CLI tại môi trường hiện tại vẫn lỗi DNS github.com; chưa chạy build hoặc test mới cục bộ. CI mới phải xanh, không bỏ/hạ test cũ. Không thêm dependency.
- PR #1 vẫn open, base main, head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0. Truy vấn workflow runs push/pull_request theo exact head không trả run; chưa nghiệm thu PR #1, không tự sửa nhánh này. Cảnh báo Node20 action runtime (setup-node v4, setup-python v5, upload-artifact v4) có trong log, xử lý riêng, không đổi workflow actions phiên bản ở milestone UI này.
- Xem docs/RC_ACCEPTANCE.md: quy trình chuẩn bị kiểm chứng artifact, thiết bị, accessibility/performance, bảo toàn backup, migration/activation và rollback. Chưa thực hiện migration, activation ngoài localhost, review độc lập, duyệt HSK/giấy phép hoặc physical device. Giữ nguyên MASTER BLUEPRINT, toàn bộ catalog 6/36/36/45, 5 lockfiles, schema, storage/FSRS, PR #1 và production Alpha 0.1.0. PR #2 Draft; không merge/deploy.

## Dev.20.1 — CI runtime hardening (2026-12-03, chưa phát hành)
- Dev.20.0 SHA a261d8381d96533f3f84ee50ea32b29984e20d48bf933ccfdb7cc216b99bf98c: [push #60](https://github.com/phavathag/phanvanthang/actions/runs/47036760780) attempt 1 bị hủy lúc apt cài Chromium dependencies; đã rerun riêng browser job, attempt 2 completed/success. [PR #61](https://github.com/phavathag/phanvanthang/actions/runs/47036769355) completed/success. HEAD/PR #2 khớp SHA; test/browser jobs đạt. Log push browser 144023689971 và PR browser 144014819636 xác minh exact revision, Chromium/WebKit 320px, offline, waiting update, FSRS parity, PWA seal/verify cùng revision 938911263d6f898ef15709c426b2bacbe712301b4ed55818aeb3f15d6991383b, 71 files/999632 bytes (+1096 bytes, khoảng 0.11% so baseline Dev.19.4.1). PR test 144014820031: Vitest 16/16, coverage 100% trong hai module, các audit log 0 vulnerabilities. Đây là evidence Dev.20.0, không phải Dev.20.1. Đã tải bốn ZIP PR #61 (15685839298/15686401591/15686740764/15686575403) trong phiên trước; công cụ thực thi cục bộ lỗi, chưa kiểm độc lập byte/CRC/manifest ZIP. 
- Dev.20.1 CI-only: thay 7 occurrences uses của 3 GitHub Actions bằng full commit SHA (tag đã resolve; action.yml tại pin đều runs.using node24). [setup-node v7.2.0](https://github.com/actions/setup-node/tree/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce) (2), [setup-python v7.1.0](https://github.com/actions/setup-python/tree/6d4fd22b20465ccc0f7354476588e8df7c9ca0e0) (1), [upload-artifact v7.0.2](https://github.com/actions/upload-artifact/tree/cf430e030ddbb5b0abf93d22962f4752f3646cd9) (4). README upstream setup-node/python yêu cầu runner >=2.327.1; log Dev.20.0 ghi runner 2.338.2. Giữ Node.js build 22, Python 3.12, Ubuntu 24.04, Playwright 1.57.0, permissions contents:read, checkout SHA256, mọi test/audit/timeouts. Tắt automatic npm caching bằng package-manager-cache:false, giữ archive:true, tên/path/retention 14 ngày/if-no-files-found:error. Không thay đổi runtime, lockfile, catalog, schema. Static inverse diff check của workflow đạt (chỉ pin và 6 inputs mới); chưa chạy workflow Dev.20.1, không khẳng định warning đã biến mất hoặc artifact v7 tương thích thực tế. Không sửa apt mirror/timeouts vì lần rerun đã đạt; nếu tái diễn xử lý riêng.
- Tiếp nối chat: HANDOFF có START HERE ngắn, baseline exact SHA, việc tiếp theo, tệp nguồn private và prompt phát triển/review riêng. Không dùng lịch sử chat làm nguồn duy nhất. Không commit file nguồn HSK/backup. PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, chưa có CI đúng SHA theo lần kiểm trước; không sửa nhánh đó, không tự merge/deploy. MASTER BLUEPRINT, production Alpha 0.1.0 nguyên vẹn.

## Dev.20.2 — Artifact pair verification (2026-12-03, chưa phát hành)
- Dev.20.1 SHA af3d4243a45e123f2f6505a27458ae83157a82753bffb0fd768e307d9496497c: [push #62](https://github.com/phavathag/phanvanthang/actions/runs/47040488154) và [PR #63](https://github.com/phavathag/phanvanthang/actions/runs/47040495660) completed/success, exact head_sha và cả 4 test/browser jobs success. Logs 144027309505/144027334602/144027309880/144027334938 ghi đúng checkout SHA256, tải đúng action pins Node24, runner 2.338.2, Node.js build 22.23.5 và Python 3.12 cho browser; không thấy cảnh báo Node.js 20 trong 4 log đầy đủ. Tests: checkout 7/7, Python 7/9/6, Node 20/54/15, Vitest 16/16 và coverage 100% chỉ scope hai module; 5 npm audit mỗi run 0 vulnerabilities. Browser Chromium/WebKit accessibility 320px, Hanzi, FSRS, PWA offline/waiting update đạt. Cả hai CI ghi PASS seal/verify manifest revision aaf1ad5858c5957d67aa06ea82de12a4943eb461e0496a7ce663fb97fdd48798, 71 files/999632 bytes (không đổi so Dev.20.0). Upload-artifact v7.0.2 tạo đủ 4 artifact mỗi run; metadata head_sha đúng.
- Cặp PWA ZIP Dev.20.1: push ID 15688580347, digest sha256:502b2ad6ce8ee7c91474233346b404f3b5e8ba69eaba5bdda9294f0dad8c025d; PR ID 15687983449, digest sha256:39a77467200deae829fa78a3f6c3daf926098119c9ce3e3e371900a2b7361fb3; cả hai 329382 bytes theo metadata. ZIP digest khác nhau không tự chứng minh nội dung build khác (ZIP packaging có thể khác). Đã tải hai ZIP qua GitHub, Python và container báo ClientError; chưa chạy kiểm chứng độc lập SHA-256/CRC/manifest/từng file; không tuyên bố hai ZIP đã giống nội dung. Metadata, CI logs là evidence riêng. Chi tiết ID/digest và lệnh kiểm lại xem RC_ACCEPTANCE.
- Dev.20.2 QA-only: mở rộng scripts/pwa-release.py với verify --archive-sha256/--revision và verify-pair yêu cầu hai ZIP riêng, exact commit, trusted manifest revision và digest từng ZIP. Hash và parse cùng byte sequence giới hạn 64 MiB (không extract), kiểm CRC, paths/types/limits, canonical manifest/inventory và đối chiếu hai kết quả. Giữ seal/verify hiện có, không sửa workflow, thêm 4 synthetic cases vào tests/pwa-release-test.py (tổng 13 test definitions); CI đã có bước chạy file này. Chỉ static tree/diff checks đã thực hiện, Python mới chưa chạy; CI HEAD Dev.20.2 phải xác minh lại. Không coi digest/manifest là chữ ký hoặc phê duyệt release, không tự lấy bằng chứng từ ZIP làm trusted inputs.
- PR #1 open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, truy vấn push/pull_request/workflow_dispatch không có run đúng SHA. Không sửa nhánh PR #1 hoặc chạy deploy. Còn cổng chặn: CI Dev.20.2, kiểm độc lập ZIP đúng SHA, PR #1, thiết bị thật/screen reader/native zoom, phản biện riêng và license/HSK, migration/activation/rollback có phê duyệt. Blueprint, catalog, app/build ID Dev.20.0, data/schema, 5 lockfiles, production Alpha 0.1.0 giữ nguyên.
