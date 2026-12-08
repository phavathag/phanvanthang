# HSK1 — hồ sơ phản biện partial01
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Rà soát biên tập
Đọc JSON/Markdown baseline `c538375a2c2b4d43c140646f352f7230407258a2a3d059a2dd766cbe6598e2b3`, đủ 300 record hsk3_all.json dòng 1–303 và projection hash. Tra CC-CEDICT Project dòng 107968 (这个), 109860 (那个), 109894 (那边), 21860 (哪些), 55032 (有些); Hán Điển [这个](https://zdic.net/hans/%E8%BF%99%E4%B8%AA), [那个](https://zdic.net/hans/%E9%82%A3%E4%B8%AA), [有的](https://zdic.net/hans/%E6%9C%89%E7%9A%84), [有些](https://zdic.net/hans/%E6%9C%89%E4%BA%9B), [那](https://zdic.net/hans/%E9%82%A3) ngày 2026-12-04. Phạm vi theo reverse đã ghim, không đọc lại PDF; chưa xác minh bytes/ảnh Project. Từ điển hỗ trợ nghĩa; nhận xét câu hỏi và giới hạn suy luận là biên tập AI, không phản biện độc lập.

| Unit suffix | Chủ điểm | Nhận xét và việc còn kiểm |
|---|---|---|
| 01 | 边 | Giữ 2 ví dụ, chỉnh q2 hỏi trực tiếp 外边. CC-CEDICT ghi nàbian thay nàbiān; chưa nghe audio. Phân biệt hậu tố trong từ địa điểm với danh từ 边. |
| 02 | 哪些 | Giữ 2 ví dụ/khóa; hỏi lựa chọn, không suy số lượng cố định. Cần bài mở và rà các từ hỏi còn lại. |
| 03 | 她们/它/它们/大家 | Giữ 4 ví dụ/khóa; đối tượng có thể rõ từ tình huống, không buộc danh từ trước đại từ. Không đoán chữ từ âm tā/tāmen đứng riêng. |
| 04 | 这个/那个/有的/有些 | CC-CEDICT và Hán Điển hỗ trợ nghĩa chỉ định/một phần; sửa q1/q2 và giải thích không suy hai nhóm loại trừ nhau hay bao phủ hết. Giữ 3 ví dụ/khóa. |
| 05 | 家/件/只 | Giữ 3 ví dụ, đổi q2 đếm số thành nhận diện 件, giữ A; ghi chú dạng mục từ yī và cách đọc nối yì jiā/yì zhī. Cần luyện sản sinh chọn lượng từ. |

Giữ toàn bộ ví dụ/token/ID/exampleId/khóa, sửa văn bản giảng giải và 4 câu hỏi. JSON và Markdown đồng bộ phần bài giảng; checkpoint cũ là lịch sử. 77 token/49 reference IDs vẫn khớp, không officialNumber. 14 Pinyin mẫu khớp ranh giới từ và chuỗi dấu câu; chỉ kiểm 14 mẫu này, không phải bộ chính tả tổng quát hoặc chấm phát âm.

## Ledger fail-closed
[HSK1_GRAMMAR_PARTIAL_BATCH_01.review.json](HSK1_GRAMMAR_PARTIAL_BATCH_01.review.json): 33 record + 5 gate, 38 pending. Unit kiểm phạm vi/mục tiêu/mẫu/giải thích/pitfall/remaining; example kiểm Hanzi/Pinyin/nghĩa/chức năng/ngữ cảnh/tự nhiên; question kiểm stem/khóa/nhiễu/mục tiêu/giải thích. Gate syllabus-provenance cần bằng chứng nguồn và quyết định nguồn rõ ràng; rights cần quyền thật; audio cần nghe thật; device-qa cần QA đúng candidate/thiết bị; owner cần quyết định riêng. Không dùng nhận xét AI cùng workflow làm evidence độc lập.

Revision `95b35e0dcdfbd64dfe70107924ad0a711af8890cb05ec7196afe6d1a31223584`. Pin draft và 6 JSON context theo SHA-256 UTF-8 JSON canonical (sort object keys, giữ array order); Markdown pin UTF-8 text. Revision hash canonical pins. Không phải SHA bytes PDF, không kiểm duplicate raw JSON keys. Bất kỳ input đổi đều cần reset tất cả hồ sơ và lập revision mới, không repin header giữ evidence cũ. Pending evidence=[]/revision=null; recorded/needs-fix cần evidence thật, revision đúng, chuỗi 8–500 ký tự không trùng, không dữ liệu cá nhân/nguồn private. Recorded không phải approval.

```sh
node scripts/check-hsk1-grammar-partial-review.mjs
node scripts/check-hsk1-grammar-partial-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial-review-test.mjs
```
Default exit1 BLOCKED, exit0 RECORDS COMPLETE / NOT APPROVAL, exit2 invalid/stale. Isolation exit0 chỉ kỹ thuật kể cả BLOCKED. SourceCheck NOT_RUN trong CLI; không importer, không chấm phát âm, không live source verification. 22+27 assertions JS thực chạy; Node runner/CLI mới chờ CI. Mở phiên riêng để phản biện từng record, không tự duyệt.

## Checkpoint
Rà soát biên tập AI partial01 5 unit/14 example/14 MCQ; sửa 4 câu hỏi (外边, 有的/有些, 件), giải thích đối tượng đại từ có thể rõ từ tình huống, giới hạn suy luận 有的/有些, ghi chú 一家/一只 biến điệu; giữ 14 Hanzi/Pinyin/translation/token arrays, ID/khóa A/B/C 5/5/4. Tra private CC-CEDICT 107968/109860/109894/21860/55032 và Hán Điển 这个/那个/有的/有些/那 (2026-12-04); phân biệt nguồn với nhận xét AI; chưa phản biện độc lập. Đọc đủ 300 record private, exact validators trước/sau, 77/77 token, 49 ID, projection hash khớp; 22/22 regression + 27/27 review synthetic assertions PASS trong JS, 14/14 Pinyin boundary và chuỗi dấu câu (phát hiện nối token hoặc thiếu/lệch dấu mà checker cũ bỏ qua); sửa false rejection do trim trước khi thay dấu ở bản thử đầu, chạy lại PASS. Không kiểm phát âm thật. Hồ sơ này, ledger 33 record (5 unit/14 example/14 question) + 5 gate syllabus-provenance/rights/audio/device-qa/owner, 38 pending, pin 8 input (draft, Markdown, 6 context JSON), revision 95b35e0dcdfbd64dfe70107924ad0a711af8890cb05ec7196afe6d1a31223584; default BLOCKED exit1, isolation exit0 kỹ thuật, invalid/stale exit2; không coi recorded là approval, không import. Node runner/CLI mới chưa chạy. Baseline `c538375a2c2b4d43c140646f352f7230407258a2a3d059a2dd766cbe6598e2b3` #202/#203 test jobs 144802897823/144802915562 completed/success, log partial Node 2/2 mỗi job, integrity PASS/sourceCheck NOT_RUN, browser còn chạy lúc kiểm. Không đọc lại PDF/ảnh lần này; provenance Project/public vẫn NOT_VERIFIED, 35 conflicts, 17 token/16 mẫu/111 reset giả lập giữ nguyên. Không đổi reverse JSON, crosswalk, migration, các draft/ledger trước, runtime/catalog/candidate/Blueprint/learner IDs/FSRS/backup/deps/main/production. Không merge/deploy/migrate; 0đ. Tiếp theo exact CI, bổ sung partial02 cho các chức năng PDF386 còn thiếu (ly hợp, thời lượng từ, mức độ, 在/正在, 再1); 30/35 partial chưa có lô bổ sung, 5 lô01 vẫn chưa hoàn tất phạm vi. Phản biện riêng 38 record/gate, provenance, rights/audio/device/owner và các ledger cũ. NOT IMPORTED / NOT APPROVED.
