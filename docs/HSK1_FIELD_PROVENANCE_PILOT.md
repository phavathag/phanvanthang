# HSK1 — kiểm định nguồn theo trường và thí điểm giải nghĩa theo ngữ cảnh
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Căn cứ và phạm vi
Baseline 8e49160ce638fd7b61f4e668072c673dac975b98a7644877c86a9614fb9b29df, [push #252](https://github.com/phavathag/phanvanthang/actions/runs/47314201058), [PR #253](https://github.com/phavathag/phanvanthang/actions/runs/47314209944) completed/success: 17 source provenance tests + CLI và browser PASS. Đọc lại exact 9 Git blobs (4 supplement, provenance, crosswalk, full visual review, word-class audit, review packet); đối chiếu text 300 record HSK1 trực tiếp từ hsk3_all.json. 38 ví dụ/38 MCQ, 178/178 token chữ/Pinyin/ID khớp, 87 ID riêng biệt; không in nghĩa/POS nguồn. Đề cương dùng hồ sơ visual/crosswalk và word-class đã ghim từ milestone trước; không đọc/render lại PDF hoặc tính lại raw/projection hash lượt này. Public/private byte identity NOT_VERIFIED; 35 xung đột ordinal giữ nguyên, không dùng referenceId làm số mục official.

Tra trực tiếp 12 headword CC-CEDICT (dòng chính xác trong JSON, pin raw dictionary từ provenance) và 12 trang Hans/Trung–Trung 汉典 theo URL từng dòng, ngày 2026-12-04. CC-CEDICT nguồn [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) CC BY-SA 4.0, [giấy phép](https://creativecommons.org/licenses/by-sa/4.0/); sử dụng nghĩa để đối chiếu, không chép định nghĩa dài hoặc bài tập. Không tuyên bố đã đủ quyền của dữ liệu tích hợp; xem [provenance](HSK1_SOURCE_PROVENANCE.md). Không coi tác giả AI là xác nhận độc lập hay clean-room khi từng đọc nguồn tham chiếu. Phần nghĩa mới là lời giải thích theo mẫu đang học, không phải bản dịch thay thế đầy đủ cho mọi nghĩa của từ. Từ điển bổ trợ, không quyết định cấp hoặc số nghĩa chính thức.

## Chính sách theo trường
- **referenceId** — reference-only: Giữ ID nguồn để đối chiếu; không dùng làm số thứ tự chính thức hoặc cấp ID runtime.
- **hanzi** — source-checked-pending-rights: Giữ chữ Hán đúng token đã ghim; phạm vi cấp dựa trên đề cương, chưa xác minh quyền của tập hợp dữ liệu.
- **pinyin** — source-reading-preserved: Giữ Pinyin nguồn trong bản ghi; đối chiếu cách đọc theo ngữ cảnh, tách biến điệu/audio.
- **pos** — contextual-authoring-only: Không nhập nguyên mảng POS tiếng Việt nguồn; dùng chức năng trong câu đã kiểm, tách nhãn ngữ pháp khỏi phân loại từ điển.
- **meaningVi** — reauthor-contextual-draft: Tự viết lời giải nghĩa theo chức năng và câu gốc của dự án, tra từ điển; không lấy bản dịch tham chiếu làm nội dung xuất.
- **token** — immutable-reference: Chỉ đọc token/referenceId/Hanzi/Pinyin; không tạo, sửa, đánh lại số hoặc thay nguồn đã ghim.
- **example-and-question** — authored-review-pending: Liên kết ví dụ/MCQ dự án theo ID; không sao chép bài tập nguồn, không tuyên bố đã nghiệm thu.
12 mục được chọn vì chức năng đa nghĩa, đối chiếu cách đọc hoặc sắc thái xưng hô; 16 chức năng mẫu, 17 liên kết term-example (không phải 17 ví dụ mới). 75 ID còn lại trong 87 token IDs, 288 mục còn lại trong 300 nguồn chưa được viết giải nghĩa theo quy trình này. Đọc 多 theo từng ngữ cảnh: audit visual có POS difference ở official 46, giữ pending, không sao chép POS tiếng Việt nguồn; 多少 giữ duōshao cho câu hỏi, CC-CEDICT phân biệt duo1 shao3 và duo1 shao5; 那里 giữ nàlǐ dù CC-CEDICT na4 li5; 谁 shéi/shuí cùng chữ. Không tự đổi dữ liệu hoặc chấm cách đọc; audio pending. Nhãn kind là chức năng mẫu do dự án đặt, không phải nghĩa đánh số đề cương.

## Mẫu giải nghĩa theo ngữ cảnh
| Ref ID | Từ | Pinyin nguồn | Chức năng / nghĩa dự thảo | Cách dùng |
|---:|---|---|---|---|
| 46 | 多 | duō | degree-question: bao nhiêu tuổi, mức độ đến đâu | Đứng trước từ chỉ đặc điểm để hỏi mức độ; trong 多大 đang hỏi tuổi, không phải lượng đồ vật. |
| 46 | 多 | duō | quantity-description: nhiều | Trong 很多书, mô tả số sách lớn, không có chức năng hỏi. |
| 47 | 多少 | duōshao | price-question: giá bao nhiêu | Đi với 钱 để hỏi giá trong tình huống mua bán. |
| 47 | 多少 | duōshao | quantity-question: có bao nhiêu | Đặt trước danh từ chỉ đối tượng cần đếm; không giới hạn câu hỏi vào số lớn. |
| 85 | 几 | jǐ | count-question: mấy, bao nhiêu đơn vị | Hỏi số lượng chưa biết; trong 几个苹果 hỏi số quả. Không đặt ngưỡng cứng dưới mười. |
| 104 | 口 | kǒu | household-count: người (khi đếm thành viên một gia đình) | Trong 五口人, 口 là lượng từ; không dịch theo nghĩa bộ phận cơ thể. Đây không phải toàn bộ nghĩa của 口. |
| 105 | 块 | kuài | piece-count: miếng, khối | Đếm một phần vật đã chia; câu đang nói đến một miếng bánh mì. |
| 105 | 块 | kuài | currency-count: tệ (cách nói thông thường về giá tiền) | Trong 六块钱, đơn vị tiền là Nhân dân tệ theo ngữ cảnh, không đếm miếng bánh. |
| 133 | 哪里 | nǎlǐ | place-question: ở đâu, nơi nào | Dùng để hỏi địa điểm; ở đây là nơi một người đang sống. |
| 134 | 哪儿 | nǎr | place-question-erhua: đâu, chỗ nào | Hỏi địa điểm làm việc trong câu; đọc nǎr với âm cuốn lưỡi, không tách 儿 thành âm tiết độc lập. |
| 139 | 那里 | nàlǐ | place-demonstrative: ở đó, nơi ấy | Chỉ nơi đã xác định trong lời nói; nàlǐ theo nguồn, na4 li5 trong CC-CEDICT, chờ kiểm âm thanh. |
| 150 | 您 | nín | courteous-address: ông, bà, anh, chị hoặc quý khách tùy quan hệ | Cách gọi người nghe với sắc thái kính trọng; ở câu phục vụ khách dịch quý khách, không gán một đại từ Việt cố định. |
| 181 | 谁 | shéi/shuí | person-question: ai, người nào | Hỏi danh tính người được nói đến; shéi và shuí là hai cách đọc của một chữ, không tạo hai ID. |
| 276 | 怎么 | zěnme | manner-question: bằng cách nào | Câu hỏi đi đến trường muốn biết cách di chuyển theo ngữ cảnh đã nêu. |
| 276 | 怎么 | zěnme | reason-question: vì sao, tại sao | Câu không uống trà hỏi lý do từ chối theo ngữ cảnh; không gán mọi 怎么 trước 不 cho nghĩa này. |
| 277 | 怎么样 | zěnmeyàng | evaluation-question: thế nào, ra sao | Mời người nghe nhận xét trường hoặc sách; không mặc định hỏi giá, số lượng hoặc phương tiện. |

## Kiểm định và giới hạn
JSON lưu 12 referenceId/Hanzi/Pinyin và 16 glossVi/usageVi, exact 17 links tới các câu gốc, 12 locator CC-CEDICT và URL Hans. Không cấp ID runtime, không đưa nguyên mảng POS hay nghĩa nguồn vào bản xuất. Core JS kiểm exact 9 blobs, 7 field policies, 38/38 IDs, 178 tokens/87 ID, 12 rows/16 senses/17 links, pin từng locator và cặp chức năng/câu; 20/20 mutation rejects trước, thêm 2/2 trường hợp hoán đổi liên kết 块 và đổi locator; kiểm Markdown mirror và source mismatch riêng. Đối chiếu text 300 record thực cho 178 token: MATCH; 2/16 gloss trùng toàn chuỗi với nghĩa tham chiếu sau NFC/trim/whitespace/lowercase. Đây chỉ là phép so sánh toàn chuỗi, có thể do cách dịch thông dụng; không xác định sao chép, tác giả, đạo văn hay quyền sử dụng. Không xuất chuỗi nghĩa gốc, không đổi câu chỉ để tránh trùng; cần người review và hồ sơ quyền thực. Mặc định CLI sourceCheck NOT_RUN, --reference kiểm SHA-256 projection trước khi so token và báo số trùng; không đưa private source vào CI. 25 Node tests + CLI thêm CI, chưa chạy repo Node CLI local (container lỗi) hay CI mới; core JS thực tế không thay Node filesystem loader/CLI test. Không sửa các snapshot đã ghim.

Giữ 76 review record/6 gate pending, 288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier pending riêng; 0 định nghĩa số nghĩa xác minh, reverse 30/35/9, 43/43 mục 4 nhóm có mẫu draft, không đóng coverage. Đây là pilot bổ sung giải nghĩa chứ không đổi catalog hoặc thay thế nguồn, không nhập 12 mục hay 16 sense. Migration BLOCKED, candidate Dev.20.19, Blueprint/catalog/schema/learner data/deps/main/production giữ nguyên, 0đ. Không merge/deploy/import.

```sh
node --test tests/hsk1-field-provenance-pilot-test.mjs
node scripts/check-hsk1-field-provenance-pilot.mjs
node scripts/check-hsk1-field-provenance-pilot.mjs --reference /private/hsk3_all.json
```

Tiếp theo CI exact HEAD, rà lại 12 mục/16 nghĩa với phiên riêng cùng packet A/B, xử lý 2 gloss trùng theo ngữ nghĩa và quyền (không coi khác chữ là đủ quyền); nếu phù hợp, tiếp tục 10–20 ID trong 75 ID còn lại, ưu tiên mục chưa có giải nghĩa gốc. Kiểm lại public PDF từ file tải đúng link nếu có, rights/audio/device/owner vẫn pending.
