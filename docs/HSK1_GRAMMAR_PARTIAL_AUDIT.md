# HSK1 — kiểm định tổng hợp 35 nhóm partial
2026-12-04 · AI AUDIT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và cách đọc
Mở lại ảnh và text `新版HSK考试大纲1219.pdf` PDF386–388 (trang in383–385) trong Project; đối chiếu từng reverse ID với bảy lô JSON đã đọc. Phạm vi ở bảng là tóm tắt biên tập, không phải bản dịch toàn văn hay số mục chính thức. Chưa xác minh bytes PDF public/private; container không truy cập được. Không cập nhật reverse 30 direct/35 partial/9 gap (74 dòng đối chiếu nội bộ), không suy 74 là số điểm chính thức. Audit chỉ 35 partial, không nghiệm thu 30 direct hoặc 9 gap. Mở lại các draft gap/production để tìm liên kết, không tính chúng vào số liệu bên dưới.

- focus-gap: mẫu đích hoặc từ được liệt kê rõ nhưng chưa được dạy trực tiếp trong *unit bổ sung này*. Có thể đã có trong bài tham khảo hoặc unit khác. Bốn nhóm từ (02/03/04/05) cần rà 10/8/8/5 mục tương ứng; unit 22 còn bốn loại vị ngữ đã nêu trong PDF. Không cộng thành số mục chính thức thiếu của toàn bộ HSK1.
- sense-index: có mẫu nhưng chưa có chứng cứ ánh xạ chính xác chỉ số nghĩa 再1、还1、的1、吧1、呢1/2/3 (5 unit). Không tự gán theo thứ tự từ điển.
- sample-only: có mẫu theo phạm vi đang xét; còn remaining hoặc cần luyện/đối chiếu. Không đồng nghĩa hoàn tất.
- Mỗi row JSON có reverse refs (ứng viên nguồn), ID tất cả example/question, remaining nguyên văn từ unit và relatedUnitIds chỉ để điều hướng. Liên kết chéo không phải chứng cứ đã nghiệm thu. Những phần mở rộng không được PDF liệt kê riêng không tự biến thành thiếu bắt buộc.

## Kết quả định lượng
35 unit / 109 ví dụ / 109 MCQ, 554 lượt token / 161 ID từ vựng; không trùng Hanzi sau chuẩn hóa dấu câu/khoảng trắng trong 7 lô (không kiểm trùng ý nghĩa). Tổng khóa A/B/C 37/37/35. 253 record nội dung + 35 gate = 288 pending. Các lô đều chưa duyệt.

Đọc đủ 300 dòng level1 từ hsk3_all.json, projection SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; verifyAuditReference thực chạy với projection nguồn, tất cả token khớp ID/Hanzi/Pinyin. Bộ ba distinct SHA-256 `d34e93d3428478afd242ea6d7c3a0d25ba68e77e5923cc0e822dfec482e53ef0`. Không có grammarOnly trong 7 lô partial; không suy từ khớp ID rằng nghĩa/từ loại/Pinyin câu đã đúng. 次/遍/别/毛/角/刻/差 cần rà nguồn trước khi mở rộng (không có trong 300 mục text đã đọc). Không upload nguyên dữ liệu private. Đối chiếu [GB/T 16159-2012](https://std.samr.gov.cn/gb/search/gbDetailedCNF?id=71F772D7E196D3A7E05397BE0A0AB82A) và [bản trình bày quy tắc Pinyin 5.2](https://ztw.nepu.edu.cn/yw/info/1156/2023.htm) ngày 2026-12-04: thông thường giữ thanh gốc 一/不, dạy học có thể ghi biến điệu khi cần. Không coi 一下 yíxià/不要 búyào trong nguồn tự thân là sai; cần tách mục từ, chính tả cấp câu và chú thích biến điệu. Không sửa Pinyin gốc hoặc ledger cũ trong audit này.

## Kiểm định tổng hợp
15 pin canonical JSON (reverse + 7 draft + 7 ledger), kiểm exact union, unit/ex/q ID và mapping, trùng Hanzi, token triples nhất quán, ledger revision/draft/reverse/prior pins và số lượng trạng thái; audit revision bao gồm nguồn, pins, inventory, rows. Không thay thế các checker từng lô (6 context pins và Markdown riêng của từng ledger vẫn do các checker hiện hữu kiểm); không xác thực bằng chứng thủ công hoặc ngữ nghĩa. Markdown table mirror. Không tự repin khi sửa: cần rà lại các row và ledger bị ảnh hưởng. Optional reference read-only, không --apply, không ghi tệp.

## Bảng 35 nhóm

| Unit / reverse / PDF | Phạm vi đề cương (tóm tắt) | Phân loại | Cần rà trong unit | Mẫu / câu hỏi | Hướng xử lý |
|---|---|---|---|---|---|
| hsk1-grammar-partial-01 / R1-386-03 / 386 | Hậu tố —边 | sample-only | — | 2 / 2 | Có 这边/那边/外边; đề cương nêu hậu tố, không liệt kê toàn bộ tổ hợp. Rà điều kiện cấu tạo, không bắt buộc mọi tổ hợp suy ra. |
| hsk1-grammar-partial-02 / R1-386-07 / 386 | 11 từ nghi vấn | focus-gap | 多、多少、几、哪、哪儿、哪里、什么、谁、怎么、怎么样 | 2 / 2 | Unit 02 chỉ dạy 哪些. Đối chiếu G40–47 và mẫu hỏi ở các lô khác trước khi soạn thêm; không kết luận các từ này vắng trong toàn bộ giáo trình. |
| hsk1-grammar-partial-03 / R1-386-08 / 386 | 12 đại từ nhân xưng | focus-gap | 我、你、您、他、她、我们、你们、他们 | 4 / 4 | Unit 03 tập trung bốn mục bổ sung; các đại từ khác có thể đã xuất hiện hoặc được dạy ở G06. Kiểm chức năng, không đếm sự xuất hiện thành độ phủ. |
| hsk1-grammar-partial-04 / R1-386-09 / 386 | 12 đại từ chỉ thị | focus-gap | 这、那、这儿、那儿、这里、那里、这些、那些 | 3 / 3 | Unit 04 tập trung 这个/那个/有的/有些; rà G07/08/12. Từ trong cụm danh từ và từ độc lập cần phân biệt. |
| hsk1-grammar-partial-05 / R1-386-11 / 386 | 8 danh lượng từ chuyên dụng | focus-gap | 本、个、口、块、元 | 3 / 3 | Unit 05 bổ sung 家/件/只. 本 có mẫu ở unit 19; 块/元 có mẫu giá ở unit 34; không coi đã đủ chức năng danh lượng từ; ưu tiên 口 và rà ngữ cảnh. |
| hsk1-grammar-partial-06 / R1-386-06 / 386 | 8 từ ly hợp | sample-only | — | 6 / 6 | Đủ tám từ được minh họa tại unit 06; chỉ một mẫu tách 看了病. Rà khả năng tách từng từ, không khẳng định mọi mẫu tách đều thuộc yêu cầu chính thức. |
| hsk1-grammar-partial-07 / R1-386-13 / 386 | 7 thời lượng từ | sample-only | — | 6 / 6 | Đủ 日/号/岁/点/分/年/天; rà chức năng mốc thời gian và thời lượng, không đồng nhất. |
| hsk1-grammar-partial-08 / R1-386-14 / 386 | Mức độ: 很/太/真/非常 và 有（一）点儿 | sample-only | — | 4 / 4 | Bốn phó từ ở unit 08; 有点儿 có hsk1-grammar-gap-02 (ngoài phạm vi 35 partial). Đối chiếu hai nguồn, chưa đóng mục. |
| hsk1-grammar-partial-09 / R1-386-17 / 386 | Phó từ thời gian 在/正在 | sample-only | — | 2 / 2 | Hai mẫu khẳng định; 在 giới từ ở unit 12; các thể tiếp diễn ở unit 28–30. Thiết kế liên kết học thay vì nhân bản bài. |
| hsk1-grammar-partial-10 / R1-386-18 / 386 | 再1 — tần suất | sense-index | — | 2 / 2 | Hai mẫu đã có, chưa có chứng cứ gắn chính xác chỉ số nghĩa 1. Không tự đổi nhãn hoặc đưa 又 vào. |
| hsk1-grammar-partial-11 / R1-386-19 / 386 | 还1 — liên kết | sense-index | — | 2 / 2 | Mẫu bổ sung ý; unit 27 dạy cấp câu ghép. Cần bảng nghĩa chính thức trước khi gắn 还1; không coi mọi hái như nhau. |
| hsk1-grammar-partial-12 / R1-386-22 / 386 | 在 dẫn thời gian và nơi chốn | sample-only | — | 2 / 2 | Có hai chức năng theo đề cương; đối chiếu phân tích cụm ở unit 20/25, không đánh đồng 在 động từ/phó từ. |
| hsk1-grammar-partial-13 / R1-386-26 / 386 | 的1 — trợ từ kết cấu | sense-index | — | 3 / 3 | Danh từ và tính từ làm định ngữ đã có mẫu; unit 17 có 她的手机, unit 15 có 我的书呢. Cần kiểm chỉ số 的1 và điều kiện lược 的; không mở rộng cụm 的 tỉnh lược. |
| hsk1-grammar-partial-14 / R1-386-28 / 386 | 吧1 — trợ từ ngữ khí | sense-index | — | 2 / 2 | Hai lời đề nghị, chưa xác nhận chỉ số 1; đối chiếu cầu khiến và ngữ điệu. |
| hsk1-grammar-partial-15 / R1-386-31 / 386 | 呢1/2/3 — trợ từ ngữ khí | sense-index | — | 3 / 3 | Có hỏi tiếp, hỏi vật/nơi chốn và tiếp diễn; chưa gắn từng số nghĩa; không lấy ba chức năng tương đương ba số nếu thiếu căn cứ. |
| hsk1-grammar-partial-16 / R1-387-01 / 387 | Cụm liên hợp | sample-only | — | 2 / 2 | Mẫu 和 nối danh từ; phân biệt 和 giới từ với liên từ, cụm từ với hai vế. |
| hsk1-grammar-partial-17 / R1-387-02 / 387 | Cụm thiên chính | sample-only | — | 3 / 3 | Có định–trung và trạng–trung; cần mẫu trạng ngữ trước động từ và đối chiếu điều kiện 的. |
| hsk1-grammar-partial-18 / R1-387-03 / 387 | Cụm động–tân | sample-only | — | 2 / 2 | Có 看电影/喝牛奶; unit 23 có tân ngữ đại từ và cụm danh từ, cần tái sử dụng bằng tham chiếu bài. |
| hsk1-grammar-partial-19 / R1-387-05 / 387 | Cụm số lượng | sample-only | — | 2 / 2 | Hai cụm số lượng có mẫu; chức năng làm chủ/tân/định/vị có các unit liên quan. Không coi lượng bất định là tiểu mục bắt buộc riêng nếu đề cương không nêu. |
| hsk1-grammar-partial-20 / R1-387-06 / 387 | Cụm giới–tân | sample-only | — | 3 / 3 | 在/和/对 đã có mẫu trong unit 20; 在 dẫn thời gian ở unit 12. Cần phân biệt 和 liên từ và giới từ. |
| hsk1-grammar-partial-21 / R1-387-08 / 387 | Chủ ngữ: danh từ, đại từ, cụm danh từ | sample-only | — | 3 / 3 | Ba loại có mẫu đích 医生/你们/两只狗. Chủ đề và trạng ngữ đầu câu là bài phân biệt bổ trợ. |
| hsk1-grammar-partial-22 / R1-387-09 / 387 | Vị ngữ: danh từ/đại từ/số từ/cụm số lượng; động từ/cụm động từ; tính từ/cụm tính từ | focus-gap | 代词、数词、动词（单独）、形容词（单独） | 4 / 4 | Bốn mẫu đích là 星期天/八岁/买水果/很大. Thiếu mẫu đích cho đại từ, số từ, động từ đơn và tính từ đơn. Rà ngữ cảnh đối thoại, không dùng câu gượng ép; không coi từ trung tâm trong cụm là ví dụ độc lập. |
| hsk1-grammar-partial-23 / R1-387-10 / 387 | Tân ngữ: danh từ, đại từ, cụm danh từ | sample-only | — | 4 / 4 | Đủ ba loại có mẫu đích. Rà thêm câu hỏi/phủ định, liên hệ hai tân ngữ mà không đồng nhất. |
| hsk1-grammar-partial-24 / R1-387-11 / 387 | Định ngữ: danh từ tính, cụm tính từ, cụm số lượng | sample-only | — | 3 / 3 | Ba nhóm nêu ở đề cương có mẫu đích 爸爸/很漂亮/两只. Đại từ/chỉ thị và nhiều định ngữ là phần mở rộng/rà thêm. |
| hsk1-grammar-partial-25 / R1-387-12 / 387 | Trạng ngữ: phó từ, tính từ, thời gian, nơi chốn | sample-only | — | 4 / 4 | Có 不/早/晚上/在饭店; rà từ loại 早 theo ngữ cảnh và chức năng; phân biệt cả cụm với trung tâm. |
| hsk1-grammar-partial-26 / R1-388-02 / 388 | Câu ghép song song với 也 | sample-only | — | 3 / 3 | Có 3 câu ghép hai vế; luyện phủ định và cùng chủ ngữ nếu hữu ích, không coi là các dòng riêng của đề cương. |
| hsk1-grammar-partial-27 / R1-388-03 / 388 | Câu ghép song song với 还 | sample-only | — | 3 / 3 | Có 3 câu bổ sung ý, chủ ngữ lược ở vế sau; kiểm 还1 ở unit 11 và liên kết chéo. |
| hsk1-grammar-partial-28 / R1-388-06 / 388 | Tiếp diễn 在/正在 + V | sample-only | — | 3 / 3 | Có cả 在 và 正在; câu hỏi/phủ định/thời điểm khác là bổ trợ, không tự thêm 正 vào dòng này. |
| hsk1-grammar-partial-29 / R1-388-07 / 388 | Tiếp diễn 在/正在…呢 | sample-only | — | 3 / 3 | Có cả 在…呢 và 正在…呢; cần ngữ điệu và hội thoại, không gán 呢 là luôn câu hỏi. |
| hsk1-grammar-partial-30 / R1-388-08 / 388 | Tiếp diễn …呢 | sample-only | — | 3 / 3 | Ba câu có ngữ cảnh không dùng 在/正在; đối chiếu chức năng khác của 呢. |
| hsk1-grammar-partial-31 / R1-387-13 / 387 | Bổ ngữ động lượng sau động từ | sample-only | — | 3 / 3 | Mẫu 一下 và 两回; 次/遍 cần kiểm phạm vi từ vựng trước khi mở rộng, không phải danh sách bắt buộc ghi trong dòng đề cương. |
| hsk1-grammar-partial-32 / R1-387-18 / 387 | Câu trần thuật | sample-only | — | 4 / 4 | Bốn mẫu khẳng định/phủ định và nêu tuổi; hsk1-grammar-gap-07 dạy câu phi chủ–vị ngoài phạm vi audit. Không suy mọi câu phi chủ–vị là trần thuật. |
| hsk1-grammar-partial-33 / R1-387-22 / 387 | Câu cầu khiến | sample-only | — | 3 / 3 | 请/不要/吧 có mẫu; ngữ điệu và yêu cầu không dấu hiệu là bổ trợ, tránh gán 别 khi nguồn 300 mục không có. |
| hsk1-grammar-partial-34 / R1-388-09 / 388 | Biểu đạt số tiền | sample-only | — | 4 / 4 | Bốn bài giá tròn/rút gọn đã kiểm giá trị. Phân biệt 块/元/分; 毛/角 cần kiểm cấp trước khi bổ sung. Không tự dạy mọi dạng giá. |
| hsk1-grammar-partial-35 / R1-388-12 / 388 | Biểu đạt giờ giấc | sample-only | — | 4 / 4 | Bốn dạng giờ; cần ngữ cảnh sáng/tối cho giờ trần. Giờ 12 và các dạng khác nằm ngoài parser hẹp, không phải cấm trong ngữ pháp. |

## Tiếp theo
Ưu tiên unit 22: bốn tiểu dạng chính thức chưa có mẫu đích, cần câu tự nhiên và ngữ cảnh kiểm chứng. Sau đó rà bốn nhóm từ với G06/G07/G08/G12/G40–47 và các unit liên quan; thêm mẫu chỉ khi thật sự thiếu. Xác minh chỉ số nghĩa, Pinyin và remaining; phản biện độc lập, provenance, rights, audio, device QA và owner vẫn pending. Không coi 35/35 bản nháp là đủ tiểu dạng, không import/merge/deploy. Migration BLOCKED 35 conflicts.

```sh
node scripts/check-hsk1-grammar-partial-audit.mjs
node --test tests/hsk1-grammar-partial-audit-test.mjs
node scripts/check-hsk1-grammar-partial-audit.mjs --reference /private/hsk3_all.json
```
Exit0 integrity-only, exit2 invalid/stale/unsupported flags; sourceCheck NOT_RUN nếu không cung cấp nguồn. Audit luôn NOT IMPORTED / NOT APPROVED, kể cả khi tất cả ledger có recorded.
