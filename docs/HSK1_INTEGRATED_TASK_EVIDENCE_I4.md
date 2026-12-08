# HSK1 — I4: Kiểm toán bằng chứng nhiệm vụ tích hợp

2026-12-08 · AUTHOR EVIDENCE AUDIT / NOT APPLIED / NOT IMPORTED / NOT APPROVED / NO SCORE. [JSON canonical](HSK1_INTEGRATED_TASK_EVIDENCE_I4.json); [I1 inventory](HSK1_SEQUENCE_INVENTORY_AUDIT.md); [sequence](HSK1_CURRICULUM_SEQUENCE.md); [residual audit](HSK1_COMMUNICATIVE_RESIDUAL_AUDIT.md).

Exact I3 `74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd`: [#948 attempt 2](https://github.com/phavathag/phanvanthang/actions/runs/48081200126/attempts/2) / [#949 attempt 1](https://github.com/phavathag/phanvanthang/actions/runs/48081212982/attempts/1) both completed success (286 test / 67 browser steps each), native backup download, Hanzi normal/PWA, PWA update and sealed artifact readback. #948 attempt 1 cancelled during WebKit system dependency fetch before application regression; history retained. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) closed as verified QA mitigation; #944/#588 retained, historical root cause not proven. I4 CI pending at commit.

## 1. Phạm vi và kết quả

38/59 explicit task tags unchanged; 21 untagged IDs have bounded anchors (19 D, 2 H: T01.3/T12.3); 62 groups/175 reference occurrences, 10/10 negative controls, 30 source pins and 16 I1 batch pins rechecked. One preflight GP05 pin transcription corrected against exact Git blob; no source edits. Overlay replay 26 records/18 changes ends 59P/0S/0G unchanged.

Đề cương Project PDF vật lý 5–8 (in 2–5), mô tả năng lực trang 1; 3 SHA-256 private sources match, không phân phối văn bản thô. 16 JSON P01–P31 đã đọc ở exact HEAD và đối chiếu I1. D = thiết kế trực tiếp từng phần; H = bằng chứng hỗ trợ nhưng chưa thấy lượt phối hợp nhiều trường trong phạm vi rà. Đây là phân loại ứng viên của phía tác giả, không thay P/S/G, không phải đạt kỹ năng. Đề cương nêu trường thông tin như ví dụ, không bắt buộc mọi lượt đủ tất cả. Audio script-only/null, không có learner evidence. Không cộng số tham chiếu thành số hoạt động duy nhất.

## 2. 21 mục thiếu explicit tag

| ID | Loại | Anchor thực tế (file sequence theo cặp P; CT theo registry) | Giới hạn và việc cần đối chiếu tiếp |
|---|---|---|---|
| T01.1 | D | P01/P02: P02 listening D01/E15, D02/E17 (tuổi/quốc tịch); CT01 hỏi tên/vai; P03 listening D01/E08 (sở thích). | Chỉ script/concept; không audio; mở rộng trường thông tin sau kiểm từ và mốc. |
| T01.2 | D | P01/P02: P02-X1–X4 tuổi 8/9, quốc tịch giả định; CT01 hỏi/đáp tên/vai; P03-X1–X4 sở thích; P15-X3/X4 khả năng nói. | Các câu hỏi có sẵn, chưa tự tạo lời trong bối cảnh mới; không dùng dữ liệu cá nhân thật. |
| T01.3 | H | CT01 dòng A/B nói tên và vai; P03-R-A/B mô tả sở thích và số con; P02 có câu tự giới thiệu từng trường. | F02 có mẫu nói tên; D01/D03 có tự luyện nói một trường. Chưa thấy lượt phối hợp nhiều trường trong phần đã rà. Đây là yêu cầu thiết kế chuyển giao, không phải điều kiện bắt buộc mọi lượt giới thiệu theo đề cương. |
| T01.4 | D | CT01 đọc thẻ tên/vai; P03-R-A/B, RC01–RC05 đọc sở thích/số con (RC05 kiểm trường không nêu); P11-R-B, RC04–RC06 đọc tuổi/thân phận; pilot S26 ghép đáp vai trò. | S26 chỉ là ghép đáp, không phải đọc danh thiếp; chưa đa dạng dạng thẻ/bố cục. |
| T02.1 | D | P11/P12 listening D01/D17, D03/E07, D11/E10–E13; CT13 cards A–P có lượt người nghe ghi 4 trường. | Ngày, giờ, nơi, hoạt động là thiết kế; không audio, phương vị, điện thoại, người cụ thể. |
| T02.2 | D | P10-X1/X2 giờ hẹn; P11-X1–X4 ngày/thứ; P12-X1–X4 buổi/giờ; CT03 hỏi ngày/thứ. | Chưa phủ các trường địa điểm/phương vị/người tham gia/số điện thoại; câu hỏi cho sẵn. |
| T02.3 | D | CT13 cards 16; introduction từ 4 trường, card A ngày/buổi/giờ/trường/hoạt động. | Lượt giới thiệu có thẻ; tháng và phạm vi nơi/hoạt động giới hạn; chưa trường người/điện thoại/phương vị. Scheduled after P30, không chuyển CT13 về sớm. |
| T02.4 | D | CT13 notices N1–N8; N1 có ngày, giờ, lời mời tới rạp; P11-R-C, RC13–RC15 ngày/thứ/nơi hẹn; S40 đoạn lịch cá nhân. | CT13 là thông báo giả lập; S40 không phải thông báo công cộng; không suy giờ chiếu/đăng ký/giá. |
| T05.1 | D | P16 listening E13/D13/D14 (hỏi/nhận xét trường); P17 listening D05/E02/D06; CT04/CT12 hỏi vị trí và mô tả nơi. | Script-only; chưa nghe thật, phạm vi nơi/thuộc tính hẹp. |
| T06.1 | D | CT01 chào, hỏi, kết thúc; F01 q1–q6 nhận diện chào/lịch sự; P18-R-D lời cảm ơn, CT08 M1/M2 tin nhắn. | CT01 là concept tương tác, F01 MCQ và CT08 đọc không đo nghe–đáp. Cần tình huống chuyển giao và audio phù hợp. |
| T06.2 | D | P16-X4/X5 xin phép, X6/X8 đề nghị; P17-X5/X6 lựa chọn; P18-X3/X4/X7/X8 giờ gọi, P18 openPractice gọi giả lập, D23/D24 và D25/D26; CT08 M1/M2 và 8 cases đáp yêu cầu. | GP05 có nhiệm vụ mô phỏng mở đầu cuộc gọi và chào/hỏi vị trí. Giờ gọi không đồng nghĩa thực hiện cuộc gọi; CT08 đọc/đáp tin nhắn, không tự là nghe. Thiếu lượt nhờ giúp/giới thiệu theo bối cảnh đa dạng. |
| T06.3 | D | P17-X1/X2 tâm trạng, X3/X4 ý muốn, X5/X6 nhu cầu chọn sách, X9–X12 hỏi lại ý muốn/tâm trạng; P17 listening E01/D09/D10. | Thiết kế thay đổi dữ kiện; chưa có audio/lời người học, không suy nguyên nhân tâm trạng. |
| T06.4 | D | CT08 M1/M2, cards A–D, cases: đọc lịch sự + vật/số lượng + hướng yêu cầu; P17-R-D RC16–RC18 lời chào/ý muốn. | P17-R-D là dòng đọc, không tự là email; CT08 tin nhắn hẹp, chưa email/mạng xã hội/bố cục mới. |
| T12.1 | D | P13 listening D02/E05, D03/E06, D22 (giờ học); P14 D11/E15, D16/E16 (môn/nơi); P15 D06/D07/D08 (loại trường); CT03B Q1–Q4. | CT03B Q4 luyện môn đã biết, không truy xuất dữ kiện mới; chưa audio và chưa đủ biến thể. |
| T12.2 | D | P13-X2/X3/X6 giờ bắt đầu/kết thúc; P14-X1 môn học; P15-X1/X2 trường; CT03B Q1–Q4 + revision4 (Q3 xác nhận, Q4 practice-known). | Thẻ hỏi có sẵn, môn CT03B cố định, không cộng Q4 thành trường thông tin kín. |
| T12.3 | H | P13 E05/E06, P14 E15/E16, P15 D07/D08; các thẻ hỏi–đáp và CT16 giới thiệu trường/giáo viên/bạn. | D02 có tự luyện nói một câu học tiếng Trung. Chưa thấy lượt phối hợp trường, môn và giờ học trong phần đã rà; CT16 chủ đích T13.3. Không suy đề cương buộc mỗi lượt đủ ba trường. |
| T12.4 | D | P13-R-C, RC13–RC17: thứ Hai/ba, giờ 8/9, tiết tiếng Trung; CT03B A–D và revision4 A–H (rowSources). | Môn cố định, không suy giờ kết thúc, phiên bản rowSources là proposal; không tự áp dụng. |
| T13.1 | D | CT07 Q1/Q2 dự định sau giờ; CT16 options/cards với lượt nghe ghi 4 trường, audio:null; P16/P17 hỏi nhận xét trường. | CT16 thiết kế nghe giới thiệu, chưa lượt nghe câu hỏi giáo viên/bạn học riêng và không audio. Không coi lượt nghe thật đã có. |
| T13.2 | D | CT07 Q1/Q2 hỏi hoạt động và giờ muốn đi, P16-X3/X7 hỏi đánh giá trường; CT16 chỉ giới thiệu. | Có hỏi–đáp một phần, chưa hỏi thông tin giáo viên/bạn cùng lớp; không tái dùng CT16 như thẻ hỏi đáp đã có. |
| T13.3 | D | CT16 16 cards chọn từ 8 options; lượt giới thiệu trường/tuổi giáo viên/số bạn/dự định, người nghe ghi 4 trường; CT07 mô hình dự định. | Cụm sau giờ có thành phần cố định, nhãn mạnh; chưa phản biện/learner/audio trong lượt này. |
| T13.4 | D | CT07 sharedSchedule, thẻ hoạt động và giờ (thẻ vai có hỗ trợ); P13-R-C RC13–RC17 thời khóa biểu; pilot S40 đọc buổi học/nghỉ. | Đọc lịch có phần trực tiếp, thẻ vai không đồng nghĩa đọc bảng học sinh mới; chưa có kiểm tra đọc bảng nhiều trường hoặc thông tin sau giờ đa dạng trong anchor đã rà. |

## 3. Mốc tích hợp (giữ plan)

| Nhóm | Initial after | Integrated after | Ưu tiên A trong 21 mục |
|---|---|---|---|
| 01 | P03 | P30 | — |
| 02 | P12 | P30 | — |
| 05 | P09 | P30 | — |
| 06 | P16 | P19 | T06.2, T06.3 |
| 12 | P13 | P23 | — |
| 13 | P13 | P30 | T13.1, T13.2 |

CT03B/CT04 after P23; CT08 after P18; CT07/CT12/CT13/CT16 after P30. Không kéo bridge về trước tiền đề. T01.3/T12.3 cần xác minh lượt giới thiệu phối hợp; T06.2/T06.3/T13.1/T13.2 giữ ưu tiên A, không tạo CT17. T02.3/CT13 chỉ là thiết kế theo thẻ; CT16 không tự tạo lượt hỏi đáp giáo viên/bạn học.

## 4. QA và giới hạn

- Reopened local preflight R2 MD/JSON; compare 21 rows with I1 missing IDs and plan. 35 sequence groups / 127 links (script session, role/model and reading source scopes); 27 other groups / 48 links (Foundation, CT, pilot, GP ID scopes). 10/10 negative controls rejected in two actual V8 batches. Two larger retrieval attempts exceeded tool call limit; results only from successful batches. Overlay replay 7 JSON, exact from/to and counts: 41/14/4 → 49/9/1 → 52/7/0 → 54/5/0 → 57/2/0 → 58/1/0 → 59/0/0.
- Exact 30 source pins and 16 I1 batch pins rechecked against tree, one transcription mismatch in old local GP05 pin corrected after reading exact task. JSON lists all pins and 62 groups, including repeated anchors; markdown table includes manually inspected anchors not counted in 175. No fresh visual PDF review in I4, no independent local browser execution; CI is regression evidence, not I4 semantic/learner verification. No original pin modified.
- 300/300 vocabulary initial content, 246/246 recognition occurrence/explicit evidence, 95/100 shared writing evidence, 66 existing structured R1 + 8 unapplied candidates per I1/I3. Five writing IDs deferred. I2 proposals remain unapplied.

Next verify exact I4 CI, then semantic/Pinyin/grammar audit in small batches (P01–P04 local author preflights exist, not committed or independent; reconcile before applying; P05–P06 next). Independent AI review, rights, audio, learner, IME/device/owner gates remain pending. No CT17/import/approve/score/migrate/merge/deploy. MASTER BLUEPRINT, Dev.20.97 and release candidate unchanged.
