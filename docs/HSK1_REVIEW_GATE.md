# Gate hồ sơ phản biện HSK1 draft batch 01 — không nhập
2026-12-03 · DRAFT / NOT IMPORTED / NOT APPROVED.

## 1. Mục đích và phạm vi
Dùng cùng [HSK1_DRAFT_BATCH_01.md](HSK1_DRAFT_BATCH_01.md), [CONTENT_RULES.md](CONTENT_RULES.md), [HSK_REFERENCE_AUDIT.md](HSK_REFERENCE_AUDIT.md) và [DEVICE_QA.md](DEVICE_QA.md). Chỉ là gate biên soạn read-only, không importer, không thay runtime hoặc quyền quyết định phát hành. 12/12 mục của draft có mapping đề cương cụ thể; chưa thẩm định toàn bộ nghĩa, câu ví dụ, câu hỏi, audio, rights. Không nâng status của catalog.

- Draft exact Git blob: 20413cda93c57aab7f439143b676c18bf56eedae5371224d400a0d94cfe27258, SHA-256 bytes eeca8e6bbc5360420f8b9446d7aeafa10851d7ded905d470e549595cf0af5694.
- Catalog baseline exact Git blob: d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529, SHA-256 bytes e40a78b52d0b1d517b6f8746b555012492e5f6184964f2d39579c7e13e6e2eba.
- Hai digest được tính từ UTF-8 text đầy đủ của GitHub connector, đối chiếu SHA-256 Git object với blob đã đọc và test vector abc/empty. Không phải digest của các file nguồn private hay candidate ZIP. Dùng checkout giữ nguyên bytes (core.autocrlf=false), không chuyển line endings; nếu mismatch, dừng.
- [Ledger](HSK1_DRAFT_BATCH_01.review.json): 26 record bắt buộc (2 session gồm bài nói mở/mục tiêu, 12 word, 12 question), 4 gate bắt buộc foundation-review/rights/audio/device-qa. Mọi record đều pending, chưa có evidence review độc lập. Owner chưa duyệt release.

## 2. Chạy kiểm tra

Từ root exact tooling checkout (sau khi CI mới PASS), Windows:

```powershell
py -3 scripts/check-hsk-draft-review.py
py -3 scripts/check-hsk-draft-review.py --check-isolation
py -3 tests/hsk-draft-review-test.py
```

macOS/Linux dùng python3. Không cần npm, internet, private files, backend hay tài khoản. Script chỉ đọc ba input (tùy chọn --draft/--catalog/--ledger dùng cho workspace review riêng); không tạo catalog, không thay đổi file hay learner data.
- CLI thường: exit 1 với BLOCKED khi bất kỳ record pending/needs-fix; exit 0 chỉ khi tất cả recorded, ghi RECORDS COMPLETE / NOT APPROVAL; exit 2 invalid/stale digest hoặc collision/shape failure.
- CI --check-isolation: exit 0 khi ledger đúng shape/hash và draft được cách ly khỏi catalog được kiểm, kể cả review còn BLOCKED. Luôn đọc import_status NOT IMPORTED / NOT APPROVED. Không dùng CI xanh để suy ra quyền nhập.
- Kiểm batch-01 Markdown convention 2 phiên x 6 word/6 MCQ, đủ ID, liên kết ID/suffix/khóa về Hanzi target, 3 options khác nhau, mỗi phiên có heading nói mở; không kiểm nội dung tự nhiên, Pinyin/grammar, rubric, official test format, quyền sử dụng, hay mọi đường dẫn asset runtime. Chỉ kiểm catalog input (mặc định content/foundation.json); runtime/build QA vẫn riêng.

## 3. Cách ghi phản biện thật
Mở phiên ChatGPT khác trong Project HSK; đọc exact draft/catalog theo SHA, nguồn private thực tế, trang/mục đề cương và CC-CEDICT, kiểm từng ID (không chỉ đồng ý chung). Gửi kết quả theo từng record:
- Word: Pinyin từ điển vs phát âm theo ngữ cảnh; nghĩa/POS, collocation, ví dụ, dịch, căn cứ nguồn/trang/entry và vấn đề.
- Question: stem, đáp án dự kiến, distractors, uniqueness, giải thích, mục tiêu kỹ năng; nêu phương án thay thế nếu có.
- Session: mục tiêu, trình tự học, 6 từ mới, từ hỗ trợ, ôn trước học, rubric tự kiểm nói mở không chấm exact match.
- foundation-review: phản biện độc lập 05/06, exact catalog và chứng cứ theo từng ID. rights: căn cứ quyền dùng, provenance/attribution, không tự khẳng định bản quyền. audio: kết quả nghe thật trên thiết bị, TTS local/giấy phép nếu có. device-qa: D01–D10 và exact candidate verify-pair theo DEVICE_QA, không gán PASS bằng CI.

Mỗi record có status pending / needs-fix / recorded. Pending phải evidence=[] và revision=null. Needs-fix hoặc recorded phải có ít nhất một evidence reference không rỗng và revision object gồm draft_sha256, catalog_sha256 đúng bytes đang được review. Chỉ dùng tham chiếu public-safe đến báo cáo thực tế (không commit private file, keys, tên người học, thông tin cá nhân, toàn văn nguồn hay dữ liệu backup). Giữ báo cáo riêng khi cần. Recorded chỉ nói hồ sơ đã ghi, không phải chuyên gia duyệt hoặc tool xác minh nội dung evidence.

Ví dụ cấu trúc (placeholder minh họa, không phải review thật):
```json
{"id":"<ID hiện có>","kind":"word","status":"recorded","evidence":["<tham chiếu báo cáo thực tế>"],"revision":{"draft_sha256":"<digest thật>","catalog_sha256":"<digest thật>"}}
```
Gate không có trường kind. Không chỉnh release_state khỏi draft-not-approved; tool từ chối approval. Khi draft hoặc catalog đổi, ledger global digest cũ stale; không chỉ thay digest header để giữ records cũ. Reset records bị stale về pending/evidence=[]/revision=null và chỉ ghi lại sau khi thực sự đối chiếu phiên bản mới. Không tự đổi revision record để bypass. Đây là kiểm tính nhất quán hồ sơ, không phải chữ ký chống người cố tình làm giả evidence.

## 4. Bằng chứng hiện tại và bước tiếp
Syllabus evidence source `ba6d402c3670cc48dc72c85a6d66713d44eeb6d802b80f0eb51f924a64f1862a`: [push #136](https://github.com/phavathag/phanvanthang/actions/runs/47122442664) / [PR #137](https://github.com/phavathag/phanvanthang/actions/runs/47122461045) completed/success, 4/4 jobs (test 144309734235/144309799365, browser 144309734953/144309800019).
Đã chạy kiểm cấu trúc JS riêng trên text connector: 26 IDs/records đủ, 12 MCQ key trỏ target, 12 Hanzi mới không trùng 36 từ catalog, 0 collision ID, 4 gates pending. 10 test methods Python (kể cả stale record sau repin global, collision khi repin, unknown/missing ID, wrong key, no-write và fail closed). Review gate source `5afa439371ac2e4a96cfaef7b3a017205c06944145473ceaadb392e0cc51ca1f`: [push #138](https://github.com/phavathag/phanvanthang/actions/runs/47129325487) / [PR #139](https://github.com/phavathag/phanvanthang/actions/runs/47129341604) completed/success, 4/4 jobs (test 144334379057/144334432468, browser 144334378700/144334433005). Hai test jobs xác nhận 10/10 Python review tests PASS; bước --check-isolation PASS nhưng report review_status BLOCKED, import_status NOT IMPORTED / NOT APPROVED. Không coi test/CI xanh là approval. Container ClientError, chưa chạy Python local. Exact draft Markdown/catalog giữ nguyên.
Test CLI default exit 1 với BLOCKED và --check-isolation exit 0 đã PASS trong hai test jobs; chạy cục bộ riêng khi môi trường khả dụng; cần phiên review độc lập và rights/audio/device evidence thật trước milestone nhập riêng (owner cho phép, schema/backup/FSRS/browser regression). Không merge/deploy, không repin candidate runtime chỉ vì tooling.

## 5. Diễn tập append-only Learning Engine (test-only, chưa nhập)

Test `tests/hsk1-append-rehearsal.test.mjs` dựng 2 bài tổng hợp trong bộ nhớ từ catalog Foundation 6 bài/36 từ/36 câu. Mỗi bài giả lập có 6 từ/6 câu, ID `test-append-*`, placeholder text và URL example.invalid; không phải nội dung học, không phải draft 01, không phân phối asset/đưa vào runtime. Bản test không ghi catalog, backup hoặc DB. Exact `content/foundation.json`, draft Markdown và ledger giữ nguyên.

| Test | Kỳ vọng cần CI xác nhận |
|---|---|
| Append/schema | Bảo toàn prefix 6 bài/source indices, reject draft status/duplicate IDs/source index/reference/key sai |
| Strict backup | V1/V2/V3 synthetic device-QA fixtures và snapshot hoàn thành 6 bài restore như cũ; không rơi mistakes/log/cards/settings |
| Planner/unlock | 36 due trong 10 phút → 20 ôn/16 còn, 0 mới; sau khi không due → 6 từ bài 7; bài 8 khóa cho tới seen đủ + pass |
| Enrollment/rollback | Giữ card/log cũ, chặn bài khóa; khi có ID mới, catalog cũ reject; giữ backup gốc, preflight activationApproved=false |
| Review transaction | Artificial scheduler fixture của từ mới thêm event/card hợp lệ, không sửa lịch sử/card cũ; không kiểm thuật toán FSRS |
| Checkpoint/CAS | guardPreviewBackend/createReviewStore với memory backend; load không ghi, update explicit, stale CAS/old catalog load/restore reject, không fallback hoặc mất snapshot |

Chạy từ root exact tooling checkout (Node 22, như CI), không cần npm/network/private files:

```powershell
node --experimental-strip-types --test tests/hsk1-append-rehearsal.test.mjs
```

Status: Append rehearsal source `b7132b33123ee7396340b0de4f547a3dbe52b80c55bd1cec34aa557d9d0f5430`: [push #140](https://github.com/phavathag/phanvanthang/actions/runs/47132048744) / [PR #141](https://github.com/phavathag/phanvanthang/actions/runs/47132063380) completed/success, 4/4 jobs (test 144344097572/144344150428, browser 144344098301/144344151034); log xác nhận 6/6 Node append-rehearsal tests, 0 fail mỗi test job. Chỉ fixture synthetic, chưa nhập HSK1. Local container ClientError. Không phải kiểm trên actual HSK1 content hoặc thiết bị thật. Đây là rehearsal cho biên mở rộng catalog và lưu trữ, không phê duyệt lô HSK1, không chứng minh actual HSK1 content/schema mapping, không thay thế phản biện độc lập/rights/audio/device QA. Trước import thật: cần evidence ledger phù hợp đúng bytes và owner approval, append-only candidate riêng với ID ổn định, regression trên candidate đó, external verify/physical QA, kế hoạch rollback không phá dữ liệu (giữ bản backup gốc; không downgrade khi có ID mới). Không merge/deploy/migrate ở milestone này.

### Hồ sơ device-qa
[DEVICE_QA](DEVICE_QA.md) §4a có checker manual desktop report và verify_ci_pair với exact candidate Dev.20.19. 8 tests mới chờ CI. Device gate trong ledger vẫn pending; không tự đánh dấu recorded dựa vào tool/CI. Cần evidence physical thật và owner approval riêng.

## 6. Gate độc lập batch 02 (2026-12-04; NOT IMPORTED / NOT APPROVED)

Bổ sung [ledger batch02](HSK1_DRAFT_BATCH_02.review.json) cho [draft02](HSK1_DRAFT_BATCH_02.md), không sửa draft hoặc ledger01. Phiên 03/04 phụ thuộc draft01; checker chỉ giữ cách ly hai draft khỏi catalog hiện tại và kiểm giao nhau, không cấp phép import hay đọc dữ liệu người học. Ledger02 dùng format v2 riêng; mặc định checker vẫn kiểm v1 lô01.

- Exact draft02 Git blob `2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd`, SHA-256 bytes `f3f01fb77f3081359295ef944609d90aa263422a15f1d0fa1f89093e96999725`.
- Exact draft01 và catalog: digest như §1. Ledger02 ghim thêm prerequisite_draft_sha256 của draft01. Mỗi record needs-fix/recorded phải có đủ cả ba digest đúng phiên bản đang review; pending không evidence/revision. Nếu một trong ba bytes đổi, không repin để tái dùng review cũ.
- 26 item (2 session, 12 word, 12 MCQ) và 5 gate (foundation-review, rights, audio, device-qa, batch-01-review), đều pending. Gate batch-01-review cần bằng chứng review lô01 và điều kiện tiền đề thực tế, không lấy PASS isolation hay recorded làm phê duyệt. Không tự đọc ledger01 để nâng status; owner approval và append candidate riêng vẫn bắt buộc.
- Lệnh kiểm (Windows, từ exact tooling checkout sau khi CI PASS; macOS/Linux dùng python3):

```powershell
py -3 scripts/check-hsk-draft-review.py --batch 02
py -3 scripts/check-hsk-draft-review.py --batch 02 --check-isolation
py -3 tests/hsk-draft-review-test.py
```

Kỳ vọng exit 1 BLOCKED khi pending; isolation exit 0 nếu shape/hash/collision hợp lệ, exit 2 nếu stale/malformed/collision. `--prerequisite-draft` chỉ dành cho batch02 (default draft01); workspace review riêng có thể truyền --draft/--catalog/--ledger cùng đường dẫn tiền đề chính xác. Không sử dụng với batch01. Không xuất evidence, không ghi file, không chấm ngữ nghĩa. CI chạy cả hai isolation, không phải approval.

Thêm ledger lô02 riêng (26 item + 5 gate, tất cả pending), ghim exact SHA-256 của draft02, draft01 tiền đề và Foundation. Checker mở rộng bằng `--batch 02`, v2 envelope/revision gồm digest tiền đề; giữ mặc định v1 của lô01, reject sai batch, stale digest, collision Hanzi/ID giữa hai lô hoặc catalog, thiếu gate tiền đề và revision cũ sau repin. `batch-01-review` là gate hồ sơ thủ công, không suy diễn quyền nhập từ checker hoặc ledger01. CI chạy isolation hai lô; thêm 5 regression (tổng 15 Python methods), chưa chạy runner trên commit mới. JS đọc exact GitHub text, xác minh SHA-256 abc/empty, Git blob và digest lô01/catalog đã ghim; 26 item lô02, 130/130 ID và 60/60 Hanzi unique tính cả Foundation và hai draft, khóa MCQ trỏ đúng target; đây là kiểm cấu trúc, không phải chạy Python hay phản biện ngữ nghĩa. Baseline f524b0e1c2916425f96e518fe6e243a63d5b13b8d59a7336bcf423072d33c737 [push #172](https://github.com/phavathag/phanvanthang/actions/runs/47246008788)/[PR #173](https://github.com/phavathag/phanvanthang/actions/runs/47246018858) completed/success, 4/4 jobs; log test #172 (144749353889) xác nhận grammar synthetic wrapper PASS và 10/10 review tests cũ. #168/#169 completed/success đúng source b0709b86e5141cd08582488e5dd9e46bc6bca2a5dd235e1bdaabc47d37ec6c01. Không gán PASS cho checker mới; local shell ClientError. Không thay draft01/02/ledger01/catalog/runtime/Blueprint/schema/FSRS/deps/main/production/candidate, không merge/deploy/migrate, 0đ. HSK1 NOT IMPORTED / NOT APPROVED. Tiếp theo kiểm CI mới exact SHA, hoàn thiện 94 hàng crosswalk, đối chiếu grammar và phản biện độc lập hai lô, rights/audio/physical/owner vẫn pending.

### Xác nhận CI ledger batch02 (2026-12-04)
Exact source `0bb1b3c18d0e075af0024a989f7fbd63c43870bd77b1bfefb83d351469b4e820`, push #174 và PR #175 completed/success; test jobs 144753728342/144753753621 log 15/15 Python tests PASS (0.295s/0.208s); batch02 catalog_isolation PASS, 26 item/5 gate, review_status BLOCKED, NOT IMPORTED / NOT APPROVED. Không sửa ledger hoặc tự phê duyệt. Xem [HSK1_VOCAB_CROSSWALK](HSK1_VOCAB_CROSSWALK.md) cho số mục official đã kiểm text; 13 POS/1 Pinyin và hình trang vẫn pending. Không repin runtime.
