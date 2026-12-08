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


## 7. Tiếp nhận phản biện và bộ thực hành CT10

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Actual user-pasted CT10 report in chat; no raw report attachment/byte hash or authenticated transcript. Reviewer declares using supplied JSON only, no author materials, prior reviews, external sources or repo; separate session and independence not authenticated. Exact uploaded neutral packet 5793 bytes SHA-256 f39c5f045b6b42cf93096a2364120e84887deb4c7cc019cece8ee8dc06717339 verified. Local Python reconstructed source JSON 15339 bytes from exact connector values and packet, Git SHA-256 f506f791813684b266e78f068fed0caa466a47bb6688b33a82bc4587f1876765 matched after correcting a local reconstruction omission of 吗 (no source change). Exact 6 buyer prompts, 24 card rows and 24 label fields project to original packet. Manual structured transcription of actual report, not raw report parser: 6/6 buyer interpretations/reviews, 24/24 card interpretations, 16/16 compatible replies and bases (zero exact, all 16 expanded), 8/8 labels/24 fields, one design review. Private receipt HSK1_CT10_receipt_received.json 11780 bytes SHA-256 45c199290d8b75352db4e4a89a80fde2f00f171904a1f18435485d892e6492b7 JSON readback PASS; digest identifies receipt, not report. Author-side semantic/contextual review, not learner scoring or expert validation. Raw message/receipt not committed, user storage unverified.

| Nhận xét thực nhận | Xử lý |
|---|---|
| Sáu câu người mua tự nhiên trong ngữ cảnh; 16 hồi đáp mở rộng phù hợp | Giữ mẫu gốc và câu hỏi; chấp nhận câu ngắn hoặc câu mở rộng tương đương, không chấm khớp chữ. Tên mẫu cụ thể do ngữ cảnh, không phải nghĩa bắt buộc của câu hỏi. |
| Giá niêm yết khác tồn kho; 有/没有 không nêu số lượng hay trạng thái trước đây | Giải thích dữ kiện riêng, giá vẫn báo được khi không có hàng, không suy giao dịch đã hoàn tất. |
| Ngày tháng đọc trực tiếp khác loại ngày do tình huống cung cấp | Nhãn giữ đúng ba dòng, không thêm năm, tình trạng hàng, ngày sản xuất/hạn dùng. Che mã/tên tệp khi đưa người đọc. |
| Hai roster đầy đủ nhưng lựa chọn nhãn có thể phụ thuộc lượt nghe | Chọn riêng, không ghép mã theo thứ tự. Ghi cách chọn và thứ tự; nếu ưu tiên khác tên/giá, không khẳng định độc lập xác suất. |
| Có thể dựa vào chữ số, vị trí, tên đã biết hoặc mẫu câu | Ghi riêng nguồn nghe/đọc/suy ra/chưa rõ, tiếp xúc trước, gợi ý và tiết lộ sớm. Không kết luận hiểu toàn bộ chữ Hán, tự tạo câu hoặc thực hiện giao dịch thật. |

### Bộ thực hành ngoại tuyến

Chỉ người tổ chức giữ ZIP. Phát đúng phiếu khách và thẻ người bán theo mẫu; không cho khách xem giá/tồn kho. Phát một nhãn ba dòng riêng, giấu mã/tên tệp, cung cấp quy ước ngày bằng tiếng Việt. Phiếu nghe và đọc trống tách riêng, giữ ghi nhận trước đối chiếu. Gợi ý gồm chữ Hán, Pinyin, nghĩa (đọc giá/ngày bằng chữ Hán theo nguồn). Mẫu sau lượt thử. Hai danh sách theo dõi dành người tổ chức, không thu tên, không chấm điểm, không ép đủ lượt. Không có thử nghiệm thực tế. Phiếu mới do AI biên tập theo phản biện, chưa được kiểm duyệt riêng. Không cần lặp phản biện nguyên văn không đổi.

Tái tạo từ checkout tin cậy:

```sh
python3 -I -B -S scripts/export-hsk1-ct10-field-kit.py --self-test
python3 -I -B -S scripts/export-hsk1-ct10-field-kit.py --zip > /tmp/PVT-HSK1-CT10-practice-field-kit.zip
```

Preserve source/checker/neutral bytes and 6 prompts, 8 cards/16 short models, 8 labels. Accept expanded replies (e.g. 一本书五元。/有书。) or short equivalents; no forced verbatim, no mandatory new Chinese lines. 有/没有 do not encode number of units or prior stock; specific item by shared context; price and availability distinct, no actual transaction or obligation. Label date type provided by scenario, no year/stock/production/expiry inferred; fixed month and layout, digit/position cues and prior exposure may explain correct facts without full character recognition. Keep separate card and label selection; prioritizing different item/price is not probabilistically independent. Read labels as exact three-line text, hide filename/code; guide specifies context; hints separate; no visual layout diversity or real-label validation. Blank listening record separates provided product, price, unit and availability with heard/inferred/unclear, support and early disclosure. Blank reading record name/price/unit/month/day with read/inferred/unclear and cue/previous exposure/support; preserve entries before comparison. Separate organizer-only attempted/stopped tracker for eight cards and eight labels, note selection/order/exposure; no forced completion or observed learner evidence. New read-only exporter scripts/export-hsk1-ct10-field-kit.py exact Git blob daaabf541b55df8d4a0a360bf9242098670c04e17b6e3929a1dc966fe5b2305c matches local tested Python bytes; isolated CLI --self-test/--zip: 45/45 generated sheet text readback/projections (includes one seller role isolation, explicit buyer/label isolation; structural checks, not semantic review), 12 invalid mutations rejected, 50 ZIP entries CRC/readback, 49 manifest hashes, deterministic repeat. PVT-HSK1-CT10-practice-field-kit.zip 18618 bytes SHA-256 92ac6aedeb2f62974f6aeb2e4a8d862f2e2b868fd1471cb783b10bce0496c549 delivered via chat; 3 role sheets,8 seller cards,8 bare three-line labels,18 hints,8 dialogue models,guide,3 blank records,manifest. CI adds exporter self-test and exact ZIP hash. New protocol not separately reviewed or tested with learners. No new vocabulary/full source audit, actual audio/pronunciation/learner/device/IME/native accessibility/rights acceptance. CT10 unchanged-text review cycle closed, draft not approved/imported; not full group IX. Preserve historical 59-objective baseline, prior CT pins, Dev.20.97, MASTER BLUEPRINT, learner data/schema/FSRS/deps/main/production. No import/approval/score/migration/merge/deploy or added paid service.

Exact previous c6f269bae9d51d9b2e13b7ddda5914890b376c4a89d142ce40025222c20c2cc8 [#838](https://github.com/phavathag/phanvanthang/actions/runs/47956093077)/[#839](https://github.com/phavathag/phanvanthang/actions/runs/47956101437) 4/4 whole jobs completed/success incl CT09 field kit and all browser/PWA/readback. Exact parent 245104230954010a90f472dd5be0557885ca0077e3395f793a3e41ab2f4c6e46 [#840](https://github.com/phavathag/phanvanthang/actions/runs/47957031171)/[#841](https://github.com/phavathag/phanvanthang/actions/runs/47957037551): tests 147109490619/147109509922 completed/success incl CT10 checker and packet hash; browsers 147109490022/147109510278 in progress at observation, both accessibility/learning completed/success, PWA/readback pending. 2/4 whole jobs PASS; new exact CI pending.

Next: verify exact new CI; proceed CT11 group VIII transport/trip information, reopen official bullet and relevant materials before writing. Do not repeat unchanged CT10 review. Consider bounded coverage delta after CT11, preserve original baseline and pins. Actual learner/audio/device/rights and owner gates remain unresolved.
