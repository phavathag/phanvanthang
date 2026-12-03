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
Đã chạy kiểm cấu trúc JS riêng trên text connector: 26 IDs/records đủ, 12 MCQ key trỏ target, 12 Hanzi mới không trùng 36 từ catalog, 0 collision ID, 4 gates pending. 10 test methods Python mới (kể cả stale record sau repin global, collision khi repin, unknown/missing ID, wrong key, no-write và fail closed); 2 steps CI mới, chưa chạy ở milestone này. Container ClientError, chưa chạy Python local. Exact draft Markdown/catalog giữ nguyên.
Sau CI mới xanh, chạy default CLI và xác nhận BLOCKED phù hợp pending; cần phiên review độc lập và rights/audio/device evidence thật trước milestone nhập riêng (owner cho phép, schema/backup/FSRS/browser regression). Không merge/deploy, không repin candidate runtime chỉ vì tooling.
