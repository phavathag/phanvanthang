# Lô HSK 1 thử nghiệm 02 — số lượng và ngày tháng

**DRAFT / NOT IMPORTED / NOT APPROVED.** 2026-12-04. Bản biên soạn mới nối sau [lô 01](HSK1_DRAFT_BATCH_01.md); không sao chép giáo trình tham khảo, không tạo catalog hay thẻ FSRS. Mọi ID chỉ dự kiến. Chưa cấp cho runtime. Không sửa lô 01/ledger đã ghim.

## 1. Căn cứ và phạm vi

- Đề cương dự án `新版HSK考试大纲1219.pdf` — HSK 考试大纲, 2025-11 发布 / 2026-07 实施. Đọc text PDF trang 80–87, xác định mục từ tại trang ghi trong bảng; số trang in = trang PDF trừ 3. Đọc PDF trang 5 (nhiệm vụ I–III) và 386–388 (đại từ hỏi, lượng từ, cấu trúc số lượng, thời gian). Không render/kiểm hình trang; chưa chứng nhận toàn bộ đề cương.
- Nguồn tham khảo `hsk3_all.json` dòng 1–303, 12 mục cấp 1; chỉ dùng đối chiếu chữ, Pinyin, POS và ID. **明天: reference ID 129 (dòng 132), mục chính thức 130 (trang in 80/PDF 83); mục chính thức 129 là 明年.** Không giả định hai hệ ID tương đương; không đổi ID nguồn hoặc tự sửa cấp của mục khác.
- CC-CEDICT bản dự án: tra trực tiếp 12 entry theo dòng trong bảng; CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), https://www.mdbg.net/chinese/dictionary?page=cc-cedict. Không chép định nghĩa tiếng Anh; ví dụ, giải nghĩa và câu hỏi viết mới. Ngày đối chiếu 04/12/2026; quyền phân phối/attribution còn pending.
- Đối chiếu Trung–Trung chọn lọc: [汉典 个](https://zdic.net/hans/%E4%B8%AA) và [汉典 两](https://zdic.net/hans/%E4%B8%A4); [北京科技大学 两/二](https://ltx.ustb.edu.cn/wxqy/zscl/bddd1e18b41c4d94bc42035c55f449eb.htm) (04/12/2026 đọc; bài 2019-08-06). Hỗ trợ phân biệt lượng từ 个, 两 trong cụm số lượng và 二 khi đọc số/tháng. Không kết luận mọi trường hợp 二 trước lượng từ là sai. Chưa đối chiếu Trung–Trung 12/12 mục.
- Pinyin mục từ theo đề cương: 个 gè; câu ví dụ dùng ge thanh nhẹ thường gặp sau số, 一 trước 个 đọc yí ge. Dùng dấu thanh từ điển cho âm tiết khác (không biến mọi thanh 3 theo ngữ cảnh). 学生 giữ xuéshēng theo lô 01. Không đặt câu hỏi chấm thanh điệu, chưa nghe TTS/giọng thật. Ngày tháng giả định, không mô tả lịch thực tế.

## 2. Trình tự và phương pháp

Dùng lại Foundation 36 từ và lô 01 (12 từ dự kiến); lô 02 chỉ học sau khi lô 01 đã được phản biện và đủ điều kiện. Ôn đến hạn trước; mỗi phiên 6 từ, xem cả phiên trước ghép câu, luyện nhớ chủ động, đọc và tự nói, không chấm nói bằng trắc nghiệm. Không đặt thời gian/điểm đỗ bắt buộc. Tách ngân hàng luyện và đề thi.

## 3. Số lượng người và sở hữu — hsk1-draft-03

Mục tiêu: hỏi có/mấy người, dùng 有/没有 và số + 个 + danh từ để trả lời; đối chiếu nhiệm vụ I/III trang in 2.

| ID dự kiến | Hanzi · Pinyin | Nghĩa và cách dùng | Ví dụ gốc | Reference ID / CC-CEDICT dòng |
|---|---|---|---|---|
| hsk1-draft-03-you | 有 · yǒu | Có, sở hữu; trong phiên dùng chủ thể + 有 + người/vật. | 我有一个姐姐。 Wǒ yǒu yí ge jiějie. — Tôi có một chị gái. | 263 / 55013 |
| hsk1-draft-03-meiyou | 没有 · méiyǒu | Không có; phủ định 有 trong ngữ cảnh sở hữu, chưa dạy cách phủ định sự việc trong quá khứ. | 我没有哥哥。 Wǒ méiyǒu gēge. — Tôi không có anh trai. | 122 / 63387 |
| hsk1-draft-03-ji | 几 · jǐ | Mấy, bao nhiêu; hỏi số lượng trong phạm vi nhỏ, theo mẫu 几 + lượng từ + danh từ. | 你有几个朋友？ Nǐ yǒu jǐ ge péngyou? — Bạn có mấy người bạn? | 85 / 38273 |
| hsk1-draft-03-ge | 个 · gè | Lượng từ phổ dụng, dùng đếm người trong phiên này; không thay được mọi lượng từ chuyên biệt. Trong cụm số lượng có thể đọc nhẹ ge. | 我有三个学生。 Wǒ yǒu sān ge xuéshēng. — Tôi có ba học sinh. | 60 / 8581 |
| hsk1-draft-03-liang | 两 · liǎng | Hai; thường dùng trước lượng từ trong số lượng, như 两个; khi đọc dãy số dùng 二. | 我有两个弟弟。 Wǒ yǒu liǎng ge dìdi. — Tôi có hai em trai. | 111 / 11503 |
| hsk1-draft-03-ren | 人 · rén | Người; danh từ chỉ người, dùng với số lượng trong phiên này. | 我家有五个人。 Wǒ jiā yǒu wǔ ge rén. — Gia đình tôi có năm người. | 170 / 5667 |

### Câu hỏi nhận biết và đọc (draft, không chấm nói)
1. `hsk1-draft-03-q-you` — Trong 我___两个朋友。, chọn từ để nói «tôi có hai người bạn».
   - A. 是 · B. 有 · C. 没有
   - Đáp án dự kiến: B. 有 diễn đạt việc có người/vật.
2. `hsk1-draft-03-q-meiyou` — Chọn từ để nói «tôi không có anh trai» trong 我___哥哥。
   - A. 有 · B. 是 · C. 没有
   - Đáp án dự kiến: C. 没有 phủ định việc có anh trai.
3. `hsk1-draft-03-q-ji` — Trong 你有___个朋友？, từ nào hỏi số lượng chưa biết?
   - A. 几 · B. 两 · C. 三
   - Đáp án dự kiến: A. 几 dùng để hỏi số lượng.
4. `hsk1-draft-03-q-ge` — Trong 三___学生, từ nào là lượng từ chỉ người được học trong phiên này?
   - A. 人 · B. 有 · C. 个
   - Đáp án dự kiến: C. 个 đứng sau số và trước danh từ 学生.
5. `hsk1-draft-03-q-liang` — Trong cụm ___个弟弟, chọn từ biểu thị đúng số lượng hai.
   - A. 三 · B. 两 · C. 五
   - Đáp án dự kiến: B. 两 biểu thị hai trước 个; không dùng 二 làm phương án nhiễu vì ngữ cảnh có biến thể.
6. `hsk1-draft-03-q-ren` — Trong 我家有五个___。, chọn danh từ mang nghĩa «người».
   - A. 人 · B. 书 · C. 老师
   - Đáp án dự kiến: A. 人 là danh từ chung chỉ người.

### Tự luyện nói — không có đáp án duy nhất
Hãy tưởng tượng mình có hai hoặc ba người bạn, hoặc chọn một số lượng người thân giả định. Hỏi 你有几个朋友？ và trả lời với số lượng giả định, sau đó nói một điều mình không có. Tự kiểm: 有/没有, số lượng + 个 + danh từ, 几 trong câu hỏi. Không yêu cầu tiết lộ gia đình thật.

## 4. Hỏi ngày tháng và thứ — hsk1-draft-04

Mục tiêu: phân biệt hôm qua/hôm nay/ngày mai, đọc và hỏi thứ/ngày/tháng đơn giản; đối chiếu nhiệm vụ II trang in 2.

| ID dự kiến | Hanzi · Pinyin | Nghĩa và cách dùng | Ví dụ gốc | Reference ID / CC-CEDICT dòng |
|---|---|---|---|---|
| hsk1-draft-04-jintian | 今天 · jīntiān | Hôm nay; mốc thời gian là ngày hiện tại. | 今天我学习汉语。 Jīntiān wǒ xuéxí Hànyǔ. — Hôm nay tôi học tiếng Trung. | 94 / 6126 |
| hsk1-draft-04-mingtian | 明天 · míngtiān | Ngày mai; ngày tiếp theo tính từ hôm nay. | 明天我学习汉语。 Míngtiān wǒ xuéxí Hànyǔ. — Ngày mai tôi học tiếng Trung. | 129 / 53100 |
| hsk1-draft-04-zuotian | 昨天 · zuótiān | Hôm qua; ngày ngay trước hôm nay. | 昨天是星期二。 Zuótiān shì xīngqī'èr. — Hôm qua là thứ Ba. | 297 / 53495 |
| hsk1-draft-04-xingqi | 星期 · xīngqī | Tuần; trong cụm 星期 + số dùng gọi ngày trong tuần; 星期一 là thứ Hai, không phải Chủ nhật. | 今天是星期三。 Jīntiān shì xīngqīsān. — Hôm nay là thứ Tư. | 243 / 53325 |
| hsk1-draft-04-yue | 月 · yuè | Tháng; trong ngày tháng dùng số + 月 để gọi tên tháng, chưa dạy nghĩa mặt trăng hay khoảng thời gian. | 今天是三月五号。 Jīntiān shì sānyuè wǔ hào. — Hôm nay là ngày 5 tháng 3. | 269 / 54911 |
| hsk1-draft-04-hao | 号 · hào | Ngày trong tháng khi đứng sau số; chưa dạy nghĩa số hiệu hay cách đọc khác. | 明天是六号。 Míngtiān shì liù hào. — Ngày mai là ngày 6. | 76 / 97170 |

### Câu hỏi nhận biết và đọc (draft, không chấm nói)
1. `hsk1-draft-04-q-jintian` — Từ nào chỉ ngày hiện tại (hôm nay)?
   - A. 今天 · B. 明天 · C. 昨天
   - Đáp án dự kiến: A. 今天 chỉ ngày hiện tại.
2. `hsk1-draft-04-q-mingtian` — Từ nào chỉ ngày ngay sau hôm nay?
   - A. 昨天 · B. 今天 · C. 明天
   - Đáp án dự kiến: C. 明天 là ngày mai.
3. `hsk1-draft-04-q-zuotian` — Từ nào chỉ ngày ngay trước hôm nay?
   - A. 明天 · B. 昨天 · C. 今天
   - Đáp án dự kiến: B. 昨天 là hôm qua.
4. `hsk1-draft-04-q-xingqi` — Trong cụm ___三 nghĩa là thứ Tư, chọn từ còn thiếu.
   - A. 今天 · B. 月 · C. 星期
   - Đáp án dự kiến: C. 星期三 là thứ Tư.
5. `hsk1-draft-04-q-yue` — Trong cụm 三___五号 nghĩa là ngày 5 tháng 3, chọn từ đánh dấu tháng.
   - A. 号 · B. 月 · C. 星期
   - Đáp án dự kiến: B. 月 đánh dấu tháng.
6. `hsk1-draft-04-q-hao` — Trong cụm 六___ chỉ ngày 6 của tháng, chọn từ đánh dấu ngày.
   - A. 号 · B. 月 · C. 星期
   - Đáp án dự kiến: A. 号 đứng sau số chỉ ngày trong tháng.

### Tự luyện nói — không có đáp án duy nhất
Dùng lịch giả định: hôm nay là thứ Tư, ngày 5 tháng 3. Hỏi 今天星期几？ và 今天几月几号？, rồi tự trả lời, nói ngày mai/hôm qua là thứ mấy. Tự kiểm: thứ tự tháng trước ngày, số sau 星期, 几 để hỏi. Không chấm cứng theo một cách viết; tình huống là giả định.

## 5. Crosswalk theo đề cương (không phải runtime IDs)

| Mục từ | ID tham khảo | Số mục chính thức | Trang in / PDF | Pinyin | POS chính thức | CC-CEDICT dòng |
|---|---:|---:|---|---|---|---:|
| 有 | 263 | 263 | 83 / 86 | yǒu | động từ | 55013 |
| 没有 | 122 | 122 | 80 / 83 | méiyǒu | động từ/phó từ | 63387 |
| 几 | 85 | 85 | 79 / 82 | jǐ | đại từ/số từ | 38273 |
| 个 | 60 | 60 | 78 / 81 | gè | lượng từ | 8581 |
| 两 | 111 | 111 | 79 / 82 | liǎng | số từ (两1) | 11503 |
| 人 | 170 | 170 | 81 / 84 | rén | danh từ | 5667 |
| 今天 | 94 | 94 | 79 / 82 | jīntiān | danh từ | 6126 |
| 明天 | 129 | 130 | 80 / 83 | míngtiān | danh từ | 53100 |
| 昨天 | 297 | 297 | 84 / 87 | zuótiān | danh từ | 53495 |
| 星期 | 243 | 243 | 83 / 86 | xīngqī | danh từ | 53325 |
| 月 | 269 | 269 | 83 / 86 | yuè | danh từ | 54911 |
| 号 | 76 | 76 | 78 / 81 | hào | danh từ/lượng từ | 97170 |

## 6. Kiểm tra và gate

Kiểm JS trên dữ liệu dùng để tạo Markdown: 2 phiên × 6 từ, 12 câu MCQ, 3 lựa chọn khác nhau mỗi câu, khóa trỏ target, mỗi phiên A/B/C 2/2/2; 12 Hanzi không trùng Foundation 36 và lô 01 12; 24 ID item không collision; 12 ví dụ có target và phân đoạn thủ công khớp nguyên câu, tất cả token thuộc từ đã học/dự kiến trong phiên. Không phải bộ tách từ tự động hay kiểm độc lập; 2 session IDs dự kiến hsk1-draft-03/04 khác lô cũ. Không thay ledger 01, chưa có checker riêng cho lô 02.

- [ ] Phản biện độc lập 12 mục, 12 ví dụ, 12 đáp án và 2 session; kiểm sự tự nhiên, Pinyin/ngữ pháp, phát âm ge và quy ước ngày tháng. Không lấy kết quả JS làm bằng chứng ngữ nghĩa.
- [ ] Rà crosswalk toàn cấp (đặc biệt sai khác 明天); bổ sung nguồn Trung–Trung và đối chiếu toàn bộ nghĩa/POS/ngữ cảnh.
- [ ] Rights, audio thật, Foundation, device QA, ledger riêng ghim digest; không sử dụng ledger 01 thay cho 02.
- [ ] Owner duyệt trước import/merge/deploy; kiểm append-only catalog, backup/FSRS và browser riêng. Giữ nguyên candidate Dev.20.19.
