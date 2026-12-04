# HSK1 — rà soát biên tập nghĩa theo ngữ cảnh (overlay)
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi
Baseline `8758f16056c5cdedaac56c078d01822500e52e423ea75f311baa823f421a309a`. Push [#256](https://github.com/phavathag/phanvanthang/actions/runs/47331876038) và PR [#257](https://github.com/phavathag/phanvanthang/actions/runs/47331883190): test jobs completed/success, 21 gloss review tests + CLI PASS; browser in progress khi kiểm tra. Pilot blob `4ce09c1c41aa7ae864f0a20a5303032e3bf3a71606344e2e62f88147e8e89983`, 12 từ, 16 sense, 17 liên kết. Đọc lại 4 supplement, 15 dòng CC-CEDICT ở 12 headword (gồm 27435 thêm để đối chiếu 多少) từ nguồn Project; mở 12 mục 汉典, kể cả đổi www/non-www khi fetch lỗi. Nguồn: [MDBG CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), locator cụ thể ở JSON; đối chiếu nghĩa/chức năng, không sao chép đoạn định nghĩa. Không kiểm lại PDF hay raw bytes/projection hash. Đây là rà soát AI biên tập cùng phiên, không phải review A/B độc lập, không ghi nhận 32 trường A/B hay 76 record đã hoàn thành. Không thay Pinyin, token, ví dụ/MCQ hoặc dữ liệu đã ghim.

## Đề xuất sửa
| Sense ID | Từ | Trường | Trước | Đề xuất |
|---|---|---|---|---|
| 46:1 | 多 | glossVi | bao nhiêu tuổi, mức độ đến đâu | bao nhiêu, đến mức nào (hỏi mức độ) |
| 46:1 | 多 | usageVi | Đứng trước từ chỉ đặc điểm để hỏi mức độ; trong 多大 đang hỏi tuổi, không phải lượng đồ vật. | Đứng trước từ chỉ đặc điểm để hỏi mức độ; 多大 trong câu hỏi về tuổi dịch là bao nhiêu tuổi. Ngữ cảnh khác có thể hỏi kích thước. |
| 47:2 | 多少 | glossVi | có bao nhiêu | bao nhiêu (hỏi số lượng) |
| 85:1 | 几 | glossVi | mấy, bao nhiêu đơn vị | mấy, bao nhiêu |
| 85:1 | 几 | usageVi | Hỏi số lượng chưa biết; trong 几个苹果 hỏi số quả. Không đặt ngưỡng cứng dưới mười. | Hỏi số lượng chưa biết, thường dự kiến số tương đối nhỏ. Trong 几个苹果 hỏi số quả; không đặt giới hạn bắt buộc dưới mười. |
| 104:1 | 口 | glossVi | người (khi đếm thành viên một gia đình) | người (lượng từ đếm thành viên gia đình) |
| 104:1 | 口 | usageVi | Trong 五口人, 口 là lượng từ; không dịch theo nghĩa bộ phận cơ thể. Đây không phải toàn bộ nghĩa của 口. | Trong 五口人, 口 đứng sau số từ, trước 人, làm lượng từ đếm người trong gia đình. Không đồng nhất 口 với danh từ 人 hoặc dùng thay 个 trong mọi trường hợp. |
| 105:1 | 块 | usageVi | Đếm một phần vật đã chia; câu đang nói đến một miếng bánh mì. | Dùng để đếm vật dạng khối hoặc miếng; ở đây là một miếng bánh mì. Không nhất thiết mọi vật được đếm bằng 块 đều đã cắt từ một vật lớn. |
| 150:1 | 您 | glossVi | ông, bà, anh, chị hoặc quý khách tùy quan hệ | đại từ ngôi hai lịch sự (ví dụ: quý khách) |
| 150:1 | 您 | usageVi | Cách gọi người nghe với sắc thái kính trọng; ở câu phục vụ khách dịch quý khách, không gán một đại từ Việt cố định. | Cách xưng hô kính trọng với người nghe; trong câu phục vụ khách dịch là quý khách. Có thể dịch ông, bà, anh, chị tùy quan hệ, không cố định một đại từ Việt. |

## Rà soát từng nghĩa
| Sense ID | Từ | Nhận xét biên tập | Nguồn Trung–Trung (mục) |
|---|---|---|---|
| 46:1 | 多 | Tách nghĩa hỏi mức độ của 多 khỏi nghĩa hỏi tuổi của cả cụm 多大. Câu đứng riêng còn có thể hỏi kích thước; ngữ cảnh gốc xác định tuổi. | [汉典](https://zdic.net/hans/%E5%A4%9A) 基本解释 1, 7–8 |
| 46:2 | 多 | Giữ nghĩa thông dụng; 很多书 mô tả số lượng lớn. Trùng toàn chuỗi không xác minh quyền hoặc đạo văn. | [汉典](https://zdic.net/hans/%E5%A4%9A) 基本解释 1, 7–8 |
| 47:1 | 多少 | Giữ cách dịch theo tình huống hỏi giá; 多少钱 là cụm hỏi số tiền. Dạng duōshao được CC-CEDICT ghi thanh nhẹ, 汉典 hiển thị duō shǎo; không đổi Pinyin nguồn. | [汉典](https://zdic.net/hans/%E5%A4%9A%E5%B0%91) 词语解释 1, 4–5; Pinyin header |
| 47:2 | 多少 | Có là nghĩa của 有 trong câu chứ không phải thành phần nghĩa của 多少; bỏ có khỏi gloss độc lập. | [汉典](https://zdic.net/hans/%E5%A4%9A%E5%B0%91) 词语解释 1, 4–5; Pinyin header |
| 85:1 | 几 | Trong câu đếm táo, 几 hỏi số lượng dự kiến không lớn; đơn vị đếm đến từ 个. Không áp ngưỡng cứng. | [汉典](https://zdic.net/hans/%E5%87%A0) 基本解释 jǐ 1–2 |
| 104:1 | 口 | Làm rõ chức năng lượng từ, tránh nhầm với danh từ chỉ người hay nghĩa miệng; chỉ nói phạm vi câu mẫu. | [汉典](https://zdic.net/hans/%E5%8F%A3) 国语辞典 7 (量词) |
| 105:1 | 块 | Không đặt điều kiện phải cắt/chia từ vật lớn; nguồn Trung–Trung ghi phạm vi dạng khối hoặc miếng. | [汉典](https://zdic.net/hans/%E5%9D%97) 基本解释 2–3; 详细解释 量 1–2 |
| 105:2 | 块 | Giữ nghĩa tiền trong 六块钱, tương ứng 元 ở ngữ cảnh Nhân dân tệ; không gán đơn vị cho mọi hệ tiền. | [汉典](https://zdic.net/hans/%E5%9D%97) 基本解释 2–3; 详细解释 量 1–2 |
| 133:1 | 哪里 | Giữ nghĩa hỏi nơi cư trú trong câu; không suy rằng 哪里 chỉ đứng sau động từ 住. | [汉典](https://zdic.net/hans/%E5%93%AA%E9%87%8C) 词语解释 1 |
| 134:1 | 哪儿 | Giữ nǎr theo định nghĩa mục từ và CC-CEDICT; tiêu đề 汉典 hiển thị nǎ ér nhưng phần giải thích ghi nǎr. Không tách âm 儿 thành âm tiết độc lập trong mẫu này. | [汉典](https://www.zdic.net/hans/%E5%93%AA%E5%84%BF) 词语解释 nǎr (header nǎ ér) |
| 139:1 | 那里 | Giữ nàlǐ theo nguồn và 汉典; CC-CEDICT ghi thanh nhẹ ở li. Không chấm phát âm hoặc tự chọn biến thể audio. | [汉典](https://zdic.net/hans/%E9%82%A3%E9%87%8C) 词语解释 1–3; Pinyin header |
| 150:1 | 您 | Nêu ngôi thứ hai và sắc thái kính trọng trước ví dụ dịch; danh sách đại từ Việt không phải các nghĩa từ điển cố định. | [汉典](https://zdic.net/hans/%E6%82%A8) 基本解释 1; 详细解释 代 |
| 181:1 | 谁 | Giữ ai/người nào; hai cách đọc được cả hai từ điển ghi nhận; câu dùng shéi, không tạo thêm mục từ. | [汉典](https://zdic.net/hans/%E8%B0%81) 详细解释 shéi/shuí, 代 2 |
| 276:1 | 怎么 | Câu hỏi cách đi theo ngữ cảnh phương tiện; khi tách ngữ cảnh, cách hỏi này cũng có thể có sắc thái hỏi lý do. Không suy từ vị trí cú pháp duy nhất. | [汉典](https://zdic.net/hans/%E6%80%8E%E4%B9%88) 词语解释 1–2 |
| 276:2 | 怎么 | Giữ nghĩa hỏi lý do không uống trà; sắc thái ngạc nhiên có thể có. Không áp quy tắc mọi 怎么 trước 不 đều là câu hỏi nguyên nhân. | [汉典](https://zdic.net/hans/%E6%80%8E%E4%B9%88) 词语解释 1–2 |
| 277:1 | 怎么样 | Giữ nghĩa thông dụng trong hai câu hỏi nhận xét. Không thu hẹp tất cả cách dùng 怎么样 vào vị trí cuối câu; trùng toàn chuỗi chưa xác minh quyền. | [汉典](https://zdic.net/hans/%E6%80%8E%E4%B9%88%E6%A0%B7) 词语解释 1; 国语辞典 |

## Kiểm định
[JSON overlay](HSK1_GLOSS_EDITORIAL_OVERLAY.json) có 16 nhận xét, 6 sense đề xuất sửa 10 trường glossVi/usageVi, 10 retain-draft. Hai gloss trùng (46:2/277:1) giữ nguyên; không đánh đồng chỉnh chữ với quyền. Checker ghim pilot qua loader cũ, kiểm identity/revision/before/locator/field/scope, không ghi dữ liệu, không thực thi patch. 15/15 core JS checks đã chạy trên pilot exact và mutations synthetic; Node 15 tests + CLI thêm CI, chưa chạy Node mới hoặc browser mới. Terminal ClientError. Các câu nhận xét và đề xuất là biên tập dự thảo, không phải kiểm duyệt chuyên gia, không thay đổi scope official/ordinal hoặc toàn bộ nghĩa từ. Không đóng coverage. Khi review riêng, dùng packet cũ để phản biện gốc trước rồi so overlay; không áp tự động. Giữ 76 record/6 gate pending, 288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier riêng, reverse 30/35/9, 0 định nghĩa chỉ số xác minh, 75 token ID chưa có pilot. Rights/audio/device/owner/provenance pending, migration BLOCKED. Dev.20.19, Blueprint, catalog/schema/learner data/deps/main/production giữ nguyên, 0đ. Không merge/deploy/import.

```sh
node --test tests/hsk1-gloss-editorial-overlay-test.mjs
node scripts/check-hsk1-gloss-editorial-overlay.mjs
```

## Quy trình phản biện có thể thực hiện — 2026-12-04
Baseline `1a5bcc3177095c98639445ee6c060d593ede5199ec768e7f52de99c24a079897` [#258](https://github.com/phavathag/phanvanthang/actions/runs/47333122171)/[#259](https://github.com/phavathag/phanvanthang/actions/runs/47333131159): cả hai test jobs PASS (15 tests + CLI), browser còn chạy ở lần kiểm; #256/#257 completed/success. Giữ nguyên JSON overlay và pilot; ghim Git blob overlay `72030ce85540584709b9fc50f1ba801e8a86a8f5e0102d0b0ea0dac788f3a97a`. Kiểm exact mirror hai bảng (10 patch/16 nhận xét) và thứ tự heading; lần thử đầu sai giả định dòng trống, sửa renderer; 15 regression +17 ca mới =32/32 core JS checks chạy với exact pilot, overlay, 4 supplement và Markdown; response synthetic, không phải phản biện thật. Node CI mới chưa chạy; terminal ClientError.

Đối chiếu lại sáu mục có patch: [多](https://www.zdic.net/hans/多) 基本解释 1,7–8; [多少](https://zdic.net/hans/多少) 词语解释 1,4–5; [几](https://www.zdic.net/hans/几) jǐ 基本解释 1–2; [口](https://www.zdic.net/hans/口) 详细解释 量/國語辭典 7; [您](https://www.zdic.net/hans/您) 基本解释/代. Trang 汉典 块 và 塊 không tải được lượt này, không coi đã reverify; thay bằng [國語辭典簡編本 塊](https://dict.concised.moe.edu.tw/dictView.jsp?ID=18700&la=0&powerMode=0), nghĩa lượng từ 3(1)–(2), bổ trợ cách dùng dạng khối/miếng và đơn vị tiền. Đây là đối chiếu Trung–Trung cho nghĩa, không phải nguồn xác định cấp HSK hoặc quyền phân phối. Không thay locator lịch sử đã ghim, không xác minh quyền, không đọc lại PDF/CC-CEDICT raw trong lượt này.

### A/B/C, chỉ thao tác file local
1. Dùng [gói A/B](HSK1_GLOSS_REVIEW.md) trong phiên phản biện riêng. Không mở C trước khi hoàn thành A và B. Tạo response A/B local đủ 16+16 bản ghi (kể cả verdict uncertain có bằng chứng). Checker cũ vẫn dùng schema cũ. Không có chứng cứ về thứ tự thực hiện thực tế, độc lập hoặc chất lượng bằng chứng.
2. Xuất C chỉ khi A/B đủ cấu trúc; không đưa notes/evidence A/B vào C. C có 10 trường trước/sau, ngữ cảnh câu và nguồn, cùng template. Lưu riêng phần template thành c-response.json, điền mỗi verdict retain-original / prefer-proposal / needs-rewrite / uncertain và noteVi/evidence, hoặc để pending trống. Không chọn đề xuất chỉ vì AI đề xuất. Không sửa format/revision/ID. Lưu A/B nguyên bytes vì C ghim SHA-256 file response A/B; sửa hoặc định dạng lại A/B cần tạo C mới, không dùng kết quả C cũ.
3. Kiểm kết quả C, chỉ nhận counts/ID chưa giải quyết, không in ghi chú hoặc bằng chứng. Kể cả đủ 10/10, migration BLOCKED / rights pending / NOT IMPORTED / NOT APPROVED, không áp patch. 10 field decisions tách khỏi 32 A/B và 76 supplement records. Dùng session không có draft/đáp án ở A nếu khả thi; public repo không đảm bảo blind. Không commit response hoặc output local. Nếu thiếu phản biện riêng, tiếp tục QA khác thay vì ghi trạng thái giả.

```sh
node --test tests/hsk1-gloss-editorial-overlay-test.mjs
node scripts/check-hsk1-gloss-editorial-overlay.mjs
node scripts/check-hsk1-gloss-editorial-overlay.mjs --phase-c /private/gloss-response.json > /private/gloss-c.json
node scripts/check-hsk1-gloss-editorial-overlay.mjs --check-c /private/gloss-response.json /private/c-response.json
```
