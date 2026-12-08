# CT10 — Hỏi giá, còn hàng và đọc nhãn

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và phạm vi

Đọc và xem ảnh trang PDF vật lý 7 (in 4) của **新版HSK考试大纲1219.pdf**, mục IX 问答商品信息. Bốn gạch gồm nghe giới thiệu tên/giá hàng và câu hỏi về ý định mua; hỏi đáp giá/còn hàng; nói ý định mua và giới thiệu hàng đã mua; đọc thông tin tên/giá/ngày trên nhãn. [Bản đồ 59 mục](HSK1_COMMUNICATIVE_COVERAGE.md) trước ghi T09.1 P, T09.2–3 S, T09.4 G. CT10 bổ sung hỏi đáp và đọc nhãn đơn giản, không chứng minh toàn bộ nhóm IX. Chưa có câu hỏi của người bán về ý định chọn mua, giới thiệu hàng đã mua, mặc cả/thanh toán hoặc audio nghiệm thu.

Đọc lại slot 8 (你想买几本书？), 18 (giá quần áo), 28 (这本书多少钱？), R4 mua sách, CT07 dự định và CT08 đồ vật/có-không. G09 lượng từ sách và GP01 gọi đồ uống là kiến thức hỗ trợ. CT10 chuyển từ nhận diện sang hai vai hỏi dữ kiện chưa biết và đọc nhãn riêng; tái dùng kiến thức chứ không coi tất cả là mới.

## 2. Từ vựng và ngữ pháp

[JSON](HSK1_TASK_BRIDGE_08.json) ghi 19 từ tiên quyết với serial/trang PDF và dòng CC-CEDICT; chia ôn/dạy 5–10 từ mỗi buổi nếu cần.

| Từ | Pinyin mục từ | Nghĩa theo bài |
|---|---|---|
| 书 / 杯子 | shū / bēizi | sách / cốc |
| 买 / 想 | mǎi / xiǎng | mua / muốn |
| 本 / 个 | běn / gè | lượng từ sách / cốc |
| 多少 / 钱 | duōshao / qián | bao nhiêu / tiền |
| 元 | yuán | đơn vị nhân dân tệ trong bài |
| 有 / 没有 | yǒu / méiyǒu | có / không có hàng trong tình huống |
| 月 / 日 | yuè / rì | tháng / ngày |

Đối chiếu [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (CC BY-SA 4.0), [汉典 多少](https://zdic.net/hans/%E5%A4%9A%E5%B0%91) nghĩa hỏi lượng/giá, [MOE 錢](https://dict.concised.moe.edu.tw/dictView.jsp?ID=25262&la=0&powerMode=0) nghĩa tiền/chi phí. 汉典 ghi duō shǎo; mục từ trong đề cương và CEDICT nghĩa nghi vấn duōshao được giữ theo nguồn, không coi khác biệt cách ghi là lỗi phát âm. 本1 số 10 là lượng từ; 日 số 172 dùng nghĩa lượng từ ngày trong tháng cấp 1 (không suy mọi nghĩa danh từ cùng cấp). Ngữ pháp PDF386–388: 想, 多少, 本/个/元, cụm số lượng, câu hỏi đặc chỉ/có-không, 有/没有. Pinyin lexical-token giữ yī/gè; khi nói 一本 thường yì běn, 一个 thường yí ge, 一日 có biến điệu tùy cách đọc/ngữ cảnh; chưa nghiệm thu phát âm/chính tả toàn câu hoặc quyền phân phối tổng thể.

## 3. Phiếu người mua

Mỗi lượt một mẫu hàng được xác định chung, người mua biết tên nhưng chưa thấy giá/tồn kho. Cửa hàng giả định niêm yết giá của hai mẫu, kể cả hết hàng; không dùng giá thị trường thực.

| Phiếu | Ý định | Q1 giá một đơn vị | Q2 còn hàng |
|---|---|---|---|
| B1 | 我想买一本书。 | 一本书多少钱？ | 有书吗？ |
| B2 | 我想买一个杯子。 | 一个杯子多少钱？ | 有杯子吗？ |

Ý định có sẵn và xác định trước, không đánh giá chọn hàng tự phát. Q2 quy chiếu mẫu đã nói trong Q1; câu hỏi thông thường có thể hỏi chung loại hàng, ở đây quy ước một mẫu. Không yêu cầu người bán phải bán khi có hàng.

| Thẻ | Tên mẫu | Giá một đơn vị | Tồn kho |
|---|---|---|---|
| A | 书 | 五元。 | 有。 |
| B | 书 | 五元。 | 没有。 |
| C | 书 | 八元。 | 有。 |
| D | 书 | 八元。 | 没有。 |
| E | 杯子 | 五元。 | 有。 |
| F | 杯子 | 五元。 | 没有。 |
| G | 杯子 | 八元。 | 有。 |
| H | 杯子 | 八元。 | 没有。 |

Mỗi thẻ có hai dữ kiện riêng cần hỏi. Hỏi giá trước để vẫn lấy được giá niêm yết khi hết hàng. Nếu người bán tự nói cả hai, ghi tiết lộ sớm. Có đủ 8 tổ hợp trong roster; tên mẫu đã biết, giá và tồn kho vẫn có hai khả năng cho mỗi giá trị còn lại. 有/没有 có thể đáp ngắn theo ngữ cảnh; không ép nguyên văn. Không có tiền hoặc vật được chuyển giao; 想买 không khẳng định đã mua.

## 4. Nhãn riêng

Ba dòng mỗi nhãn theo thứ tự tên, giá một đơn vị, ngày cập nhật nhãn giả định. Dùng chữ số Ả Rập như nhãn đơn giản; không buộc từ 价格/日期 để dán nhãn. Cung cấp ý nghĩa loại ngày bằng tiếng Việt, không suy ra chỉ từ ngày tháng.

| Nhãn | Tên | Giá | Ngày |
|---|---|---|---|
| L1 | 书 | 5元 | 5月1日 |
| L2 | 书 | 5元 | 5月2日 |
| L3 | 书 | 8元 | 5月1日 |
| L4 | 书 | 8元 | 5月2日 |
| L5 | 杯子 | 5元 | 5月1日 |
| L6 | 杯子 | 5元 | 5月2日 |
| L7 | 杯子 | 8元 | 5月1日 |
| L8 | 杯子 | 8元 | 5月2日 |

Chọn nhãn riêng, không ghép L1 với A theo thứ tự. Nhãn không chứa thông tin tồn kho. Đọc tên, giá/đơn vị, tháng/ngày; không đổi sang VND, không mặc định năm hiện tại, ngày sản xuất hoặc hạn dùng. Tháng 5 và trật tự dòng cố định, nên không đo độc lập nhận diện tháng/kiểu bố cục. Hai không gian tổ hợp 2×2×2 chỉ là tính chất bộ thẻ, không phải phân phối thực tế.

## 5. Trình tự luyện

1. Ôn từ/âm/cấu trúc. Người tổ chức chọn kín một thẻ, giao phiếu B1/B2 đúng mẫu cho khách, chỉ người bán giữ thẻ. Không phát bảng toàn bộ.
2. Khách nói ý định rồi Q1/Q2; người bán nêu dữ kiện đang hỏi. Khách ghi giá, đơn vị, còn hàng/không và nguồn nghe được/suy ra/chưa rõ trước đối chiếu; ghi trợ giúp và tiếp xúc trước.
3. Chọn riêng nhãn chữ Hán/chữ số, ưu tiên tên/giá khác lượt nói nếu có thể; ghi tên, giá/đơn vị và tháng/ngày trước nghĩa. Không cho người đọc xem tất cả nhãn, ghi đã biết trước. Nội dung quen có thể ảnh hưởng kết quả.
4. Đối chiếu và đổi vai, giữ bản ghi ban đầu. Luyện nói/viết lại ý định hoặc giá là hỗ trợ học, không suy HSK1 có phần viết thi. Không chấm điểm, không ghi thông tin cá nhân, không kết luận nghe/nói/đọc độc lập hoặc tự phát.

## 6. Phản biện và kiểm thử

```sh
node scripts/check-hsk1-task-bridge-08.mjs --self-test
node scripts/check-hsk1-task-bridge-08.mjs --report
node scripts/check-hsk1-task-bridge-08.mjs --packet
```

Chỉ gửi riêng HSK1_CT10_neutral_review.json sang phiên AI khác. Không gửi tài liệu này, source hoặc kết luận tác giả. Gói gồm 6 câu người mua, 24 dòng thẻ, 8 nhãn với 24 trường; yêu cầu 16 hồi đáp/căn cứ, diễn giải/nhận xét và kiểm thiết kế, khai báo tiếp xúc trước. Dòng thẻ cũng là mẫu đáp ngắn; không gọi đây là bài thử mù tự tạo câu. Chưa nhận phản biện, chưa xuất phiếu tách vai.

CT10 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Reopened actual Project 新版HSK考试大纲1219.pdf SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, extracted and visually inspected physical page 7 (printed 4), IX 问答商品信息 four bullets. Extracted PDF80–87, matched 19 HSK1 serial/headword/Pinyin rows, visually inspected ambiguous rows on 80/81/85/86; 本1 quantity classifier and 日172 level 1 classifier sense, not all senses. Actual Python 19/19 CC-CEDICT simplified headword/reading/line locator matches, dictionary hash 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Grammar PDF386–388: 想, 多少, 本/个/元, 数量短语, 特指/是非问句, 有/没有; 汉典 多少 confirms interrogative quantity/amount/price, MOE 錢 confirms money/cost sense; Pinyin duōshao from syllabus/CC-CEDICT interrogative reading (汉典 duō shǎo also recorded), no universal pronunciation or orthography claim. Lexical-token Pinyin yī/gè, note yì běn and yí ge common spoken readings. Reopened nine pinned related files: historical audit, guided G09, GP01, listening slots 8/18, reading slot28, reading R4 purchase context, CT07/CT08. Reuses familiar words, classifiers and possession in new price/stock task; no full-corpus duplicate/rights guarantee. Two buyer sheets with fixed product/intention and two questions each; one known model book/cup per fictional round. Price per unit 5 or 8 yuan, stock present/absent independent in 8 seller cards (2×2×2); two retrieval questions, 16 response cases, 24 card fields. Price still quoted when item unavailable as posted price by task convention; no actual purchase, obligation or real price. Eight separate labels 2×2×2 item × price × date, 24 display fields, Arabic numerals plus 元/月/日; 5月1日 or 5月2日, month fixed, no year. Three-line order and update-date meaning supplied in Vietnamese context, not inference of manufacturing/expiry date; no stock on label. Label reading separate, not linked to seller card by array order, choose privately; record name/price/unit/month/day before gloss and exposure. No independent month or layout discrimination, no unfamiliar-reading proof, no spontaneous buying intention (provided prompt), no seller question about buyer intention, no purchased-goods introduction or actual payment. Targets T09.1–4 in part, notably T09.4 previously G; historical 41P/14S/4G snapshot kept unchanged, no auto-relabel. V8 checker core actual draft: 14/14 source line reconstructions, 44 lexical token occurrences, 24 card and 24 label projections, 16 model refs, both 8/8 factorial rosters, 23 invalid mutation/CLI controls rejected, deterministic metadata isolation PASS. Draft blob f506f791813684b266e78f068fed0caa466a47bb6688b33a82bc4587f1876765, checker blob 0faec3f64c18f28bff6e5d8d932086e45997e4981c3558a262abfc4c4b64b277. Neutral packet HSK1_CT10_neutral_review.json 5793 bytes SHA-256 f39c5f045b6b42cf93096a2364120e84887deb4c7cc019cece8ee8dc06717339, locally independently reconstructed Python and exact Git blob ca2ecb90f3b1b1a62192c0eed94f8f3f3b03ee350416991b3ad462f8d1273769 matched, JSON readback PASS, delivered separately, not in branch. Packet contains Chinese prompts, card lines, labels and task rules; no source metadata/Pinyin/gloss/model mapping, but seller lines equal short model replies; review is semantic/contextual not blind production. No actual CT10 review, role kit, local full Node CLI/browser, audio/learner/device/IME/native accessibility/rights acceptance. Preserve Dev.20.97, MASTER BLUEPRINT, prior audit/CT/kit pins, FSRS/deps/schema/learner data/main/production; no approval/import/score/migration/merge/deploy, no new paid service.

Exact 1b1c66a9256a758dc840e8d694a41e336fda4c1bc646f67115f208f942e6c98b [#836](https://github.com/phavathag/phanvanthang/actions/runs/47955151511)/[#837](https://github.com/phavathag/phanvanthang/actions/runs/47955162864) 4/4 jobs completed/success incl CT09 checker and packet, accessibility, learning, PWA and sealed artifact. Exact parent c6f269bae9d51d9b2e13b7ddda5914890b376c4a89d142ce40025222c20c2cc8 [#838](https://github.com/phavathag/phanvanthang/actions/runs/47956093077)/[#839](https://github.com/phavathag/phanvanthang/actions/runs/47956101437): tests 147106311916/147106340372 completed/success including CT09 checker, exporter, exact packet/ZIP; browser 147106311595/147106339989 in progress at observation. 2/4 whole jobs PASS; new exact CI pending.

Next: verify exact new CI; receive actual separate CT10 textual review if provided, including exposure declaration and label field/price-stock contextual interpretation. If helpful, export split role and labels after adjudication. Then CT11 VIII transport information, reopen source and related pilots before adding text. Preserve actual learner/audio/device/rights and owner gates; consider bounded coverage delta without rewriting baseline.
