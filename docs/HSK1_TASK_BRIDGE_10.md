# CT12 — Đọc biển chỉ dẫn, hỏi và xác nhận vị trí, giới thiệu nơi chốn

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và phạm vi

Đã mở lại và xem ảnh PDF vật lý 6–7 (trang in 3–4) của 新版HSK考试大纲1219.pdf. Nhóm V 问答环境信息: T05.3 giới thiệu nơi chốn, đặc điểm và sở thích; T05.4 đọc tên và phương vị trên biển thường gặp. Nhóm VIII 问答出行信息: T08.4 giao tiếp đơn giản khi hỏi đường, hỏi hoặc xác nhận địa điểm/vị trí. CT12 nhắm một phần ba gạch: nói vị trí/kích thước, đọc bảng thông tin giả lập, hỏi/xác nhận vị trí. Không đòi chỉ đường nhiều bước hoặc suy đã bao phủ mọi sở thích/mọi biển. Mô tả năng lực HSK1: giao tiếp đơn giản trong sinh hoạt.

[Baseline 59 mục](HSK1_COMMUNICATIVE_COVERAGE.md) và [bổ sung CT08–11](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.md) giữ nguyên. T05.3 S, T05.4 G, T08.4 S trong overlay trước; chưa đổi mức ở lần soạn. Đọc lại CT04 [gốc](HSK1_TASK_BRIDGE_02.json)/[R4](HSK1_TASK_BRIDGE_02_REVISION4.md), CT11 và grammar production. CT04 đã hỏi vị trí gần/xa và kích thước; CT12 thêm mốc địa điểm chung và đối lập trước/sau, xác nhận đúng/sai và biển đọc riêng, không tính lại kiến thức cũ thành từ mới.

## 2. Từ và ngữ pháp

[JSON nguồn](HSK1_TASK_BRIDGE_10.json) ghi 17 mục từ cấp 1 với số mục chính thức, trang PDF, Pinyin, dòng/cách đọc CC-CEDICT; hai dạng kết hợp ghi riêng. Chia ôn/dạy 5–10 mục/buổi theo nhu cầu, không mặc định tất cả mới. Đề cương PDF386–387 ghi 前/后, hậu tố —边, cụm phương vị, 哪儿, 在, 很, 不, 吗 và các câu hỏi đặc chỉ/có-không.

| Mục | Pinyin | Cách dùng |
|---|---|---|
| 请问 | qǐngwèn | Xin hỏi, mở lời lịch sự |
| 前 / 后 | qián / hòu | Thành tố chỉ phía trước / sau |
| 边 | biān | Mục từ chính thức; hậu tố phương vị có cách đọc nhẹ bian |
| 前边 / 后边 | qiánbian / hòubian | Dạng kết hợp ngữ pháp, không có số mục riêng trong roster bài |
| 在 + mốc + phương vị | zài + ... | Nằm ở phía nào so với mốc |
| 很 + 大/小 | hěn + dà/xiǎo | Mô tả lớn/nhỏ; 很 không luôn nhấn mạnh rất |

Đối chiếu [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (CC BY-SA 4.0), [汉典 请问](https://zdic.net/hans/%E8%AF%B7%E9%97%AE), [前](https://zdic.net/hans/%E5%89%8D), [后边](https://zdic.net/hans/%E5%90%8E%E8%BE%B9), [前邊](https://zdic.net/hant/%E5%89%8D%E9%82%8A). Các nghĩa không gian và mở lời lịch sự được hỗ trợ; khác biệt ghi thanh của 边 giữa các nguồn không tự coi là lỗi. Chọn qiánbian/hòubian theo CC-CEDICT, biān giữ cách ghi mục từ đề cương. 不对 có cách ghi mục từ bù duì, khi nói thường bú duì; chưa kiểm âm thanh, toàn câu hoặc chính tả Pinyin độc lập. Dấu phẩy trong token là dấu câu, không phải từ vựng. Không suy mọi từ chỉ hướng hoặc tất cả nghĩa của 对、在、前、后 cùng cấp.

## 3. Hỏi vị trí và xác nhận

Bối cảnh khu vực giả định, trường học có mặt trước/mặt sau thống nhất; không quy chiếu hướng nhìn người hỏi. Hai nơi đích: 超市、电影院. Mỗi nơi có ba câu hỏi để chọn theo lượt: hỏi mở, xác nhận dự đoán trước, xác nhận dự đoán sau. Người tổ chức đưa đúng phiếu câu hỏi cho người hỏi, một thẻ tương ứng về nơi đích cho người đáp. Không hỏi cả ba như dữ kiện độc lập; nếu dùng cùng thẻ nhiều lần ghi đã biết trước. Một dự đoán sai cần sửa vị trí, không chỉ nói không. Chấp nhận câu ngắn/câu đầy đủ tương đương. Không dùng đường thật.

8 thẻ = 2 nơi × 2 vị trí × 2 kích thước. 24 mẫu đối chiếu là 8 hỏi mở, 8 xác nhận đúng, 8 sửa dự đoán sai, không phải 24 câu thi. Kích thước không được hỏi trong lượt hỏi vị trí; để phục vụ lượt giới thiệu riêng. Người hỏi ghi vị trí, mốc, đúng/sai nếu có, nguồn nghe/suy ra/chưa rõ, gợi ý và tiết lộ sớm trước đối chiếu.

## 4. Giới thiệu nơi chốn riêng

Người đáp dùng thẻ để giới thiệu nơi, vị trí theo mốc và kích thước; 8 mẫu trong JSON. Thẻ cho sẵn dữ kiện, không có sở thích thật. Ghi lời nói thực tế, hỗ trợ, tiếp xúc trước; không gọi là nói tự phát, không đo nghe/đọc độc lập. Không buộc người học nói trùng mẫu. Cho phép đổi vai và dừng.

## 5. Đọc biển giả lập riêng

Hai dòng: dòng 1 là nơi đích; dòng 2 là mốc và phương vị của nơi đó. Hai nơi đích 医院、书店; hai mốc 学校、电影院; hai hướng 前边、后边. 8 biển, 24 trường nghĩa, 16 dòng chữ. Không ghép mã thẻ với biển; che mã và tên tệp khi phát, chọn riêng một biển, ghi nơi đích/mốc/phương vị trước khi xem nghĩa. Đánh dấu đọc được/suy ra/chưa rõ, dấu hiệu bố cục và tiếp xúc trước. Hai dòng theo quy ước giả lập, không xác nhận chuẩn biển công cộng thực tế; chưa có mũi tên, hình thức đa dạng, khoảng cách, trái/phải, lộ trình hoặc địa chỉ thật. Chưa xuất bộ phiếu tách vai và chưa có thử nghiệm người học.

## 6. Kiểm thử và phản biện

```sh
node scripts/check-hsk1-task-bridge-10.mjs --self-test
node scripts/check-hsk1-task-bridge-10.mjs --report
node scripts/check-hsk1-task-bridge-10.mjs --packet
```

Gói riêng HSK1_CT12_neutral_review.json: 5002 bytes, SHA-256 `e2088a9ff760584cce5b65b3676392e0e38abdf7487befaff4181eed05f2dec4`. Chỉ gửi gói riêng sang phiên AI mới ngoài Project HSK; không gửi source, checker, tài liệu này hoặc mẫu. Yêu cầu khai báo tiếp xúc trước; không xác thực độc lập chỉ vì mở phiên mới. Lưu nguyên phản hồi UTF-8 riêng ngoài repo, chưa có phản hồi. Gói chứa ngữ cảnh, câu hỏi và dữ kiện giúp người phản biện tự tạo đáp; không gọi là thử mù khả năng nói. Không chấm điểm.

## 7. Bằng chứng thực hiện và giới hạn

CT12 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project SHA-256 rechecked: syllabus d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, ability 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427, CC-CEDICT 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Physical PDF6–7 (printed 3–4) visually inspected: group V T05.3/4 and group VIII T08.4; asking/confirming location, not requiring multi-step routing. PDF80–87 extracted, 17 official headword/serial/Pinyin locators read; PDF83/84 visually checked, grammar PDF386–387 (386 visually checked): 前/后, suffix —边, 方位短语, 哪儿, 在, 吗, 不, 很, specific and yes/no questions, verbal/adjectival predicates. Derived 前边/后边 are grammar-supported combinations, no invented official word serial or claim all locative words HSK1. Python 20/20 exact CC-CEDICT simplified headword/reading/line checks (17 entries, 2 compounds, 1 separate suffix reading). 汉典 请问, 前, 后边 and 前邊 support polite asking and spatial senses, accessed 2026-12-08; dictionary variation biān versus neutral bian, choose CC-CEDICT neutral-tone compounds, preserve official biān for 边 and lexical bù duì vs spoken bú duì; Pinyin token reconstruction not phonetic QA. Six actual related JSON blob pins match at parent: historical baseline, CT08–11 delta, CT04 original/R4, CT11 and grammar production. CT04 asks deictic here/there and size, CT12 relative front/back anchored to school's agreed front/back, not observer direction, new alternate open or confirmation in fictional wayfinding context; no real route. 2 places × 2 relative directions × 2 sizes, 8 cards, 6 prompt variants (2 open/4 confirm), 24 reply cases (8 open, 8 affirmative, 8 negative with correction), 8 separate intro models of place/location/size, no forced verbatim or spontaneous speech; size not queried in location round, intro may use earlier exposure. Alternate questions on same card not 3 independent unknown facts. Separate 8 mock two-line signs, target hospital/bookstore × anchor school/cinema × front/back, 24 fields in 16 lines; explicit two-line convention, no arrows, real sign validation, route/left-right/distance or addresses; fixed layout/cues/exposure recorded. 17 official entries + 2 derived forms, 16 distinct used lexical tokens, 78 source lines, 232 lexical occurrences (comma tokens excluded). Source f6e738bda3aab3c37d1c2095b0012c48c1df408922ba2b6a6aa91fd3bb24b19e, checker 4db10747f9f60acd49ae09f0157405054dfb035c93c5e5745a6269c0371492c4; actual V8 core 78 line projections, 24 reply cases, 8 intros, 8 signs and 26 negative data mutations rejected before clarifying one reviewer-instruction string (size varies, not queried; no Chinese/source changes). Full Node filesystem CLI and remote source bytes not run locally (git DNS failure); connector pins checked separately, CI adds self-test and packet SHA. Local independently reconstructed neutral packet HSK1_CT12_neutral_review.json 5002 bytes SHA-256 e2088a9ff760584cce5b65b3676392e0e38abdf7487befaff4181eed05f2dec4, readback PASS, final exact Node output hash pending CI; no author models/Pinyin/glosses/metadata, 6 questions/24 card lines/16 sign lines. Packet not committed. CT12 targets T05.3/T05.4/T08.4 partial design, no baseline/delta relabel this turn, no approval or HSK completeness. No actual review, learner/audio/pronunciation/device/IME/native accessibility/rights/owner acceptance. Exact prior b17b091c72df168f3d423cf2e5aba4cd19214b464792cb4dd847d067ff194c09 [#846](https://github.com/phavathag/phanvanthang/actions/runs/47961238948)/[#847](https://github.com/phavathag/phanvanthang/actions/runs/47961246761) 4/4 whole jobs completed/success including CT11 kit and PWA/readback. Exact parent 88a1eb5973e68c42b5d8b8dc960c8498d1e273573853d12d26044946c7a49aef [#848](https://github.com/phavathag/phanvanthang/actions/runs/47962019485)/[#849](https://github.com/phavathag/phanvanthang/actions/runs/47962028509): tests 147126539999/147126570067 completed/success incl coverage delta CLI; browser jobs 147126540700/147126570859 in progress, accessibility/learning PASS, PWA update/readback pending at observation. New exact CI pending. Next verify exact CI, obtain actual CT12 separate-session text review with exposure declaration, adjudicate and consider role-isolated field kit; preserve prior 49P/9S/1G overlay, no repeated unchanged reviews. MASTER BLUEPRINT, Dev.20.97, schema/IDs/learner data/FSRS/deps/main/production unchanged; no import/approval/scoring/migration/merge/deploy, 0 VND added.
