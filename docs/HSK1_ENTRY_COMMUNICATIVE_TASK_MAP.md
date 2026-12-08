# HSK1 — cầu nối từ Foundation đến giao tiếp theo nhiệm vụ

2026-12-07 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Phạm vi và căn cứ đã đọc

- Tệp Project **HSK3.0考试能力描述.pdf**: 1 trang, 73253 bytes, SHA-256 `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`. Đọc trực tiếp văn bản và ảnh render trang 1. Mô tả cấp 1: có thể giao tiếp đơn giản bằng tiếng Trung trong tình huống sinh hoạt. Đây là mục tiêu tổng quát; tệp không quy định rubric, trọng số, số câu hoặc chuẩn chấm phát âm. Tệp được cung cấp trong Project, chưa xác minh thẩm quyền phát hành độc lập.
- Tệp Project **新版HSK考试大纲1219.pdf**: 406 trang, 4943759 bytes, SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Đọc phần nhiệm vụ cấp 1, trang PDF vật lý 5–8 (trang in 2–5); đối chiếu trực quan cả bốn ảnh render với text. Đọc trích xuất phần đầu và mục lục để xác định phạm vi; không xác nhận đây là byte của bản công khai mới nhất. Python kiểm 15 tiêu đề theo số Hán tự, 59 dấu gạch đầu dòng (4/4/4/4/4/4/4/5/4/3/4/4/4/4/3); lần regex rộng ban đầu nhận thừa dấu liệt kê trong thân câu và bỏ tiêu đề có watermark, đã sửa điều kiện, không dùng kết quả sai. Một gạch đầu dòng có thể chứa nhiều hành vi; 59 không phải số điểm, số kỹ năng độc lập hoặc số câu thi. Không commit tài liệu nguồn hoặc ảnh.
- Đọc catalog [Foundation](../content/foundation.json) exact blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`: 6 bài, 36 mục từ, 36 câu đánh giá hiện có, 1 practiceSentences (foundation-02). Đọc [draft 01](HSK1_DRAFT_BATCH_01.md) blob `20413cda93c57aab7f439143b676c18bf56eedae5371224d400a0d94cfe27258) và [draft 02](HSK1_DRAFT_BATCH_02.md) blob `2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd`: 4 bài dự kiến, 24 mục từ, có tự luyện nói mở; chưa nhập. Exact parent `93048a4ef7ea4f082a534f547e041040c378c34eabcf1f0d85b670d48927d210`. Ký hiệu F01–F06 là foundation-01–06, D01–D04 là hsk1-draft-01–04, không cấp ID learner mới.
- Chỉ rà **10 bài đầu lộ trình** nêu trên, không đánh giá mọi ngân hàng ngữ pháp, nghe/đọc thử HSK1, đề thi hoặc tất cả level 1–9. Số liệu dưới đây là phân tích thiết kế của AI, không phải đánh giá chính thức.

## 2. Bản đồ 15 nhóm nhiệm vụ

Các nhãn tiếng Việt là diễn giải ngắn, giữ thứ tự và phạm vi của tài liệu nguồn. Mức F = có mục tiêu/luyện nhận biết trực tiếp trong Foundation; D = có hoạt động đích trực tiếp trong draft (không có F tương ứng); S = chỉ có từ/ngữ cảnh hỗ trợ; N = chưa xác định hoạt động đích trong phạm vi 10 bài. F/D chỉ nói đã có một phần thiết kế, không nói làm được toàn bộ nhiệm vụ. Các đề xuất CT ở mục 3 không được tính vào hiện trạng này.

| Nhóm | Trang vật lý / in; số gạch | Mức; căn cứ hiện có | Khoảng trống trước khi coi là nhiệm vụ giao tiếp |
|---|---|---|---|
| I. Hỏi đáp thông tin cá nhân | 5 / 2; 4 | F — F02 tên, F05/F06 người thân; D01 danh tính, D03 số người | Hỏi/đáp hai chiều có thông tin riêng, nghe câu hỏi, đọc thẻ tên/tư cách; CT01 đề xuất. Không đòi dữ liệu thật. |
| II. Hỏi đáp thông tin sự kiện | 5 / 2; 4 | D — D04 thứ/ngày/tháng, F03/F04 số hỗ trợ | Đọc thông báo ngắn, hỏi đáp dữ kiện mới; CT03 đề xuất về ngày/thứ, chưa bao quát giờ, địa điểm, số điện thoại. |
| III. Hỏi đáp thông tin đồ vật | 5 / 2; 4 | D — D02 chỉ và nhận diện vật; D03 cấu trúc sở hữu (chủ yếu người) | CT02 đề xuất hỏi/đáp về sách và sở hữu; chưa dạy đầy đủ lượng từ đồ vật, kích thước/chất lượng hoặc đọc nhãn. |
| IV. Hỏi đáp thời tiết | 5–6 / 2–3; 4 | N | Cần ngữ cảnh hỏi–đáp và đọc thông tin thời tiết đơn giản. |
| V. Hỏi đáp thông tin môi trường/nơi chốn | 6 / 3; 4 | S — D02 có 学校 nhưng không đủ hoạt động hỏi về môi trường | Đặc điểm, vị trí, sở thích và đọc biển chỉ dẫn. |
| VI. Giao tiếp lời nói hằng ngày | 6 / 3; 4 | F — F01 các lời chào/lịch sự, câu tình huống; F02 giới thiệu; D01 hỏi tên | Cần phản hồi qua lượt nói (CT01), nghe thực tế, yêu cầu đơn giản và đọc tin nhắn. |
| VII. Hỏi đáp sở thích ăn uống | 6 / 3; 4 | N | Thực đơn/đồ ăn, hỏi sở thích, bữa ăn; chưa ánh xạ trong 10 bài. |
| VIII. Hỏi đáp thông tin đi lại | 6–7 / 3–4; 5 | N | Phương tiện, lịch trình, hỏi đường, đọc thông tin chuyến đi. |
| IX. Hỏi đáp thông tin hàng hóa | 7 / 4; 4 | N | Tên hàng, giá, có hàng, ý định mua, đọc nhãn. |
| X. Báo bị bệnh/thăm bệnh | 7 / 4; 3 | N | Nói nhu cầu đi khám, hiểu lời dặn đơn giản, thăm hỏi. Không biến thành tư vấn y tế. |
| XI. Trao đổi hoạt động giải trí | 7 / 4; 4 | N | Hỏi sở thích, kế hoạch, thời gian/địa điểm hoạt động. Từ chỉ sách không tự chứng minh luyện sở thích. |
| XII. Giới thiệu tình hình học tập | 7–8 / 4–5; 4 | D — D02 nói nội dung học, D04 ngày học | Đọc thời khóa biểu, hỏi/đáp môn học và giờ học; CT03 là bước nhỏ theo ngày, chưa phải thời khóa biểu đầy đủ. |
| XIII. Trao đổi tình hình trường học/hoạt động sau giờ học | 8 / 5; 4 | S — F06 bạn học, D01/D02 giáo viên, học sinh, trường | Cần đối thoại cụ thể về trường và hoạt động sau giờ, đọc thông tin học sinh/lịch. |
| XIV. Trao đổi thông tin công việc | 8 / 5; 4 | S — D01 từ chỉ giáo viên, dùng để giới thiệu danh tính | Chưa có nhiệm vụ hỏi giờ/nơi làm, công việc và đọc thông tin nghề nghiệp. Mô tả tổng quát sinh hoạt không loại bỏ nhóm này. |
| XV. Hỏi đáp ẩm thực truyền thống Trung Quốc | 8 / 5; 3 | N | Đồ ăn/uống, sở thích, đọc thực đơn; tránh khái quát hóa mọi người Trung Quốc. |

Tổng trong phạm vi này: F 2, D 3, S 3, N 7. Năm nhóm có một phần thiết kế trực tiếp; **không** diễn giải là 5/15 nhiệm vụ đã đạt hoặc 33% HSK1. Bảy nhóm chưa có thiết kế đích trong phạm vi 10 bài; ba nhóm chỉ hỗ trợ từ/ngữ cảnh. Không đổi trạng thái nguồn hoặc nghiệm thu của bài. [Coverage kỹ thuật](FOUNDATION_PRACTICE_COVERAGE.md) là kiểm generator, không đo giao tiếp. HSK1 listening/reading draft đã có hồ sơ riêng, cần ánh xạ riêng khi mở rộng rà soát; 0 audio được nghiệm thu không đổi.

## 3. Ba hoạt động cầu nối dự thảo

Mục đích là chuyển từ nhận biết/chọn đáp án sang lấy thông tin thiếu từ người đối thoại và dùng thông tin trong một tình huống. Mỗi bài 3–6 phút là đề xuất thiết kế, không phải thời lượng thi. Chỉ triển khai khi các bài tiên quyết thực sự khả dụng/đủ gate. Không lấy điểm MCQ làm kết quả nói. Hai vai A/B dùng dữ kiện giả lập; có thể tự đóng hai vai (xem thẻ, che, nhớ và diễn lại) nhưng khi tự làm không gọi đó là kiểm giao tiếp hai người hay đánh giá nghe độc lập. Không yêu cầu tài khoản, microphone, tải dữ liệu lên mạng hoặc thông tin cá nhân. Pinyin dưới đây chủ yếu dùng thanh từ điển, chưa xác nhận phát âm thực; dấu ở tên giả chỉ để gợi đọc; giữ khác biệt 学生 (xuéshēng trong draft, xuésheng theo CC-CEDICT đã ghi ở hồ sơ trước), 不 trước 是 có thể đọc bú trong lời nói. Chưa đối chiếu lại tất cả cách đọc với từ điển hoặc chính tả toàn câu trong lượt này.

### CT01 — gặp người mới: tên và vai trò

- Nhóm I/VI; tiên quyết F01, F02, D01. Chuẩn bị hai thẻ riêng: người học A không xem thẻ B và ngược lại. Đọc thẻ của mình; chào, hỏi tên và hỏi có phải giáo viên không; trả lời theo thẻ và chào tạm biệt. Đổi vai/thẻ để không chỉ nhớ một đáp án.
- Thẻ chỉ dùng tên giả và vai trò, không dùng ảnh/ID thật. Các dòng sau là hỗ trợ và mẫu phản hồi cho người soạn, không đưa toàn bộ vào lượt truy hồi. Cho người học thử trước rồi mới mở gợi ý.

| Vai trò dòng | Hanzi | Pinyin |
|---|---|---|
| Thẻ A | 小安 · 学生 | Xiǎo Ān · xuéshēng |
| Thẻ B | 小林 · 老师 | Xiǎo Lín · lǎoshī |
| Chào | 你好！ | Nǐ hǎo! |
| Hỏi tên | 你叫什么名字？ | Nǐ jiào shénme míngzi? |
| Hỏi vai trò | 你是老师吗？ | Nǐ shì lǎoshī ma? |
| A nói tên | 我叫小安。 | Wǒ jiào Xiǎo Ān. |
| B nói tên | 我叫小林。 | Wǒ jiào Xiǎo Lín. |
| A phủ định | 我不是老师。 | Wǒ bù shì lǎoshī. |
| A nói vai trò | 我是学生。 | Wǒ shì xuéshēng. |
| B nói vai trò | 我是老师。 | Wǒ shì lǎoshī. |
| Kết thúc | 再见！ | Zàijiàn! |

Tự kiểm: lấy đúng tên và vai trò, biết điều chỉnh khẳng định/phủ định theo thẻ, chào/kết thúc phù hợp. Không bắt buộc nói đúng nguyên văn; ghi “đã thử / cần trợ giúp / chưa thử” riêng cho đọc thẻ, hỏi và đáp. Không gắn trạng thái đạt HSK hoặc tự chấm phát âm.

### CT02 — hỏi có sách không và xác định vật gần/xa

- Nhóm III; tiên quyết F02, D01, D02, D03. B chỉ xem một trong hai thẻ, A hỏi xem B có sách hay không. Sau lượt hỏi sở hữu, dùng sách thật hoặc biểu tượng do người học tự đặt gần/xa; hỏi tên vật. Có thể thay vị trí và đổi thẻ để buộc đổi câu trả lời.
- Thẻ không phải dữ liệu sở hữu thực; không dạy số lượng sách bằng 个, chưa mở rộng sang lượng từ 本.

| Vai trò dòng | Hanzi | Pinyin |
|---|---|---|
| Thẻ 1 | 我有书。 | Wǒ yǒu shū. |
| Thẻ 2 | 我没有书。 | Wǒ méiyǒu shū. |
| Hỏi sở hữu | 你有书吗？ | Nǐ yǒu shū ma? |
| Đáp có | 我有书。 | Wǒ yǒu shū. |
| Đáp không | 我没有书。 | Wǒ méiyǒu shū. |
| Hỏi vật gần | 这是什么？ | Zhè shì shénme? |
| Hỏi vật xa | 那是什么？ | Nà shì shénme? |
| Nhận diện gần | 这是书。 | Zhè shì shū. |
| Nhận diện xa | 那是书。 | Nà shì shū. |

Tự kiểm: phân biệt có/không đúng thẻ, chọn 这/那 đúng vị trí, nêu đúng đồ vật. Lượt dùng vật thật khác với lượt sở hữu trên thẻ; không suy rằng người có sách ở lượt này phải trả lời “có” ở lượt kia. Không chấm nói.

### CT03 — đọc thông tin ngày học và hỏi ngày/thứ

- Nhóm II và một phần XII; tiên quyết F02, F03, F04, D01–D04 (một số là tiền đề thứ tự bài; bảng kiểm token chỉ dùng trực tiếp F03/F04, D01/D02/D03/D04). B giữ thẻ lịch giả định, A chỉ biết chủ đề tiếng Trung. A hỏi ngày/thứ ngày mai; B tìm đúng dòng trên thẻ để trả lời; đổi vai. Hai dòng ngày liên tiếp và thứ liên tiếp trong lịch giả định, không liên quan ngày hiện tại của người học.
- Thẻ đọc theo trường thông tin ngắn, không tuyên bố là thời khóa biểu đầy đủ.

| Vai trò dòng | Hanzi | Pinyin |
|---|---|---|
| Tiêu đề | 汉语 | Hànyǔ |
| Dòng hôm nay | 今天：五月六号，星期一 | Jīntiān: wǔyuè liù hào, xīngqīyī |
| Dòng ngày mai | 明天：五月七号，星期二 | Míngtiān: wǔyuè qī hào, xīngqī'èr |
| Hỏi ngày | 明天几月几号？ | Míngtiān jǐ yuè jǐ hào? |
| Hỏi thứ | 明天星期几？ | Míngtiān xīngqī jǐ? |
| Đáp ngày | 明天是五月七号。 | Míngtiān shì wǔyuè qī hào. |
| Đáp thứ | 明天星期二。 | Míngtiān xīngqī'èr. |

Tự kiểm: lấy đúng ngày/thứ từ thẻ, phân biệt hôm nay/ngày mai, không buộc có 是 trong mọi câu. Biến thể thứ/ngày khác cần kiểm lịch và vốn từ trước khi thêm. Không coi việc đọc được thẻ là đã nghe hiểu; chỉ luyện nghe nếu có người đọc hoặc giọng local phù hợp đã kiểm chứng, không tự phát TTS hoặc chấm phát âm.

## 4. Kiểm tra thực tế và thứ tự triển khai

Đã đọc exact ba blob catalog/draft ở mục 1 qua GitHub. JavaScript thực kiểm 6 bài Foundation/36 câu, 4 heading bài draft và 60 đầu mục bề mặt không trùng nhau (36 hiện có + 24 draft); phân đoạn thủ công 27 dòng thẻ/mẫu của CT01/02/03, đối chiếu token từng dòng với đầu mục và bài tiên quyết.

| Hoạt động | Số dòng, gồm thẻ và mẫu | Lượt token (không tính dấu câu) | ID từ hiện có/dự kiến khác nhau | Tên giả ngoài danh mục |
|---|---:|---:|---:|---:|
| CT01 | 11 | 30 | 12 | 2 |
| CT02 | 9 | 28 | 10 | 0 |
| CT03 | 7 | 32 | 13 | 0 |
| Tổng | 27 | 90 | Không cộng vì trùng ID giữa hoạt động | 2 |

0 mục từ thường ngoài danh mục đã rà, 0 token thuộc bài ngoài tiên quyết khai báo; tên 小安/小林 chỉ là tên giả (4 lượt), không phải từ mới, không tạo ID. Đây là kiểm projection trong bộ nhớ từ nội dung connector, không phải chạy test app hoặc đọc lại 60 dòng PDF từ vựng. Các dòng mẫu có thể trùng cấu trúc/câu thường dùng đã xuất hiện ở draft; không khẳng định độc nhất. 27 dòng gồm cả dòng trùng có chủ đích, không phải 27 bài mới hay câu thi. Chưa kiểm ngữ nghĩa từng lựa chọn qua phản biện tách phiên, phát âm/audio, chính tả đầy đủ, quyền nguồn hoặc thiết bị; chưa có kết quả thực hiện của người học. Không đưa thẻ/mẫu hoặc ghi chú tác giả vào gói blind Q/S đang chờ; không dùng hoạt động mới thay nhiệm vụ độc lập.

Thứ tự đề xuất: CT01 sau D01; CT02 sau D03; CT03 sau D04. Mỗi hoạt động đi qua đọc thẻ → thử hỏi/đáp khi chưa thấy mẫu → xem gợi ý → đổi thẻ/vai → tự kiểm, không chấm điểm. Sau khi được xem xét riêng, mới cân nhắc dữ liệu hoạt động trong Learning Engine (không thay ID hoặc schema ở đợt này). Viết/gõ chữ là luyện tập hỗ trợ riêng, không suy diễn từ mục nhiệm vụ HSK1 rằng đề thi có phần viết. Trước mở rộng, đối chiếu các draft nghe/đọc hiện có với 15 nhóm để không nhân bản hoạt động; sau đó ưu tiên các nhóm còn trống trong lộ trình, theo nguồn từ vựng/ngữ pháp, không mở rộng số lượng trước chất lượng.

**Trạng thái:** tất cả CT01–CT03 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Không đổi Foundation, 4 draft đã ghim, neutral Q/S, runtime, schema, SRS, quyền phát hành hay candidate thiết bị. Không thêm nguồn public chưa xác minh. See [HANDOFF](HANDOFF.md).
