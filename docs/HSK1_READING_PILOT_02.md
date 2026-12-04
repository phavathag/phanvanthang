# HSK1 — đọc hiểu R3, lô dự thảo 02
2026-12-04 · AI biên soạn gốc · NOT IMPORTED / NOT APPROVED.

## Căn cứ
Baseline `d4019963b8a57223a934dc4249d43a252690a24f60e4d79d4c1dff58cc97f073`, [push #284](https://github.com/phavathag/phanvanthang/actions/runs/47352562977) và [PR #285](https://github.com/phavathag/phanvanthang/actions/runs/47352571770): exact head_sha, completed/success; 4/4 test/browser jobs. Test jobs 145108550617/145108582191 có reading-pilot test + CLI success; browser jobs 145108551133/145108581977. Không gán kết quả này cho commit R3 mới.

Mở lại [bản minh họa cấu trúc HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), public mirror 7 trang, bìa 2025-12/2026-07. Đã xem ảnh PDF7 (trang in 6): R3 slot 31–35, bank A–F, một câu minh họa điền từ. Chỉ một ví dụ được hiển thị, không phải đề đầy đủ hoặc xác nhận quy tắc chính thức về dùng lại phương án. Dự án chọn mỗi phương án dùng đúng một lần, demo không điểm; không sao chép ngữ liệu mẫu. [Snapshot cấu trúc](HSK3_EXAM_FORMAT_SNAPSHOT.md) và [R2/R4 pilot](HSK1_READING_PILOT_01.md) giữ nguyên; chưa xác minh full sample ZIP, bytes public/private, timing, audio, score hay rights.

## Sản phẩm và giới hạn
[JSON draft](HSK1_READING_PILOT_02.json), exact Git blob `8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468`: 5 câu scored R3 + 1 demo, 6 lựa chọn chung, 12 trường Hanzi/Pinyin/ID. Prompt dùng □ trong cả Hanzi và Pinyin; blankAfterToken chỉ vị trí giữa hai chuỗi token (không chèn khóa vào Pinyin hiển thị); mỗi option một mục từ. ID draft tách runtime. R2/R3/R4 cộng 15/20 slots đọc dự kiến, 2 demo không điểm. Chỉ là số mục dự thảo, không đo năng lực, không chứng nhận hoặc phát hành đề HSK. R1 và 4 phần nghe chưa có.

Đọc lại 300 rows HSK1 từ hsk3_all.json dòng 4–303 và extracted text PDF80–87 của 新版HSK考试大纲1219.pdf; JS kiểm final blob: 35/35 reference ID khớp mặt chữ, 35/35 mặt chữ tại đúng trang locator (cho phép ký số nghĩa sau chữ), 47 lượt token. 12/12 fields tái tạo Hanzi và 12/12 Pinyin khớp chuỗi nguồn, so từng bên dấu □, NFC/lowercase/bỏ dấu câu và spacing, không bỏ thanh điệu. Pinyin dùng thanh từ điển; không xác minh cách tách từ, nghĩa chỉ số, mọi biến điệu hay audio. Không tự đổi ID theo số mục đề cương (ví dụ 衣服 reference 255, official 259). Không render PDF riêng, chỉ đọc text; không upload private source.

Đọc toàn bộ 1672 dòng của 3 đề tham khảo HSK1, parse 1028 string values; so 10 fields (prompt và câu đã điền, ít nhất 6 ký tự, bỏ spacing/punctuation/□, NFC) với chuỗi nguyên vẹn nguồn: 0 exact matches. Không dò substring hoặc mọi bộ tài liệu; không chứng minh quyền hay tính độc lập.

## Rà soát phương án theo ngữ cảnh (AI cùng phiên)
Bank: A 贵, B 买, C 冷, D 喝, E 本, F 点. Đánh giá từng ô theo ngữ cảnh thông thường; dấu ✓ là phương án tốt nhất, còn lại giải thích vì sao không phù hợp, không khẳng định không thể xuất hiện ở bất kỳ ngữ cảnh giả định nào.

| ID suffix | A 贵 | B 买 | C 冷 | D 喝 | E 本 | F 点 |
|---|---|---|---|---|---|---|
| example | Sai loại từ | Mua một ngụm nước không tự nhiên | Sai loại từ | ✓ Uống một ngụm | Không phải động từ | Gọi một ngụm nước không tự nhiên |
| 31 | ✓ Giá đắt | Không đi với 太…了 trong câu này | Chuyển chủ đề nhiệt độ, không phù hợp giá | Không hợp cấu trúc | Sai loại từ | Không hợp cấu trúc |
| 32 | Không có vật được định giá | Không hợp 很… | ✓ Thời tiết lạnh | Không hợp 很… | Không hợp 很… | Không hợp 很… |
| 33 | Không phải lượng từ sách | Không phải lượng từ | Không phải lượng từ | Không phải lượng từ | ✓ Hai quyển | Không phải lượng từ sách |
| 34 | Không phải động từ phù hợp | ✓ Mua một quyển | Không phải động từ phù hợp | Không uống sách | Không đứng ở vị trí động từ | Điểm/gọi/chọn một quyển không tự nhiên trong tình huống hiệu sách |
| 35 | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | Không biểu đạt giờ | ✓ Ba giờ rưỡi |

R3-31/32 có hai tính từ cùng bank, R3-34 có động từ nhiễu; mục tiêu phân biệt chức năng từ theo câu, không chỉ nhận dạng nghĩa rời. Các item vẫn dễ, có thể dùng phép loại trừ theo loại từ và bank; chưa có dữ liệu thử nghiệm người học, độ phân hóa hay hiệu chỉnh. Bản thảo không bị gắn cờ lỗi khóa trong review cùng phiên; vẫn cần phản biện phiên riêng, kiểm collocation, Pinyin và tiếng Việt. Không tuyên bố độc lập hoặc expert-reviewed.

## Kiểm định
[scripts/check-hsk1-reading-r3.mjs](../scripts/check-hsk1-reading-r3.mjs) ghim exact draft blob và gọi loader/checker R2/R4 hiện có (snapshot/prior pin). Kiểm shape, 35 inventory rows, 47 token occurrences, hai bên blank, 6 option keys, demo riêng, slots 31–35 không đụng prior, ID, coverage, gate, report không khóa/text/score. [tests](../tests/hsk1-reading-r3-test.mjs) gồm 20 ca core đã chạy trực tiếp JS trên exact final draft/prior/snapshot và mutations, 20/20 PASS. Cùng function body được xuất vào module/test. Đã thêm hai bước CI; container.exec ClientError, chưa chạy Node filesystem loader, CLI hay Node test runner mới local. CI exact commit R3 pending khi tạo. Không chứng minh Pinyin/đáp án bằng shape check.

```sh
node --test tests/hsk1-reading-r3-test.mjs
node scripts/check-hsk1-reading-r3.mjs
```

Gate languageReview/pinyinReview/fullSample/rights/owner đều pending. 21 đề reference mismatch, 5 ordering blockers +176 review flags và các ledger HSK1 giữ riêng; không cộng coverage. Dev.20.19 runtime/candidate, catalog/schema/learner data, Blueprint, deps/main/production giữ nguyên, 0đ. Physical/audio/timing/owner/PR1 native pending. Migration BLOCKED. Không merge/deploy/import.

Tiếp theo kiểm exact CI, review riêng R3 (5 câu + demo, mọi option), sau đó thiết kế R1 original text/ảnh có quyền rõ và listening sau khi có evidence format/audio. Không dùng draft làm đề đầy đủ, không vượt release gate.

### Phản biện và lexical audit sau baseline CI
Xem [R3 review và lexical QA](HSK1_READING_LEXICAL_REVIEW.md). Giữ exact draft blob và 5 pending gates; không nhập hoặc phê duyệt.
