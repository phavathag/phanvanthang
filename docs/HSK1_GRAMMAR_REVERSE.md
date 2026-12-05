# Đối chiếu ngược chức năng ngữ pháp HSK1 — kế hoạch biên tập
2026-12-04 · TEXT PLAN / NOT IMPORTED / NOT APPROVED.

## Phạm vi và cách đọc
Đọc lại text đề cương Project `新版HSK考试大纲1219.pdf` PDF386–388 (trang in 383–385), nguồn `hsk3_0_grammar_curriculum_hsk1_v2.json` đủ 2199 dòng; dùng [HSK1_GRAMMAR_SCOPE](HSK1_GRAMMAR_SCOPE.md) để tránh liên kết nguyên điểm ngoài cấp. Không có ảnh trang: lệnh render container ClientError. Chưa kiểm bố cục và chỉ số nghĩa bằng ảnh. Chia nhỏ/nhóm chức năng theo nhu cầu biên tập; mã R1-page-nn là ID nội bộ, không phải ID đề cương hay runtime. Không đăng bản PDF, bản JSON nguồn hoặc bản sao bài giảng.

- direct: có điểm tham khảo dạy chức năng chính, chưa xác minh ngữ nghĩa/ví dụ; một điểm có thể cần bổ sung.
- partial: có điểm liên quan nhưng cần phân chức năng, tách cấp hoặc dạy rõ hơn.
- gap: không thấy mục dạy riêng trong 66 ID ngữ pháp tham khảo đã đọc; không khẳng định mọi giáo trình/ ví dụ đều thiếu.
- Đếm theo đơn vị biên tập, không phải số điểm HSK chính thức. Không suy số direct thành % độ phủ được nghiệm thu.

## Bảng theo trang đề cương
### PDF 386 — trang in 383

| ID local | Nhóm chức năng | Trạng thái | ID nguồn HSK1-G | Hướng xử lý |
|---|---|---|---|---|
| R1-386-01 | Tiền tố | direct | 01, 02 | 小— và 第—: có mục riêng; rà ngữ dụng của 小. |
| R1-386-02 | Hậu tố số nhiều | direct | 03 | —们: có mục riêng. |
| R1-386-03 | Hậu tố phương vị | partial | 05, 09 | —边: G05 trộn 面/左/右; tách phần HSK1. |
| R1-386-04 | Danh từ phương vị | direct | 09 | Sáu hướng cơ bản; rà cách dùng riêng. |
| R1-386-05 | Động từ năng nguyện | direct | 15, 16, 17, 18, 19 | Có mục riêng cho 会/能/可以/想/要. |
| R1-386-06 | Từ ly hợp | partial | 20 | Có giải thích ly hợp nhưng nhóm ví dụ và danh sách không khớp toàn bộ tám từ official; soạn theo từng từ. |
| R1-386-07 | Đại từ nghi vấn | partial | 40, 41, 42, 43, 44, 45, 46, 47 | Có các từ hỏi chính, bổ sung 哪些; sửa nhãn 多 theo mục official. |
| R1-386-08 | Đại từ nhân xưng | partial | 03, 06 | Bổ sung 她们/它/它们/大家 và ngữ cảnh dùng; không suy từ một ví dụ rằng đủ nhóm. |
| R1-386-09 | Đại từ chỉ thị | partial | 07, 08, 12 | Bổ sung 有的/有些, 这个/那个 và đối chiếu các dạng số nhiều. |
| R1-386-10 | Số từ | direct | 10, 11 | Các số cơ bản đến 千, 二/两; rà từng đơn vị, kể cả 半. |
| R1-386-11 | Danh lượng từ chuyên dụng | partial | 12, 65 | Bổ sung 家/件/只 và lập bảng dùng 本/个/口/块/元; có xuất hiện trong ví dụ không đồng nghĩa dạy đủ chức năng. |
| R1-386-12 | Danh lượng từ vay mượn | gap | — | 杯 cần mục dạy lượng từ riêng; đừng nhầm 杯子 với lượng từ. |
| R1-386-13 | Thời lượng từ | partial | 12, 52, 63, 64 | Tập hợp 日/号/岁/点/分/年/天; phân biệt biểu đạt mốc và lượng. |
| R1-386-14 | Phó từ mức độ | partial | 23 | 很/太/真/非常 có dạy; tách 最 HSK2. |
| R1-386-15 | Mức độ 有（一）点儿 | gap | — | G13 dạy lượng nhỏ 一点儿, không thay thế mục mức độ đứng trước vị ngữ. |
| R1-386-16 | Phó từ phạm vi | direct | 24 | 都1: có điểm riêng; không gộp 都2. |
| R1-386-17 | Phó từ thời gian | partial | 61 | 在/正在; bỏ 正 HSK2 khỏi mẫu core. |
| R1-386-18 | Phó từ tần suất | partial | 26 | 再1: tách 再2/常/常常; đối chiếu nghĩa chỉ số 1. |
| R1-386-19 | Phó từ liên kết 还1 | partial | 26 | Tách nghĩa thêm và còn, xác minh chỉ số. |
| R1-386-20 | Phó từ liên kết 也 | direct | 25 | Có mục riêng. |
| R1-386-21 | Phó từ phủ định | direct | 21, 22, 19, 57 | 不/没（有）/不要; sửa quy tắc tuyệt đối và tách 别. |
| R1-386-22 | Giới từ thời gian, nơi chốn | partial | 28, 49 | 在: nguồn chú trọng nơi chốn, bổ sung thời gian. |
| R1-386-23 | Giới từ dẫn đối tượng 和1 | gap | — | G32 dạy liên từ 和2; cần phân biệt vai trò. Không lấy 跟 HSK2 thay. |
| R1-386-24 | Giới từ dẫn đối tượng 对 | gap | — | Chưa có mục riêng trong 66 ID; nguồn HSK2 G34 là ứng viên chuyển về sau khi kiểm. |
| R1-386-25 | Liên từ nối từ/cụm | direct | 32 | 和2: tránh giới hạn tuyệt đối chỉ danh từ. |
| R1-386-26 | Trợ từ kết cấu | partial | 36 | 的1: tách cụm 的 tỉnh lược ở HSK2. |
| R1-386-27 | Trợ từ động thái | direct | 59 | 了1: sửa cách giải thích về tân ngữ trần và thời gian. |
| R1-386-28 | Trợ từ ngữ khí 吧1 | partial | 39 | Có giải thích đề nghị và suy đoán; cần phân biệt 吧2. |
| R1-386-29 | Trợ từ ngữ khí 了2 | direct | 60 | Có mục riêng; đối chiếu chữ số bị lệch dòng trong text PDF. |
| R1-386-30 | Trợ từ ngữ khí 吗 | direct | 37 | Có mục riêng. |
| R1-386-31 | Trợ từ ngữ khí 呢1/2/3 | partial | 38, 61 | Có hỏi tiếp, hỏi nơi chốn, tiếp diễn; cần gắn từng nghĩa và ví dụ rõ. |
| R1-386-32 | Thán từ | gap | — | 喂: bổ sung gọi điện/gọi chú ý, lưu ý Pinyin đang chờ xác minh. |

### PDF 387 — trang in 384

| ID local | Nhóm chức năng | Trạng thái | ID nguồn HSK1-G | Hướng xử lý |
|---|---|---|---|---|
| R1-387-01 | Cụm liên hợp | partial | 32 | Có mẫu nối danh từ nhưng chưa dạy riêng kiểu cụm liên hợp. |
| R1-387-02 | Cụm thiên chính | partial | 07, 12, 36 | Có định ngữ nhưng thiếu phân loại cấu trúc cụm rõ. |
| R1-387-03 | Cụm động–tân | partial | 50 | Có câu SVO nhưng chưa tách cụm làm đơn vị. |
| R1-387-04 | Cụm chủ–vị | gap | — | Cần dạy cụm khác câu hoàn chỉnh, chọn ngữ cảnh sơ cấp. |
| R1-387-05 | Cụm số lượng | partial | 10, 11, 12, 13 | Có cấu trúc số và lượng, cần thống nhất và bỏ phần vượt cấp. |
| R1-387-06 | Cụm giới–tân | partial | 28, 49 | Có 在 + địa điểm, cần phân tích chức năng cụm và giới từ đối tượng. |
| R1-387-07 | Cụm phương vị | direct | 09 | Danh từ + phương vị được dạy trực tiếp. |
| R1-387-08 | Chủ ngữ | partial | 06, 50, 52 | S/O có dùng, cần bao phủ danh từ/đại từ/cụm danh từ làm chủ ngữ. |
| R1-387-09 | Vị ngữ | partial | 50, 51, 52 | Có các dạng chính, cần tách danh từ/đại từ/số từ/cụm số lượng và dạng cụm. |
| R1-387-10 | Tân ngữ | partial | 06, 50, 56 | Cần chỉ rõ các đơn vị danh từ, đại từ, cụm danh từ làm tân ngữ. |
| R1-387-11 | Định ngữ | partial | 07, 12, 36 | Bổ sung các nhóm danh từ, cụm tính từ và cụm số lượng. |
| R1-387-12 | Trạng ngữ | partial | 23, 25, 28, 49 | Có thời gian/nơi chốn, phó từ; bổ sung tính từ làm trạng ngữ trong phạm vi cấp. |
| R1-387-13 | Bổ ngữ số lượng 1 | partial | 14 | Động lượng có điểm liên quan; 次 thuộc HSK2; xác minh mẫu 一下. |
| R1-387-14 | Câu chủ–vị 1 | direct | 50 | Câu vị ngữ động từ. |
| R1-387-15 | Câu chủ–vị 2 | direct | 51 | Câu vị ngữ tính từ. |
| R1-387-16 | Câu chủ–vị 3 | direct | 52 | Câu vị ngữ danh từ; rà quy tắc phủ định. |
| R1-387-17 | Câu phi chủ–vị | gap | — | Cần giải thích câu không có kết cấu chủ–vị; có ví dụ ở điểm khác nhưng chưa thấy mục dạy riêng. |
| R1-387-18 | Câu trần thuật | partial | 50, 51, 52, 53 | Có nhiều mẫu, cần mục chức năng giao tiếp phân biệt với câu hỏi/cầu khiến/cảm thán. |
| R1-387-19 | Câu hỏi có/không | direct | 37 | Có mẫu 吗; rà câu hỏi ngữ điệu. |
| R1-387-20 | Câu hỏi đặc chỉ | direct | 40, 41, 42, 43, 44, 45, 46, 47 | Có nhóm từ hỏi; bổ sung 哪些. |
| R1-387-21 | Câu hỏi chính phản | direct | 48 | Có mục riêng. |
| R1-387-22 | Câu cầu khiến | partial | 57, 19 | 请/不要; tách 别 HSK2. |
| R1-387-23 | Câu cảm thán | direct | 58 | Có mẫu riêng. |
| R1-387-24 | Câu 是1 | direct | 53 | Đồng nhất/phân loại. |
| R1-387-25 | Câu 有1 | direct | 54, 22 | Sở hữu; phân biệt phủ định 没有. |
| R1-387-26 | Câu tồn hiện với 是 | gap | — | Mẫu nơi chốn + 是 + danh từ cần mục riêng, không đồng nhất với 是 phân loại. |
| R1-387-27 | Câu tồn hiện với 有 | direct | 54 | Mẫu nơi chốn + 有 + số lượng + danh từ; bỏ cấm tuyệt đối 在 ở mọi ngữ cảnh. |
| R1-387-28 | Liên động 1 — mục đích | direct | 55 | Hành động sau chỉ mục đích của hành động trước. |
| R1-387-29 | Liên động 1 — phương thức | direct | 55 | Hành động trước chỉ cách thực hiện hành động sau. |
| R1-387-30 | Câu hai tân ngữ 1 | direct | 56 | Có mẫu V + O1 + O2, kiểm động từ; không lẫn mẫu V给 HSK2. |

### PDF 388 — trang in 385

| ID local | Nhóm chức năng | Trạng thái | ID nguồn HSK1-G | Hướng xử lý |
|---|---|---|---|---|
| R1-388-01 | Câu phức không từ liên kết | gap | — | Cần mục riêng phân biệt các vế và quan hệ ý nghĩa. |
| R1-388-02 | Câu ghép song song với 也 | partial | 25 | Nguồn dạy 也 ở cấp từ; bổ sung mẫu hai vế. |
| R1-388-03 | Câu ghép song song với 还 | partial | 26 | Nguồn dạy nhiều nghĩa 还; tách mẫu liên kết hai vế. |
| R1-388-04 | Thể hoàn thành | direct | 59 | 了1. |
| R1-388-05 | Thể biến đổi | direct | 60 | 了2. |
| R1-388-06 | Thể tiếp diễn với 在/正在 | partial | 61 | Có mẫu, cần loại 正 HSK2. |
| R1-388-07 | Thể tiếp diễn với 在/正在…呢 | partial | 61, 38 | Có mẫu; tách khỏi phần ngoài cấp. |
| R1-388-08 | Thể tiếp diễn chỉ dùng 呢 | partial | 38, 61 | Nguồn nhắc hành động đang diễn ra nhưng cần mẫu riêng không 在/正在. |
| R1-388-09 | Biểu đạt tiền | partial | 65 | 块/元; tách 角/毛 cấp 3 và kiểm đơn vị khác. |
| R1-388-10 | Số thứ tự 1 | direct | 01 | 第 + số. |
| R1-388-11 | Biểu đạt ngày tháng | direct | 63 | Năm, tháng, ngày, thứ. |
| R1-388-12 | Biểu đạt giờ | partial | 64 | 点/分/半; tách 刻 cấp 3 và chưa gán 差 theo suy đoán. |

## Kết quả
| PDF page | Direct | Partial | Gap |
|---|---:|---:|---:|
| 386 | 12 | 15 | 5 |
| 387 | 14 | 13 | 3 |
| 388 | 4 | 7 | 1 |
| Tổng | 30 | 35 | 9 |

74 đơn vị nội bộ, 56/66 ID nguồn có liên kết; các ID không được liên kết không mặc nhiên sai (có thể extension hoặc support). Mọi unit vẫn ở trạng thái chưa phê duyệt.

## Phác thảo bổ sung gap (AI tự biên soạn, chỉ dùng để phản biện)
Chưa chạy đối chiếu từ vựng từng câu, CC-CEDICT/Trung–Trung, audio, độ phù hợp từng mẫu hoặc thử nghiệm người học. Không coi ví dụ dưới đây là ngân hàng đáp án. Pinyin có dấu ở đây là bản đọc đề xuất, cần tách standard/sandhi chính thức khi biên soạn. Mục cụm chủ–vị và phi chủ–vị đặc biệt cần tham khảo thêm tài liệu ngữ pháp; đối chứng không phải đáp án.

- **R1-386-12** — 一杯水 (Yì bēi shuǐ.) — Một cốc nước. 杯 đứng giữa số từ và danh từ. Pinyin nói yì do biến điệu của 一; nhãn từ điển yī. Chọn 我喝一___水 với 本/杯/口; khóa 杯 theo yêu cầu đơn vị cốc.
- **R1-386-15** — 今天有点儿冷。 (Jīntiān yǒudiǎnr lěng.) — Hôm nay hơi lạnh. Mức độ nhỏ trước tính từ; phân biệt 一点儿 + danh từ. Chọn cụm mang nghĩa hơi lạnh: 有点儿冷 / 很冷 / 不冷.
- **R1-386-23** — 我想和妈妈说话。 (Wǒ xiǎng hé māma shuōhuà.) — Tôi muốn nói chuyện với mẹ. Giới từ 和 dẫn người cùng tham gia; không chỉ nối danh từ. Soạn bài nhận biết chức năng, không chấm duy nhất mọi cách diễn đạt.
- **R1-386-24** — 老师对我说：“你好！” (Lǎoshī duì wǒ shuō: ‘Nǐ hǎo!’) — Thầy/cô nói với tôi: “Xin chào!” 对 dẫn đối tượng hướng tới của hành động nói; không nhầm nghĩa đúng. Kiểm câu hỏi ngữ nghĩa, không thay mọi 和 bằng 对.
- **R1-386-32** — 喂，你好！ (Wèi, nǐ hǎo!) — A lô, xin chào! Mẫu mở đầu cuộc gọi, tạm theo wèi của đề cương. Còn chờ xác minh biến thể wéi và audio; không tuyên bố phát âm duy nhất.
- **R1-387-04** — 我妈妈是老师。 (Wǒ māma shì lǎoshī.) — Mẹ tôi là giáo viên. Đây là mẫu câu có chủ–vị, chỉ làm đối chứng. Cần bổ sung cụm chủ–vị đúng nghĩa cấu trúc trước khi duyệt; không gán câu này là cụm chủ–vị hoàn chỉnh.
- **R1-387-17** — 下雨了！ (Xiàyǔ le!) — Trời mưa rồi! Câu không có chủ ngữ hiển ngôn; phân tích phi chủ–vị cần đối chiếu thêm nguồn ngữ pháp. Mẫu đã có ở G60, chỉ bổ sung hướng giảng, không sao chép bộ bài.
- **R1-387-26** — 学校前边是医院。 (Xuéxiào qiánbian shì yīyuàn.) — Phía trước trường học là bệnh viện. Nơi chốn làm mốc, giới thiệu vật/địa điểm ở vị trí đó. So sánh với 是 phân loại, không tự động đổi sang 有.
- **R1-388-01** — 我是老师，他是学生。 (Wǒ shì lǎoshī, tā shì xuéshēng.) — Tôi là giáo viên, anh ấy là học sinh. Hai vế đặt cạnh nhau không liên từ; cần mô tả quan hệ theo ngữ cảnh, không chấm bằng exact-match dấu câu.
Mỗi gap phải có mục tiêu, mẫu, giới hạn cách dùng và bài gốc rõ nghĩa; ưu tiên lô 5–10 mục mới theo từ đã học, không tự nhập vào hai draft đã ghim. Không khẳng định mọi từ trong các mẫu nằm trong HSK1; kiểm bằng crosswalk 300 mục và từ điển trước khi sử dụng.

## Kiểm định offline
```sh
node scripts/check-hsk1-grammar-reverse.mjs
node --test tests/hsk1-grammar-reverse-test.mjs
```
Checker xác minh 74 local IDs đúng thứ tự theo 32/30/12 unit, liên kết không trùng với ID core/split của scope HSK1 và source hash pin tương ứng; direct cần ít nhất một core candidate, gap không có link. Exit 2 nếu sai cấu trúc/liên kết. Không kiểm hình ảnh, nguồn private, nhãn official, ý nghĩa hay toàn bộ mẫu; sourceCheck NOT_RUN, luôn NOT IMPORTED / NOT APPROVED. Cần review lại bảng khi sửa nguồn/scope; checker không tự đánh giá nội dung hoặc cấp phép. Hash pin lấy từ intake trước, không rehash bytes lần này.

## Checkpoint
Đối chiếu ngược HSK1 từ text đề cương PDF386–388 (in383–385; đọc lại lần này, đồng thời mở PDF389–391 HSK2), đọc đủ 2199 dòng nguồn HSK1 v2.0.0. Chia 74 đơn vị biên tập theo các nhóm/chức năng nhìn thấy (32/30/12 theo trang; KHÔNG phải số điểm official), 30 direct candidate/35 partial/9 gap chưa có mục riêng; 56/66 ID nguồn liên kết. Hồ sơ này + JSON ghi page/local ID/status/reference links; direct chỉ có căn cứ dạy, partial cần tách/bổ sung, gap không có mục riêng tìm được trong 66 ID (có thể có ví dụ gián tiếp). 9 phác thảo biên tập AI cho gap, gồm 1 đối chứng cần soạn tiếp; không coi ví dụ/MCQ nháp đã nghiệm thu hoặc đã đối chiếu từng từ. Checker chỉ integrity/links/coverage đúng 74 local IDs, đối chiếu scope HSK1/sha pin; 15/15 synthetic assertions JS thực chạy, Node CLI/runner mới chưa chạy. Baseline `4837b933dfe9338b8fe0d29c1c196c949f7d45e4b737fc66857b1ca9975d914a` #182/#183 test jobs 144771724241/144771747381 completed/success, log HSK2 scope Node 2/2 mỗi job, integrity PASS sourceCheck NOT_RUN; browser chưa xong lúc kiểm. #180/#181 completed/success. Thử render PDF qua container lần này ClientError; chưa xác nhận hình trang/bytes private; lần đọc ghép HSK2 JSON lỗi parse do input chưa đủ, chỉ dùng HSK1 cho reverse milestone này, không gán coverage HSK2. Không upload private source, không đổi draft01/02/ledger/catalog/runtime/candidate/Blueprint/IDs/schema learner/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact CI, reverse HSK2 (đọc riêng đủ 2398 dòng), xử lý 13 POS + 1 Pinyin, ưu tiên biên soạn gap HSK1 theo lô nhỏ và phản biện riêng, rights/audio/device/owner trước import. NOT IMPORTED / NOT APPROVED.

### CI cập nhật (2026-12-04)
Exact source 7a410f96925867522334a108574594eba83455a80a5c787df5594487b1b2f632, #184/#185 test jobs 144773826797/144773848965 completed/success; log reverse Node 2/2 PASS mỗi job, integrity PASS, 74 unit (30/35/9), sourceCheck NOT_RUN, NOT IMPORTED / NOT APPROVED. Browser còn chạy lúc kiểm. Reverse HSK2 xem [HSK2_GRAMMAR_REVERSE](HSK2_GRAMMAR_REVERSE.md), không sửa reverse HSK1.

### Biên soạn lô gap01 (2026-12-04)
[HSK1_GRAMMAR_GAP_BATCH_01](HSK1_GRAMMAR_GAP_BATCH_01.md) có 5/9 gap ở PDF386, 10 ví dụ/10 MCQ nhận biết. Token source check theo projection và crosswalk, 杯 grammar-only; chưa nghiệm thu nghĩa, ví dụ hoặc phát âm. Giữ trạng thái 30/35/9 của reverse reference; không nhập hoặc đổi nguồn. Bốn gap cấu trúc câu còn lại chờ lô kế tiếp.

### Biên soạn lô gap02 (2026-12-04)
[HSK1_GRAMMAR_GAP_BATCH_02](HSK1_GRAMMAR_GAP_BATCH_02.md) soạn 4 gap cấu trúc còn lại (PDF387–388), bổ sung phân tích span và ngữ cảnh; tổng hai lô 9/9 có nháp, 18 ví dụ/18 MCQ. Không thay trạng thái reverse reference 30/35/9, không coi đã duyệt. Kiểm phản biện độc lập từng ID và bài sản sinh/rubric trước nhập.

### Bổ sung partial01 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_01](HSK1_GRAMMAR_PARTIAL_BATCH_01.md) bổ sung 5/35 đơn vị partial PDF386, 14 ví dụ/14 MCQ, token reference ID only (không officialNumber trong khi migration BLOCKED). Không đổi reverse JSON/trạng thái 30/35/9, 30 partial chưa có lô bổ sung; 5 mục đã soạn vẫn cần rà phạm vi còn thiếu, độc lập/ledger/rights/audio/device/owner. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial02 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_02](HSK1_GRAMMAR_PARTIAL_BATCH_02.md) thêm 5/35 partial PDF386: ly hợp, thời lượng từ, mức độ, 在/正在, 再1; 20 ví dụ/20 MCQ, 22 target, 1 span dạng tách, reference ID only. Tổng 10/35 có draft bổ sung; 25 chưa có, không đóng coverage, reverse JSON 30/35/9 giữ nguyên. Phản biện/ledger/provenance/rights/audio/device/owner pending. NOT IMPORTED / NOT APPROVED.

### Rà soát partial02 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_02_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_02_REVIEW.md): rà 5 unit/20 example/20 MCQ, sửa 4 câu hỏi/2 bản dịch, ledger 50 pending, kiểm mirror Markdown/JSON; giữ 10/35 partial có draft, 25 chưa có, reverse 30/35/9 không đổi. Exact JS 29+29 assertions PASS; CI mới chưa xác minh tại thời điểm commit. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial03 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_03](HSK1_GRAMMAR_PARTIAL_BATCH_03.md): thêm 5 nhóm R1-386-19/22/26/28/31, 12 ví dụ/12 MCQ, token reference-ID-only; quan sát ảnh private PDF386, chưa gán chỉ số nghĩa. Tổng 15/35 partial có draft, 20 chưa có; reverse JSON/trạng thái 30/35/9 không đổi. 25 JS assertions PASS, mirror/Pinyin 12/12, CI mới chờ. NOT IMPORTED / NOT APPROVED.

### Rà soát partial03 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_03_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_03_REVIEW.md): rà 5 unit/12 example/12 MCQ, sửa 3 câu hỏi/1 bản dịch, ledger 34 pending, 10 pins; 25+29 JS assertions PASS, mirror/Pinyin 12/12. Giữ 15/35 partial có draft, 20 chưa có, reverse 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial04 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_04](HSK1_GRAMMAR_PARTIAL_BATCH_04.md): thêm 5 nhóm cấu trúc cụm PDF387 R1-387-01/02/03/05/06, 12 ví dụ/12 MCQ, 12 span theo token. Quan sát ảnh private và public cùng trang, đối chiếu BLCU; 29 JS assertions PASS, mirror/Pinyin 12/12. Tổng 20/35 partial có draft, 15 chưa có; reverse JSON 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Rà soát partial04 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_04_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_04_REVIEW.md): rà 5 unit/12 example/12 MCQ, sửa 4 câu hỏi/2 bản dịch, 3 regression span mới, ledger 34 pending, 11 pins; 32+33 JS assertions PASS, mirror/Pinyin/span 12/12. Giữ 20/35 partial có draft, 15 chưa có, reverse 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial05 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_05](HSK1_GRAMMAR_PARTIAL_BATCH_05.md): thêm 5 nhóm thành phần câu PDF387 R1-387-08/09/10/11/12, 18 ví dụ/18 MCQ/18 span. 32 JS assertions PASS, mirror/Pinyin 18/18; còn thiếu dạng vị ngữ đại từ/số từ độc lập, không coi coverage đã đóng. Tổng 25/35 partial có draft, 10 chưa có; reverse JSON 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Rà soát partial05 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_05_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_05_REVIEW.md): rà 5 unit/18 example/18 MCQ, chỉnh 7 câu hỏi, 4 regression answer-span mới, ledger 46 pending, 12 pins; 36+36 JS assertions PASS, mirror/Pinyin/span 18/18. Giữ 25/35 partial có draft, 10 chưa có, reverse 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial06 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_06](HSK1_GRAMMAR_PARTIAL_BATCH_06.md): thêm 5 nhóm câu ghép và tiếp diễn PDF388 R1-388-02/03/06/07/08, 15 ví dụ/15 MCQ/15 context, 6 split, 18 marker. 36 JS assertions PASS, mirror/Pinyin 15/15, projection 300 mục khớp. Tổng 30/35 partial có draft, 5 chưa có (R1-387-13/18/22, R1-388-09/12); reverse JSON 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Rà soát partial06 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_06_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_06_REVIEW.md): rà 5 unit/15 example/15 MCQ, chỉnh 7 câu hỏi, đổi 12 vị trí đáp án draft, 4 regression item coupling, ledger 40 pending, 13 pins; 40 core + 40 isolated review JS assertions PASS, mirror/Pinyin 15/15. Giữ 30/35 partial có draft, 5 chưa có, reverse 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.

### Bổ sung partial07 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_07](HSK1_GRAMMAR_PARTIAL_BATCH_07.md): 5 nhóm R1-387-13/18/22, R1-388-09/12, 18 ví dụ/18 MCQ, 14 span, 8 numeric, 46 core JS assertions PASS cô lập, 18/18 mirror/Pinyin. Exact union 35/35 nhóm partial có draft bổ sung; reverse JSON 30/35/9 không đổi, không đóng tiểu dạng/coverage, chưa nhập/duyệt. Cần review/ledger partial07 và audit remaining toàn bộ.

### Rà soát partial07 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_BATCH_07_REVIEW](HSK1_GRAMMAR_PARTIAL_BATCH_07_REVIEW.md): rà 5 unit/18 example/18 MCQ, sửa 6 prompt/nhiễu và giải thích giá, 2 bản dịch; explicit contextPeriod, 17 regression mới, ledger 46 pending, 14 pins; 63 core + 41 isolated review JS assertions PASS. Giữ 35/35 partial có draft, reverse 30/35/9 không đổi; audit từng tiểu dạng còn mở. NOT IMPORTED / NOT APPROVED.

### Audit tổng hợp partial01–07 (2026-12-04)
[HSK1_GRAMMAR_PARTIAL_AUDIT](HSK1_GRAMMAR_PARTIAL_AUDIT.md): exact 35 reverse IDs, 109 ví dụ/109 MCQ/554 token, 5 focus-gap/5 sense-index/25 sample-only, 288 pending; 29 core JS assertions PASS, 15 pins, source projection match. Focus-gap chỉ trong unit, chưa kết luận thiếu toàn giáo trình; reverse JSON 30/35/9 không đổi. NOT IMPORTED / NOT APPROVED.
