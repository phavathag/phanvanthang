# HSK1 — rà toàn bộ Pinyin, từ loại và cấp phụ trên ảnh
2026-12-04 · PUBLIC VISUAL REVIEW / MIGRATION BLOCKED / NOT IMPORTED / NOT APPROVED.

## Căn cứ và phương pháp
Mở lại [PDF công khai HSK](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf), 406 trang, bìa 2025-11 / 2026-07. Đọc trực tiếp 8 ảnh PDF80–87 (in77–84; index web 79–86), theo từng hàng, không dựa thứ tự text extraction. Chép nội bộ 300 hàng dạng [số mục,Hanzi (giữ suffix nghĩa),Pinyin,POS hoặc null,cấp phụ array]. Đối chiếu lại 300 record `hsk3_all.json` trong Project (dòng1–303). Hash projection nguồn và Hanzi theo thứ tự visual khớp pin trước. Pinyin NFC/trim, không bỏ thanh, case, dấu nháy hay khoảng trắng nội bộ; việc phân đoạn khoảng trắng và glyph là bản đọc ảnh thủ công, chưa phải xác minh PDF text/bytes hoặc audio. POS chuyển nhãn Trung–Việt, sort nhãn để so, giữ nhóm trong ngoặc; null là ô trống, không ép tương đương nhãn POS của nguồn. Scope base=1, không suy tất cả nghĩa là HSK1.

Container ClientError; chưa đọc được ảnh/bytes file PDF riêng. Không kết luận public và private đồng nhất; public là nguồn đối chiếu riêng. Không đăng lại bảng từ hoặc file tham khảo. Snapshot lưu digest/counters/IDs, không thay thế ảnh. So sánh không phải review ngữ nghĩa hay chuyên gia.

## Kết quả theo trang
| PDF | In | Hàng | Pinyin khớp | Pinyin khác | POS khớp | POS trống | POS khác |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 80 | 77 | 40 | 40 | 0 | 38 | 2 | 0 |
| 81 | 78 | 40 | 40 | 0 | 37 | 0 | 3 |
| 82 | 79 | 40 | 40 | 0 | 39 | 1 | 0 |
| 83 | 80 | 40 | 40 | 0 | 39 | 1 | 0 |
| 84 | 81 | 40 | 40 | 0 | 40 | 0 | 0 |
| 85 | 82 | 40 | 39 | 1 | 39 | 1 | 0 |
| 86 | 83 | 40 | 40 | 0 | 40 | 0 | 0 |
| 87 | 84 | 20 | 20 | 0 | 19 | 1 | 0 |
| Tổng | | 300 | 299 | 1 | 291 | 6 | 3 |

Hanzi/ordinal 300/300 identity (35 conflict text historical). 15 mục cấp phụ, 6 suffix nghĩa: 10, 33, 78, 82, 111, 218. Xem [visual audit trước](HSK1_VOCAB_VISUAL_AUDIT.md) để phân biệt số mục text và visual.

### Những điểm cần biên tập
- Pinyin ID 218: 喂1 — ảnh `wèi`; nguồn có cách ghi khác. Giữ wèi làm nhãn đề cương, không phủ định wéi trong ngữ cảnh điện thoại.
- POS null: 14, 24, 120, 147, 227, 300. Không tự điền; nhãn bổ trợ phải tách khỏi ô official.
- POS ID 44: 对 — ảnh `形、介、（动、量）`; giữ nhóm ngoặc đúng như ảnh và review phạm vi chức năng trước sửa nhãn.
- POS ID 46: 多 — ảnh `形、动、代、（数、副）`; giữ nhóm ngoặc đúng như ảnh và review phạm vi chức năng trước sửa nhãn.
- POS ID 55: 分 — ảnh `量、（动、名）`; giữ nhóm ngoặc đúng như ảnh và review phạm vi chức năng trước sửa nhãn.
- Cấp phụ và sense không cấp ID learner mới; không tự áp mọi nghĩa phụ vào HSK1. Chưa kiểm toàn bộ nghĩa/bản dịch.

## Tái kiểm kỹ thuật
```sh
node scripts/check-hsk1-full-visual-review.mjs
node scripts/check-hsk1-full-visual-review.mjs --check-isolation
node --test tests/hsk1-full-visual-review-test.mjs
node scripts/check-hsk1-full-visual-review.mjs --check-isolation --reference /private/hsk3_all.json --visual-rows /private/visual-rows.json
```
Optional private rows JSON là mảng đúng 300 tuple như trên, số mục 1..300, giữ nguyên dấu thanh, suffix, dấu ngoặc, null và thứ tự array cấp phụ. Từng trang SHA-256 UTF-8 JSON.stringify(mảng tuple), từ vựng projection theo crosswalk, visual audit pin SHA-256 UTF-8 JSON.stringify(snapshot). JSON key/array order thuộc định dạng pin, không phải hash bytes PDF; không xử lý duplicate raw JSON keys. Không commit private transcription. Không có input private thì sourceCheck NOT_RUN. Mode private kiểm pin và tái lập so sánh, không tự xem ảnh; nếu sai khác, phải xem lại nguồn, không tự đổi pin. Default exit1 BLOCKED; isolation exit0 chỉ kỹ thuật, exit2 invalid/stale. 18 snapshot assertions + 7 negative cases thực chạy JS; Node wrapper chờ CI. Không tự approve/import.

## Checkpoint
Rà toàn bộ 300 hàng/8 ảnh PDF80–87 (in77–84, web index79–86) bản công khai HSK 406 trang 2025-11/2026-07, ngày 2026-12-04. So thủ công Hanzi, Pinyin, POS (giữ ngoặc, null nếu ô trống), 15 cấp phụ/6 chỉ số nghĩa, sau đó chạy exact JS comparison với private hsk3_all.json dòng1–303; hash referenceProjection và visualHeadwordProjection khớp pin trước, hash vector abc/empty PASS. Hanzi và số mục identity 300/300; Pinyin 299/300 khớp NFC/trim trên bản chép ảnh, 1 khác (218); POS 291/300 khớp, 6 ô trống thật (14, 24, 120, 147, 227, 300), 3 khác (44, 46, 55); blank không suy từ loại, không tự thay nghĩa nguồn. 15 cấp phụ/6 sense khớp revision visual; 一下 259, không phải 257. Hồ sơ này + JSON chỉ metadata/digest từng trang, IDs/counters, không lưu bảng 300 từ hoặc private input. Checker read-only kiểm pin visual/legacy, partition 300 rows/8 pages, 14 findings, phép so nguồn; optional private transcription JSON + reference rederive, kiểm exact page SHA, không khẳng định verify PDF bytes/ảnh bằng Node. 18/18 snapshot synthetic assertions + 7/7 negative source cases trên projection đã đọc chạy PASS, exact source check PINNED_TRANSCRIPTION_AND_REFERENCE_MATCH; Node runner/CLI mới chưa chạy. Baseline `a094c1089ae0974cb4f1af30300f6c4d99ac80e8ccc7759daf6e7dc4ad33c88c` #196/#197 completed/success (4/4 jobs, test 144790628036/144790652336 log visual audit 2/2 mỗi job, migration BLOCKED, browser success). Container ClientError khi thử ls, chưa xác nhận PDF private bytes/ảnh; bằng chứng từ public visual, không tự thay nguồn dự án. Giữ 35 conflicts và 17 token/16 mẫu impact cũ, crosswalk text/visual pins, draft/ledger (49+31 pending), catalog/runtime/candidate/Blueprint/learner IDs/schema/FSRS/deps/main/production. Không merge/deploy/migrate; 0đ. Tiếp theo xác minh CI exact SHA, xây dựng rehearsal chỉ đọc cho migration officialNumber từ visual candidate, kiểm whitelist delta và reset evidence/pin dự kiến; kiểm ảnh/bytes private hoặc quyết định nguồn public rõ ràng trước áp dụng; không đổi learner ID, không nhập. Phản biện/rights/audio/device/owner và 35 partial HSK1 còn pending. NOT IMPORTED / NOT APPROVED.
