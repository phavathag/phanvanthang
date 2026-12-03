# Changelog

## Dev.20.12 — cố định candidate Desktop QA (chưa phát hành)
Checkpoint tài liệu `fc3bbeafade8ccf2ed5fbb25916ed8effec6db6e32147f832a8469b70769dbc6`: [push #88](https://github.com/phavathag/phanvanthang/actions/runs/47070543422) và [PR #89](https://github.com/phavathag/phanvanthang/actions/runs/47070553215) completed/success, 4/4 jobs, 8/8 artifact readbacks; cùng inventory PWA 71 files/1005138 bytes, app dev.20.12. Chỉ 7 file docs khác source `75f1fa9f8d9a7ac048c6e4abfa3a649489c8111e014be5bf6ac640564f8d591e`; giữ cặp ZIP #86/#87 làm candidate Desktop QA chính, không đổi candidate chỉ vì commit tài liệu. Cặp #88/#89 là phương án dự phòng có SHA/revision/digest riêng trong DEVICE_QA. PR #2 đã cập nhật title/body, vẫn Draft stacked trên PR #1; PR1 native check-runs/status = 0/0, combined pending, không có push/PR runs exact SHA (pinned source QA riêng PASS). Container lần này vẫn ClientError, external verify-pair chưa chạy; D01–D10, content review, mobile/staging, activation/rollback và approval chưa đạt. Không tự merge/deploy/migrate; không thêm gate tương đương hoặc commit lặp chỉ để ghi CI của commit tài liệu.

## Dev.20.12 — checkpoint QA (chưa phát hành; app ID không đổi)
Dev.20.12 source `75f1fa9f8d9a7ac048c6e4abfa3a649489c8111e014be5bf6ac640564f8d591e`: [push #86](https://github.com/phavathag/phanvanthang/actions/runs/47064595563) và [PR #87](https://github.com/phavathag/phanvanthang/actions/runs/47064605715) completed/success, 4/4 jobs, 8/8 readbacks. PR #87 attempt đầu browser job 144108270518 thất bại tại npm ci PWA vì EIDLETIMEOUT registry.npmjs.org:443; chạy lại và đạt, không đổi lockfile hoặc hạ gate. App ID vẫn dev.20.12. Candidate PWA 71 files/1005138 bytes (+2458 bytes so Dev.20.11), revision `0e622984c145f2344b43a10fc3425616838c62e4aec28dc0248cadef67962192`. Hai ZIP đúng SHA đã tải; kiểm chứng độc lập ngoài runner chưa chạy được vì container/Python ClientError. Xem DEVICE_QA.md để chạy verify-pair và D01–D10 bằng dữ liệu tổng hợp. Physical QA, content review, mobile/staging, activation/rollback, PR1 native/approval và release approval vẫn pending. Chỉ cập nhật tài liệu; không đổi runtime, catalog, schema, lockfiles, Blueprint hoặc production.

## 0.2.0-dev.20.12 (chưa phát hành)
Dev.20.11 đã đạt Push #84/PR #85 (4/4 jobs, 8/8 readbacks, 15 preflight/checkpoint, 5 launcher tests). Dev.20.12 bổ sung báo lỗi giáo trình tự nguyện theo ID tại bài đọc, quiz và phiên học; tạo link soạn sẵn GitHub, không tự gửi hoặc đưa dữ liệu học vào URL. 3/3 Node tests local trực tiếp, CI/typecheck/browser mới chưa nghiệm thu; app/PWA dev.20.12. Giữ catalog/schema/dependencies, không merge/deploy/migrate. Desktop kit cũ chỉ dùng làm baseline.

## 0.2.0-dev.20.11 (chưa phát hành)
Dev.20.10 đã đạt Push #82/PR #83, 4/4 jobs, 8/8 readbacks, 5 launcher tests. Dev.20.11 thêm sáu backup tổng hợp cho desktop QA và một test trong suite preflight hiện hữu; 15/15 local compiled harness, CI mới chưa nghiệm thu. Đồng bộ bảng RC và hướng dẫn ghi evidence. Không đổi app/build ID dev.20.9, schema, catalog, dependencies hoặc production; không merge/deploy/migrate.

## 0.2.0-dev.20.10 (chưa phát hành)
Dev.20.9 đạt push #80/PR #81, 4/4 jobs, 8/8 readbacks, 14 Node tests và strict checkpoint browser. PWA ZIP pair được verify-pair ngoài runner. Dev.20.10 thêm launcher QA localhost không extract, 5/5 local tests và 69/69 HTTP assets thật khớp; CI mới và physical QA chưa nghiệm thu. App ID vẫn dev.20.9. Xem docs/DEVICE_QA.md và HANDOFF.md. Không merge/deploy/migrate.

## 0.2.0-dev.20.9 (chưa phát hành)
Dev.20.8 đã đạt push #78/PR #79 (4/4 jobs, 8/8 readbacks). Dev.20.9 kiểm bảo toàn raw snapshot trong giao dịch CAS của checkpoint React, từ chối field lạ và giữ RAM export; local compiled harness 14/14, CI mới chưa nghiệm thu. Không đổi schema/old DB, không tự migrate/deploy. Xem docs/HANDOFF.md và docs/RC_ACCEPTANCE.md.

## 0.2.0-dev.20.8 (chưa phát hành)
- Dev.20.7 SHA 8046a52caf8f6a76194c935d3d4d69b17febbd07ec959bb8b4ef7fb4fd79a572: [push #76](https://github.com/phavathag/phanvanthang/actions/runs/47056720694) và [PR #77](https://github.com/phavathag/phanvanthang/actions/runs/47056728229) completed/success, đúng head_sha, 4/4 jobs, 8/8 readbacks. Test jobs 144081822090/144081848137: 7 preflight, 32 artifact, 7 checkout, 6 HSK reference, Node 20/54/15, Vitest 16/16. Browser jobs 144081822321/144081848476: mỗi job có đủ 6 PASS synthetic V1/V2/V3 import, explicit checkpoint, reload parity, CAS refusal, source and legacy preservation (Chromium/WebKit), tổng 12 lượt; 320px/accessibility, Hanzi 45 glyphs, FSRS, offline/waiting update đạt. Không thấy warning Node20 trong 4 logs; các npm audit log báo 0 vulnerabilities. PR PWA metadata 404 hồi phục sau retry, readback PASS. Cùng revision từng artifact: PWA ca9d1c829ca23ebf920f0184c2cccf4bf63708b1b7168bbf3023a3209b2d910d (71 files/999632 bytes), V3 755b6b316c2b0b56ffc3e6cac1c1d1eb15c4ec4606db8a646e83c7b500de6fa6, architecture b76ba459fe04da2c0f8711bcdb16de2d2c67f092dafd88fab786cd30958e9a70, coverage ee4ecabaabef6ec4370480ddc82939f7423737eb3b935a60638fcd2cffa0e430. Chưa kiểm độc lập ZIP SHA mới ngoài runner; Dev.20.4 evidence riêng. Không coi rehearsal là migration production hoặc native old-app rollback.
- Dev.20.8 — sửa khoảng cách giữa CLI preflight và React backup viewer: trước đây UI đọc file.text + JSON.parse + readV3Backup, có thể chấp nhận duplicate key (last wins), UTF-8 replacement hoặc trường dư bị validator loại. Tách strict byte parser và preservation validator vào src/backup-input.ts; cả CLI và React dùng chung, giới hạn 5 MiB, fatal UTF-8, reject duplicate decoded keys, unknown envelope, invalid export timestamp, field/state normalization không thuộc conversion documented. So JSON values bỏ qua thứ tự object keys nhưng giữ thứ tự arrays; V1/V2 conversion và V3 identity/round-trip trong RAM, không downgrade, không tự restore. Dùng file.arrayBuffer, kiểm request id sau await trước parse, giữ preview trước đó khi file bị từ chối. Lỗi UI hướng người dùng giữ bản gốc, không in dữ liệu/chi tiết lỗi riêng. exportedAt là metadata, không phải learner state được migrate; giới hạn conservative, không tuyên bố file bị từ chối là hỏng. Không sửa root Alpha hoặc standalone V3 reader trong milestone này.
- Bump label preview và PWA build ID sang Dev.20.8 / dev.20.8, update fixture dev.20.8-update-qa và assertion tương ứng. Không đổi scope, update semantics, schema hoặc dependencies/lockfiles. Thêm 6 tình huống reject trên mỗi engine trong tests/architecture-browser.py (duplicate escaped schema cùng giá trị, extra state/card/history/envelope, malformed UTF-8) và bảo toàn preview trước; mọi regression cũ giữ nguyên. tests/backup-preflight.test.mjs tăng 7->9, thêm assertion unknown history; CLI output/exit codes giữ nguyên, workflow không đổi vì chạy test files hiện có. Cần CI build/typecheck, xác minh 9 Node tests, 2-engine strict import, 6 migration rehearsals/engine pair mỗi run, 8 readbacks, new build IDs và so size/hash.
- Local evidence Node 22.16.0: 9/9 PASS trong harness /tmp/pvt208 với compiled validators từ artifact Dev.20.4 đã kiểm byte và shim import như Dev.20.6; đây không phải exact-source TS typecheck hoặc browser run. 3 Git blobs khớp bytes đã chạy: src/backup-input.ts ea32e929e0fff098c14d0079c0e98d67d6e0e7090581cb21f6b5f4dfa43f7b70, scripts/backup-preflight.mjs f5e0544dc87af2c3d90617991ca1fed13400e171b06dc8c167606caa402842a2, tests/backup-preflight.test.mjs b00b36b05999ce9e91412c2878aaa0e5ac3ff63e09e0cc60a7580f15ad52e8ce. Catalog/fixture blob khớp, core/review sources giữ nguyên. Không chạy browser mới cục bộ do giới hạn localhost đã ghi ở Dev.20.7; chưa có kết quả build/typecheck, browser, size hoặc CI cho Dev.20.8. Không báo đã đạt.
- PR1 head vẫn 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0; pinned source QA #1 PASS trước đó, native PR1 status và approval riêng. Sau CI mới xanh, ưu tiên thiết bị thật/reader/native zoom/performance, review giáo trình ở chat riêng, owner review cutover/rollback; không lặp thêm gate QA tương đương. Giữ MASTER BLUEPRINT, catalog 6/36/36/45, old stores/schema, năm lockfile, root Alpha/standalone V3, PR1/main/production Alpha 0.1.0. Không tự mở DB thật, migrate, merge/deploy, không phát sinh dịch vụ trả phí.

## 0.2.0-dev.20.7 (chưa phát hành)
- Dev.20.6 SHA 63f35d56a79939293be57b6c1ccc62a8b97647e657687fa360cb8be5fcc000f5: [push #74](https://github.com/phavathag/phanvanthang/actions/runs/47055825811) và [PR #75](https://github.com/phavathag/phanvanthang/actions/runs/47055835778) completed/success, đúng head_sha, 4/4 jobs, 8/8 artifact readbacks. Logs test 144078802387/144078834668: 7/7 backup-preflight trực tiếp TS source, Python artifact 32/32 + checkout 7 + HSK 6, Node 20/54/15, Vitest 16/16; browser 144078801957/144078834955: Chromium/WebKit 320px, Hanzi 45 glyphs, offline/FSRS/checkpoint/waiting update. Không thấy warning Node20, 5 npm audits mỗi run báo 0 vulnerabilities. 404 metadata Vitest (push) và V3 (PR) hồi phục sau retry 1/3, verifier PASS. Cùng inventory revision theo từng artifact: PWA 148793c8c59dceda46bf4d6713e731f913f12415cd1ddc24abc43cd3addc02bb (71 files/999632 bytes), V3 ff67ee8d785495d1422de6b7b5e7c2444efd36dbbb4339e89997937106f218a3, architecture 3e0899fd73d1af2f9b58b846b7a4a801662385c8a5f72dc358f0f7649428933b, coverage 5ec798b48b588753bdfe2b632e331590c74a4c02c26ee8a3e0fc9601102c883c. Không kiểm độc lập ZIP mới ngoài runner; Dev.20.4 evidence riêng.
- Dev.20.7 — tests/migration-rehearsal-browser.py: CI browser chạy ba schema V1/V2/V3 trên Chromium/WebKit (6 tổ hợp), chỉ build preview hiện tại và synthetic data, context tạm không persistent, HTTP loopback server chỉ serve dist. V1 completion/attempt conversion, V2 giữ mistake IDs và legacy due/stage, V3 tạo một FSRS review thật bằng runtime pinned cho fixture, giữ thẻ legacy khác. Nhập JSON vào RAM, export so full-state expected, không mở IDB trước explicit save, autosave mặc định off, lưu revision 1, raw readback và reload/export parity. Tab khác import lại nguồn rồi thay minutes phải bị CAS từ chối, checkpoint cũ giữ nguyên, RAM export vẫn có thay đổi. Sentinel ở pvt-learning-alpha-v1 (tên thực trong Alpha source), pvt-learning-v1, pvt-learning-v2, pvt-learning-v3; guard intercept indexedDB.open/deleteDatabase, chỉ cho app mở pvt-study-preview-v3, test helper dùng native open riêng trong context tạm, kiểm cả IDB/localStorage sentinels và SHA-256 source file không đổi. Không dùng dữ liệu người học, không truy cập bản deploy/legacy DB thật. Không thêm runtime feature/migration.
- Local evidence: Python py_compile PASS, SHA-256 blob của test  f382c71c983a4d64199995557fcae1082f91d40e2a37da66425cf3f252a02ae7 khớp tệp soạn local. Ba fixture V1/V2/V3 so expected với compiled validator/runtime từ Dev.20.4 (harness /tmp/pvt206) PASS; fixture V3 dùng pinned runtime thực, nhưng đây chỉ là kiểm fixture không phải browser. Hai catalog khớp blob d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529 / 77c75f75f4ed2309f1cd18373460042a24012eacbae64d51b729e9e4aa2f1c1e. Chromium 144.0.7559.96 local khởi động about:blank; thử chạy bài test trên artifact architecture Dev.20.4 15693935135 (raw digest/CRC đã kiểm lại) bị net::ERR_BLOCKED_BY_ADMINISTRATOR khi goto localhost, trước bước import. Không bypass policy; không báo 6/6 browser pass. Chỉ thêm một CI step sau checkpoint-browser.py, giữ nguyên các gate cũ. CI Dev.20.7 phải chạy lại trực tiếp source build trên cả hai engine.
- PR1 head vẫn 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, source QA #1 PASS trước đó, native PR1 status/owner approval vẫn riêng. Đây là rehearsal import/explicit checkpoint, không xác nhận production migration, rollback native old app hoặc quota/crash thật. Sau khi CI xanh, ưu tiên physical-device/accessibility/performance, phản biện giáo trình ở chat riêng và owner review activation/cutover/rollback; không tự mở DB thật hoặc deploy. MASTER BLUEPRINT, catalog 6/36/36/45, runtime app/build ID Dev.20.0, schema/data, năm lockfile, PR1/main/production Alpha 0.1.0 nguyên vẹn; không thêm dependency/dịch vụ trả phí.

## 0.2.0-dev.20.6 (chưa phát hành)
- Dev.20.5.1 SHA 350dbd8843d3932b3d627ab9acd6a9d6ae4ca52bf60f9723430a6a43e059b1ee: [push #72](https://github.com/phavathag/phanvanthang/actions/runs/47054110916) và [PR #73](https://github.com/phavathag/phanvanthang/actions/runs/47054117873) completed/success đúng head_sha, 4/4 jobs, 8/8 readbacks; test jobs 144073093387/144073116458 chạy 6 download mock tests (~1s), 26 artifact tests cũ, Python checkout/HSK, Node 20/54/15, Vitest 16/16; 5 npm audits mỗi run báo 0 vulnerabilities. Browser jobs 144073093044/144073116218 success. Push log có hai 404 thật: metadata V3 và ZIP Vitest, retry 1/3 rồi PASS verifier; PR readbacks PASS. Hai CI cùng revision theo từng artifact: PWA e30734c3c9ed66202fefacf7570154f896b197804caf41f93d430cf632ec9a7d (71 files/999632 bytes), V3 473d65297d1e4367bdfb13dc532688cfacd55b0a4019a882426ca1042e84f352, architecture 9161f34e83a52d0292366a71a7e7473facf78f46800aa64efbef9bce33f44f7c, coverage c863dedd596054eb62b96795355d17ebfb9b0bcae58a997e6a64d176b0b54d32. Không thấy cảnh báo Node20. Không kiểm lại độc lập ZIP SHA mới ngoài runner; evidence Dev.20.4 riêng.
- PR1 head vẫn 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, source QA #1 tại Dev.20.5 đã PASS; native PR1 status/merge approval không được thay thế.
- Dev.20.6 — thêm scripts/backup-preflight.mjs (CLI offline read-only, Node22 strip-types), tests/backup-preflight.test.mjs (7 cases) và một CI Node test step. Dùng validators hiện có, kiểm UTF-8/JSON duplicate keys, regular input tối đa 5 MiB, kiểm khác biệt trường/giá trị so documented V1/V2->V3 conversion hoặc V3 identity, round-trip trong RAM; không tạo review history giả, không hạ schema. Tùy chọn earlier catalog kiểm lại bằng chính validator hiện tại, không chứng minh old app đọc được V3 hoặc tương thích semantic catalog. Báo số đếm và SHA-256, không ghi backup/DB/file, không mạng, không in word IDs hay giá trị cá nhân. Exit 0 target validation pass (earlier có thể blocked nếu không yêu cầu strict), 1 earlier blocked trong strict mode, 2 input invalid/unsupported. Giới hạn 5 MiB là giới hạn preflight bảo thủ, không phải giới hạn schema; từ chối trường không được hỗ trợ và normalization khác biệt để điều tra thủ công, không tuyên bố mọi backup bị từ chối là hỏng. Xem docs/MIGRATION_PREFLIGHT.md.
- Local test: Node 22.16.0, 7/7 PASS trong harness tạm /tmp với compiled validators từ V3 artifact Dev.20.4 ID 15691634609 đã kiểm byte trước đó; expose các hàm pure trong bản sao bundle và shim import, không chạy app/browser/DB. Hai catalog tái tạo từ embedded JSON khớp chính xác Git SHA-256 blob hiện tại và fixture bốn bài (d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529 / 77c75f75f4ed2309f1cd18373460042a24012eacbae64d51b729e9e4aa2f1c1e); 8 core/review source blobs không đổi từ Dev.20.4. Hai file mới khớp từng byte bản đã chạy (script 2a7d943d7d74cf1e883bd4fd6f339b6eebbe4f319c51b9cc2bac534d8531fe21; test d009951b21863b4a96cb5d6aac7d8f160d263f2d66aa03c88cee243c2c508c73). Đây là local smoke với compiled baseline, không phải chạy exact checkout TS hoặc full CI; Git CLI vẫn DNS lỗi. CI mới chạy trực tiếp source imports, chưa nghiệm thu. Synthetic scheduler chỉ kiểm cấu trúc history, không kiểm FSRS toán học.
- Chưa triển khai migration/activation thực tế. Không mở DB người học, không đưa backup hoặc hash cá nhân lên repo. Sau CI xanh, owner review quy trình cutover/rollback, test riêng trên dữ liệu tổng hợp với destination isolated và phê duyệt trước activation; physical device/reader/zoom/performance và phản biện giáo trình riêng/HSK/license vẫn pending. MASTER BLUEPRINT, catalog 6/36/36/45, app/build ID Dev.20.0, runtime/schema/data, năm lockfile, PR1/main/production Alpha 0.1.0 nguyên vẹn. Không merge/deploy/chi phí mới.

## 0.2.0-dev.20.5.1 (chưa phát hành)
- Dev.20.5 SHA a21cb6df382070cf0d13c489fa50043420f05359483c2214a8e191fc5f30b56a: [PR1 baseline source QA #1](https://github.com/phavathag/phanvanthang/actions/runs/47052495409) completed/success, job 144067622020 xác minh checkout riêng PR1 SHA 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, Node 9/9, full HTTP Chromium smoke 11 PASS (gồm IndexedDB/offline/backup/restore/reset), no uncaught JS errors, final HEAD/unchanged tracked files. PR1 head vẫn khớp pin. Đây là source QA từ workflow Dev, không phải native PR1 status hoặc integrated SHA. Không merge.
- [Push #70](https://github.com/phavathag/phanvanthang/actions/runs/47052495265) completed/success, test/browser jobs 144067622573/144067621982. [PR #71](https://github.com/phavathag/phanvanthang/actions/runs/47052504943) completed/failure, test job 144067653871 đỏ ở Verify downloaded pvt-vitest-coverage, browser job 144067653618 success. Tất cả đúng head_sha. PR test log Vitest 16/16, Node 20/54/15, Python 7/13/6/7/6, audit 0; upload finalized 06:46:05.986 UTC, artifact 15692144715, 13961 bytes, digest sha256:4d4e58fdb39dd2c2c97ef96b85558fff11d86964a763dcc3d7752bc4a6c9cabc; curl HTTP 404 exit 22 lúc 06:46:06.308, trước verifier. Artifact đã xuất hiện trong API list sau đó với đúng ID/digest/head; nghi race độ trễ API, không khẳng định duy nhất nguyên nhân. Không đánh dấu PR CI xanh. 7/8 readback steps pass. Hai browser logs PWA cùng revision 24e8adfe599a16b73934509c5c7d9d03715b7e303f8ab0498e029c7d4c1794ca, 71 files/999632 bytes; V3/architecture revisions khớp. Không kiểm độc lập cặp ZIP Dev.20.5; evidence Dev.20.4 giữ nguyên, không chuyển sang SHA mới.
- Dev.20.5.1 — fix CI readback: hợp nhất PWA và 3 profile còn lại vào scripts/readback-ci-upload.sh, fetch_artifact thử tối đa 4 lần cho mỗi metadata/ZIP khi curl exit 22 + HTTP 404, delay 2/4/8 giây; chỉ chấp nhận curl exit 0 + HTTP 200, xóa file lần tải trước, fail nếu hết lượt hoặc lỗi khác. Giữ curl retry transient cũ, HTTPS-only, redirect/size/time limits, quyền read, unset GH_TOKEN trước verifier, mọi identity/digest/CRC/byte/manifest/lockfile gates. Không retry khi verifier fail, không continue-on-error, không re-upload hoặc thay đổi artifact name. Không tăng timeout job. Không sửa app.
- Thêm tests/artifact-download-test.py (6 ca, mock curl/sleep/git/verifier, không mạng hoặc token thật): 4 profiles tức thì, metadata/ZIP 404 recovery, exhausted fail closed, no custom retry 401/403/410/timeout/non-200/oversize, verifier failure, invalid input. bash -n đạt; 4 ca đầu theo thứ tự unittest đã kết thúc ok trong lần chạy cục bộ bị timeout tổng; hai ca còn lại (non-404 và verifier failure) chạy riêng ok. Do đó 6/6 test definitions có evidence pass qua các lần chạy, không tuyên bố một full run hoàn tất. Git blobs trùng từng byte mã đã test: shell 498a76674a3a7cb319e31df92064b718688fb9c5b647e651c47aa167392aa5e0, test 4b0391cdb08cd566562fd66cf2e611aa79cd6f3bcf6c51319ca246ca9b8e838e. CI HEAD mới chưa nghiệm thu. 
- Không rerun upload job cũ vì artifact cùng tên đã tồn tại và overwrite=false; dùng commit sửa lỗi thực tế để chạy CI mới. Chỉ chuyển sang RC gate khác khi push/PR mới cùng SHA xanh, đọc log 6 mock tests + toàn bộ 8 readbacks. Native PR1 status/approval, device thực, screen reader/native zoom, content review riêng, migration/activation/rollback vẫn pending. MASTER BLUEPRINT, 6/36/36/45, app build ID Dev.20.0, data/schema, 5 lockfiles, PR1/main/production Alpha 0.1.0 giữ nguyên. Không merge/deploy/chi phí dịch vụ mới.

## 0.2.0-dev.20.5 (chưa phát hành)
- Dev.20.4 SHA 3ff135843e00862e24d4279460c06b91018888dfc19b54cd23aa7842902733f0: push #68/PR #69 đều completed/success đúng head_sha, 4/4 jobs, 26/26 artifact tests, Vitest 16/16, cả 8 readback steps PASS. Ngoài runner, tải và kiểm byte thực tế 8 ZIP: digest/CRC hợp lệ, 4/4 cặp nội dung từng file giống hệt, revision khớp log; 5 lockfile khớp Git SHA-256 blob/size của source, coverage 100% chỉ hai module (50 lines, 97 statements, 30 functions, 57 branches đều covered). PWA 71 files/999632 bytes, manifest revision 96eb5150369a55e4a85004cad10f78199f8e7f81923df6fcc8c4572aa9173864. Xem [RC_EVIDENCE_DEV20_4.md](docs/RC_EVIDENCE_DEV20_4.md) cho toàn bộ ID/digest, method, scope. Python container hoạt động lại; Git CLI github.com DNS vẫn lỗi. Đây là bằng chứng kiểm byte độc lập ngoài runner, không chứng nhận bảo mật hoặc kết quả Dev.20.5.
- Dev.20.5: điều tra PR #1 đúng head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0: không có native run/check/status, main tree không có workflow; connector không có dispatch mới. Thêm workflow riêng .github/workflows/pr1-baseline-qa.yml trên feature/core-learning-020, chỉ trigger push thay file workflow; kiểm nguồn PR1 exact pinned SHA từ branch ref, Node 22/Python3.12/Playwright1.57.0 Chromium full HTTP original tests, verify tracked bytes, permissions contents:read. Không thay đổi PR1/main, existing alpha CI hoặc runtime. Workflow HEAD khác SHA nguồn: kết quả nếu pass là cross-revision source QA, không phải status trực tiếp PR1 hoặc integrated merge SHA. Chưa chạy workflow mới; đọc log khi có run, không tự phê duyệt PR1. Nếu pin đổi phải dừng.
- Còn gate CI HEAD Dev.20.5 (push/PR alpha + workflow PR1 baseline push), thiết bị thật/accessibility/performance, nội dung phản biện riêng, license/HSK chính thức khi gắn nhãn, migration/activation/rollback và phê duyệt owner. Không lặp thêm các readback gate đã đủ. MASTER BLUEPRINT, catalog 6/36/36/45, runtime Dev.20.0, schema/data, 5 lockfiles, production Alpha 0.1.0 giữ nguyên. Không merge/deploy, không thêm phí.

## 0.2.0-dev.20.4 (chưa phát hành)
- Dev.20.3 SHA e3e0f76c99530a1b9b0ee758ec014205d663c88576b765588b548f20e349b18e: [push #66](https://github.com/phavathag/phanvanthang/actions/runs/47042142729), [PR #67](https://github.com/phavathag/phanvanthang/actions/runs/47042147512) completed/success, đúng head_sha, 4/4 jobs success. Logs 144032874348/144032892059/144032874657/144032892437 xác minh exact SHA256 checkout, Python PWA release 13/13 và PWA upload 6/6, Python 7/6, Node 20/54/15, Vitest 16/16, coverage 100% chỉ scope hai module. 5 npm audit mỗi run 0 vulnerabilities; không thấy cảnh báo Node20 trong 4 log. Chromium/WebKit 320px, Hanzi 45 glyphs, FSRS, offline/waiting update đạt. Cả hai CI seal/verify và **PASS PWA upload readback** (step 47 success, không skip), cùng revision f5de83d840281a8188c50b98218b7860920640286a9cec10a1f30d80d5bf1f66, 71 files/999632 bytes. Đã thực sự tải lại ZIP, xác minh API metadata, digest, CRC, canonical inventory/hash so với local build theo verifier. Push artifact 15688583334, PR artifact 15687599882 đúng run/commit, đều 329380 bytes API; đủ bốn artifacts mỗi run. Đây là CI readback, không phải independent external audit hay verify-pair chạy ngoài runner.
- Dev.20.4 QA-only: mở rộng readback sang pvt-v3-preview, pvt-architecture-preview, pvt-vitest-coverage. scripts/check-ci-upload.py dùng ba profile cố định theo upload paths/least common ancestor, kiểm SHA-256 trên cùng ZIP byte sequence, CRC, member type/path/duplicate/encryption, size/inventory, so từng byte với đúng file build hoặc coverage local; chỉ đọc, không extract. Xuất revision SHA-256 của canonical inventory (commit, artifact name, file hash/size) để so giữa push/PR. Kiểm git diff HEAD cho lockfiles Vitest và architecture/data/Hanzi ngay trước readback; PWA lockfiles tiếp tục gate cũ. Tái sử dụng verify_metadata từ check-pwa-upload.py; verify_upload và giao diện CLI PWA cũ giữ nguyên. Không tuyên bố coverage toàn dự án hay build độc lập từ ZIP.
- scripts/readback-ci-upload.sh giữ cơ chế HTTPS-only/curl redirect/giới hạn kích thước/timeouts và token chỉ trong step tải; unset token trước Python. Chỉ test job bổ sung actions:read, browser đã có; không cấp quyền ghi/deploy. Thêm 3 bước readback vào đúng vị trí sau từng upload và 7 ca synthetic tests/ci-upload-test.py, không bỏ gate nào. Same-repo push/PR chạy; fork PR skip readback như PWA cũ. Static inverse workflow diff và kiểm tree; chưa chạy 7 test mới, shell hoặc API readback 3 loại thật vì container cục bộ vẫn ClientError. CI HEAD mới phải nghiệm thu; không coi code đã commit là test đã pass.
- PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0; truy vấn push/pull_request/workflow_dispatch vẫn không trả run đúng SHA. Không sửa nhánh này hoặc deploy. Sau CI Dev.20.4, so log đủ bốn loại readback và revision push/PR, kiểm ngoài runner khi môi trường cho phép; ưu tiên xử lý RC blockers thực chất (PR #1, thiết bị thật, review riêng, migration/activation/rollback design) thay vì lặp thêm cổng QA tương đương. MASTER BLUEPRINT, catalog 6/36/36/45, runtime app/build ID Dev.20.0, schema/data, 5 lockfiles và production Alpha 0.1.0 giữ nguyên. Không merge/deploy, không thêm dịch vụ trả phí.

## 0.2.0-dev.20.3 (chưa phát hành)
- Dev.20.2 SHA 839f79f69e21e3bb317c1e12ef4f283a5310e900c340c134ad9388c89cbcb508: [push #65](https://github.com/phavathag/phanvanthang/actions/runs/47041409133), [PR #64](https://github.com/phavathag/phanvanthang/actions/runs/47041404089) completed/success, đúng head_sha, 4/4 jobs success. Logs 144030375917/144030359493/144030376410/144030359116 xác minh exact SHA256 checkout, Python PWA 13/13 (bao gồm 4 ca mới), Python 7/6, Node 20/54/15, Vitest 16/16 và 100% coverage giới hạn hai module. Không thấy cảnh báo Node20 trong 4 logs; 5 npm audit mỗi run 0 vulnerabilities. Hai engine 320px/accessibility, Hanzi, FSRS, offline/waiting update đạt. Hai CI log seal/verify cùng revision 2beb81c3b23d92e65f21f4238f47fe2c9b00d3a35516a5b0676d45dc0f295994, 71 files/999632 bytes, không đổi so Dev.20.1; đủ 4 artifacts mỗi run đúng SHA.
- Dev.20.2 PWA ZIP push ID 15688685549, digest sha256:32a3b2448d40962e2021640f6fd916edd3a154422bbc228a0372099c2f9de395; PR ID 15687369375, digest sha256:7f140c5ed1eb5cc485bc3749b7110ad5a8d1ddae265e394fd675c05e394242f8; cả hai 329378 bytes theo API, không phải hash tính lại từ byte. Container cục bộ tiếp tục ClientError; chưa tải và xác minh độc lập cặp Dev.20.2, chưa chạy verify-pair trên artifact thật. Xem bảng ID và lệnh cụ thể RC_ACCEPTANCE.md. Không báo đã kiểm CRC/từng tệp từ ZIP thật.
- Dev.20.3 (QA-only): thêm scripts/check-pwa-upload.py, 6 synthetic test definitions tests/pwa-upload-test.py và CI step đọc lại artifact pvt-react-pwa-preview đã upload. Kiểm API metadata ID, đúng run/repo/head_sha, name, expired=false, digest khớp upload output, size; đối chiếu bản ZIP đã tải (SHA-256/CRC/path/limit/canonical manifest/revision) với bản sealed local build bằng verifier Dev.20.2. Dùng curl HTTPS-only, API https://api.github.com, giới hạn tải 1 MiB metadata/64 MiB ZIP, timeout/retry hữu hạn, thư mục tạm tự dọn, không extract, không thêm dependency. Bổ sung actions:read chỉ browser job (contents:read giữ nguyên); token GitHub tích hợp chỉ trong step download, không ghi log/commit token, không dùng --location-trusted, unset trước Python. Không dùng input URL từ ZIP, không tự deploy. Readback chạy push và PR cùng repo (fork PR skip step này vì checkout merge SHA khác; các regression cũ không đổi). Tham khảo [GitHub REST artifact API](https://docs.github.com/en/rest/actions/artifacts) và [curl redirect](https://curl.se/docs/manpage.html#--location). Chỉ static inverse diff/tree checks đã thực hiện; sáu test mới, API download/readback thực tế và token permissions chưa nghiệm thu, CI mới phải chạy. Không coi readback cùng CI là independent external audit hoặc verify-pair thực tế.
- PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0; chưa có evidence CI đúng SHA theo truy vấn trước, không tự sửa nhánh này. Còn cổng chặn: CI Dev.20.3 (đặc biệt log PASS PWA upload readback trên cả push/PR), độc lập kiểm pair/3 loại ZIP còn lại/lockfiles, PR #1, thiết bị thật/screen reader/native zoom, phản biện riêng và license/HSK, migration/activation/rollback có phê duyệt. Không thêm phí, không đổi MASTER BLUEPRINT, catalog/schema/learner data, runtime build ID Dev.20.0, 5 lockfiles, production Alpha 0.1.0; không merge/deploy.

## 0.2.0-dev.20.2 (chưa phát hành)
- Dev.20.1 SHA af3d4243a45e123f2f6505a27458ae83157a82753bffb0fd768e307d9496497c: [push #62](https://github.com/phavathag/phanvanthang/actions/runs/47040488154) và [PR #63](https://github.com/phavathag/phanvanthang/actions/runs/47040495660) completed/success, exact head_sha và cả 4 test/browser jobs success. Logs 144027309505/144027334602/144027309880/144027334938 ghi đúng checkout SHA256, tải đúng action pins Node24, runner 2.338.2, Node.js build 22.23.5 và Python 3.12 cho browser; không thấy cảnh báo Node.js 20 trong 4 log đầy đủ. Tests: checkout 7/7, Python 7/9/6, Node 20/54/15, Vitest 16/16 và coverage 100% chỉ scope hai module; 5 npm audit mỗi run 0 vulnerabilities. Browser Chromium/WebKit accessibility 320px, Hanzi, FSRS, PWA offline/waiting update đạt. Cả hai CI ghi PASS seal/verify manifest revision aaf1ad5858c5957d67aa06ea82de12a4943eb461e0496a7ce663fb97fdd48798, 71 files/999632 bytes (không đổi so Dev.20.0). Upload-artifact v7.0.2 tạo đủ 4 artifact mỗi run; metadata head_sha đúng.
- Cặp PWA ZIP Dev.20.1: push ID 15688580347, digest sha256:502b2ad6ce8ee7c91474233346b404f3b5e8ba69eaba5bdda9294f0dad8c025d; PR ID 15687983449, digest sha256:39a77467200deae829fa78a3f6c3daf926098119c9ce3e3e371900a2b7361fb3; cả hai 329382 bytes theo metadata. ZIP digest khác nhau không tự chứng minh nội dung build khác (ZIP packaging có thể khác). Đã tải hai ZIP qua GitHub, Python và container báo ClientError; chưa chạy kiểm chứng độc lập SHA-256/CRC/manifest/từng file; không tuyên bố hai ZIP đã giống nội dung. Metadata, CI logs là evidence riêng. Chi tiết ID/digest và lệnh kiểm lại xem RC_ACCEPTANCE.
- Dev.20.2 QA-only: mở rộng scripts/pwa-release.py với verify --archive-sha256/--revision và verify-pair yêu cầu hai ZIP riêng, exact commit, trusted manifest revision và digest từng ZIP. Hash và parse cùng byte sequence giới hạn 64 MiB (không extract), kiểm CRC, paths/types/limits, canonical manifest/inventory và đối chiếu hai kết quả. Giữ seal/verify hiện có, không sửa workflow, thêm 4 synthetic cases vào tests/pwa-release-test.py (tổng 13 test definitions); CI đã có bước chạy file này. Chỉ static tree/diff checks đã thực hiện, Python mới chưa chạy; CI HEAD Dev.20.2 phải xác minh lại. Không coi digest/manifest là chữ ký hoặc phê duyệt release, không tự lấy bằng chứng từ ZIP làm trusted inputs.
- PR #1 open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, truy vấn push/pull_request/workflow_dispatch không có run đúng SHA. Không sửa nhánh PR #1 hoặc chạy deploy. Còn cổng chặn: CI Dev.20.2, kiểm độc lập ZIP đúng SHA, PR #1, thiết bị thật/screen reader/native zoom, phản biện riêng và license/HSK, migration/activation/rollback có phê duyệt. Blueprint, catalog, app/build ID Dev.20.0, data/schema, 5 lockfiles, production Alpha 0.1.0 giữ nguyên.

## 0.2.0-dev.20.1 (chưa phát hành)
- Dev.20.0 SHA a261d8381d96533f3f84ee50ea32b29984e20d48bf933ccfdb7cc216b99bf98c: [push #60](https://github.com/phavathag/phanvanthang/actions/runs/47036760780) attempt 1 bị hủy lúc apt cài Chromium dependencies; đã rerun riêng browser job, attempt 2 completed/success. [PR #61](https://github.com/phavathag/phanvanthang/actions/runs/47036769355) completed/success. HEAD/PR #2 khớp SHA; test/browser jobs đạt. Log push browser 144023689971 và PR browser 144014819636 xác minh exact revision, Chromium/WebKit 320px, offline, waiting update, FSRS parity, PWA seal/verify cùng revision 938911263d6f898ef15709c426b2bacbe712301b4ed55818aeb3f15d6991383b, 71 files/999632 bytes (+1096 bytes, khoảng 0.11% so baseline Dev.19.4.1). PR test 144014820031: Vitest 16/16, coverage 100% trong hai module, các audit log 0 vulnerabilities. Đây là evidence Dev.20.0, không phải Dev.20.1. Đã tải bốn ZIP PR #61 (15685839298/15686401591/15686740764/15686575403) trong phiên trước; công cụ thực thi cục bộ lỗi, chưa kiểm độc lập byte/CRC/manifest ZIP. 
- Dev.20.1 CI-only: thay 7 occurrences uses của 3 GitHub Actions bằng full commit SHA (tag đã resolve; action.yml tại pin đều runs.using node24). [setup-node v7.2.0](https://github.com/actions/setup-node/tree/8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce) (2), [setup-python v7.1.0](https://github.com/actions/setup-python/tree/6d4fd22b20465ccc0f7354476588e8df7c9ca0e0) (1), [upload-artifact v7.0.2](https://github.com/actions/upload-artifact/tree/cf430e030ddbb5b0abf93d22962f4752f3646cd9) (4). README upstream setup-node/python yêu cầu runner >=2.327.1; log Dev.20.0 ghi runner 2.338.2. Giữ Node.js build 22, Python 3.12, Ubuntu 24.04, Playwright 1.57.0, permissions contents:read, checkout SHA256, mọi test/audit/timeouts. Tắt automatic npm caching bằng package-manager-cache:false, giữ archive:true, tên/path/retention 14 ngày/if-no-files-found:error. Không thay đổi runtime, lockfile, catalog, schema. Static inverse diff check của workflow đạt (chỉ pin và 6 inputs mới); chưa chạy workflow Dev.20.1, không khẳng định warning đã biến mất hoặc artifact v7 tương thích thực tế. Không sửa apt mirror/timeouts vì lần rerun đã đạt; nếu tái diễn xử lý riêng.
- Tiếp nối chat: HANDOFF có START HERE ngắn, baseline exact SHA, việc tiếp theo, tệp nguồn private và prompt phát triển/review riêng. Không dùng lịch sử chat làm nguồn duy nhất. Không commit file nguồn HSK/backup. PR #1 vẫn open head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, chưa có CI đúng SHA theo lần kiểm trước; không sửa nhánh đó, không tự merge/deploy. MASTER BLUEPRINT, production Alpha 0.1.0 nguyên vẹn.

## 0.2.0-dev.20.0 (chưa phát hành)
- Dev.19.4.1 SHA 4ffc6e708bfbc594a22dd06a9f439f947491cb2f7922830622aa378863b9e417: [push #58](https://github.com/phavathag/phanvanthang/actions/runs/47035031390), [PR #59](https://github.com/phavathag/phanvanthang/actions/runs/47035038242) completed/success, head_sha đúng, 4/4 test/browser jobs success. Push log test job 144008974110 ghi exact revision, Python HSK audit 6 tests, Node 20/54/15 tests, 2 Vitest files và coverage 100% chỉ scope hai module, audit 0. Browser job 144008974489 ghi 45 glyphs/83140 bytes upstream, backup hai/bốn bài tiếp tục đủ sáu bài, CAS/autosave, hai engine offline và waiting update; 4 audit gates browser 0 vulnerabilities. PWA manifest revision 231b15df2b1c66b81f126c068ff2039cbce7364fc49fc37bfc9d4232bb3b32f5, 71 files/998536 bytes, seal/verify đạt. Chưa tải ZIP riêng.
- Dev.20.0 (RC preparation, chưa phải RC được nghiệm thu): sửa nhãn React cũ DEV.19.2 thành DEV.20.0, PWA IDs dev.20.0/dev.20.0-update-qa. Thêm nút skip-to-main đầu thứ tự Tab không đổi HashRouter, giữ focus tự nhiên lần mở đầu (kể cả StrictMode), focus/scroll main và document title theo heading khi đổi pathname, landmark có tên. Pinyin có language tag zh-Latn-pinyin, nhóm nút có role group, nhãn nút luyện viết tiếng Việt không gắn lang chữ Hán cho cả nút. CSS reflow/wrap, focus-visible không bị trạng thái selected che. Không đổi dữ liệu hay logic học.
- Thêm tests/accessibility-browser.py vào browser job, chạy hai engine trên build thường: 320 CSS px, một h1/main, title, skip Tab/Enter, HashRouter/history, focus, aria-current/pressed, language, chiều cao nút/nav tối thiểu 44 CSS px (mục tiêu nội bộ), mô phỏng tăng root font-size 200% trên bài 06. Không phải chứng nhận WCAG, native zoom hay screen-reader QA. Git CLI tại môi trường hiện tại vẫn lỗi DNS github.com; chưa chạy build hoặc test mới cục bộ. CI mới phải xanh, không bỏ/hạ test cũ. Không thêm dependency.
- PR #1 vẫn open, base main, head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0. Truy vấn workflow runs push/pull_request theo exact head không trả run; chưa nghiệm thu PR #1, không tự sửa nhánh này. Cảnh báo Node20 action runtime (setup-node v4, setup-python v5, upload-artifact v4) có trong log, xử lý riêng, không đổi workflow actions phiên bản ở milestone UI này.
- Xem docs/RC_ACCEPTANCE.md: quy trình chuẩn bị kiểm chứng artifact, thiết bị, accessibility/performance, bảo toàn backup, migration/activation và rollback. Chưa thực hiện migration, activation ngoài localhost, review độc lập, duyệt HSK/giấy phép hoặc physical device. Giữ nguyên MASTER BLUEPRINT, toàn bộ catalog 6/36/36/45, 5 lockfiles, schema, storage/FSRS, PR #1 và production Alpha 0.1.0. PR #2 Draft; không merge/deploy.

## 0.2.0-dev.19.4.1 (chưa phát hành)
- Dev.19.4 SHA eedf45e16cbc860490cb1b0a9c535512ea95e2a68b9fe053d330e92cb86a0b7e: [push #56](https://github.com/phavathag/phanvanthang/actions/runs/47034001512) và [PR #57](https://github.com/phavathag/phanvanthang/actions/runs/47034008840) completed/success (run metadata đúng head_sha; cả test và browser jobs success). Không tải ZIP hoặc kiểm thiết bị thật.
- Dev.19.4.1: đối chiếu tệp dự án hsk3_all.json cục bộ (SHA-256 87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1). 10920 rows/IDs duy nhất, counts 300/200/500/1000/1600/1800/5520 đúng metadata; đây là nguồn tham chiếu Flexi Classes do chủ dự án cung cấp, không phải đề cương chính thức hoặc giấy phép tái phân phối. Không commit tệp nguồn.
- Dùng projection id/hanzi/pinyin chép từ catalog HEAD để chạy audit cục bộ: 36 mục có 32 exact, 2 normalized, 1 pinyin-mismatch (不客气: thanh gốc vs biến điệu), 1 unmatched (十一 là số ghép). 12 mục Foundation 05/06 có 11 exact + 1 normalized (女儿 dấu nháy thẳng/cong), tất cả unique và reference level 1; không tự gắn nhãn HSK. Giữ nguyên mọi lesson/word/question ID, nghĩa, Pinyin, đáp án, số lượng 6/36/36/45 và source indices. Không tự sửa hai mục cũ.
- Bổ sung audit-hsk-reference.py chỉ đọc JSON, xác minh metadata/ID, phân biệt exact/normalized/ambiguous/pinyin-mismatch/unmatched, giữ thanh điệu, không tự chọn khi trùng, xuất JSON có SHA-256 và mã thoát strict. Không mạng/backend, không ghi vào catalog hay DB. 6/6 tests Python tổng hợp thực sự chạy đạt cục bộ; blob mã/test trong Git tree khớp từng byte với tệp đã chạy. Thêm CI test synthetic, không phụ thuộc tệp HSK cá nhân. CI HEAD mới chưa nghiệm thu.
- Rà soát AI trong cùng phiên (không gọi là phản biện độc lập/chuyên gia). Hai URL nguồn mới index 8 và 11 không truy xuất được trực tiếp; thay bằng trang có nội dung đã lập chỉ mục xác nhận từ và Pinyin, giữ index; nguồn 9 có kết quả lập chỉ mục, 10/12 đọc được trực tiếp. Không khẳng định URL cũ chết hoặc mọi URL mở được trên thiết bị. Đồng bộ JSON nhúng trong HTML; chỉ metadata nguồn thay đổi, không đổi lesson. Xem docs/HSK_REFERENCE_AUDIT.md.
- MASTER BLUEPRINT, schema, 5 lockfiles, runtime preview build ID dev.19.4, main/PR #1/production giữ nguyên. PR #2 Draft; không merge/deploy. Dev.20 chỉ chuẩn bị khi CI xanh; vẫn cần phản biện độc lập, nguồn HSK chính thức, giấy phép, thiết bị thật, kế hoạch migration/activation, khả năng tiếp cận và owner approval.

## 0.2.0-dev.19.4 (chưa phát hành)
- Dev.19.3.2 source SHA 6aaedb9a7423a8fb586fc3e1e2be09716b8bbf1211499b1794b0c589a155ae91: push #52/PR #53 completed/success. Documentation checkpoint SHA 3160b9e6b903a4bc9e7f73276024e04c8a02e8da38c465d19fc94552b3eb00b3: [push #54](https://github.com/phavathag/phanvanthang/actions/runs/47030516455), [PR #55](https://github.com/phavathag/phanvanthang/actions/runs/47030522623) completed/success; HEAD and PR #2 matched this SHA before expansion.
- Append Foundation 05/06, 12 words and 12 original questions, total 6 lessons/36 words/36 questions/45 unique Han glyphs. Existing four lessons and eight source entries preserved; exact Dev.19.2 catalog fixture. New lexical sources recorded; not independently reviewed, no expert or official HSK claim.
- Regenerate embedded catalog by replacing only exact prior JSON anchor; retain core. Add two Node regression cases and extend browser contract from two- and four-lesson synthetic V3 backups with real FSRS history. Hanzi generator and existing all-glyph gates derive from catalog. PWA build ID and update test changed to dev.19.4; no schema, dependency or Blueprint changes.
- Static JS structural checks passed (append-only, distinct readings/meanings, question references/answer bounds, glyph count). Local git DNS blocked; Node/TypeScript/Playwright and new CI not yet run/verified. No release, no merge/deploy.

## Dev.19.3.2 – checkpoint QA (chỉ tài liệu, chưa phát hành)
- Xác minh HEAD/PR #2 và push #52/PR #53 đúng SHA; test jobs đều success, Vitest 16/16, 100% coverage bốn chỉ số chỉ hai module, audit 0. Dev.19.3.1 cả push/PR đã success.
- Browser/PWA CI Dev.19.3.2 vẫn in_progress; giữ nguyên cổng nghiệm thu trước Dev.19.4. Cập nhật HANDOFF và tài liệu bằng chứng. Không thay đổi runtime, giáo trình, schema, Blueprint, lockfiles hoặc workflow; không merge/deploy.

## 0.2.0-dev.19.3.2 (locked Vitest and handoff, chưa phát hành)
- Dev.19.3.1 test jobs success, 15/15 Vitest, coverage scoped 100/100/100/98.24, npm audit 0; browser jobs pending tại kiểm tra.
- Kiểm độc lập bốn ZIP, commit exact 111-entry lockfile, bỏ bootstrap, giữ npm ci/graph/audit gates.
- Thêm equal-due ordering regression và durable handoff. CI mới chưa nghiệm thu; không đổi runtime/giáo trình/schema/production, không merge/deploy.

## 0.2.0-dev.19.3.1 (Vitest npm resolver compatibility, chưa phát hành)
- Dev.19.3 npm lock bootstrap failed with edgesOut null; existing Node/FSRS gates passed. Vitest itself not run.
- Scope npm legacy-peer-deps to the Node-only test package, keep patched pins, validate graph with npm ls --all, preserve coverage and moderate audit. New CI pending. No merge/deploy.

## 0.2.0-dev.19.3 (Vitest integration, chưa phát hành)
- Dev.19.2 cả push/PR xanh; old V3/FSRS history và 4 bài/30 glyphs normal/offline đạt.
- Thêm package Vitest 4.1.12/V8 coverage độc lập, 15 tests workspace/session với scheduler thật, coverage gate hai module và báo cáo JSON/LCOV; giữ test cũ.
- Bootstrap lockfile thứ năm và audit moderate trong CI. Chưa nghiệm thu CI mới; không đổi runtime/schema/giáo trình hay merge/deploy.

## 0.2.0-dev.19.2 (Foundation expansion, chưa phát hành)
- Dev.19.1 cả push/PR CI xanh, Hanzi integrity và offline đạt.
- Thêm hai bài số đếm 0–11, 12 mục/12 câu mới, tổng 4 bài/24 mục/30 chữ Hán; nguồn đối chiếu rõ, chưa duyệt chuyên gia/HSK.
- Giữ nguyên bài/ID cũ, đồng bộ catalog Alpha, hiển thị intro trong phiên React, mở rộng QA tương thích backup và sequential unlock. CI mới chưa nghiệm thu; không merge/deploy.

## 0.2.0-dev.19.1 (Hanzi hardening, chưa phát hành)
- Dev.19 cả push/PR xanh, normal/offline Hanzi, real gestures, 19 glyph parity, audit 0 tại CI.
- Kiểm độc lập bốn ZIP và commit đúng lockfile Hanzi, bỏ bootstrap; cả bốn package đã khóa.
- Gắn SHA-256 index vào generated script, xác minh bytes/hash trước nạp glyph, fail closed, explicit reload; mở rộng QA toàn bộ 19 glyphs và corrupt/missing cases. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.19 (Hanzi Writer practice, chưa phát hành)
- Dev.18.2 cả push/PR xanh, manifest, offline/update và audit đạt.
- Thêm Hanzi Writer 3.7.3 / data 2.0.1, subset 19 chữ Foundation, asset/license cục bộ, route luyện nét, phản hồi thật, không ghi kho học hoặc điểm HSK.
- Thêm QA gesture/ngoại tuyến và seal lockfile Hanzi; CI bootstrap lockfile riêng chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.18.2 (PWA dependency lock and release integrity, chưa phát hành)
- Dev.18.1 cả push/PR CI xanh, cập nhật hai phiên bản và offline FSRS đạt; cả ba audit báo 0 tại CI.
- Kiểm độc lập bốn ZIP và commit lockfile PWA thực 373 entries, SHA-256 khớp log/artifact. Bỏ bootstrap; giữ moderate audit gate.
- Thêm manifest integrity theo exact Git SHA và kiểm thư mục/ZIP, tám test tổng hợp, CI seal/verify trước upload. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.18.1 (PWA hardening, chưa phát hành)
- Dev.18 cả push/PR CI xanh; tải và kiểm độc lập bốn ZIP, lockfile và artifact khớp từng byte. PWA audit vẫn 4 moderate.
- Thử scoped override glob 14.0.7/minimatch 11.0.9, cổng audit moderate, thu nhận lockfile mới qua CI; chưa xác minh tương thích hoặc audit.
- Thêm build ID, kiểm tra update chủ động và QA hai release thật, waiting/no forced reload, offline update, bảo toàn FSRS và cache. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.18 (React PWA integration, chưa phát hành)
- Dev.17.2 cả push/PR CI xanh, autosave hai engine và audit đạt.
- Thêm vite-plugin-pwa/Workbox trong gói build độc lập, manifest tương đối, scope localhost /dist-pwa/, precache lazy chunks, không forced update/reload.
- Thêm cổng QA origin outage, kiểm tra SHA-256 cache và build tái lập. Lockfile PWA mới cần thu nhận từ CI; CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.17.2 (autosave hardening, chưa phát hành)
- Dev.17.1 push CI thành công, checkpoint và bảo toàn dữ liệu trên hai engine đã xác minh. PR CI chưa xác nhận success tại lúc commit.
- Tự động lưu opt-in theo phiên, debounce, CAS, một write, dừng khi lỗi; hiển thị dirty/saved trên mọi route, giữ RAM/JSON và cảnh báo khi thoát.
- Mở rộng browser QA, chưa nghiệm thu CI mới. Không thay đổi dependency/schema, không merge/deploy.

## 0.2.0-dev.17.1 (persistent checkpoint, chưa phát hành)
- Dev.17 CI push/PR xanh, React learning/FSRS và V3 regression đạt.
- Thêm lưu/mở checkpoint Dexie/Zod trên localhost, CAS, chống ghi đè phiên khác, giữ RAM khi lỗi, cảnh báo chưa lưu. Không truy cập kho học cũ, chưa autosave.
- Giữ lockfiles, cài data-layer trước React build, thêm license và browser QA. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.17 (learning integration, chưa phát hành)
- Dev.16.1 cả push/PR CI xanh; backup viewer, concurrent CAS, hai lockfile và build tái lập đạt.
- React phiên học thử riêng trong bộ nhớ: planner, enrollment, unlock, assessment, mistakes, FSRS thật và V3 JSON export. Bản sao nguồn/DB thật không đổi.
- Sinh runtime đã kiểm tra từ upstream pinned, thêm hai-engine learning QA. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.16.1 (data-layer hardening, chưa phát hành)
- Xác nhận Dev.16 CI xanh, native/Dexie tương đương trên hai engine, audit 0 vulnerabilities tại lần chạy.
- Commit lockfile QA chính xác; bỏ bootstrap, thêm build tái lập và kiểm thử hai kết nối CAS đồng thời.
- React xem bản sao V1/V2/V3 trong bộ nhớ, thống kê từ dữ liệu thật của bản sao, giới hạn file và từ chối file lỗi; không nối kho học. CI mới chưa nghiệm thu. Không merge/deploy.

## 0.2.0-dev.16 (data layer QA, chưa phát hành)
- Dev.15.2 cả push/PR CI xanh, npm ci và React build tái lập đạt.
- Thêm Dexie/Zod AtomicBackend trên kho QA riêng; giữ createReviewStore/CAS và V3 validation. Không đọc/ghi kho học thật.
- Thêm browser contract test native/Dexie, migration, rollback, FSRS thực, JSON restore, reload và corruption. Bootstrap lockfile QA qua CI do DNS cục bộ bị chặn; chưa nghiệm thu CI mới. Không merge/deploy.

## 0.2.0-dev.15.2 (dependency lock, chưa phát hành)
- Xác nhận Dev.15.1 push/PR CI xanh, React/Vite build và QA hai engine đạt; npm audit 0 vulnerabilities tại thời điểm CI.
- Commit lockfile thực 74 mục dependency từ hai CI, xác minh SHA-256; bỏ bootstrap tự sinh, thêm verifier lockfile và build React tái lập. Giữ app version Dev.15.1. CI mới chưa nghiệm thu.
- Chuẩn bị hợp đồng data layer Dexie/Zod cách ly; chưa triển khai storage mới. Không merge/deploy.

## 0.2.0-dev.15.1 (architecture build repair, chưa phát hành)
- Dev.15 cài npm thành công trên CI Push, V3 regression và artifact đạt; React typecheck dừng ở TS6133.
- Bỏ tham số dư trong planner, đồng bộ generated HTML, giữ strict/no-unused. Không thay đổi hành vi học hay dữ liệu.
- Tách artifact lockfile trước build, ghi hash và byte public lockfile, thêm dependency audit. CI mới chưa xác nhận. Không merge/deploy.

## 0.2.0-dev.15 (architecture foundation, chưa phát hành)
- Dev.14 CI push/PR hoàn thành thành công, gồm kiểm tra tái lập build.
- Thêm preview React/TypeScript/Vite/HashRouter độc lập, năm route, giáo trình cũ, bài thử trong bộ nhớ. Không truy cập dữ liệu học thật.
- Thêm CI npm install/ci, typecheck/build, QA hai engine, artifact và lockfile. DNS cục bộ chặn npm; kết quả CI mới chưa xác nhận. Không merge/deploy.

## 0.2.0-dev.14 (release hardening, chưa phát hành)
- Xác nhận Dev.13 cả push và PR CI đạt, hai artifact tải về có sáu tệp giống từng byte và năm tài nguyên khớp SHA-256/kích thước.
- Thêm verifier ZIP/thư mục, regression tests và cổng tái lập build trước upload. Dev.14 CI chưa xác nhận tại thời điểm commit. Không merge/deploy.

## 0.2.0-dev.13 (QA gate, chưa phát hành)
- Dev.12 CI Node 84/84, Chromium và IndexedDB/PWA đạt; WebKit sáu luồng đạt, offline reload lỗi nội bộ. Artifact chưa tạo.
- Nghiệm thu cache thực bằng SHA-256, HTTP no-store và origin ngừng thật trên hai engine; giữ Chromium offline emulation. Helper HTTP đã kiểm tra cục bộ, toàn bộ Dev.13 CI chưa nghiệm thu. Preview version dev.13, không thay đổi dữ liệu hoặc production.
- Thêm cổng nghiệm thu RC và checklist thiết bị thật. Không tự động merge/deploy.

## 0.2.0-dev.12 (release integrity, chưa phát hành)
- Sửa locator Playwright chọn đáp án chính xác, thêm metadata SHA-256, cache theo bản dựng và kiểm tra toàn vẹn runtime. 7/7 test release/worker mô phỏng đạt cục bộ.
- Dev.11 CI push đạt toàn bộ, gồm HTTP/IndexedDB/PWA V3; PR CI lỗi locator. Thêm kiểm thử WebKit và kiểm tra hash gói phát hành; CI Dev.12 chưa nghiệm thu. Main không đổi.


## 0.2.0-dev.11 (V3 preview, chưa phát hành)
- Build bản xem trước độc lập, nối năm màn hình với FSRS và V3 snapshot, đọc V1/V2 không ghi đè. Thêm build/runtime cache, cổng kiểm tra browser và CI artifact.
- 77/77 test Node và 6/6 luồng Chromium với kho mô phỏng đạt cục bộ. HTTP/IndexedDB/PWA tích hợp chưa nghiệm thu; root index.html và main giữ nguyên.


## 0.2.0-dev.10 (Smart Review, chưa phát hành)
- Thêm bộ điều phối phiên ôn và DOM panel FSRS thật: mở đáp án, bốn mức, lưu trước khi chuyển thẻ, chống bấm lặp, xử lý lỗi và xung đột.
- 15/15 kiểm thử FSRS/bundle/session và 5/5 kiểm tra panel Chromium offline với backend mô phỏng đạt cục bộ. Chưa mount vào index.html, chưa nghiệm thu kết hợp IndexedDB/UI hoặc CI mới. Không merge/deploy.


## 0.2.0-dev.9 (FSRS runtime, chưa phát hành)
- Sửa lỗi TS2339 Error.captureStackTrace bằng khai báo kiểu ngoài vendor; giữ nguyên 21 tệp gốc. Thêm build runtime JavaScript xác định và hai test bundle.
- 8/8 test thuật toán thực và runtime đạt cục bộ. Run 46948031186 xác nhận checkout SHA-256, browser job (gồm PWA và 6/6 IndexedDB V3) đạt; lỗi biên dịch ở commit cũ. CI commit mới, UI và tích hợp V3 còn chờ. Không merge/deploy.


## 0.2.0-dev.8 (storage foundation, chưa phát hành)
- Thêm V3 IndexedDB backend riêng, giao dịch nguyên tử, kiểm tra revision chống ghi đè giữa tab, validation và phục hồi có kiểm soát.
- TypeScript strict/ESM build và 28/28 model/state/store tests cục bộ đạt, 10 bài mới. Thêm 6 trường hợp IndexedDB thật vào CI, chưa chạy. UI/FSRS runtime chưa tích hợp, main không đổi.


## 0.2.0-dev.7 (CI repair, chưa phát hành)
- Sửa checkout SHA-256, xác minh commit trước kiểm thử.
- Thêm kiểm thử checkout 7/7 đạt trên Git SHA-1/SHA-256, kiểm tra đồng bộ workflow; chạy lại 52/52 test logic cũ/model/state đạt. Chưa xác nhận CI/FSRS thật. Không đổi UI/storage hoặc main.


## 0.2.0-dev.6 (chưa phát hành)
- V3 review state, migration, history, statistics and 12 new tests; 18/18 model/state tests pass with mocked scheduler.
- Verify pinned upstream files (21/21), add actual FSRS integration test, pin CI runner and verify checked-out SHA. CI checkout repair not yet confirmed; no UI/storage integration or release.


## 0.2.0-dev.5 (FSRS foundation, chưa phát hành)
- Thêm mã nguồn chính thức ts-fsrs 5.4.2, giấy phép MIT và SHA nguồn, model chuyển đổi, adapter và bộ kiểm thử đối chiếu.
- 34/34 kiểm thử cũ và 6/6 model đạt cục bộ; chưa chạy biên dịch/kiểm thử upstream. HTML và lưu trữ vẫn Dev.4.


## 0.2.0-dev.4 (đề xuất, chưa phát hành)
- Thêm 5 dạng luyện tập hướng dữ liệu: ghép nghĩa, Pinyin, gõ chữ Hán, sắp xếp câu đã học, nghe TTS cục bộ.
- Kiểm tra đáp án, bỏ qua không trừ điểm, tránh câu nghe phân biệt đồng âm, phản hồi và tổng kết trong phiên; không đổi schema hay lịch sử kiểm tra.
- Giữ nguyên 12 từ/12 câu kiểm tra, thêm mẫu câu bài 02; cập nhật cache và CI.
- TypeScript strict/sync check đạt; 34/34 Node, 18/18 Chromium memory-only đạt; TTS mô phỏng, HTTP/IndexedDB/offline/Safari/CI chưa nghiệm thu.


## 0.2.0-dev.3 (đề xuất, chưa phát hành)
- Hỗ trợ nhiều bài từ catalog, mở khóa tuần tự và tiến độ riêng từng bài.
- Bài 02 thử nghiệm xưng hô/giới thiệu tên: 6 mẫu từ, 6 câu hỏi; giữ nguyên bài 01.
- Thêm schema v2 kho riêng, nhập backup v1/v2, bảo toàn kho v1, cảnh báo dữ liệu lỗi và lưu thất bại.
- Sổ tay lỗi sai từ lịch sử lần làm bài có chi tiết gần nhất.
- TypeScript strict/build/check, 27/27 logic, 11/11 Chromium memory-only đạt. HTTP/IndexedDB/PWA/Safari/CI chưa nghiệm thu.


## 0.2.0-dev.2 (đề xuất, chưa phát hành)
- Tích hợp Core TypeScript và catalog JSON đã biên dịch vào giao diện Alpha; gợi ý ôn/từ mới, chấm bài theo core.
- Thêm trình sinh HTML có chế độ --check, kiểm thử chống lệch trong CI, cập nhật phiên cache.
- Giữ nguyên dữ liệu schema v1; không migration trực tiếp IndexedDB.
- TypeScript strict/build/check đạt, 21/21 Node và 8/8 luồng Chromium memory-only đạt; HTTP bị chặn, CI/Safari/offline thật chưa xác nhận.


## 0.2.0-dev.1 (đề xuất, chưa phát hành)
- Tách giáo trình Alpha thành catalog JSON có kiểm tra chống lệch nội dung.
- Thêm learning core TypeScript strict, planner ưu tiên ôn, chấm bài và chuyển đổi backup v1 không ghi đè dữ liệu.
- 10/10 core test và 9/9 Alpha test đạt cục bộ; CI mới chưa chạy. UI, React/Vite, FSRS chưa tích hợp.

## 0.1.1-alpha (đề xuất)
- Bổ sung manifest và Service Worker còn thiếu trong bản GitHub Pages.
- Giữ nguyên nội dung giáo trình, schema v1 và nhận diện pastel.
- Thêm 9 bài regression test, chạy đạt 9/9 trên Node.js tại môi trường cục bộ; chưa nghiệm thu PWA thực tế.
- Thêm kiểm thử giao diện Playwright: 8/8 luồng chế độ bộ nhớ đạt trên Chromium; cấu hình CI HTTP/IndexedDB/offline/backup, chưa xác nhận job chạy thành công.
- GitHub Pages đã deploy bản 0.1.0 thành công (run 46924391548). Bản 0.1.1 chưa merge/deploy.

## 0.1.0-alpha
- Áp dụng tên và bộ màu pastel mới.
- Thêm starter thuần web không dependency và bài chào hỏi 6 mẫu từ.
- Thêm SRS đơn giản, lưu cục bộ, sao lưu, manifest, SW, CI Pages, tài liệu.
- 6 unit test đạt; chưa xác minh chạy trình duyệt/deploy; chưa tích hợp React/TS/Vite/FSRS.
