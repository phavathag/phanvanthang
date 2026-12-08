# HSK1 — I5 đợt 1: Rà soát ngữ nghĩa, Pinyin, ngữ pháp P01–P08

2026-12-08 · PARTIAL AUTHOR AUDIT / NOT APPLIED / NOT IMPORTED / NOT APPROVED / NO SCORE. [JSON registry](HSK1_SEMANTIC_AUDIT_I5_P01_P08.json) · [I4 task evidence](HSK1_INTEGRATED_TASK_EVIDENCE_I4.md).

Exact I4 0b2c05ba1131a545727e7fe6985b022bcca76c2a836ce454553adf2eafb66e8f: [#950](https://github.com/phavathag/phanvanthang/actions/runs/48088365543) and [#951](https://github.com/phavathag/phanvanthang/actions/runs/48088385561) attempt 1 completed success, 286/286 test and 67/67 browser each. Issue #3 remains closed for verified QA mitigation, historical failures retained. I5 tranche CI pending at commit.

I5 partial author audit P01–P08: 66 distinct target words (not new), 117 lines, 66 keys, 36 transfer cards, 34 reading checks, 14 grammar checks, 17 number examples, 4 half checks, 51/51 selected negative controls rejected across four actual author sessions. Four exact source blobs rechecked; public Chinese dictionaries selectively reopened, not all words. All proposals unapplied.

| Lô | Mục từ | Dòng | Khóa | Thẻ | Đọc | Grammar | Negative |
|---|---:|---:|---:|---:|---:|---:|---:|
| P01_P02 | 17 | 25 | 17 | 8 | 0 | 0 | 8 |
| P03_P04 | 16 | 31 | 16 | 8 | 10 | 5 | 12 |
| P05_P06 | 16 | 28 | 16 | 10 | 12 | 3 | 14 |
| P07_P08 | 17 | 33 | 17 | 10 | 12 | 6 | 17 |

Các lô giữ pin nguồn; 66/300 chỉ là phạm vi rà lại, không phải phê duyệt. 17 mẫu số và 4 bài một nửa ở P07–P08. Các kiểm thử chọn lọc không chứng minh mọi nghĩa, phát âm, âm thanh hoặc năng lực học viên. No raw source PDF/dictionary definitions.

## Danh sách quyết định và câu hỏi chưa áp dụng

| ID | Trạng thái | Ghi chú |
|---|---|---|
| I5-P01-01 | open-review | Thẻ chứa tuổi và quốc tịch, không có trường tên; không nâng thành lượt phối hợp nhiều trường. Không tạo CT17. |
| I5-P01-02 | retain-draft | Giữ từ vựng/Pinyin ghim; ghi khác biệt header/section hoặc thanh nhẹ; 学生 đã có I2, không tạo bản sửa trùng. |
| I5-P03-01 | retain-context | Nhà lớn theo cảnh kích thước nơi ở; không tuyệt đối hóa 很/非常/太. Không to không tự suy nhỏ; không đổi khóa. |
| I5-P05-01 | open-review | GB/T 6.1.4.2 tách demonstrative + classifier, 6.1.7 có ví dụ ghép zhègè trước danh từ; giữ mục từ PDF, hỏi phản biện cách phân đoạn theo ngữ cảnh, không coi 8 lỗi đã xác nhận. |
| I5-P05-02 | retain-draft | 一些 yìxiē dạy âm/yīxiē chính tả; P24 mới là target, không đếm thêm. |
| I5-P07-01 | open-review | Chưa thấy mẫu động từ 多 riêng trong selected P sequence scan. 多休息 là task formula, không bù POS. Ứng viên tương phản dư/thiếu một quyển, cần kiểm thêm CT/GP/entry và phản biện trước áp dụng. |
| I5-P07-02 | open-review | Hậu tố 前边/后边 có evidence; 外边 là mục ghép riêng, chưa xác nhận danh từ 边 trong phạm vi scan. |
| I5-P07-03 | open-review | Phương vị có mẫu; động từ 上/下 và lượng từ 下 cần kiểm scope riêng; mục ghép 上课/下班 không tự bù. |
| I5-P07-04 | retain-evidence | 在 động/giới/phó có ví dụ trực tiếp; không claim đã đạt kỹ năng. |

Các chi tiết dưới đây tổng hợp bốn hồ sơ tác giả đã thực hiện ở đúng blob nguồn; bỏ trạng thái gate cũ và mục bước tiếp đã lỗi thời. P01–P04 được lập trước I4, P05–P08 sau I4. Không biến báo cáo thành phản biện độc lập. Chỉ 4 batch pins được đọc lại ở lần đóng checkpoint này; kết quả nguồn/negative tests đến từ các lượt đã thực thi ghi dưới đây.

## P01–P02 — chi tiết kiểm tra tác giả

### 1. Phạm vi, trạng thái và nguồn

- Exact HEAD/PR #2 Draft: `74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd`, `feature/core-learning-020`, runtime Dev.20.97. [HANDOFF](https://github.com/phavathag/phanvanthang/blob/74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd/docs/HANDOFF.md).
- [P01–P02 exact JSON](https://github.com/phavathag/phanvanthang/blob/74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd/docs/HSK1_SEQUENCE_P01_P02.json) blob `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`. Đọc lại actual words, examples, additionalLines, transferLines, questions, lessons, transferCards, revision. I2 metadata levelLabel vẫn unapplied. Đây là kiểm tra lại lô cũ, không phải thêm 17 từ mới, không phải independent review hoặc milestone I5 đã hoàn thành.
- SHA-256 ba tệp Project được kiểm lại: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`; CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Render crop 17 hàng gốc trên PDF vật lý 80,81,83,84,85,87, xem montage; 17/17 số mục, cấp 1, chữ, Pinyin, POS khớp. 17/17 locator dòng CC-CEDICT khớp mặt chữ và raw reading. Không phân phối ảnh nguồn hoặc định nghĩa bulk.
- Nguồn Trung–Trung đã mở và đọc nội dung chọn lọc: [大家](https://www.zdic.net/hans/大家), [们](https://www.zdic.net/hans/们), [您](https://www.zdic.net/hans/您), [我们](https://www.zdic.net/hans/我们), [女士](https://www.zdic.net/hans/女士), [先生](https://www.zdic.net/hans/先生), [岁](https://www.zdic.net/hans/岁), [谁](https://zdic.net/hans/谁). Nguồn chính tả: [GB/T 16159-2012 bản văn](https://pinyin.info/rules/GBT16159-2012.html) §5.2, 5.5, 6.1.4, 6.1.5.6, 6.2.1.2, 6.3.2–3, 6.5.1–2. [Bản 1996 trên Shanghai Education Commission](https://edu.sh.gov.cn/yywz_zcfg_flfg/20150719/0015-yywz_1992.html) dùng để đối chiếu lịch sử ví dụ 中国人, không thay chuẩn 2012.

### 2. Rà 17 từ

| No. | Mục từ | Pinyin đề cương | POS | PDF | CEDICT line | Nhận định giới hạn |
|---:|---|---|---|---:|---:|---|
|26|大家|dàjiā|代|80|27978|Mọi người trong phạm vi, có thể gồm người nói. Không mặc định là 我们. Header/section Pinyin của 汉典 không nhất quán: giữ PDF + CEDICT.|
|124|们|men|后缀|83|8639|Giữ thanh nhẹ và viết liền từ gốc; giới hạn mẫu đại từ/danh từ chỉ người, không gắn thông thường sau danh từ có số lượng cụ thể. Không lấy header mén làm âm hậu tố.|
|148|你们|nǐmen|代|83|7535|Ngôi hai số nhiều; câu hỏi trực tiếp nhóm người nghe.|
|150|您|nín|代|83|42245|Kính trọng ngôi hai, không buộc người già. Giữ lời khuyên không dạy 您们 ở mẫu cơ bản, không phán biến thể tuyệt đối không tồn tại.|
|201|他们|tāmen|代|85|6198|Dạng ngôi ba số nhiều, nhóm nam hoặc hỗn hợp trong bài; không quy tất cả trường hợp ngoài bài.|
|202|它|tā|代|85|31902|Vật/con vật trong ngữ cảnh không nhân hóa; đồng âm 他/她.|
|203|它们|tāmen|代|85|31903|Nhiều vật/con vật xác định; không phân biệt chữ chỉ qua âm.|
|205|她们|tāmen|代|85|30122|Dạng chữ cụ thể nhóm nữ. Không dạy phân biệt bằng âm.|
|222|我们|wǒmen|代|85|43994|Bao gồm người nói; chưa xác định có gồm người nghe nếu thiếu ngữ cảnh.|
|66|国|guó|名|81|24269|Mục từ nước/quốc gia; bài chỉ nhận diện thành tố trong 中国. Không tính đã sản xuất từ độc lập.|
|142|男|nán|形|83|75120|Yếu tố mô tả giới nam trước danh từ trong tình huống hư cấu.|
|152|女|nǚ|形|83|29919|Yếu tố mô tả giới nữ, không đồng nhất danh xưng 女士.|
|155|女士|nǚshì|名|83|29950|Danh xưng lịch sự với phụ nữ, không xác định hôn nhân.|
|231|先生|xiānsheng|名|85|10577|Giữ sheng nhẹ theo PDF, CEDICT và ví dụ GB/T 6.2.1.2; 汉典 header shēng không phủ định cách đọc mục tiêu. Nghĩa xưng hô sau họ, không mặc định nghề/chồng.|
|199|岁|suì|量|84|60963|Đơn vị tuổi; số + 岁 làm vị ngữ trong câu tuổi cơ bản, không cần 是. Không mở nghĩa năm/mùa màng.|
|181|谁|shéi/shuí|代|84|101738|Hai cách đọc đề cương; dùng shéi trong mẫu, shuí không bị coi sai. Câu hỏi từ để hỏi, không cần 吗 trong mẫu cơ bản.|
|289|中国|Zhōngguó|名|87|3329|Tên nước; không suy quốc tịch pháp lý hoặc sắc tộc từ tên/hình/đáp giả lập.|

17/17 khớp nguồn cấp độ/chữ/Pinyin/POS/locator. Cách giải nghĩa tiếng Việt và giới hạn bài là nhận định cùng phía tác giả. 8 mục 汉典 được mở lại; 9 mục còn lại không tuyên bố đã đối chiếu Trung–Trung mới ở lượt này. Không sử dụng header từ điển đơn lẻ để thay Pinyin PDF; lưu cờ nguồn 大家, 们, 先生. 学生 là từ dùng lại: khác biệt PDF xuéshēng vs CEDICT xue2 sheng5 đã được I2 ghi nhận; không đổi cách đọc hoặc chấm âm.

### 3. Dòng mẫu / chính tả

Đọc 25 line IDs: E01–E17 (17), D01–D03 (3), T01–T05 (5). Không thấy sai nghĩa rõ trong phạm vi tình huống đã khai báo, không phải nghiệm thu tiếng Trung. Không audit mọi token vượt cấp lại (I1/I2 riêng). Các dòng E06/E07 dùng 猫 support nhận diện, có giải nghĩa; E13/E14 họ hư cấu; E10 chỉ đọc từ. 5 khác biệt giữa hai trường Pinyin đã hiện hữu:

| ID | Teaching | Orthography candidate |
|---|---|---|
|E17|Wǒ shì Zhōngguó rén.|Wǒ shì Zhōngguórén.|
|D02|Nǐ shì Zhōngguó rén ma?|Nǐ shì Zhōngguórén ma?|
|D03|Bù, wǒ bú shì Zhōngguó rén.|Bù, wǒ bù shì Zhōngguórén.|
|T03|Wǒmen bú shì xuéshēng.|Wǒmen bù shì xuéshēng.|
|T04|Wǒmen bú shì lǎoshī.|Wǒmen bù shì lǎoshī.|

GB/T 6.5.2 hỗ trợ giữ bù nguyên điệu trong chính tả, cho phép bú theo phát âm trong dạy học; không suy mọi hiện thực âm đã được kiểm. 中国人 viết liền là ứng viên chính tả theo quy tắc từ, mục CEDICT (I2) và ví dụ chuẩn cũ; bản 2012 không có ví dụ 中国人 trực tiếp trong phần đã đọc, không tuyên bố đã xác minh một ví dụ nguyên văn của 2012. Tách token trong hiển thị sư phạm được giữ; không chấm viết liền/tách. §5.5 hậu tố 们 viết liền; §6.1.5.6 số và lượng từ tách; §6.2.1.2 họ/danh xưng tách và danh xưng viết thường (có ví dụ xiānsheng). 你几岁 có hai thanh 3 liền, cần lưu ý cách đọc theo cụm; không tự biến điệu trên mọi trường Pinyin hoặc giả audio.

### 4. Câu hỏi, hoạt động và QA thực thi

- 17/17 written-recognition có 3 phương án khác nhau, key trỏ đúng mục từ theo officialNumber, scorePolicy none. Đọc cả phương án; chưa thấy hai đáp án cùng thỏa yêu cầu đã giới hạn. Q06–Q08 có ngữ cảnh chữ viết/không nhân hóa; Q10 chỉ kiểm thành tố 国; Q13–Q14 có điều kiện danh xưng; Q16 khóa nghĩa hỏi ai. Không biến key parity thành đánh giá ngữ nghĩa tự động hoặc kỹ năng nghe.
- 8/8 transferCards: P01-X1–X4 bốn tổ hợp vai giáo viên/học sinh, mẫu câu hỏi/đáp và fact.matches khớp; P02-X1–X4 bốn tổ hợp 8/9 tuổi và isChineseInScenario true/false, mẫu tuổi và phủ định/xác nhận quốc tịch khớp. Kiểm actual singular questionLineId P01, plural P02. Không sửa ID hoặc dữ kiện. Cả hai listening mode script-only/audio:null/noScore:true; chưa có audio/learner.
- V8 kiểm 17 question keys và 8 cards; 8/8 negative controls bị từ chối: key sai, lựa chọn trùng, bật điểm, role fact sai, model role sai, tuổi sai, đáp quốc tịch sai, question ID không tồn tại. Script một lần trong phiên đọc; không thêm checker vào repo, không tuyên bố chạy full CI.
- Mục cần làm rõ mới (proposal, applied:false): P02 openPractice nhắc tên vai A/B nhưng bốn transferCards không chứa trường tên trong responderPrivate/fact; A/B có thể chỉ nhãn vai. Không coi tên là field được kiểm; đề xuất ghi rõ “vai A/B là nhãn giả định; thẻ hiện tại chỉ kiểm tuổi và quốc tịch”. Nếu cần hỏi tên/giới thiệu nhiều trường, tái dùng F02/CT01 sau đúng mốc, đưa vào review riêng, không sửa roster/khóa, không tạo CT17 và không nâng T01.3/P. T02.1 hoặc T01.3 không được cộng thêm từ kiểm này.
- Mục làm rõ nguồn (proposal, applied:false): ghi chú 大家 rằng 汉典 có phân mục phát âm không nhất quán, nghĩa mọi người vẫn đối chiếu được trong phần 国语辞典; ưu tiên PDF/CC-CEDICT dàjiā. Giữ cảnh báo cũ với 们 và 先生. Không bịa lỗi nguồn chính thức hoặc thay phiên bản nguồn.

## P03–P04 — chi tiết kiểm tra tác giả

### 1. Phạm vi và nguồn

Exact branch `feature/core-learning-020`, commit `74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd`, file `docs/HSK1_SEQUENCE_P03_P04.json`, Git blob `5a1c505d068e869dbb6dbfb2b8cb8fa98ad1a7c4a87a37606624beca60470d2a`. Runtime Dev.20.97 unchanged. Không chỉnh dữ liệu ghim, overlay hay lịch. Tiếp nối preflight P01–P02, không tự đặt mốc hoàn thành hoặc vượt gate I3/I4.

Ba SHA-256 nguồn Project được tính lại và khớp pin: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`; CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`.

Thực hiện kiểm 16 hàng PDF vật lý 80–85 bằng text tọa độ 5 cột và render crop; đã nhìn lại montage. Đối chiếu trực tiếp đúng 16 dòng vật lý CC-CEDICT bằng mặt chữ giản thể và readingRaw. Kiểm thêm support 了 ở locator 4607, reading le5. Đọc text trang ngữ pháp 386–387 để xác nhận phạm vi, không tuyên bố mới kiểm hình từng hàng grammar. Đọc lại toàn bộ 31 dòng nội dung (16 E + 13 D + 2 R), 16 câu trắc nghiệm, 8 thẻ chuyển giao, 4 thẻ đọc/10 kiểm tra, 5 grammar check. Không phân phối ảnh PDF hoặc gloss từ điển.

### 2. Bảng kiểm mục từ

Mọi hàng dưới đây khớp mặt chữ nguồn, Pinyin, POS, levelLabel và raw CEDICT tại locator. Quyết định chỉ là đề xuất tác giả, không thay nội dung hoặc ID.

| Số | Từ | PDF | CEDICT dòng | Nhận xét |
|---|---|---:|---:|---|
| 171 | 认识 | 84 | 101454 | Giữ rènshi, quen/biết; không suy thân thiết, phân biệt 见. 汉典 đồng hướng về âm nhẹ và nghĩa quen/nhận biết. |
| 88 | 见 | 82 | 99979 | Giữ jiàn, lời hẹn 明天见; không suy đã quen hoặc buộc dạy xiàn. |
| 143 | 男朋友 | 83 | 75190 | Giữ nánpéngyou và nghĩa người yêu nam trong ngữ cảnh đã cho; không đồng nhất mọi bạn nam với người yêu. Không mở lại trang từ điển riêng của 男朋友 thành công trong lượt này. |
| 154 | 女朋友 | 83 | 29986 | Giữ nǚpéngyou, ü sau n; 汉典 header yǒu và có nhiều nghĩa, không thay cách ghi PDF. Không suy giới người nói. |
| 68 | 孩子 | 81 | 31711 | Giữ háizi, con/trẻ em; số con không cho biết tuổi. Nguồn CC-CEDICT được kiểm mặt chữ/âm; không khẳng định đã mở lại MOE mục 孩子. |
| 235 | 小朋友 | 85 | 34679 | Giữ xiǎopéngyǒu, yǒu thanh 3, đúng cả PDF/CC-CEDICT/汉典 header. Không suy quy tắc thanh nhẹ từ 朋友. |
| 1 | 爱 | 80 | 42832 | Giữ ài, tình cảm gia đình trong mẫu; không thiết lập mức độ tuyệt đối so với 喜欢. |
| 225 | 喜欢 | 85 | 22665 | Giữ xǐhuan theo PDF/CC-CEDICT; 汉典 header xǐ huān. Ghi nhận khác quy ước/biến thể, không chấm audio. 不喜欢 không suy ghét. |
| 25 | 大 | 80 | 27728 | Dà, kích thước trong bài; các cách đọc/ý nghĩa khác không mở rộng. |
| 234 | 小 | 85 | 34457 | Xiǎo, tính từ và tiền tố theo PDF; không mở toàn checkpoint tiền tố sớm. |
| 71 | 好 | 81 | 30128 | Hǎo, tính từ trong mẫu. Giữ levelLabel 1（2）（4） và POS chính/phụ; không đếm cấp phụ là từ HSK1 khác. |
| 79 | 很 | 81 | 40074 | Hěn vẫn thanh gốc 3, mức độ nghĩa theo ngữ cảnh; không dạy 很 bắt buộc với mọi tính từ. |
| 54 | 非常 | 81 | 118187 | Fēicháng, phó từ mức độ; không đặt thang độ cứng với 很. |
| 206 | 太 | 85 | 29092 | Tài, vượt mức hoặc cảm thán; đối chiếu E14 và D13, không mặc định tiêu cực. 汉典 xác nhận cả cách dùng vượt mức và mức độ cao. |
| 30 | 的 | 80 | 77293 | De thanh nhẹ, trợ từ kết cấu trong mẫu sở hữu; không áp dụng quy tắc có 的 cho mọi quan hệ. |
| 78 | 和1 | 81 | 21262 | Surface 和, hé, giữ đúng sourceHeadword 和1. Một mục từ, hai chức năng grammar 和1/和2. 汉典 ghi nhiều cách đọc và phân tích, không dùng nhãn từ điển làm khóa cho mọi ngữ cảnh. |

### 3. Phát hiện/đề xuất giới hạn, chưa áp dụng

- `E09/E10` 我家很大 / 我家很小: contextVi đã xác định kích thước nơi ở, bản dịch hiện tại "Nhà tôi lớn/nhỏ" phù hợp nhưng có thể hiểu theo quy mô gia đình. Đề xuất giữ context bên cạnh bản dịch, hoặc làm rõ "Nhà tôi rộng/nhỏ (về kích thước nơi ở)". Không coi đây là sai nguồn hoặc tự thay Pinyin.
- `E06/E11` 个: gè là âm từ điển đang dùng; có thể nhẹ ge trong lời nói. Giữ speechNoteVi, không ép một dạng âm thực tế hoặc đổi chính tả hàng loạt; chưa audio.
- `E05/R01`, `E10/D11`, `E12` chuỗi thanh 3: ghi thanh gốc, biến điệu theo nhóm nhịp. Không đổi mọi thanh 3 thành thanh 2. `D12` 不大 ghi bù dà trong chính tả, bú dà là chú thích đọc liền. Không đồng nhất `D12` với dữ kiện "nhỏ"; thẻ P04 dùng D11 cho small. `E14/D13` 了 là support công thức 108, lịch P19 vẫn giữ. Không suy hành động hoàn thành hoặc trước đó sách nhỏ.
- `Q12/Q13` khóa hěn / 非常 phân biệt dạng chữ, âm tiết hoặc nghĩa từ; không phải đánh giá chọn độ mạnh phù hợp ngữ cảnh, cũng không phải nghe. Không nâng điểm giao tiếp/nghe. `Q14` 太 được khóa bằng nghĩa vượt mức, không phải loại 很/非常 trong mọi câu.
- `GC01` hiện hỏi người cùng thực hiện hành động nào; có thể làm rõ "Trong câu này, 和同学 chỉ ai cùng học tiếng Trung với 我?" để khớp mục tiêu đối tượng đồng hành. Chỉ đề xuất wording, giữ checkpoint R1-386-23, line D06. `GC02/GC04` cùng E16 nhưng kiểm hai hành vi phân tích khác nhau: liên từ và chủ ngữ liên hợp; không tính như hai lượt giao tiếp.
- `P03-R-A/B` là lời tự giới thiệu hư cấu nhiều trường ở dạng văn bản; bằng chứng trực tiếp đọc (T01.4) và hỗ trợ sản xuất (T01.3), không tự tính thành lượt nói giới thiệu. `P03-X1–X4` chỉ hỏi sở thích, không biến thành kiểm tra toàn bộ thông tin cá nhân.

### 4. QA có thực hiện

Trên actual JSON đúng blob, kiểm 16/16 khóa đáp án khớp từ mục tiêu, không có phương án trùng, `scorePolicy:none`. 8/8 thẻ chuyển giao có link tới dòng thật, dữ kiện mô hình khớp phiếu; đủ 2×2 sở thích/vật và 2×2 sở hữu/kích thước. 10/10 reading check khớp card, field, dòng chứng cứ; 2 câu không nêu dữ kiện giữ null (tuổi con, giá sách). 5/5 grammar check khớp checkpoint của P04, line ID và trạng thái draft, không score. Hai listening đều script-only, audio:null và noScore:true.

12/12 negative controls bị từ chối trong kiểm tra V8 cùng phiên: sai khóa, trùng phương án, bật score, đổi dữ kiện sở thích, đổi dòng đáp, dùng "không to" thay "nhỏ", sai chủ, nguồn đọc không thuộc thẻ, bịa tuổi con, sai line grammar, bật score grammar, dùng dòng cùng thẻ nhưng sai trường. Đây là kiểm cấu trúc và đối soát quy tắc dự kiến, không phải independent semantic QA hoặc full browser CI. Không có checker mới trong repo.

### 5. Nguồn ngoài đã xem, 2026-12-08

- 汉典: [认识](https://zdic.net/hans/认识), [小朋友](https://zdic.net/hans/小朋友), [喜欢](https://zdic.net/hans/喜欢), [女朋友](https://zdic.net/hans/女朋友), [和](https://zdic.net/hans/和), [很](https://zdic.net/hans/很), [太](https://zdic.net/hans/太), [大](https://zdic.net/hans/大), [好](https://zdic.net/hans/好). Chỉ dùng phần mục từ phù hợp, không sao chép định nghĩa hoặc bài tập; lưu ý nguồn có nhiều nghĩa/cách phân tích khác. Không claim mở lại đủ 16 từ điển Trung–Trung. Quy tắc Pinyin đã ghim ở I2/I3; không coi preflight này là kiểm lại toàn GB/T.

## P05–P06 — chi tiết kiểm tra tác giả

- Baseline DEV `0b2c05ba1131a545727e7fe6985b022bcca76c2a836ce454553adf2eafb66e8f`, PR #2 draft; exact source `docs/HSK1_SEQUENCE_P05_P06.json` blob `864fa0966fa02c0451384b40603de58dc1153248b7eb27a5e9aa1a9ff97dd730` unchanged from I3/I4. Runtime `dev.20.97` unchanged. No new vocabulary or learner activity.
- Project syllabus SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; ability SHA-256 `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`; dictionary SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Three actual file hashes verified; PDF physical pages 80–87 selected rows extracted by coordinates, all 17 crop rows rendered and inspected; grammar pages 386–387 selected scope checked (387 render inspected). No raw dictionary definition table or source PDF redistributed.
- Actual V8 checks on exact Git JSON: 16 unique target entries, 28 unique example/dialogue/reading lines, 16 keys, 10 transfer cards (4 quantity, 4 ownership, 2 choice), 4 reading cards, 12 reading checks, 3 grammar checks; 14/14 deliberately invalid input checks rejected. Not a proof of pronunciation or actual mastery.

### 1. Từ vựng và quyết định của tác giả

All 16 target rows: PDF headword/Pinyin/POS/level and CC-CEDICT physical-line simplified/readingRaw match. No change to target list, IDs or counts. Chinese-Chinese references were re-opened selectively (本, 东西, 件, 哪, 那, 这, 些); remaining entries checked against project PDF/CC-CEDICT and author context, not all separately checked against public Chinese-Chinese definitions this turn.

| No. | Từ / Pinyin | PDF vật lý / dòng CEDICT | Nhận xét và quyết định dự thảo |
|---|---|---|---|
| 9 | 杯子 bēizi | 80 / 56379 | Giữ danh từ cốc/ly, không gộp với lượng từ 杯. zi nhẹ. |
| 10 | 本 běn | 80 / 55849 | PDF 本1, lượng từ sách/quyển. Không mở nghĩa gốc, vốn; Q02 hỏi lượng từ chuyên dùng, không phủ định mọi cách dùng 个. |
| 35 | 电脑 diànnǎo | 80 / 117437 | Máy tính, không mặc định máy bàn. Không ép dùng 个 khi học lượng từ sách/đồ. |
| 189 | 手机 shǒujī | 84 / 44541 | Điện thoại di động; không suy số điện thoại hoặc số máy từ 有手机. |
| 262 | 椅子 yǐzi | 86 / 58503 | Ghế; zi nhẹ. Lượng từ ngoài phạm vi chỉ tham khảo, không kiểm. |
| 295 | 桌子 zhuōzi | 87 / 57880 | Bàn; zh, zi nhẹ. Không ép đếm bằng 本/件. |
| 40 | 东西 dōngxi | 80 / 56587 | Nghĩa đồ vật/đồ đạc; phân biệt dōngxī chỉ phương hướng (CEDICT dòng 56586). MOE tách hai cách đọc. Không hỏi danh tính người bằng 什么东西. |
| 89 | 件 jiàn | 82 / 6608 | Lượng từ có phạm vi; 两件东西 hợp lý nhưng 两个东西 cũng có thể dùng. Q08 có điều kiện âm jiàn nên khóa không đánh đồng lựa chọn từ vựng với năng lực dùng lượng từ. |
| 131 | 哪 nǎ | 83 / 21855 | Hỏi lựa chọn; 汉典 còn ghi něi. Giữ nǎ theo PDF. Không biến mẫu có lượng từ thành quy tắc tuyệt đối (哪国人). |
| 132 | 哪个 nǎge | 83 / 21861 | Hỏi một lựa chọn. ge nhẹ; cách đọc khẩu ngữ něige là vấn đề nhận diện biến thể, không đổi mục từ hay tự tạo điểm. |
| 135 | 哪些 nǎxiē | 83 / 21860 | Hỏi thành viên tập hợp; không suy số lượng chính xác. |
| 138 | 那个 nàge | 83 / 109860 | Một đối tượng kia/đã nhắc. CEDICT và 汉典 cho căn cứ biến thể nèige, không coi sai phát âm. Không mở nghĩa từ đệm. |
| 141 | 那些 nàxiē | 83 / 109859 | Nhóm kia/đã xác định; không suy số. |
| 239 | 些 xiē | 85 / 5199 | Số lượng bất định, không giới hạn vật đếm được; MOE có ví dụ chất liệu. Không thêm mục 一些 sớm, không gán số cố định. |
| 281 | 这个 zhège | 87 / 107968 | Một đối tượng này/đã rõ; ge nhẹ. 汉典 ghi zhèi cho âm hợp, giữ dạng đề cương. |
| 284 | 这些 zhèxiē | 87 / 107965 | Nhóm này, không ấn định số lượng; không thêm 个 sau 些 trong mẫu cơ bản. |

**Support only:** no.258 一些, physical PDF 86, POS `数量`, source Pinyin `yìxiē`, dictionary line 398 `yi1 xie1`; actual source match. GB/T 6.1.3.2 gives yīxiē as an orthographic example; 6.5.2 generally uses original tone of 一/不 but permits tone sandhi notation in teaching. E14 already separates the two layers correctly; retain current support-only scope until P24. No credit as P05/P06 target.

### 2. Các dòng và giới hạn ngữ nghĩa

- E01–E06: vật hư cấu đã chỉ rõ. E02 four adjacent underlying tone-3 syllables wǒ yǒu liǎng běn; avoid assigning one deterministic spoken contour to the entire chain. E03/E05/E06 adjectives describe size only. No audio recheck.
- E07/E08: 东西 object sense, 件 target classifier but 个 also valid. E09: 哪本书 asks which book, not how many. E10/E11: ask which cup/group, not count. E12/E13: far relative to the agreed reference; E15/E16 near. E14 support-only; D01–D04 quantity (2/3); D05/D06 one preference; D07/D08 ownership; D09/D10 fictional nationality, reuse earlier P02 with actual source sentence IDs, no legal inference.
- R01/R02 assert presence/possession only. RC03 phoneCount unknown; RC10 exact book count unknown; RC11/RC12 cupOwner unknown. Never infer ownership from size/position. P06-S01 shared anchor M is fixed for both roles; all near/far C1/C2, S1/S2, B1/B2 combinations consistent. Scene design not administered and no proof that real learner UI hides private information.
- Q01–Q16 reviewed against target meanings. Q02 asks specialized book classifier; Q08 explicitly asks reading jiàn, so neither claims only one classifier is grammatically possible for every noun. Q07 differentiates general term 东西 vs specific objects. Q09–Q16 distinguish selection and demonstratives with specified context; no independent learner score.

### 3. Chính tả Pinyin: giữ nguồn, ghi câu hỏi phản biện

1. E14 一些: keep teaching `yìxiē` vs orthography `yīxiē` (as above).
2. D10 中国人: keep separate teaching token `Zhōngguó rén` vs existing joined orthography candidate `Zhōngguórén`; do not certify a unique modern segmentation or penalize whitespace. D09 哪国人 `nǎ guó rén` retains current separated candidate. Prior I2/P01-P02 note already tracks this; do not create duplicate fix.
3. NEW UNAPPLIED ORTHOGRAPHY REVIEW: eight lines E10/E11/E12/E13/E15/E16/D07/D08 use the lexicalized spellings nǎge/nǎxiē/nàge/nàxiē/zhège/zhèxiē for the separate syllabus entries. GB/T 6.1.4.2 generally separates 这/那/哪 from a following noun or classifier (cf. `nǎ zhāng bàozhǐ`), and 6.1.5.6 separates numbers and classifiers. Need reconcile lexicalized standalone pronouns and attributive/compositional analyses, especially E12 那个杯子 and E15 这个杯子. This is a question for independent review, not eight proven errors. Preserve exact PDF word-level spellings and token projections; no blanket splitting, no scoring, no applied patch. Classify contextual orthography separately from word-level metadata. No new language-standard compliance claim.

### 4. Ngữ pháp và kiểm thử

PDF physical 386: 名量词 lists 本/件; distinct 借用名量词 杯. 疑问代词/指示代词 groups support current question/demonstrative scope. Physical 387: 偏正短语, 主语, 定语 support the three structured checks. Scope only; no new checkpoint claim for entire group. P05 related quantity structures not checkpoint promoted.

| Check | Exact source | Decision |
|---|---|---|
| GC01 / R1-387-02 | D05 我喜欢这本书。 | Cụm thiên chính 这本书, 书 trung tâm; 这本 hạn định. |
| GC02 / R1-387-08 | E16 这些是我的书。 | 这些 chủ ngữ; không suy chính xác số sách. |
| GC03 / R1-387-11 | E15 这个杯子很小。 | 这个 định ngữ chỉ định, 杯子 trung tâm; không gán mọi 这个 là định ngữ. |

Actual exact Git JSON V8 checks: 16/16 question keys; 10/10 transfer cards with expected role/model/line mapping and cross-product cardinality; 12/12 reading key+field+same-card source mapping; 3/3 grammar ID+line+draft/score locks; both listening scripts audio:null, noScore:true; 1 support-only entry not counted. 14/14 negative controls rejected: wrong key, duplicate option, score enabled, wrong quantity, wrong object, wrong cup position, wrong book group, wrong choice, invented phone count, invented cup owner, wrong field from same card, foreign card source, wrong grammar line, grammar scoring. Negative cases are manually selected mutations of draft data, not exhaustive semantic tests. No runtime/browser run local.

### 5. Nguồn bổ sung đã đọc ngày 2026-12-08

- [GB/T 16159-2012 registry](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74), [text §§6.1.3.2, 6.1.4.2, 6.1.5.6, 6.5.2](https://pinyin.info/rules/GBT16159-2012.html). Standard registry confirms current; the text mirror provides examples; distinguish lexical choices not explicitly resolved there.
- [MOE 東西](https://dict.revised.moe.edu.tw/dictView.jsp?ID=48843), [件](https://dict.revised.moe.edu.tw/dictView.jsp?ID=5808&la=0&powerMode=0), [些](https://dict.revised.moe.edu.tw/dictView.jsp?ID=6936&la=0&powerMode=0). Regional/reference dictionary, not the official HSK list.
- [汉典 本](https://zdic.net/hans/本), [哪](https://zdic.net/hans/哪), [那](https://zdic.net/hans/那), [这](https://zdic.net/hans/这), [些](https://zdic.net/hans/些). Check meanings and variants, not additional HSK entries. No copied dictionary definitions.

## P07–P08 — chi tiết kiểm tra tác giả

- Exact DEV baseline `0b2c05ba1131a545727e7fe6985b022bcca76c2a836ce454553adf2eafb66e8f`, PR #2 draft, `docs/HSK1_SEQUENCE_P07_P08.json` blob `76f253b73c624c3a152022d434616f65ccf9660190b0fb30934efedd53efc2a4`. No source pin, runtime or learner data edit.
- SHA-256 checked all three private sources against I1: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. 17 target PDF rows compared by coordinates, rendered/visually inspected. Initial extraction for no.226 included a watermark glyph at x579.44, outside the table; narrowed POS column right bound to 570 and re-ran all rows successfully. Not a source mismatch. PDF grammar physical 386–388 extracted and rendered; 386 and 388 inspected. 17/17 CEDICT physical line simplified headword and readingRaw equality, three suffix/compound locators verified separately. No source raw file or definitions redistributed.

### 1. Từ vựng — quyết định tác giả

| No. | Mục từ | PDF vật lý / CEDICT line | Giữ / cần kiểm tiếp |
|---|---|---|---|
| 6 | 百 bǎi | 80 / 77114 | Đơn vị trăm; giữ dạng đầy đủ, 二百/两百 có mẫu. |
| 162 | 千 qiān | 84 / 16687 | Đơn vị nghìn; 两千/二千; không mở 万. |
| 7 | 半 bàn | 80 / 16847 | Số từ cấp 1, phó từ cấp phụ 4; 半本书 không phải một quyển nguyên. |
| 255 | 一半 yíbàn | 86 / 458 | Tỷ lệ một nửa; PDF yíbàn, CEDICT yi1 ban4, MOE có cả thanh gốc/biến điệu. Giữ ứng viên yībàn; không chấm nối/tách. |
| 46 | 多 duō | 81 / 27366 | Tính từ 很多, đại từ nghi vấn 多大. PDF còn động từ cấp 1; chưa thấy mẫu động từ riêng trong lô và scan sau; candidate cần phản biện, không mở số/phó từ cấp 2. |
| 180 | 少 shǎo | 84 / 34960 | E06 ít, D07 thiếu một quyển so với mốc; không đồng nhất ít với 0; không mở shào. |
| 47 | 多少 duōshao | 81 / 27436 | Hỏi lượng; có/không lượng từ tùy cấu trúc. Zdic và MOE ghi duō shǎo, giữ thanh nhẹ của PDF/CEDICT, không phủ định biến thể. |
| 41 | 都 dōu | 81 / 110135 | Bao quát nhóm xác định, không suy người ngoài nhóm; không mở dū. |
| 253 | 也 yě | 86 / 4378 | Thông tin tương đồng; phó từ, không phải liên từ nối danh từ. |
| 11 | 边 biān | 80 / 109749 | Nghĩa danh từ bên/mép; hậu tố bian ở 前边/后边. Cần tìm evidence danh từ riêng; không tính tổ hợp thay toàn nghĩa. |
| 80 | 后 hòu | 81 / 40089 | Hướng sau theo mốc; nghĩa thời gian để sau; không dùng entry hoàng hậu. |
| 110 | 里 lǐ | 82 / 99195 | Trong phạm vi; lǐ gốc, li nhẹ tùy ngữ cảnh. |
| 163 | 前 qián | 84 / 14428 | Hướng trước theo mốc chung, không đồng nhất bên trái ảnh. |
| 175 | 上 shàng | 84 / 1579 | Phương vị, động từ còn cần scope audit; 上课/上班 là mục ghép riêng, không tự tính đủ chức năng của 上. |
| 226 | 下 xià | 85 / 1899 | Phương vị; động từ/lượng từ cần scope audit; 下课/下班 là mục ghép riêng. |
| 212 | 外 wài | 85 / 27112 | Ngoài ranh giới đã xác định. |
| 272 | 在 zài | 86 / 24966 | Động từ vị trí E17, giới từ nơi chốn D11; giới từ thời gian P11/P12 D14, phó từ tiến hành P19/P20 D01 và GC01. Không coi vị trí là đang làm việc. |

Separate compounds (not new official standalone words): 前边 CEDICT 14600 qian2 bian5; 后边 40239 hou4 bian5; suffix 边 109750 bian5. Actual three line checks passed. Zdic direct 前边/后边 pages inaccessible in this session, no claim external tone agreement; local CEDICT and the actual syllabus are the source for the chosen distinction.

### 2. Câu mẫu, số và kiểm thử

- E01/E02 and D01/D02/D04: exact number vs shorthand. Independent restricted parser for the *existing full cardinal forms in this batch* checks 17 sample values and token strings; repeated 200/2000 variants deliberate. It is not a general Chinese number parser, not exhaustive 1–9999 coverage. N03/N09/N12 retain documented teaching variant for 一 in tens; no claim of one required spoken contour. E03 fragment 半本书 is not a sentence. E04 half of a known set; four H1–H4 cases validate 6→3, 10→5, 20→10, unknown→unknown; not score math as language skill.
- E05/E06 quantity description not exact number; D07 lacking one relative to needed count. D05 question of age because fictional age context supplied, not all 多大 questions ask age. E08/D08 都 group scope; E09 也 expresses shared preference. RC05 D04 + D08 explicitly contextualizes 他们 as the defined student group; without that context no global claim. RC03 book type, RC06 teacher count not provided.
- E10/E11/E13/D14/D15 orientation fixed by scene P08-S02. E12/E16/D10/D13 inside/outside; E14/E15/D09/D12 above/below. P08-S01 only two alternatives for each relation, not a rule about real space. A negative assertion alone does not prove one specific location outside scene. RC09 owner and RC12 teacher activity unknown. D11 locative prepositional phrase, not automatically progressive.
- 17/17 question keys checked (matching intended target and three distinct options), 10/10 transfer models/facts/questions (four quantity, four two-field location, two orientation), 4 reading cards and 12/12 reading field/source mappings, 6/6 R1 ID+line+session matches, 4/4 half facts. 17/17 deliberate negative controls rejected: wrong key, duplicate option, wrong numerical value, missing zero, wrong token, trailing zero, wrong quantity model, negation treated as specific below, reversed direction, invented owner, invented teacher activity, wrong field source in same card, wrong grammar line, grammar scoring, invented half total, wrong half value, odd total outside discrete even-book scope. These are author-defined structural/fact tests, not independent semantic or runtime tests.
- Both listening blocks script-only, audio null, noScore true; private/public fields specified in author design, no actual UI concealment/administration proven.

### 3. Grammar source (physical PDF 386–388)

| Check | R1 / exact line | Scope |
|---|---|---|
| GC01 | R1-386-10 / D01 | Số từ 百/零; số đầy đủ 105. |
| GC02 | R1-386-16 / E08 | 都1, phạm vi 我们. |
| GC03 | R1-386-20 / E09 | 也, thông tin tương đồng. |
| GC04 | R1-387-05 / E03 | 数量短语 半本 và danh từ trung tâm 书. |
| GC05 | R1-388-02 / E09 | 并列复句; 也 thuộc vế sau. |
| GC06 | R1-386-04 / E14 | 方位名词 上 với mốc 桌子. |

No new checkpoint or whole-group mastery claim. GB/T 16159-2012 §§6.1.5.2–3, 6.1.5.6, 6.5.2 support joining number units, separating classifiers and original tone/teaching distinction; no scoring whitespace. §6.1.1.1 separates nouns and locatives; examples include shān shàng and hé li. §6.1.9.1 also includes dàjiē shang, so retain contextual light-tone note rather than unconditional light tone. §6.1.7 includes joined zhègè before a noun; this is additional evidence against blanket splitting 这个 in P05–P06. Keep that earlier question OPEN for contextual analysis, not eight confirmed errors; source word spellings and tone metadata separate.

### 4. Cross-batch multi-function preflight (NEW)

Exact later P09–P31, 12 JSON blobs fetched, 778 unique top-level line IDs summed across batches (arrays with id/hanzi/tokens, within-batch dedup; excludes nested/other materials, so not an exhaustive all-curriculum semantic search). Selected direct token numbers 46/11/175/226/272. Verified anchors by reopening relevant JSON and line tokens/context. No edits.

| Function | Existing evidence | Decision |
|---|---|---|
| 在动/介/副 | P07/P08 E17/D11; P11/P12 D14 在上午八点; P19/P20 D01/D05/D14, GC01 | All three main functions have direct example evidence in sequence; time/place and progressive differentiated. Not an assessment pass. |
| 多动 | P07/P08 E05/D05 cover quantity adjective / interrogative. P29/P30 D16/D23 多休息 direct token 46, explicitly task-formula only (T10.1); not verb. | Keep unresolved main-level POS coverage question, not claim missing from all CT/GP/Foundation. Unapplied candidate after full scope check: fictional allocation two roles each expect two books, one has three; 我多一本书 vs 我少一本书. Clarify comparative baseline, verify idiomatic context independently; not a new official word or task. |
| 边名/后缀 | P07/P08 E10/E11/D14/D15 direct composed 前边/后边; P09/P10 E06 uses token 213 外边 as separate word. | No direct noun-edge sample identified in selected later token scan; retain question. Check bridge/GP/entry and avoid equating compounds with standalone production. |
| 上动 / 下动、量 | P07/P08 E14/E15 locative; later P13/P14 D07 上课 token 177, other compounds separate. | Retain open POS scope review; not certify verbs or classifier by compound occurrence. Need verify later all-scope materials and prerequisites. |

Source references re-opened: [MOE 一半](https://dict.concised.moe.edu.tw/dictView.jsp?ID=39970&la=0&powerMode=0), [MOE 多](https://dict.concised.moe.edu.tw/dictView.jsp?ID=9365), [MOE 邊](https://dict.concised.moe.edu.tw/dictView.jsp?ID=1580&la=0&powerMode=0), [MOE 多少](https://dict.concised.moe.edu.tw/dictView.jsp?ID=9405), [汉典 多少](https://zdic.net/hans/多少), [GB/T text](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.1.1, 6.1.5, 6.1.7, 6.1.9.1, 6.5.2. Selective public dictionary checks, not all 17 words individually cross-verified in Chinese-Chinese sources. No copied definitions.

## Tiếp theo

Verify exact I5 tranche CI, then P09–P10 and subsequent batches; resolve contextual Pinyin and multi-POS scope, independent AI review (neutral packets separate), rights/audio/learner/IME/device/owner. No CT17/import/score/approve/migrate/merge/deploy. Dev.20.97, MASTER BLUEPRINT, 300/300 initial vocabulary, 246/246 recognition, 95/100 shared writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G and release candidate unchanged.
