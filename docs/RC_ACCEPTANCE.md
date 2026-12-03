# Dev.20 — Release Candidate preparation (2026-12-03)

Đây là checklist chuẩn bị, không phải chứng nhận release. Candidate thật phải được ghi theo exact SHA, không dùng nhãn Dev hoặc CI của commit khác. Không publish, không merge, không mở DB người học cũ.

## Baseline và gate
- Dev.19.4.1: 4ffc6e708bfbc594a22dd06a9f439f947491cb2f7922830622aa378863b9e417, push 47035031390, PR 47035038242, đều completed/success. Push test/browser jobs 144008974110/144008974489. PWA baseline 71 files, 998536 bytes (inventory uncompressed, không phải thời gian tải); 45 glyphs, 83140 bytes glyph data. Không coi baseline là kết quả build Dev.20.
- PR #1 head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0: chưa tìm thấy push/PR runs cho đúng SHA, chưa được nghiệm thu. PR #2 stacked. Không dựa vào CI của PR #2 để phê duyệt PR #1.
- Dev.20.0 UI patch: chưa có kết quả CI tại lúc tạo commit. Chạy lại mọi regression, kiểm release seal và artifact đúng SHA. Đo size theo cùng inventory, so baseline và giải trình tăng bất thường. Đề xuất ngưỡng điều tra tổng PWA 1.25 MiB (không phải giới hạn chính thức hay gate đã cài); không đánh đồng với tốc độ trên mạng thật.
- CI log Dev.19.4.1 cảnh báo Node20 runtime cho 3 actions. Migrate actions riêng, pin theo phiên bản hỗ trợ, đọc upstream compatibility và chạy đủ regression. Không trộn với thay đổi UI.

## Gate trước release
| Gate | Evidence required | State |
|---|---|---|
| Exact PR #1 head CI | push/PR run metadata + logs | Blocked/not verified |
| Exact candidate CI | both completed success + exact checkout logs | Pending |
| Reproducible artifacts | matching manifest/file digests, independent ZIP check | Pending |
| Accessibility | two engine regression + physical keyboard, native zoom, screen reader (VoiceOver/TalkBack/NVDA or equivalent) | Pending |
| Performance | compare artifact bytes, cold/warm load on physical low/midrange device, offline startup | Pending |
| Physical device | iPhone Safari, Android Chrome, desktop; see RELEASE_QA | Pending |
| Content | independent AI review per CONTENT_RULES, official syllabus for HSK claim, no unlicensed source redistribution | Pending |
| Migration/activation | reviewed plan and test with synthetic data, fail closed | Pending |
| Owner approval | explicit merge/release order and recovery plan | Pending |

## Manual test protocol (synthetic data only)
1. Record exact SHA, manifest revision, OS/browser/version, viewport/device, available storage, mode and date. Use local HTTPS test host/separate origin approved by owner; current checkpoint is localhost-only, do not disable that restriction to run device tests. For non-localhost use read-only/memory routes, record storage tests blocked until an isolated approved activation build exists.
2. Keyboard: first Tab reveals skip button, Enter focuses main without hash change, next focus advances in content. Test five routes, deep links, back/forward, visible focus including selected study tab, quiz/radio, file import and buttons. On actual browser zoom/text size, check reflow, clipping and reachable controls. Screen reader: route/title, landmarks, H1, Chinese/Pinyin language changes, radio labels, live status, alerts and no focus trap; do not claim WCAG conformance from automated subset.
3. Test study/FSRS, all four ratings, free practice, enrollment/quiz, explicit save and opt-in autosave only where allowed, CAS conflicts, stale reload, corrupt backup rejection, old store unchanged. Export synthetic V3 JSON and validate import in memory. Test Hanzi drawing/touch, offline reload with origin inaccessible, update waiting and old tabs. Record failures with reproduction; never upload actual backups.
4. Performance: compare manifest and asset counts/bytes to baseline, measure cold load and offline reload at least three repetitions with device/network conditions recorded; distinguish cache vs network; no invented timing or universal threshold.

## Migration/activation and rollback proposal (not implemented)
- Before any owner-approved activation, export existing learner JSON locally and keep an untouched copy per source version. Verify parse/validation in memory against the candidate catalog, not by rewriting old storage. Record which schema/IDs the source supports; old catalog can reject new IDs. Never publish backups.
- Design separate, opt-in migration using validated read-only input, a distinct versioned destination, transactional write/CAS, post-write readback + history parity and explicit success only after verification. Keep old DB and backup untouched. Reject unknown ID/schema, invalid data, conflicts, or quota failures; retain RAM and let user export. No auto migration, overwrite or clear; current isolated preview only, no activation changes in Dev.20.0.
- Owner reviews merge order (PR #1 before PR #2, revalidate actual integrated SHA) and release/rollback method before any action. Verify production-specific scope, caching, upgrade from prior version and data isolation on staging first. If failure, stop release, retain old build and backups, offer prior compatible UI/read-only access; never promise new-schema backup will load into old version. No forced reload or service worker activation with unsaved data.
- No real device result, approval, deployment, or certification is recorded here.

## Dev.20.1 checkpoint
- Dev.20.0 SHA a261d8381d96533f3f84ee50ea32b29984e20d48bf933ccfdb7cc216b99bf98c: [push #60](https://github.com/phavathag/phanvanthang/actions/runs/47036760780) attempt 1 bị hủy lúc apt cài Chromium dependencies; đã rerun riêng browser job, attempt 2 completed/success. [PR #61](https://github.com/phavathag/phanvanthang/actions/runs/47036769355) completed/success. HEAD/PR #2 khớp SHA; test/browser jobs đạt. Log push browser 144023689971 và PR browser 144014819636 xác minh exact revision, Chromium/WebKit 320px, offline, waiting update, FSRS parity, PWA seal/verify cùng revision 938911263d6f898ef15709c426b2bacbe712301b4ed55818aeb3f15d6991383b, 71 files/999632 bytes (+1096 bytes, khoảng 0.11% so baseline Dev.19.4.1). PR test 144014820031: Vitest 16/16, coverage 100% trong hai module, các audit log 0 vulnerabilities. Đây là evidence Dev.20.0, không phải Dev.20.1. Đã tải bốn ZIP PR #61 (15685839298/15686401591/15686740764/15686575403) trong phiên trước; công cụ thực thi cục bộ lỗi, chưa kiểm độc lập byte/CRC/manifest ZIP. 
- Dev.20.1 CI-only: thay 7 occurrences uses của 3 GitHub Actions bằng full commit SHA (tag đã resolve; action.yml tại pin đều runs.using node24). [setup-node v7.2.0](https://github.com/actions/setup-node/tree/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce) (2), [setup-python v7.1.0](https://github.com/actions/setup-python/tree/6d4fd22b20465ccc0f7354476588e8df7c9ca0e0) (1), [upload-artifact v7.0.2](https://github.com/actions/upload-artifact/tree/cf430e030ddbb5b0abf93d22962f4752f3646cd9) (4). README upstream setup-node/python yêu cầu runner >=2.327.1; log Dev.20.0 ghi runner 2.338.2. Giữ Node.js build 22, Python 3.12, Ubuntu 24.04, Playwright 1.57.0, permissions contents:read, checkout SHA256, mọi test/audit/timeouts. Tắt automatic npm caching bằng package-manager-cache:false, giữ archive:true, tên/path/retention 14 ngày/if-no-files-found:error. Không thay đổi runtime, lockfile, catalog, schema. Static inverse diff check của workflow đạt (chỉ pin và 6 inputs mới); chưa chạy workflow Dev.20.1, không khẳng định warning đã biến mất hoặc artifact v7 tương thích thực tế. Không sửa apt mirror/timeouts vì lần rerun đã đạt; nếu tái diễn xử lý riêng.
- Tiếp nối chat: HANDOFF có START HERE ngắn, baseline exact SHA, việc tiếp theo, tệp nguồn private và prompt phát triển/review riêng. Không dùng lịch sử chat làm nguồn duy nhất. Không commit file nguồn HSK/backup. PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, chưa có CI đúng SHA theo lần kiểm trước; không sửa nhánh đó, không tự merge/deploy. MASTER BLUEPRINT, production Alpha 0.1.0 nguyên vẹn.

## Dev.20.2 — kiểm chứng ZIP từ hai CI runs
- Dev.20.1 SHA af3d4243a45e123f2f6505a27458ae83157a82753bffb0fd768e307d9496497c: [push #62](https://github.com/phavathag/phanvanthang/actions/runs/47040488154) và [PR #63](https://github.com/phavathag/phanvanthang/actions/runs/47040495660) completed/success, exact head_sha và cả 4 test/browser jobs success. Logs 144027309505/144027334602/144027309880/144027334938 ghi đúng checkout SHA256, tải đúng action pins Node24, runner 2.338.2, Node.js build 22.23.5 và Python 3.12 cho browser; không thấy cảnh báo Node.js 20 trong 4 log đầy đủ. Tests: checkout 7/7, Python 7/9/6, Node 20/54/15, Vitest 16/16 và coverage 100% chỉ scope hai module; 5 npm audit mỗi run 0 vulnerabilities. Browser Chromium/WebKit accessibility 320px, Hanzi, FSRS, PWA offline/waiting update đạt. Cả hai CI ghi PASS seal/verify manifest revision aaf1ad5858c5957d67aa06ea82de12a4943eb461e0496a7ce663fb97fdd48798, 71 files/999632 bytes (không đổi so Dev.20.0). Upload-artifact v7.0.2 tạo đủ 4 artifact mỗi run; metadata head_sha đúng.
- Cặp PWA ZIP Dev.20.1: push ID 15688580347, digest sha256:502b2ad6ce8ee7c91474233346b404f3b5e8ba69eaba5bdda9294f0dad8c025d; PR ID 15687983449, digest sha256:39a77467200deae829fa78a3f6c3daf926098119c9ce3e3e371900a2b7361fb3; cả hai 329382 bytes theo metadata. ZIP digest khác nhau không tự chứng minh nội dung build khác (ZIP packaging có thể khác). Đã tải hai ZIP qua GitHub, Python và container báo ClientError; chưa chạy kiểm chứng độc lập SHA-256/CRC/manifest/từng file; không tuyên bố hai ZIP đã giống nội dung. Metadata, CI logs là evidence riêng. Chi tiết ID/digest và lệnh kiểm lại xem RC_ACCEPTANCE.
- Dev.20.2 QA-only: mở rộng scripts/pwa-release.py với verify --archive-sha256/--revision và verify-pair yêu cầu hai ZIP riêng, exact commit, trusted manifest revision và digest từng ZIP. Hash và parse cùng byte sequence giới hạn 64 MiB (không extract), kiểm CRC, paths/types/limits, canonical manifest/inventory và đối chiếu hai kết quả. Giữ seal/verify hiện có, không sửa workflow, thêm 4 synthetic cases vào tests/pwa-release-test.py (tổng 13 test definitions); CI đã có bước chạy file này. Chỉ static tree/diff checks đã thực hiện, Python mới chưa chạy; CI HEAD Dev.20.2 phải xác minh lại. Không coi digest/manifest là chữ ký hoặc phê duyệt release, không tự lấy bằng chứng từ ZIP làm trusted inputs.
- PR #1 open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, truy vấn push/pull_request/workflow_dispatch không có run đúng SHA. Không sửa nhánh PR #1 hoặc chạy deploy. Còn cổng chặn: CI Dev.20.2, kiểm độc lập ZIP đúng SHA, PR #1, thiết bị thật/screen reader/native zoom, phản biện riêng và license/HSK, migration/activation/rollback có phê duyệt. Blueprint, catalog, app/build ID Dev.20.0, data/schema, 5 lockfiles, production Alpha 0.1.0 giữ nguyên.

### Artifact metadata Dev.20.1 (không phải kiểm tra byte độc lập)
| Artifact | Push #62 ID | PR #63 ID | Bytes theo metadata |
|---|---:|---:|---:|
| pvt-react-pwa-preview | 15688580347 | 15687983449 | 329382 |
| pvt-architecture-preview | 15688043029 | 15687782775 | 277413 |
| pvt-v3-preview | 15686954710 | 15686998337 | 92267 |
| pvt-vitest-coverage | 15687898085 | 15688029296 | 13961 |

Sau khi có Python 3.12 và hai ZIP tải riêng từ đúng CI (không giải nén, không chạy web app), dùng script Dev.20.2. Ví dụ cho baseline Dev.20.1, chưa chạy thành công trong phiên này:
```sh
python3 scripts/pwa-release.py verify-pair push.zip --compare pr.zip \\
  --commit af3d4243a45e123f2f6505a27458ae83157a82753bffb0fd768e307d9496497c \\
  --revision aaf1ad5858c5957d67aa06ea82de12a4943eb461e0496a7ce663fb97fdd48798 \\
  --archive-sha256 sha256:502b2ad6ce8ee7c91474233346b404f3b5e8ba69eaba5bdda9294f0dad8c025d \\
  --compare-sha256 sha256:39a77467200deae829fa78a3f6c3daf926098119c9ce3e3e371900a2b7361fb3
```
Với Dev.20.2 hoặc commit sau, lấy SHA/revision/IDs/digests mới từ metadata run đã kiểm đúng head_sha và log seal/verify; không tái sử dụng các giá trị Dev.20.1. Mỗi ZIP phải có digest riêng, hai file vật lý khác nhau, manifest revision cùng nhau. Lệnh exit 0 chỉ sau khi cả hai pass. CRC kiểm qua đọc từng member của zipfile; không extract. verify-pair không tự xác minh nguồn gốc của thông số nhập, chữ ký, approval, lockfile với source repo hoặc 3 loại artifact khác: các gate đó vẫn riêng. Dùng tests/pwa-release-test.py để chạy synthetic regressions. Không bỏ kiểm thủ công/thiết bị thật.

## Dev.20.3 — kiểm chứng readback trên runner
- Dev.20.2 SHA 839f79f69e21e3bb317c1e12ef4f283a5310e900c340c134ad9388c89cbcb508: [push #65](https://github.com/phavathag/phanvanthang/actions/runs/47041409133), [PR #64](https://github.com/phavathag/phanvanthang/actions/runs/47041404089) completed/success, đúng head_sha, 4/4 jobs success. Logs 144030375917/144030359493/144030376410/144030359116 xác minh exact SHA256 checkout, Python PWA 13/13 (bao gồm 4 ca mới), Python 7/6, Node 20/54/15, Vitest 16/16 và 100% coverage giới hạn hai module. Không thấy cảnh báo Node20 trong 4 logs; 5 npm audit mỗi run 0 vulnerabilities. Hai engine 320px/accessibility, Hanzi, FSRS, offline/waiting update đạt. Hai CI log seal/verify cùng revision 2beb81c3b23d92e65f21f4238f47fe2c9b00d3a35516a5b0676d45dc0f295994, 71 files/999632 bytes, không đổi so Dev.20.1; đủ 4 artifacts mỗi run đúng SHA.
- Dev.20.2 PWA ZIP push ID 15688685549, digest sha256:32a3b2448d40962e2021640f6fd916edd3a154422bbc228a0372099c2f9de395; PR ID 15687369375, digest sha256:7f140c5ed1eb5cc485bc3749b7110ad5a8d1ddae265e394fd675c05e394242f8; cả hai 329378 bytes theo API, không phải hash tính lại từ byte. Container cục bộ tiếp tục ClientError; chưa tải và xác minh độc lập cặp Dev.20.2, chưa chạy verify-pair trên artifact thật. Xem bảng ID và lệnh cụ thể RC_ACCEPTANCE.md. Không báo đã kiểm CRC/từng tệp từ ZIP thật.
- Dev.20.3 (QA-only): thêm scripts/check-pwa-upload.py, 6 synthetic test definitions tests/pwa-upload-test.py và CI step đọc lại artifact pvt-react-pwa-preview đã upload. Kiểm API metadata ID, đúng run/repo/head_sha, name, expired=false, digest khớp upload output, size; đối chiếu bản ZIP đã tải (SHA-256/CRC/path/limit/canonical manifest/revision) với bản sealed local build bằng verifier Dev.20.2. Dùng curl HTTPS-only, API https://api.github.com, giới hạn tải 1 MiB metadata/64 MiB ZIP, timeout/retry hữu hạn, thư mục tạm tự dọn, không extract, không thêm dependency. Bổ sung actions:read chỉ browser job (contents:read giữ nguyên); token GitHub tích hợp chỉ trong step download, không ghi log/commit token, không dùng --location-trusted, unset trước Python. Không dùng input URL từ ZIP, không tự deploy. Readback chạy push và PR cùng repo (fork PR skip step này vì checkout merge SHA khác; các regression cũ không đổi). Tham khảo [GitHub REST artifact API](https://docs.github.com/en/rest/actions/artifacts) và [curl redirect](https://curl.se/docs/manpage.html#--location). Chỉ static inverse diff/tree checks đã thực hiện; sáu test mới, API download/readback thực tế và token permissions chưa nghiệm thu, CI mới phải chạy. Không coi readback cùng CI là independent external audit hoặc verify-pair thực tế.
- PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0; chưa có evidence CI đúng SHA theo truy vấn trước, không tự sửa nhánh này. Còn cổng chặn: CI Dev.20.3 (đặc biệt log PASS PWA upload readback trên cả push/PR), độc lập kiểm pair/3 loại ZIP còn lại/lockfiles, PR #1, thiết bị thật/screen reader/native zoom, phản biện riêng và license/HSK, migration/activation/rollback có phê duyệt. Không thêm phí, không đổi MASTER BLUEPRINT, catalog/schema/learner data, runtime build ID Dev.20.0, 5 lockfiles, production Alpha 0.1.0; không merge/deploy.

### Artifact metadata Dev.20.2
| Artifact | Push #65 ID | PR #64 ID | Bytes theo API |
|---|---:|---:|---:|
| pvt-react-pwa-preview | 15688685549 | 15687369375 | 329378 |
| pvt-architecture-preview | 15689510113 | 15687149440 | 277413 |
| pvt-v3-preview | 15688239825 | 15687863317 | 92267 |
| pvt-vitest-coverage | 15687969112 | 15688820122 | 13961 |

Ví dụ verify-pair của Dev.20.2 (chưa thực thi trên cặp ZIP thật):
```sh
python3 scripts/pwa-release.py verify-pair push.zip --compare pr.zip \
  --commit 839f79f69e21e3bb317c1e12ef4f283a5310e900c340c134ad9388c89cbcb508 \
  --revision 2beb81c3b23d92e65f21f4238f47fe2c9b00d3a35516a5b0676d45dc0f295994 \
  --archive-sha256 sha256:32a3b2448d40962e2021640f6fd916edd3a154422bbc228a0372099c2f9de395 \
  --compare-sha256 sha256:7f140c5ed1eb5cc485bc3749b7110ad5a8d1ddae265e394fd675c05e394242f8
```
Khi Dev.20.3 chạy xong, đối chiếu riêng step readback với metadata và seal logs trên cả hai CI; cùng revision là bằng chứng inventory/hash parity theo verifier, không phải external audit. Thay tất cả thông số bằng SHA/revision/digest mới cho kiểm ngoài runner. Không đưa token hoặc URL redirect tạm thời vào tài liệu/log. Nếu lỗi API permissions hoặc metadata/hash, gate fail closed: đọc log, không dùng continue-on-error, không bỏ check. Không cần trả phí để thêm backend. Quyền actions:read chỉ cho browser job, không actions:write hoặc pages:write. CI trên fork PR bỏ qua readback vì khác source semantics; không coi skip là PASS readback.

## Dev.20.4 — đọc lại đủ 4 artifact
- Dev.20.3 SHA e3e0f76c99530a1b9b0ee758ec014205d663c88576b765588b548f20e349b18e: [push #66](https://github.com/phavathag/phanvanthang/actions/runs/47042142729), [PR #67](https://github.com/phavathag/phanvanthang/actions/runs/47042147512) completed/success, đúng head_sha, 4/4 jobs success. Logs 144032874348/144032892059/144032874657/144032892437 xác minh exact SHA256 checkout, Python PWA release 13/13 và PWA upload 6/6, Python 7/6, Node 20/54/15, Vitest 16/16, coverage 100% chỉ scope hai module. 5 npm audit mỗi run 0 vulnerabilities; không thấy cảnh báo Node20 trong 4 log. Chromium/WebKit 320px, Hanzi 45 glyphs, FSRS, offline/waiting update đạt. Cả hai CI seal/verify và **PASS PWA upload readback** (step 47 success, không skip), cùng revision f5de83d840281a8188c50b98218b7860920640286a9cec10a1f30d80d5bf1f66, 71 files/999632 bytes. Đã thực sự tải lại ZIP, xác minh API metadata, digest, CRC, canonical inventory/hash so với local build theo verifier. Push artifact 15688583334, PR artifact 15687599882 đúng run/commit, đều 329380 bytes API; đủ bốn artifacts mỗi run. Đây là CI readback, không phải independent external audit hay verify-pair chạy ngoài runner.
- Dev.20.4 QA-only: mở rộng readback sang pvt-v3-preview, pvt-architecture-preview, pvt-vitest-coverage. scripts/check-ci-upload.py dùng ba profile cố định theo upload paths/least common ancestor, kiểm SHA-256 trên cùng ZIP byte sequence, CRC, member type/path/duplicate/encryption, size/inventory, so từng byte với đúng file build hoặc coverage local; chỉ đọc, không extract. Xuất revision SHA-256 của canonical inventory (commit, artifact name, file hash/size) để so giữa push/PR. Kiểm git diff HEAD cho lockfiles Vitest và architecture/data/Hanzi ngay trước readback; PWA lockfiles tiếp tục gate cũ. Tái sử dụng verify_metadata từ check-pwa-upload.py; verify_upload và giao diện CLI PWA cũ giữ nguyên. Không tuyên bố coverage toàn dự án hay build độc lập từ ZIP.
- scripts/readback-ci-upload.sh giữ cơ chế HTTPS-only/curl redirect/giới hạn kích thước/timeouts và token chỉ trong step tải; unset token trước Python. Chỉ test job bổ sung actions:read, browser đã có; không cấp quyền ghi/deploy. Thêm 3 bước readback vào đúng vị trí sau từng upload và 7 ca synthetic tests/ci-upload-test.py, không bỏ gate nào. Same-repo push/PR chạy; fork PR skip readback như PWA cũ. Static inverse workflow diff và kiểm tree; chưa chạy 7 test mới, shell hoặc API readback 3 loại thật vì container cục bộ vẫn ClientError. CI HEAD mới phải nghiệm thu; không coi code đã commit là test đã pass.
- PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0; truy vấn push/pull_request/workflow_dispatch vẫn không trả run đúng SHA. Không sửa nhánh này hoặc deploy. Sau CI Dev.20.4, so log đủ bốn loại readback và revision push/PR, kiểm ngoài runner khi môi trường cho phép; ưu tiên xử lý RC blockers thực chất (PR #1, thiết bị thật, review riêng, migration/activation/rollback design) thay vì lặp thêm cổng QA tương đương. MASTER BLUEPRINT, catalog 6/36/36/45, runtime app/build ID Dev.20.0, schema/data, 5 lockfiles và production Alpha 0.1.0 giữ nguyên. Không merge/deploy, không thêm dịch vụ trả phí.

### Artifact metadata Dev.20.3 (đúng head_sha; PWA readback đã PASS trong CI)
| Artifact | Push #66 ID | PR #67 ID | Bytes theo API |
|---|---:|---:|---:|
| pvt-react-pwa-preview | 15688583334 | 15687599882 | 329380 |
| pvt-architecture-preview | 15688677942 | 15689790975 | 277413 |
| pvt-v3-preview | 15688781250 | 15690130021 | 92267 |
| pvt-vitest-coverage | 15688870955 | 15687994640 | 13961 |

PWA pair external command for Dev.20.3 (chưa chạy ngoài runner):
```sh
python3 scripts/pwa-release.py verify-pair push.zip --compare pr.zip \
  --commit e3e0f76c99530a1b9b0ee758ec014205d663c88576b765588b548f20e349b18e \
  --revision f5de83d840281a8188c50b98218b7860920640286a9cec10a1f30d80d5bf1f66 \
  --archive-sha256 sha256:14f66c613881414bc95ab5112557f5a18af76177ba2fbd35cf455edb931565da \
  --compare-sha256 sha256:e2badf5ea441219507d14aefc10491d61845b19cf21000191970e45ecf0de2ef
```
Dev.20.4 expected CI log per same-repo run: one `PASS PWA upload readback`, three `PASS CI upload readback` (v3/architecture/coverage), each checked against matching metadata and exact source. Non-PWA revision is SHA-256 of canonical JSON inventory including commit and name; compare per artifact name across the two runs, not between different names or different commits. ZIP packaging digests may differ. Coverage/lcov may contain runner-specific paths; if revisions differ, inspect actual file inventory and scope; do not infer bytes equal. No external audit or deploy approval from these logs. Update all evidence for the new SHA; don't reuse baseline as new results.
