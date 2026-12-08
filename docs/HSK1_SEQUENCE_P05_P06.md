# HSK1 — P05/P06: Đồ dùng, lượng từ, chỉ định và lựa chọn

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

[R2 review](#9-r2--rà-soát-và-mốc-chỉ-định) · [R1 fixed revision](https://github.com/phavathag/phanvanthang/blob/2a3693d563fba4ce0e1789547a8c68547b06fc83ed7e3e0a07e6a2f908cde6fa/docs/HSK1_SEQUENCE_P05_P06.md).

## 1. Căn cứ và giới hạn

- Exact [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json) blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`: 8+8 từ, 11+2 chữ nhận đọc, 0+0 chữ viết mới thuộc danh mục chung HSK1–2, ba R1 checkpoint tại P06. [P01/P02 R2](HSK1_SEQUENCE_P01_P02.json) `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`, [P03/P04 R2](HSK1_SEQUENCE_P03_P04.json) `5a1c505d068e869dbb6dbfb2b8cb8fa98ad1a7c4a87a37606624beca60470d2a`; giữ pin, 6 F/4 D (59 độc lập + 十一 tổ hợp) và hai lô 33 mục: 92 anchors đối chiếu chữ từ actual repo. Chưa coi đã học/đã duyệt.
- Thực mở ba tệp local Project: syllabus 406 trang SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; đều khớp. PDF80/82/83/84/85/86/87: tọa độ 16 hàng, render 16 crop và xem montage. PDF356–357: 13/13 chữ; PDF377: không có chữ viết chung mới ở hai slot; PDF386–388: ngữ pháp, PDF5 T03.1–4 vật dụng và T01.1–4 liên hệ danh tính; ability cấp 1 giao tiếp đơn giản đời sống. Không tuyên bố bản public mới nhất. Không commit file nguồn/crop.
- CC-CEDICT exact 16 line/reading pairs, 东西 dòng56587 dong1 xi5 (56586 dong1 xi1 khác nghĩa), 本1 dòng55849 đúng chức năng đếm; 哪 nǎ dòng21855, variant něi dòng21858; 那个 dòng109860 có alternate nei4 ge5. Giữ reading PDF, không chấm biến thể. Đọc 14 trang 汉典 (2 mục không truy cập: 杯子, 电脑; dùng [MOE 杯子](https://dict.revised.moe.edu.tw/dictView.jsp?ID=14757) và [MOE 電腦](https://dict.revised.moe.edu.tw/dictView.jsp?ID=46470&q=1&word=%E9%9B%BB)). 汉典 东西 có header dōng xī nhưng phần Quốc ngữ từ điển xác định dōng xi ở nghĩa đồ vật; 那些 có header nèi xiē/nǎ xiē, giữ nàxiē theo PDF và CEDICT; không coi các cách đọc header là lỗi tuyệt đối. Các bản dịch, câu, câu hỏi, thẻ tự biên soạn; không chép nguyên định nghĩa. CEDICT CC BY-SA 4.0; rights tổng hợp pending.
- Grammar: PDF386 nghi vấn 哪/哪些, chỉ thị 这个/那个/这些/那些, danh lượng từ 本/件; 些 được liệt kê là 量 ở từ vựng, không gán vào danh sách 8 专用名量词 trong grammar. PDF387 偏正短语/主语/定语, đối chiếu [Reverse map](HSK1_GRAMMAR_REVERSE.md); [Wordswing](https://hsk.wordswing.com/grammar/measure-words-basic/) và [Hanzistack](https://char.hanzistack.com/grammar/zhe-na-demonstratives-with-measure-words) chỉ nguồn dạy bổ trợ, không thay đề cương, không sao chép ví dụ; không tuyệt đối hóa quy tắc mọi 这/那/哪 đều cần lượng từ, ví dụ 这是书 hoặc 哪国人. P07 R1-387-05, P16 R1-386-07/R1-387-20, P24 R1-386-09/11 giữ nguyên. 
- [JSON canonical](HSK1_SEQUENCE_P05_P06.json) 16 từ, 16 mẫu +10 bổ sung +2 đọc-only (28 dòng), 16 câu nhận diện, 8 thẻ nói, 4 phiếu đọc/10 kiểm dữ kiện và 3 câu chức năng ngữ pháp. 1 hỗ trợ: 一些 Project no.258 PDF86 yìxiē (P24), CEDICT dòng398 yi1 xie1; E14 target 些 là thành tố, không tính 一些 thêm vào P06. Pinyin chính tả ứng viên theo policy R2/GB/T 16159-2012 [HTML](https://pinyin.info/rules/GBT16159-2012.html), giữ thanh gốc yīxiē và dạy phát âm yìxiē; D09/D10 segmentation candidate, không chấm khoảng trắng. Không kiểm 台/部/把/张 hoặc 杯 như từ mới; chỉ nêu giới hạn để tránh dạy sai lượng từ. Không có audio, chưa xác minh Hán Việt riêng. ID E/D/R/Q/RC/GC/X local, không tạo learner ID.

## 2. P05 — Đồ dùng và lượng từ

Ôn 书、这、那、什么、是、有、几、两、三、个、的、很、大、小. Mục tiêu: gọi đúng tên đồ vật quen thuộc, mô tả kích thước, hỏi đáp số lượng sách và món đồ trong tập hợp đã định. Chia 4+4 nếu cần, ôn đến hạn trước. Không đòi thông tin hoặc thiết bị thật.

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 9 / 80 | [杯子](https://dict.revised.moe.edu.tw/dictView.jsp?ID=14757) · bēizi / 名 | Cốc, ly. Danh từ chỉ vật đựng chất lỏng. Phân biệt 杯子 là vật với 杯 dùng làm lượng từ cho đồ uống; không mở thêm mục 杯 trong P05. | 56379 / bei1 zi5 |
| 10 / 80 | [本](https://zdic.net/hans/本) · běn / 量 (本1) | Quyển, cuốn (lượng từ). Chỉ nghĩa 本1 trong đề cương, dùng đếm sách/vở đóng quyển. Một mục từ, không dạy nghĩa gốc/vốn. Mẫu 两本书. | 55849 / ben3 |
| 35 / 80 | [电脑](https://dict.revised.moe.edu.tw/dictView.jsp?ID=46470&q=1&word=%E9%9B%BB) · diànnǎo / 名 | Máy tính. Chỉ máy tính, không mặc định máy để bàn. Lượng từ 台 không phải mục học P05/P06; dùng nhận diện và mô tả, không ép đếm bằng 个. | 117437 / dian4 nao3 |
| 189 / 84 | [手机](https://zdic.net/hans/手机) · shǒujī / 名 | Điện thoại di động. Không đồng nhất với 电话 (mục học sau) trong mọi ngữ cảnh. Dùng mẫu sở hữu; 部/台 là ghi chú tham khảo ngoài bài, không kiểm như từ mới. | 44541 / shou3 ji1 |
| 262 / 86 | [椅子](https://zdic.net/hans/椅子) · yǐzi / 名 | Ghế. Trong mẫu chỉ ghế ngồi; 把/张 là lượng từ tham khảo ngoài bài, không kiểm đếm ghế. | 58503 / yi3 zi5 |
| 295 / 87 | [桌子](https://zdic.net/hans/桌子) · zhuōzi / 名 | Bàn. Bàn để đồ/học/làm việc; 张 là lượng từ tham khảo ngoài bài, không kiểm đếm bàn. | 57880 / zhuo1 zi5 |
| 40 / 80 | [东西](https://zdic.net/hans/东西) · dōngxi / 名 | Đồ vật, thứ, đồ đạc. Chọn nghĩa sự vật, xi thanh nhẹ. Dōngxī chỉ đông–tây là entry khác, không đưa vào mục tiêu bài này. 东西 cũng có thể chỉ người trong ngữ cảnh đặc biệt, thường có sắc thái đánh giá; không dùng nó làm cách gọi người trung tính trong bài. | 56587 / dong1 xi5 |
| 89 / 82 | [件](https://zdic.net/hans/件) · jiàn / 量 | Món, cái (lượng từ). Đếm một số sự vật, quần áo, sự việc; bài dùng 两件东西. Không phải lượng từ vạn năng; 个 cũng có thể đi với 东西. Không chọn duy nhất 件 trong câu thiếu ý định. | 6608 / jian4 |

**Ngữ pháp:** số + lượng từ + danh từ. 本1 (sách), 件 (món đồ), ôn 个 khi thích hợp; 两本书/两件东西. Câu hỏi 几本书/几件东西. Không dùng 本/件 đếm ghế, bàn, máy tính; 台/部/把/张 ở đây chỉ ghi chú cho người biên soạn, không yêu cầu học hoặc làm bài; 杯子 là danh từ. 件 và 个 đều có thể đi với 东西, Q08 có điều kiện đọc jiàn để không gán một đáp án sai về ngữ nghĩa. 我有手机 không cho biết số lượng điện thoại hoặc số điện thoại liên lạc. 

**Phát âm:** bēizi/yǐzi/zhuōzi/dōngxi âm cuối nhẹ; 电脑 diànnǎo 4+3, 手机 shǒujī 3+1; 件 jiàn đồng âm 见. Không kiểm chữ bằng âm jiàn đơn lẻ; trong chuỗi wǒ yǒu liǎng běn và nǐ yǒu jǐ běn, biến điệu theo nhóm nhịp, không áp dụng máy móc một đường cao độ. 

| ID | Câu mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E01 | 这是杯子。 | Zhè shì bēizi. | Đây là cái cốc. |
| E02 | 我有两本书。 | Wǒ yǒu liǎng běn shū. | Tôi có hai quyển sách. |
| E03 | 我的电脑很大。 | Wǒ de diànnǎo hěn dà. | Máy tính của tôi lớn. |
| E04 | 这是我的手机。 | Zhè shì wǒ de shǒujī. | Đây là điện thoại của tôi. |
| E05 | 椅子很小。 | Yǐzi hěn xiǎo. | Ghế nhỏ. |
| E06 | 桌子很大。 | Zhuōzi hěn dà. | Bàn lớn. |
| E07 | 这是什么东西？ | Zhè shì shénme dōngxi? | Đây là vật gì? |
| E08 | 我有两件东西。 | Wǒ yǒu liǎng jiàn dōngxi. | Tôi có hai món đồ. |
| D01 | 你有几本书？ | Nǐ yǒu jǐ běn shū? | Bạn có mấy quyển sách? |
| D02 | 我有三本书。 | Wǒ yǒu sān běn shū. | Tôi có ba quyển sách. |
| D03 | 你有几件东西？ | Nǐ yǒu jǐ jiàn dōngxi? | Bạn có mấy món đồ? |
| D04 | 我有三件东西。 | Wǒ yǒu sān jiàn dōngxi. | Tôi có ba món đồ. |

**Nghe/nói:** D01→E02, D03→D04 chỉ script; khi có voice hợp lệ, ghi vật và số lượng trước khi mở chữ. 4 thẻ hỏi số 2/3, sách/món đồ; không lộ dữ kiện, chấp nhận câu đáp đúng nghĩa, ghi mức hỗ trợ. **Đọc:** phiếu P05-R-A/B ở §5, không suy số lượng điện thoại từ 有手机. **Viết:** 11 chữ nhận đọc mới; ôn viết 书、有、两、三、的、我 theo danh mục đã gặp, nhìn–chép–che–nhớ, không đếm chữ viết mới.

## 3. P06 — Chỉ định và lựa chọn

Ôn 这/那, 本/件/个, 书/杯子, 的/是, 谁/什么, 大/小. Mục tiêu: phân biệt hỏi một lựa chọn/nhóm và chỉ định gần/xa theo mốc; tiếp xúc hỏi quốc tịch mở từ P02, không đòi dữ kiện thật. Chia nhóm 哪/哪个/哪些 và 那个/那些/些/这个/这些. Giới thiệu 哪些/那些/这些 trong cặp tương phản, sau đó mới phân tích 些 trong 一些 (support P24).

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 131 / 83 | [哪](https://zdic.net/hans/哪) · nǎ / 代 | Nào, cái nào (để hỏi). Hỏi lựa chọn: 哪 + lượng từ + danh từ, như 哪本书. Có tổ hợp 哪国人; không biến quy tắc lượng từ thành tuyệt đối. CEDICT có entry něi, giữ nǎ theo PDF. | 21855 / na3 |
| 132 / 83 | [哪个](https://zdic.net/hans/哪个) · nǎge / 代 | Cái nào, người nào. Hỏi một lựa chọn trong nhóm đã xác định; có thể đứng thay cụm danh từ hoặc trước danh từ thích hợp. Không dùng 哪个书 thay mẫu ưu tiên 哪本书. ge nhẹ theo PDF. | 21861 / na3 ge5 |
| 135 / 83 | [哪些](https://zdic.net/hans/哪些) · nǎxiē / 代 | Những cái nào, những người nào. Hỏi các thành viên trong một tập hợp; câu đáp có thể nêu tập con, không suy số lượng cụ thể từ câu hỏi. Bài có hai nhóm sách để chọn. | 21860 / na3 xie1 |
| 138 / 83 | [那个](https://zdic.net/hans/那个) · nàge / 代 | Cái kia, người kia. Chỉ một đối tượng xa hơn hoặc đã được nhắc; ge nhẹ. CEDICT ghi nèige là cách đọc khác; chỉ dạy nàge, không kết luận biến thể sai. Không dạy từ đệm. | 109860 / na4 ge5 |
| 141 / 83 | [那些](https://zdic.net/hans/那些) · nàxiē / 代 | Những cái kia, những người kia. Chỉ nhóm xa hơn hoặc đã được xác định. Không đọc thành nǎxiē trong nghĩa chỉ thị của bài. Không suy số lượng chính xác. | 109859 / na4 xie1 |
| 239 / 85 | [些](https://zdic.net/hans/些) · xiē / 量 | Một số, vài (lượng từ bất định). Lượng từ biểu thị số lượng không xác định (có thể chỉ nhiều vật đếm được hoặc một lượng chất/vật không đếm riêng). Trong bài dùng 这些/那些/哪些 và 一些 với sách; không gán số cụ thể, không dùng 两些 như mẫu số + lượng từ thông thường. 一些 là mục riêng P24, chỉ hỗ trợ trước. | 5199 / xie1 |
| 281 / 87 | [这个](https://zdic.net/hans/这个) · zhège / 代 | Cái này, người này. Chỉ một đối tượng gần hơn hoặc đang được nói tới; ge nhẹ theo PDF. Chỉ dùng trong ngữ cảnh có đối tượng xác định. Không gán gần tuyệt đối trong mọi tình huống. | 107968 / zhe4 ge5 |
| 284 / 87 | [这些](https://zdic.net/hans/这些) · zhèxiē / 代 | Những cái này, những người này. Chỉ một nhóm gần hơn hoặc đang được nêu; không xác định số lượng. Dùng 这些书 hoặc đứng thay cụm đã rõ; không thêm 个 sau 些 trong mẫu cơ bản. | 107965 / zhe4 xie1 |

**Ngữ pháp:** 这本书/那本书/哪本书, 这个杯子/那个杯子, 这些书/那些书/哪些书. Có thể bỏ danh từ sau 这个/那个/这些/那些/哪个/哪些 khi đối tượng đã rõ (E10/E11/E13/E16); không mở rộng thành quy tắc lược danh từ sau mọi lượng từ. Câu hỏi đặc chỉ dùng từ hỏi ở vị trí thông tin chưa biết, không thêm 吗 ở mẫu đang học. 哪些 hỏi nhóm thành viên nhưng không quy định đáp án luôn phải nhiều hơn một; 些 không gán số chính xác. 这/那 có thể là chỉ định diễn ngôn; bài giới hạn mốc gần/xa chung. Ba checkpoint: R1-387-02/08/11, guided checks §6. D09 你是哪国人？ mở lại mẫu P02, D10 là một câu đáp vai Trung Quốc; không buộc câu trả lời duy nhất hay coi là bao phủ quốc tịch.

**Phát âm:** nǎge/nàge/zhège có ge nhẹ; nǎxiē/nàxiē/zhèxiē xiē thanh 1; phân biệt nǎ thanh 3 và nà thanh 4, zhè thanh 4, xiē; nǎ běn thường biến điệu khi đọc liền. E14 一些 Pinyin chính tả ứng viên yīxiē, nguồn PDF và dạy âm yìxiē; không gộp 些 với một số xác định. Không đánh giá phát âm khi chưa có audio.

| ID | Câu mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E09 | 你喜欢哪本书？ | Nǐ xǐhuan nǎ běn shū? | Bạn thích quyển sách nào? |
| E10 | 哪个是你的杯子？ | Nǎge shì nǐ de bēizi? | Cái nào là cốc của bạn? |
| E11 | 哪些是你的书？ | Nǎxiē shì nǐ de shū? | Những quyển nào là sách của bạn? |
| E12 | 那个杯子很大。 | Nàge bēizi hěn dà. | Cái cốc kia lớn. |
| E13 | 那些是我的书。 | Nàxiē shì wǒ de shū. | Những quyển kia là sách của tôi. |
| E14 | 我有一些书。 | Wǒ yǒu yīxiē shū. | Tôi có một số sách. |
| E15 | 这个杯子很小。 | Zhège bēizi hěn xiǎo. | Cái cốc này nhỏ. |
| E16 | 这些是我的书。 | Zhèxiē shì wǒ de shū. | Những quyển này là sách của tôi. |
| D05 | 我喜欢这本书。 | Wǒ xǐhuan zhè běn shū. | Tôi thích quyển sách này. |
| D06 | 我喜欢那本书。 | Wǒ xǐhuan nà běn shū. | Tôi thích quyển sách kia. |
| D07 | 这个是我的杯子。 | Zhège shì wǒ de bēizi. | Cái này là cốc của tôi. |
| D08 | 那个是我的杯子。 | Nàge shì wǒ de bēizi. | Cái kia là cốc của tôi. |
| D09 | 你是哪国人？ | Nǐ shì nǎ guó rén? | Bạn là người nước nào? |
| D10 | 我是中国人。 | Wǒ shì Zhōngguórén. | Tôi là người Trung Quốc. |

**Nghe/nói:** E10→D07/E11→E13, script-only. Cả hai vai dùng cùng mốc sơ đồ, không thay mốc khi đổi vai; người nghe cần ngữ cảnh để xác định 这/那, không yêu cầu nghe âm trần để xác định một vật thực. 4 thẻ cốc và nhóm sách gần/xa đổi độc lập, người hỏi không xem fact. **Đọc:** P06-R-A/B, nhận kích thước và nhóm sách của từng vai, không suy số quyển hoặc chủ cốc. **Viết:** nhận 哪/些; ôn chữ đã học 我、你、的、书、这、那、个、是, không thêm chữ vào danh mục viết chung.

## 4. Chữ nhận đọc mới

| Buổi | ID nhận đọc | Chữ/âm trong bài | Ghi chú |
|---|---:|---|---|
| P05 | 10 | 杯 · bēi | 木 bên trái, 不 bên phải; nhận đọc trong 杯子. |
| P05 | 11 | 本 · běn | 木 có thêm nét ngang phía dưới; lượng từ sách. |
| P05 | 36 | 电 · diàn | Nhận đọc trong 电脑. |
| P05 | 37 | 东 · dōng | Nhận đọc trong 东西. |
| P05 | 77 | 机 · jī | 木 bên trái, 几 bên phải; trong 手机. |
| P05 | 83 | 件 · jiàn | 亻 bên trái, 牛 bên phải; phân biệt chữ với 见 đồng âm. |
| P05 | 123 | 脑 · nǎo | Nhận hình chữ trong 电脑. |
| P05 | 163 | 手 · shǒu | Nhận đọc trong 手机. |
| P05 | 189 | 西 · xi (trong 东西) | Thanh nhẹ ở từ đồ vật; không suy âm nhẹ độc lập. |
| P05 | 217 | 椅 · yǐ | 木 bên trái, 奇 bên phải; trong 椅子. |
| P05 | 239 | 桌 · zhuō | 木 phía dưới; trong 桌子. |
| P06 | 119 | 哪 · nǎ | 口 bên trái, 那 bên phải; so với 那 đã học. |
| P06 | 200 | 些 · xiē | 此 ở trên, 二 ở dưới; trong 这些/那些/哪些. |

Không có sharedWritingNo mới (0/0). Không đưa mã nét hay hình động chưa kiểm chứng; 子 đã gặp, không tính lại. 西/xi là cách đọc trong 东西, không khẳng định thanh nhẹ độc lập. Không dùng viết tay như điểm thi HSK1.

## 5. Bài đọc có dữ kiện

Chỉ hiện vai, ngữ cảnh và Hanzi trước lượt. Mở Pinyin/bản dịch khi cần (ghi guided), không lộ fact/model/expected. Hai phiếu mỗi bài là ví dụ có cấu trúc, không đủ để kết luận năng lực; null nghĩa thiếu dữ kiện, không phải 0 hoặc false.

| Thẻ | Chữ Hán | Ngữ cảnh |
|---|---|---|
| P05-R-A | 我有两本书。 我有手机。 | Phiếu hư cấu do A nói. |
| P05-R-B | 我有三本书。 我有电脑。 | Phiếu hư cấu do B nói. |
| P06-R-A | 这个杯子很小。 那些是我的书。 | A nói từ mốc đã xác định, 这/那 theo mốc A. Có hai cốc và hai nhóm sách. |
| P06-R-B | 那个杯子很大。 这些是我的书。 | B nói từ mốc đã xác định, 这/那 theo mốc B. Có hai cốc và hai nhóm sách. |

| ID | Thẻ | Hỏi | Dữ kiện sau lượt |
|---|---|---|---|
| RC01 | P05-R-A | A có mấy quyển sách? | 2 |
| RC02 | P05-R-A | A có điện thoại di động không? | Có |
| RC03 | P05-R-A | Có biết A có mấy điện thoại không? | Không có dữ kiện |
| RC04 | P05-R-B | B có mấy quyển sách? | 3 |
| RC05 | P05-R-B | B có máy tính không? | Có |
| RC06 | P06-R-A | Cốc gần trong lời A được mô tả thế nào? | Nhỏ |
| RC07 | P06-R-A | Nhóm sách của A ở gần hay xa theo mốc? | Xa |
| RC08 | P06-R-B | Cốc xa trong lời B được mô tả thế nào? | To |
| RC09 | P06-R-B | Nhóm sách của B ở gần hay xa theo mốc? | Gần |
| RC10 | P06-R-B | Có biết chính xác B có bao nhiêu quyển trong nhóm này không? | Không có dữ kiện |

## 6. Bài nhận diện và chức năng ngữ pháp (không tính điểm nói)

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Chọn từ chỉ cái cốc/ly dùng để đựng chất lỏng. | 杯子 | 桌子 | 椅子 |
| Q02 | Chọn lượng từ chuyên dùng để đếm quyển sách: 两___书。 | 件 | 本 | 个 |
| Q03 | Chọn từ chỉ máy tính (không phải điện thoại di động). | 手机 | 桌子 | 电脑 |
| Q04 | Chọn từ chỉ điện thoại di động. | 手机 | 电脑 | 杯子 |
| Q05 | Chọn từ chỉ ghế ngồi. | 桌子 | 椅子 | 杯子 |
| Q06 | Chọn từ chỉ bàn để đồ hoặc làm việc. | 椅子 | 电脑 | 桌子 |
| Q07 | Chọn từ có nghĩa khái quát đồ vật, thứ, đồ đạc và đọc dōngxi ở bài này. | 东西 | 手机 | 杯子 |
| Q08 | Chọn lượng từ đọc jiàn dùng trong mẫu 两___东西. | 本 | 件 | 个 |
| Q09 | Muốn hỏi quyển sách nào, điền đại từ nghi vấn vào ___本书？ | 这 | 那 | 哪 |
| Q10 | Trong hai vật đã xác định, chọn từ dùng để hỏi cái nào. | 哪个 | 那个 | 这个 |
| Q11 | Chọn từ hỏi những cái nào trong tập hợp đã nêu. | 那些 | 哪些 | 这些 |
| Q12 | Chỉ một vật ở xa hơn theo mốc đã thống nhất, chọn từ nào? | 这个 | 哪个 | 那个 |
| Q13 | Chỉ nhóm vật xa hơn theo mốc đã thống nhất, chọn từ nào? | 那些 | 这些 | 哪些 |
| Q14 | Chọn lượng từ biểu thị số lượng không xác định, đọc xiē. | 个 | 些 | 本 |
| Q15 | Chỉ một vật gần hơn theo mốc đã thống nhất, chọn từ nào? | 那个 | 哪个 | 这个 |
| Q16 | Chỉ nhóm vật gần hơn theo mốc đã thống nhất, chọn từ nào? | 这些 | 哪些 | 那些 |

**Đáp án sau lượt:**

- Q01: A (杯子). 杯子 là vật đựng chất lỏng, không phải bàn/ghế.
- Q02: B (本). 本 là lượng từ chuyên dùng cho sách/vở đóng quyển trong mẫu này. Không kết luận 个 luôn sai trong mọi ngữ cảnh; yêu cầu chọn lượng từ chuyên dùng.
- Q03: C (电脑). 电脑 là máy tính; 手机 là điện thoại di động.
- Q04: A (手机). 手机 chỉ điện thoại di động.
- Q05: B (椅子). 椅子 là ghế; 桌子 là bàn.
- Q06: C (桌子). 桌子 là bàn.
- Q07: A (东西). 东西 là từ nghĩa khái quát, xi nhẹ. 手机/杯子 cũng là đồ vật nhưng gọi tên loại vật cụ thể; dōngxī chỉ đông–tây ở entry khác.
- Q08: B (件). 件 là jiàn và dùng được với 东西. 个 cũng có thể đếm 东西 nhưng không đọc jiàn; đây là nhận diện lượng từ có điều kiện âm/chữ, không phải bài đo năng lực dùng lượng từ tự phát.
- Q09: C (哪). 哪 mang ý hỏi lựa chọn; 这/那 có thể tạo câu xác nhận hoặc mảnh câu với ngữ điệu hỏi, nhưng không có nghĩa hỏi quyển nào.
- Q10: A (哪个). 哪个 là từ hỏi; 那个/这个 là từ chỉ định.
- Q11: B (哪些). 哪些 hỏi thành viên của tập hợp; không cố định số lượng đáp án.
- Q12: C (那个). 那个 chỉ một vật kia trong ngữ cảnh này.
- Q13: A (那些). 那些 chỉ nhóm kia, không ấn định số.
- Q14: B (些). 些 biểu thị lượng bất định; 个 và 本 thường đếm đơn vị riêng. Không gán 些 bằng một số cố định, không suy 一些 = đúng một món.
- Q15: C (这个). 这个 chỉ vật này theo ngữ cảnh; 哪个 là câu hỏi.
- Q16: A (这些). 这些 chỉ nhóm này; không suy bao nhiêu món.

| ID / R1 | Line | Câu hỏi | Mẫu giải thích |
|---|---|---|---|
| GC01 / R1-387-02 | D05 | Trong 这本书, phần nào giới hạn phạm vi, phần nào là danh từ trung tâm? | 这本 giới hạn quyển được nói đến; 书 là danh từ trung tâm. Cụm thiên chính với phần chỉ định + lượng từ và danh từ trung tâm. |
| GC02 / R1-387-08 | E16 | Trong câu này, cụm nào làm chủ ngữ? Nó chỉ một vật hay một nhóm? | 这些 là chủ ngữ, chỉ nhóm sách gần theo mốc. 这些 là đại từ làm chủ ngữ; 是我的书 là vị ngữ. Không tự suy số. |
| GC03 / R1-387-11 | E15 | Trong 这个杯子, từ nào làm định ngữ? Danh từ trung tâm là gì? | 这个 làm định ngữ chỉ định, 杯子 là trung tâm. 这个杯子 là cụm danh từ làm chủ ngữ; 很小 là vị ngữ. |

## 7. Thẻ giao tiếp

| ID | Dữ kiện tổ chức | Model sau lượt |
|---|---|---|
| P05-X1 | Sách, 2 | E02 |
| P05-X2 | Sách, 3 | D02 |
| P05-X3 | Món đồ, 2 | E08 |
| P05-X4 | Món đồ, 3 | D04 |
| P06-X1 | Cốc gần, nhóm sách gần | D07 + E16 |
| P06-X2 | Cốc gần, nhóm sách xa | D07 + E13 |
| P06-X3 | Cốc xa, nhóm sách gần | D08 + E16 |
| P06-X4 | Cốc xa, nhóm sách xa | D08 + E13 |

Tách askerPrivate, responderPrivate, fact/model; cả hai dùng một mốc chung ở P06 (hai cốc C1/C2, hai nhóm S1/S2). Người hỏi không biết sở hữu, người đáp không cần đọc mẫu trước. Nếu tự học đã xem mẫu thì guided. Không thu thông tin thật, không audio, không exact-match câu mở. T03.1–4 được hỗ trợ giới hạn: nhận tên, cỡ, số lượng và sở hữu; T01.2 liên hệ hỏi quốc tịch, chưa đủ transfer nhiều quốc gia; không nâng 59P/0S/0G.

## 8. Kiểm thử và checkpoint

Exact #882/#883 (P03/P04 R1) 4/4 completed/success, 286/67 steps each, shared coverage-chain/CT16/PWA normal/update/sealed readback. Exact parent `7329aae7398e8178d87529303f374b759fe4c346ac2499d29465f37ca966af8a` [#884](https://github.com/phavathag/phanvanthang/actions/runs/47988681213)/[#885](https://github.com/phavathag/phanvanthang/actions/runs/47988690554) test jobs 147215309876/147215340205 completed/success 286 steps each; browser 147215310158/147215340616 in_progress ở lần kiểm, chưa full PASS. No local browser or log/artifact download. New CI pending.

Actual local PyMuPDF coordinates/16 render crops viewed, 3 source hashes, CEDICT exact line lookup 16 + 一些; PDF text recognition 13 and shared writing inventory, grammar/task/ability. Public 14 汉典 pages + two MOE fallback, targeted grammar sources; not a license clearance. V8 on exact earlier anchors: 92 previous+16 unique targets, 13 recognition/0 writing, 3 R1 checkpoints, 28 token lines with 1 support, 16 answer keys (6/5/5), 8 role cards, 4 reading cards/10 checks (2 missing-data), 3 grammar checks, source pins and prerequisites, JSON roundtrip; 22/22 malformed controls rejected. Bounded structural/fact checks only, no new permanent checker/CI step. Word choice/orthography/semantic review still pending; not independent review. No actual learner or audio.

R1 next step (historical): bounded linguistic review, see R2 below. 108/300 initial content (35 F +73 draft), not completion. No extra blind packet without actual evidence. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, prior pins, 59P/0S/0G partial; 0 accepted audio, rights/independent/device/IME/owner gates open. No import/approve/score/migrate/merge/deploy; 0đ.

## 9. R2 — rà soát và mốc chỉ định

**Same-author AI, not independent / not imported / no score.** R1 JSON blob `6f0306a356f8573420430f92528fd0341257d1e2e203640e5a1d55c81175ff5a` at [fixed commit](https://github.com/phavathag/phanvanthang/blob/2a3693d563fba4ce0e1789547a8c68547b06fc83ed7e3e0a07e6a2f908cde6fa/docs/HSK1_SEQUENCE_P05_P06.json). Three actual local SHA-256 rechecked; coordinate text for 16 source rows and no.258, PDF356–357 13 recognition IDs, PDF377 0 overlap with 13 new characters and 11 previous writing locators, PDF386–388 grammar (386–387 rendered/viewed), PDF5 task I/III and ability PDF level 1. CEDICT exact lines for 16 targets, 一些 line398, 東西56586/56587, 哪21858 and 中国人3334. No new vocab crop render this turn; R1 visual evidence preserved. No raw private source published.

Selected public pages reopened: [本](https://zdic.net/hans/本), [件](https://zdic.net/hans/件), [东西](https://zdic.net/hans/东西), [哪](https://zdic.net/hans/哪), [哪个](https://zdic.net/hans/哪个), [那些](https://zdic.net/hans/那些), [些](https://zdic.net/hans/些). 一些 and both previous MOE fallback links inaccessible this turn; retain R1 references as historical, no claim all 16 public pages reread. CEDICT local rechecked all. [GB/T 16159-2012](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.3.2 (yīxiē), 6.1.4.2 (demonstrative/interrogative + classifier split), 6.1.5.6, 6.1.7 (example with joined zhègè, tone as in standard), 6.1.9.1 (de split or optional join for monosyllable), 6.5.2 (base tone 一/不 with teaching exception). Keep lexical spellings exactly as PDF for 这个/哪个/那个/这些/那些/哪些, not certify every segmentation. [OpenLearn nationalities](https://www.open.edu/openlearn/mod/oucontent/view.php?id=106502&section=5.1) HTML supports nǎ guó rén; [GB/T 1996 historical](https://edu.sh.gov.cn/yywz_zcfg_flfg/20150719/0015-yywz_1992.html) joined Zhōngguórén, replaced by 2012. Current D10 joined candidate preserved with token-separated layer, no spacing score or claim of unique form. Text snippet from HSK Standard Course 1 also shows separated form but screenshot failed, not used as visual evidence. No audio downloaded/accepted. Sources used for rules and scope, no copied lesson text.

### 9.1. Adjudication

16 word records, 28 sentence records and 16 question records have per-ID review in JSON. Six usage clarifications (电脑/手机/椅子/桌子/东西/些), ten contextual/speech notes, five question/feedback clarifications. All original Hanzi, both Pinyin layers and original 16 option/key sets preserved. No new official words. 台/部/把/张 are outside the lesson; do not imply they are necessarily upcoming HSK1 targets. 东西 can refer to a person in other contexts, often evaluative; teach neutral object sense only. 些 is indefinite quantity, countable or mass; no fixed number. E02 wǒ yǒu liǎng běn has four underlying third tones, not three; phrase grouping, no mechanical contour. E14 yīxiē orthography versus yìxiē teaching supported. D09 source-supported candidate, D10 joined candidate, not definitive certification. Q02 and Q08 specify specialized classifier/reading; Q09 distinguishes information question from a deictic confirmation, no claim other forms are always ungrammatical. GC01/03 clarify the phrase function. All 11 review-writing characters mapped to already exposed shared-writing IDs: 的 13, 个 21, 两 44, 那 52, 你 53, 三 59, 是 66, 书 67, 我 77, 有 90, 这 95. No new writing task requirement in HSK1.

### 9.2. Shared scene and choice transfer

R1 had only prose location labels. R2 defines one synthetic shared scene P06-S01 with a fixed anchor M, 6 object/group labels. Coordinates are symbolic, not distances; both roles face same reference point. The scene is common information, owner/preference only for responder and organizer. Group cardinality not specified. Use neutral labels, do not reveal answers by color, size or text. No evidence of actual rendered app or learner.

| Reference | Kind | Position |
|---|---|---|
| C1 / C2 | cup | near / far |
| S1 / S2 | book group | near / far |
| B1 / B2 | individual book | near / far |

Original 8 cards retain fact/model and keys; 4 P06 ownership cards now bind to exact object IDs. Add two choice cards reusing E09/D05/D06; no new sentence or word. In the role split only the respondent knows preferredBookPosition. Accept pointing/alternative correct speech after asking for clarification, no exact-match open score.

| ID | Ask | Hidden respondent fact | Model after attempt |
|---|---|---|---|
| P06-X1 | E10+E11 | C1+S1 | D07+E16 |
| P06-X2 | E10+E11 | C1+S2 | D07+E13 |
| P06-X3 | E10+E11 | C2+S1 | D08+E16 |
| P06-X4 | E10+E11 | C2+S2 | D08+E13 |
| P06-X5 | E09 | B1 | D05 |
| P06-X6 | E09 | B2 | D06 |

Reading: keep 4 original cards and 10 checks, add RC11/RC12: whether either card identifies ownership of its described cup. Both expected null (not given), not inferred from ownership of books. Thus 12 checks, 4 missing-information checks. SourceLineIds point to both lines of each respective card for unknown, no claim true negative. Retain role/Pinyin/answer hiding. All 3 grammar IDs remain. T03.1–4 and T01.2 support only, 59P/0S/0G unchanged.

### 9.3. Validation and CI

Exact P03/P04 R2 `7329aae7398e8178d87529303f374b759fe4c346ac2499d29465f37ca966af8a` [#884](https://github.com/phavathag/phanvanthang/actions/runs/47988681213)/[#885](https://github.com/phavathag/phanvanthang/actions/runs/47988690554) both runs 4/4 whole jobs success (286/67 steps, shared chain, CT16 ZIP, PWA browser/update/sealed readback). Exact parent `2a3693d563fba4ce0e1789547a8c68547b06fc83ed7e3e0a07e6a2f908cde6fa` [#886](https://github.com/phavathag/phanvanthang/actions/runs/47989419688)/[#887](https://github.com/phavathag/phanvanthang/actions/runs/47989425426) test jobs 147217762344/147217782932 success 286 steps, browser 147217762035/147217782504 in_progress at observation; no full PASS. No log/artifact download or local full browser. New exact CI pending.

Actual V8: 92 previous anchors from exact repo, 16 source records/13 recognition/0 new writing and 11 previous writing IDs, unchanged 28 token projections/16 keys, 10 transfer cards with shared scene role/fact mapping, 4 reading cards/12 checks, 3 grammar checks, gate/pin and round-trip validation; 23/23 mutation controls rejected. Bounded structure checks, not semantic proof, no new permanent checker/CI step. No new independent response supplied, no new blind packet. 108/300 initial content; unchanged Dev.20.97, MASTER BLUEPRINT, candidate, rights/audio/learner/IME/device/owner/independent pending. Next P07/P08 bounded source/prerequisite draft (9+8), no CT17/import/approve/score/migrate/merge/deploy; 0đ.
