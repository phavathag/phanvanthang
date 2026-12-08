# HSK1 — Bản đồ mục tiêu giao tiếp hợp nhất

2026-12-08 · EDITORIAL AUDIT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## Phạm vi nguồn

Đã đọc lại trực tiếp hai PDF Project, kiểm SHA-256, xem ảnh render: 新版HSK考试大纲1219.pdf (PDF vật lý 5–8, trang in 2–5; d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad) và HSK3.0考试能力描述.pdf (trang 1; 2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427). Mục tiêu cấp 1 là giao tiếp đơn giản trong tình huống sinh hoạt. Python trích xuất 15 tiêu đề và 59 gạch (4/4/4/4/4/4/4/5/4/3/4/4/4/4/3), đối chiếu trực quan. Một gạch có thể gồm nhiều hành vi. Không công bố PDF/ảnh, không xác nhận bản public mới nhất.

[JSON](HSK1_COMMUNICATIVE_COVERAGE.json) có 20 source pins tại commit 5e6adb42d2310af00c029f3c935c6b1e21dae7387303c5943482800936d7dbc6, registry và 59 chỉ mục T01.1–T15.3 (biên tập, không phải learner IDs, số câu thi, trọng số hoặc rubric). Phạm vi: Foundation 6 bài, 4 draft nhập môn, 7 pilot gốc, CT01–03 concept, CT03B/CT04 R4 và CT05–07, 9 grammar production và 10 guided grammar items. Không đọc hết mọi grammar supplement, composed overlay, toàn bộ repo hoặc production. Không đánh giá ngữ nghĩa toàn bộ bài, hình/audio. Các CT đã nhận phản biện văn bản: [R4](HSK1_TASK_BRIDGE_02_REVISION4.md), [CT05](HSK1_TASK_BRIDGE_03.md), [CT06](HSK1_TASK_BRIDGE_04.md), [CT07](HSK1_TASK_BRIDGE_05.md); không xác thực độc lập phiên hay phê duyệt.

**P**: có thao tác trực tiếp cho ít nhất một phần gạch, gồm kịch bản nghe/draft/tự luyện/role-play. **S**: chỉ hỗ trợ, ngữ cảnh hoặc chưa có thao tác đích. **G**: chưa tìm thấy bằng chứng trong tập này; không khẳng định thiếu ở mọi tệp. Với giới thiệu riêng, câu đáp lẻ thường là S nếu không có nhiệm vụ tự nói. P cho nghe không phải audio nghiệm thu; P cho đọc có thể chỉ nhận diện một dòng. Đây là phân loại biên soạn AI, không đo năng lực, không % hoàn thành. Tham chiếu chéo không cộng thêm bài.

## Hiện trạng các lớp

- DEV main.tsx import catalog Foundation: 6 bài, 36 mục từ, 36 câu đánh giá, 1 practiceSentences ở F02. Không coi 36 mục đã duyệt. Main/production không chạy kiểm trực tiếp lần này.
- 4 bài draft, 24 mục từ; CT01–03 chưa có phản biện riêng trong hồ sơ này. 20 slot nghe +20 đọc, 7 demo tách riêng; giữ [map gốc](HSK1_PILOT_TASK_MAP.md) 19 focus/21 support, 0 audio nghiệm thu theo [readiness](HSK1_READINESS_AUDIT.md).
- R4 CT03B/04 16 thẻ/64 mẫu; CT05 4/8; CT06 6/12; CT07 4/8; tổng 5 hoạt động/30 thẻ/92 trường hợp. Không cộng R3 với R4, không cộng vào 40 slot hoặc runtime. Chưa có lượt thử người học. 9 grammar production (5 nói, 4 viết) và 10 guided grammar là draft.
- Từ vựng: [visual review trước](HSK1_VOCAB_FULL_VISUAL_REVIEW.md) ghi 300 hàng public, 299 Pinyin khớp, 1 khác; 6 ô POS trống, 3 POS khác; snapshot text lịch sử có xung đột số ID. Không kiểm lại 300 hàng lần này, không sửa ID/migrate, không lấy 36/300 làm mức đạt.
- Ngữ pháp: [scope](HSK1_GRAMMAR_SCOPE.md), [reverse](HSK1_GRAMMAR_REVERSE.md), [partial audit](HSK1_GRAMMAR_PARTIAL_AUDIT.md), [sense index](HSK1_GRAMMAR_SENSE_INDEX_AUDIT.md). 74 đơn vị biên tập lịch sử (30 direct/35 partial/9 gap trước các lô bổ sung), không phải 74 điểm chính thức hoặc số thiếu hiện tại. Còn kiểm chỉ số nghĩa, chức năng và Pinyin/ngữ dụng; chưa rà toàn bộ lần này.
- Viết/gõ là hỗ trợ học, không suy thi HSK1 có phần viết. Ghép từ/MCQ không chứng minh nói/nghe. Audio, phát âm, quyền, thiết bị/IME/native AT, chủ dự án vẫn chưa đủ gate.

## 15 nhóm và 59 gạch

| Nhóm | PDF | Gạch | Entry cũ | Pilot F/S | P | S | G |
|---|---|---:|---|---:|---:|---:|---:|
| 1. Thông tin cá nhân | 5 | 4 | F | 1/0 | 4 | 0 | 0 |
| 2. Thông tin sự kiện | 5 | 4 | D | 1/3 | 2 | 2 | 0 |
| 3. Thông tin đồ vật | 5 | 4 | D | 2/11 | 4 | 0 | 0 |
| 4. Thời tiết | 5–6 | 4 | N | 1/1 | 2 | 2 | 0 |
| 5. Thông tin môi trường/nơi chốn | 6 | 4 | S | 0/0 | 2 | 1 | 1 |
| 6. Giao tiếp lời nói hằng ngày | 6 | 4 | F | 0/1 | 3 | 0 | 1 |
| 7. Sở thích ăn uống | 6 | 4 | N | 2/2 | 3 | 1 | 0 |
| 8. Thông tin đi lại | 6–7 | 5 | N | 5/0 | 2 | 2 | 1 |
| 9. Thông tin hàng hóa | 7 | 4 | N | 3/2 | 1 | 2 | 1 |
| 10. Báo bị bệnh/thăm bệnh | 7 | 3 | N | 0/0 | 3 | 0 | 0 |
| 11. Hoạt động giải trí | 7 | 4 | N | 2/1 | 4 | 0 | 0 |
| 12. Tình hình học tập | 7–8 | 4 | D | 0/0 | 4 | 0 | 0 |
| 13. Trường học/hoạt động sau giờ học | 8 | 4 | S | 0/0 | 3 | 1 | 0 |
| 14. Thông tin công việc | 8 | 4 | S | 2/0 | 1 | 3 | 0 |
| 15. Ẩm thực truyền thống Trung Quốc | 8 | 3 | N | 0/0 | 3 | 0 | 0 |
| Tổng | 5–8 | 59 | | 19/21 | 41 | 14 | 4 |

15/15 nhóm có ít nhất một phần thiết kế trực tiếp; không có nhóm nào được xác nhận hoàn thành toàn bộ.

| Mã | Mục tiêu diễn giải | Mức | Căn cứ | Phần còn thiếu/giới hạn |
|---|---|---|---|---|
| T01.1 | Nghe hỏi/giới thiệu thông tin cá nhân | P | CT01, D01 | Tên/vai giả lập; thiếu tuổi, quốc tịch, kỹ năng, thói quen và audio. |
| T01.2 | Hỏi và đáp thông tin cá nhân | P | CT01, D01, D03 | Tên, vai, số người; cần nhiều trường và đổi vai. |
| T01.3 | Giới thiệu thông tin cá nhân | P | F02, D01, D03, CT01 | Tự giới thiệu có hướng dẫn; thiếu kết hợp nhiều trường. |
| T01.4 | Đọc danh thiếp, thẻ hoặc đoạn thông tin cá nhân | P | CT01, S26 | Thẻ tên/vai và câu ghép đọc; thiếu thẻ học sinh nhiều trường. |
| T02.1 | Nghe hỏi/giới thiệu ngày, giờ, địa điểm, người tham gia, điện thoại | P | CT03, S03 | Ngày/thứ trong tình huống giả lập; thiếu thông báo sự kiện và nhiều trường. |
| T02.2 | Hỏi đáp thông tin sự kiện | P | CT03, D04 | Hỏi ngày/thứ; thiếu người tham dự, nơi, số liên lạc giả. |
| T02.3 | Giới thiệu thông tin sự kiện | S | D04, CT03, GP03 | Mẫu ngày/kế hoạch; thiếu nhiệm vụ thông báo sự kiện. |
| T02.4 | Đọc thông tin sự kiện nơi công cộng | S | S40, S25, CT03 | Lịch đơn giản, giờ rời; thiếu thông báo công cộng. |
| T03.1 | Nghe hỏi/giới thiệu tên và đặc điểm đồ vật | P | S10, S11, S02, CT02 | Sở hữu/tên/số lượng; thiếu chất lượng, mới cũ, kích thước. |
| T03.2 | Hỏi đáp thông tin đồ vật | P | CT02, D02, D03 | Có sách và vật gần/xa; thêm lượng từ, đặc điểm. |
| T03.3 | Nêu tên và mô tả đồ vật | P | CT02, D02, GG08, GG09 | Nêu tên/sở hữu có hướng dẫn; thiếu mô tả ghép đặc điểm. |
| T03.4 | Đọc tên, kích thước, số lượng, sở hữu đồ vật | P | S22, S33, GG08, GG09 | Số lượng/vị trí, sở hữu; thiếu nhãn và kích thước. |
| T04.1 | Nghe hỏi/giới thiệu thời tiết | P | S15 | Kịch bản mưa; thiếu nóng/lạnh và nơi chốn. |
| T04.2 | Hỏi đáp thời tiết một nơi | S | S15, GP02 | Kịch bản và tự nói; thiếu lượt hai vai với dữ kiện riêng. |
| T04.3 | Giới thiệu thời tiết và sở thích | P | GP02 | Hơi nóng/lạnh; thiếu địa điểm, mưa/tuyết và thích/không thích. |
| T04.4 | Đọc giới thiệu thời tiết | S | S32, S38 | Lạnh/mưa trong bài đọc; thiếu đọc bản tin thời tiết. |
| T05.1 | Nghe hỏi/giới thiệu môi trường/nơi chốn | P | CT04 | Kích thước/vị trí qua vai giả định; chưa audio. |
| T05.2 | Hỏi đáp vị trí, đặc điểm, sở thích nơi chốn | P | CT04 | Vị trí đối bổ, kích thước; thiếu đánh giá/sở thích. |
| T05.3 | Giới thiệu nơi chốn, đặc điểm, sở thích | S | CT04, GP08 | Câu đáp và viết vị trí; thiếu lượt giới thiệu riêng. |
| T05.4 | Đọc tên/vị trí trên biển chỉ dẫn | G | — | Sơ đồ CT04 trống không phải biển chỉ dẫn; cần mẫu biển. |
| T06.1 | Hiểu và trao đổi lời lịch sự | P | F01, CT01, GP05 | MCQ và chào theo vai; thiếu nghe được nghiệm thu. |
| T06.2 | Hiểu và thực hiện hỏi/yêu cầu, giới thiệu, điện thoại | P | CT01, GP05 | Hỏi tên/gọi điện; thiếu yêu cầu trợ giúp và lựa chọn hai chiều. |
| T06.3 | Hiểu và diễn đạt nhu cầu hoặc cảm xúc | P | GP01, CT05, CT07 | Nói muốn đồ uống/đi khám/hoạt động; thiếu hỏi và nói tâm trạng. |
| T06.4 | Đọc lịch sự và ý nguyện trên tin nhắn/email/mạng xã hội | G | — | Chưa thấy tin nhắn đích; cần đọc và hồi đáp ngắn. |
| T07.1 | Nghe biểu đạt bữa ăn và sở thích | P | S17, CT06 | Sở thích món/uống; thiếu bữa ăn, người ăn, giờ/nơi và nhận xét. |
| T07.2 | Hỏi đáp ăn uống, bữa ăn, nấu ăn | P | CT06, GP01, S30 | Hỏi sở thích, gọi đồ; thiếu bữa ăn và nấu. |
| T07.3 | Giới thiệu sở thích ăn uống và nấu ăn | S | CT06, GP01, GP09 | Câu đáp/nói muốn uống; thiếu giới thiệu bữa ăn/nấu ăn. |
| T07.4 | Đọc tên thực phẩm ở nhà hàng/siêu thị | P | CT06, S37 | Thực đơn năm mục; thiếu nhãn khác. |
| T08.1 | Nghe hỏi/giới thiệu cách, giờ, đích đến khi đi lại | P | S06, S09, S14, S16, CT07 | Kịch bản phương tiện/thời gian; thiếu nghe được nghiệm thu. |
| T08.2 | Hỏi đáp cách và dự định đi lại | P | CT07 | Hỏi đích đến/giờ sau học; thiếu hỏi phương tiện trong lượt riêng. |
| T08.3 | Giới thiệu việc đi lại của mình/người thân/bạn | S | S09, S16, CT07, GP03 | Kịch bản và câu đáp dự định; thiếu giới thiệu riêng. |
| T08.4 | Trao đổi khi hỏi đường hoặc xác nhận vị trí | S | CT04, GP05, GP08 | Hỏi vị trí, gọi điện; chưa có bối cảnh hỏi đường. |
| T08.5 | Đọc thông tin tàu hoặc máy bay | G | — | Chưa thấy mẫu thông tin chuyến đi. |
| T09.1 | Nghe giới thiệu hàng/giá và hỏi ý định mua | P | S08, S18 | Số lượng mua và giá quần áo; thiếu hàng còn/ người bán. |
| T09.2 | Hỏi đáp giá, có hàng và thông tin hàng hóa | S | S28, S08 | Ghép đáp đọc/nghe nhận diện; thiếu giao dịch hai vai. |
| T09.3 | Nói ý định mua và giới thiệu hàng đã mua | S | S18, S34, CT07 | Kịch bản/điền từ/dự định mua sách; thiếu giới thiệu hàng đã mua. |
| T09.4 | Đọc nhãn hàng tên, giá, ngày | G | — | Câu hỏi giá không thay nhãn; cần nhãn giả lập. |
| T10.1 | Nghe báo bệnh, ý định khám, lời dặn ăn/ngủ và an ủi | P | CT05 | Lời báo bệnh/ý định/quan tâm; thiếu lời dặn ăn/ngủ giả lập, chưa audio. |
| T10.2 | Báo bị bệnh và bày tỏ ý định khám | P | CT05 | Lời cố định và thẻ; cần thử biến đổi, không dữ liệu thật. |
| T10.3 | Bày tỏ muốn thăm người bệnh và an ủi | P | CT05 | Thăm và quan tâm mẫu; cần đổi vai, không tư vấn y tế. |
| T11.1 | Nghe hỏi/giới thiệu giải trí | P | S19, S13, CT07 | Cuối tuần và dự định; thiếu sở thích hát/xem TV. |
| T11.2 | Hỏi đáp sở thích và dự định giải trí | P | CT07 | Dự định xem phim/mua sách; phân biệt thích và muốn. |
| T11.3 | Giới thiệu sở thích và lịch giải trí | P | GP03 | Tự nói hoạt động muốn làm cùng ai; thiếu lịch/sở thích đầy đủ. |
| T11.4 | Đọc giờ và nơi giải trí | P | S38, CT07 | Đọc nơi hoạt động và thẻ dự định; thiếu thông báo giải trí. |
| T12.1 | Nghe hỏi/giới thiệu trường, môn, giờ học | P | CT03B, CT03 | Giờ/môn qua thẻ; chưa audio và hỏi trường. |
| T12.2 | Hỏi đáp tình hình học tập | P | CT03B, D04 | Giờ hai ngày; môn đã biết, Q3 xác nhận; thiếu trường/nhiều môn. |
| T12.3 | Giới thiệu tình hình học tập | P | D02, D04 | Tự nói học tiếng Trung và ngày; thiếu trường/môn/giờ phối hợp. |
| T12.4 | Đọc thời khóa biểu môn và giờ | P | CT03B | Hai dòng, môn cố định; cần nhiều môn. |
| T13.1 | Nghe hỏi/giới thiệu trường, giáo viên, bạn học, sau giờ | P | CT07 | Dự định sau giờ; thiếu trường/giáo viên/bạn học. |
| T13.2 | Hỏi đáp trường và hoạt động sau giờ | P | CT07 | Hoạt động/đích/giờ; cần trường/giáo viên/bạn học. |
| T13.3 | Giới thiệu trường và hoạt động sau giờ | S | CT07, D02, GP03 | Câu đáp và nói học; thiếu lượt giới thiệu riêng. |
| T13.4 | Đọc lịch/bảng học sinh về học và sau giờ | P | CT03B, CT07 | Lịch một/hai dòng; thiếu bảng học sinh giả lập. |
| T14.1 | Nghe hỏi/giới thiệu nghề, giờ, nơi làm, thích hay không | S | DEMO-L4, S27, S29 | Demo nghề và bài đọc; chưa có slot nghe chính hay hai vai công việc. |
| T14.2 | Hỏi đáp công việc/nghề | S | S27, S29, D01 | Ghép đáp đọc giờ/nơi làm và danh tính; thiếu hỏi đáp riêng. |
| T14.3 | Giới thiệu nghề hoặc nội dung công việc | S | D01, DEMO-L4, GP09 | Thân phận giáo viên/viết hoạt động; thiếu giới thiệu công việc. |
| T14.4 | Đọc giới thiệu nghề, giờ và nơi làm | P | S27, S29 | Ghép đọc giờ/nơi làm; cần đoạn giới thiệu nhiều trường. |
| T15.1 | Nghe hỏi/giới thiệu ẩm thực và tập quán truyền thống | P | CT06 | Sở thích món trong danh sách; thiếu giới thiệu tập quán. |
| T15.2 | Hỏi/giới thiệu tập quán, sở thích mình/người nhà | P | CT06 | Sở thích cá nhân giả định; thiếu người thân/tập quán. |
| T15.3 | Đọc thực đơn món truyền thống | P | CT06 | Nhận diện tên món; chưa có thực đơn nhiều thông tin, không đòi giá ngoài mục. |

F/D là Foundation/draft nhập môn; Sxx là slot gốc; DEMO-L4 là demo; CT là cầu nối; GPxx là grammar production; GGxx là guided grammar. Registry JSON nối tệp/ID/lớp. Không đổi primaryGroup của pilot.

## Ưu tiên tiếp theo (quyết định AI, chưa phải nội dung mới)

1. **CT08 — tin nhắn và yêu cầu đơn giản VI:** lấp T06.4, mở rộng T06.2–3; tận dụng Foundation và GP05, không lặp 你好.
2. **CT09 — hỏi đáp và đọc thời tiết IV:** nối GP02, L15 và R32, tạo thẻ hai vai và bản tin ngắn, không dùng thời tiết thực.
3. **CT10 — hàng hóa và nhãn IX:** tên, giá, có hàng, đọc nhãn giả lập; dùng lại slot 8/18/28, không chỉ thêm MCQ.
4. **CT11 — đi lại VIII:** hỏi vị trí, phương tiện và thông tin giờ/đích trên thẻ chuyến đi giả lập.
5. Sau đó biển chỉ dẫn V, thông báo sự kiện II, thẻ học sinh I/XIII, công việc XIV, giới thiệu riêng XI/XII, bữa ăn VII, tập quán XV và hiểu lời dặn giả lập X. Không tự cấp learner ID.

Trước từng lô rà grammar/candidate liên quan, PDF/CC-CEDICT/nguồn Trung–Trung, phản biện phần thay đổi. Không lặp review nguyên văn không đổi; không thêm thẻ chỉ để tăng số lượng. Song song xử lý release gates.

## Kiểm thử

V8 core actual 20 fetched source objects: 59 IDs/15 groups, 50 evidence keys resolve to actual source IDs/headings, 12 negative controls PASS. Original wrapper failed on import.meta; separated module loader and reran. Tool batch limit interrupted writes; reconstructed the same 59 rows and source pins with 4 re-fetched files, checking counts/registry before staging. No local full Node CLI or new browser run. New exact CI pending. Exact parent #828/#829 test jobs completed/success including CT07 checker, field kit and packet/ZIP byte checks; browser jobs in progress at observation. No cross-SHA PASS.

Chạy trên checkout tin cậy:
```sh
node scripts/check-hsk1-communicative-coverage.mjs --self-test
```
Checker chỉ kiểm toàn vẹn, không tự phân loại ngữ nghĩa, không tự repin hay phê duyệt. No new Chinese text, source/learner/runtime change, import/score/approval/migration/merge/deploy. No paid services.
