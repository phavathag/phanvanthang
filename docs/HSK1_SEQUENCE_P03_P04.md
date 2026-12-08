# HSK1 — P03/P04: Quan hệ, sở thích, mô tả và liên kết

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

[R2 review](#8-r2--rà-soát-và-đọc-hiểu-có-dữ-kiện) · [R1 fixed revision](https://github.com/phavathag/phanvanthang/blob/80f54dd5ac80209ef8ae1442abb076f884457f20fecbb367e194bc34204623d8/docs/HSK1_SEQUENCE_P03_P04.md).

## 1. Căn cứ và tiền đề

- [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json) exact Git blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`, P03/P04 8+8 từ, 7+6 chữ nhận đọc, 2+3 chữ viết chung. [P01/P02 R2](HSK1_SEQUENCE_P01_P02.json) exact blob `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`, giữ nguyên cả hai pin. Actual repo 6 Foundation/4 D: 59 mục độc lập (十一 tổ hợp), P01/P02 17; 76/76 anchors đối chiếu chữ, chưa coi là đã học hoặc duyệt.
- Lượt này thực sự mở 3 file Project: syllabus 406 trang, 4.943.759 byte SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; ability 73.253 byte `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`; CC-CEDICT 9.884.470 byte `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Hash khớp pin lịch sử. PyMuPDF lấy tọa độ 16 hàng tại PDF80–85 (trang in 77–82), render 16 crops và xem montage trực tiếp; 16 số/chữ/Pinyin/POS và cấp phụ. PDF356–357 nhận đọc, 377 viết chung, 386–388 ngữ pháp; PDF5 nhóm I (thông tin cá nhân) và III (đồ vật); ability cấp 1 giao tiếp đơn giản trong đời sống. Không xác nhận bytes bản public mới nhất, không commit PDF/crops/dictionary.
- Tra actual CC-CEDICT 16 mục theo dòng/readingRaw dưới; nguồn Trung–Trung: 汉典 từng mục (15 trang thành công), riêng 孩子 link 汉典 không tải được, thay bằng [教育部重編國語辭典修訂本](https://dict.revised.moe.edu.tw/dictView.jsp?ID=80056&la=0&powerMode=0), đối chiếu hai nghĩa trẻ em/con. 汉典 男朋友/女朋友 cũng ghi bạn nam/nữ ngoài nghĩa người yêu; bài giới hạn ngữ cảnh yêu đương hư cấu, không suy giới người nói. PDF/CC-CEDICT giữ nánpéngyou/nǚpéngyou/xǐhuan, dù header 汉典 ghi yǒu/huān; 小朋友 PDF và CEDICT cùng xiǎopéngyǒu. Không chép định nghĩa hay ví dụ nguồn; bản dịch, câu, thẻ tự biên soạn. CC-CEDICT CC BY-SA 4.0; rights tổng hợp pending.
- Grammar PDF386: 和1 giới từ, 和2 liên từ, 的1 trợ từ kết cấu; từ vựng no.78 chỉ một hàng 和1 có cả 介、连. 好 no.71 cấp 1（2）（4）, 形、（副）、（动）, giữ tính từ ở bài. PDF387: 联合短语, 形容词谓语句. Tham khảo [Zhang 2021](https://link.springer.com/article/10.1007/s10831-021-09225-z) về phụ thuộc ngữ cảnh của 很; [GB/T 16159-2012 HTML](https://pinyin.info/rules/GBT16159-2012.html) policy ứng viên từ R2, không xác nhận toàn bộ chính tả. Không yêu cầu 很 bắt buộc trong mọi câu, không chọn duy nhất giữa 很/非常 khi cùng hợp ngữ cảnh. 小— và 第— checkpoint tổng hợp P10; checkpoint toàn nhóm phó từ mức độ R1-386-14 là P25 theo Sequence (R1 ghi P25/P22 chưa chính xác); không chuyển checkpoint chỉ vì từ đã gặp. [Reverse map](HSK1_GRAMMAR_REVERSE.md) historical classifications không thay đổi.
- [JSON canonical](HSK1_SEQUENCE_P03_P04.json) gồm 16 từ, 16 mẫu theo từ và 11 dòng bổ sung, 16 bài nhận diện, 8 thẻ thực hành. Chỉ 1 support mới: 了 no.108 (P19), le5 CEDICT dòng 4607, nhận biết công thức 太…了 chứ không kiểm chức năng riêng. Các mã E/D/Q/X chỉ cục bộ, không tạo learner ID. Pinyin giữ thanh gốc, ghi biến điệu bằng speechNoteVi; candidate không là chứng nhận GB/T, không có audio. Hán Việt chưa xác minh, không tự điền.

## 2. P03 — Quan hệ và sở thích

Ôn 我/你/他/她, 有/没有, 几/个/两, 是/吗, 家人/朋友, 汉语/书. Mục tiêu: nhận ra/giới thiệu quan hệ và hỏi đáp sở thích đơn giản; không hỏi tình cảm hay đời tư thật. Học theo cụm nhận biết người (认识、见), quan hệ (男朋友、女朋友、孩子、小朋友), tình cảm/sở thích (爱、喜欢); có thể chia hai lượt 4+4.

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / reading |
|---|---|---|---|
| 171 / 84 | [认识](https://zdic.net/hans/认识) · rènshi / 动 | Quen, biết (một người); nhận ra. Trong bài chỉ việc quen/biết một người, không suy đã gặp nhiều lần hay thân thiết. Không đồng nhất với 见 là gặp/nhìn thấy. | 101454 / ren4 shi5 |
| 88 / 82 | [见](https://zdic.net/hans/见) · jiàn / 动 | Gặp; thấy. Dạy lời hẹn/chào 明天见, không suy 见 là đã quen. Dạng xiàn khác nghĩa, không đưa vào bài. | 99979 / jian4 |
| 143 / 83 | [男朋友](https://zdic.net/hans/男朋友) · nánpéngyou / 名 | Bạn trai (người yêu nam). Mục từ ghép; 汉典 cũng có nghĩa bạn nam trong ngữ cảnh khác. Trong bài nói rõ quan hệ yêu đương hư cấu; không suy giới của người nói hay hỏi quan hệ thật. | 75190 / nan2 peng2 you5 |
| 154 / 83 | [女朋友](https://zdic.net/hans/女朋友) · nǚpéngyou / 名 | Bạn gái (người yêu nữ). Tương tự 男朋友: nghĩa bạn nữ cũng có ghi ở 汉典; bài chỉ chọn nghĩa yêu đương hư cấu. Không đồng nhất mọi 朋友 với người yêu. | 29986 / nu:3 peng2 you5 |
| 68 / 81 | [孩子](https://dict.revised.moe.edu.tw/dictView.jsp?ID=80056&la=0&powerMode=0) · háizi / 名 | Trẻ em; con (của ai đó). Trong mẫu 有 + số + 个 + 孩子 nói số con; không nhất thiết nói về trẻ nhỏ khi chỉ quan hệ cha mẹ–con. zi thanh nhẹ. | 31711 / hai2 zi5 |
| 235 / 85 | [小朋友](https://zdic.net/hans/小朋友) · xiǎopéngyǒu / 名 | Em nhỏ, bạn nhỏ. Chỉ hoặc gọi trẻ em; không có ngưỡng tuổi cứng trong bài. PDF/CC-CEDICT ghi yǒu thanh 3; không tự suy từ 朋友 péngyou. | 34679 / xiao3 peng2 you3 |
| 1 / 80 | [爱](https://zdic.net/hans/爱) · ài / 动 | Yêu, thương. Trong mẫu tình cảm gia đình; cũng có thể nói sự yêu thích ở ngữ cảnh khác. Không thiết lập thang cường độ tuyệt đối so với 喜欢. | 42832 / ai4 |
| 225 / 85 | [喜欢](https://zdic.net/hans/喜欢) · xǐhuan / 动 | Thích, yêu thích. Dùng với người, vật hoặc hoạt động trong ngữ cảnh; bài tập trung sở thích. Phủ định 不喜欢, không đồng nhất không thích với ghét. PDF/CC-CEDICT huan thanh nhẹ; 汉典 header xǐ huān. | 22665 / xi3 huan5 |

**Ngữ pháp:** chủ thể + động từ + tân ngữ, 有 + số + lượng từ + danh từ, 不 + 喜欢, câu hỏi 吗. Phân biệt 认识 (quen/biết người) và 见 (gặp/thấy); 爱 và 喜欢 có vùng nghĩa chồng lấp, không ép thang mức độ. Chỉ nói mẫu quan hệ hư cấu. Hỏi sở thích mở cần từ để hỏi đã học (什么), nhưng buổi này chủ đích yes/no rồi chuyển giao; không cần tự cung cấp đời tư.

**Phát âm:** rènshi/xǐhuan/háizi thanh nhẹ âm cuối, nǚ giữ ü sau n; nánpéngyou/nǚpéngyou đọc theo nguồn, xiǎopéngyǒu giữ yǒu. Ôn thanh 3 theo nhịp (nǐ xǐhuan), 个 có thể nhẹ ge trong cụm; Pinyin chính tả giữ gốc. Không dùng CEDICT hoặc chữ Pinyin làm chứng cứ âm thật.

| ID | Câu mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E01 | 我认识他。 | Wǒ rènshi tā. | Tôi quen anh ấy. |
| E02 | 明天见！ | Míngtiān jiàn! | Ngày mai gặp nhé! |
| E03 | 她有男朋友。 | Tā yǒu nánpéngyou. | Cô ấy có bạn trai. |
| E04 | 他有女朋友。 | Tā yǒu nǚpéngyou. | Anh ấy có bạn gái. |
| E05 | 她有两个孩子。 | Tā yǒu liǎng gè háizi. | Cô ấy có hai người con. |
| E06 | 她是个小朋友。 | Tā shì gè xiǎopéngyǒu. | Em ấy là một bạn nhỏ. |
| E07 | 我爱妈妈。 | Wǒ ài māma. | Tôi yêu mẹ. |
| E08 | 我喜欢汉语。 | Wǒ xǐhuan Hànyǔ. | Tôi thích tiếng Trung. |
| D01 | 你喜欢汉语吗？ | Nǐ xǐhuan Hànyǔ ma? | Bạn thích tiếng Trung không? |
| D02 | 我不喜欢汉语。 | Wǒ bù xǐhuan Hànyǔ. | Tôi không thích tiếng Trung. |
| D03 | 你喜欢书吗？ | Nǐ xǐhuan shū ma? | Bạn thích sách không? |
| D04 | 我喜欢书。 | Wǒ xǐhuan shū. | Tôi thích sách. |
| D05 | 我不喜欢书。 | Wǒ bù xǐhuan shū. | Tôi không thích sách. |

**Nghe:** D01→E08, kịch bản hỏi đáp sở thích; nếu chưa nghe voice hợp lệ, chỉ là văn bản. Khi có voice, người nghe ghi thích/không thích và đối tượng trước khi xem chữ. Nếu đã đọc mẫu, ghi có hỗ trợ. Không đếm số lần nghe thành thành tích.

**Nói:** dùng 4 thẻ P03-X1–X4, đổi đối tượng 汉语/书 và thích/không thích, người hỏi không xem đáp án. Mẫu có thể trả lời ngắn hoặc đầy đủ; ghi lời thực, nghĩa nghe được và lần hỏi lại. **Đọc:** phiếu A: 我喜欢汉语。 我有两个孩子。 Phiếu B: 我不喜欢汉语。 我没有孩子。 Hai vai người trưởng thành giả lập; hỏi bằng tiếng Việt ai thích tiếng Trung, ai có hai con; không suy B ghét tiếng Trung hay tuổi con. R2 đã cấu trúc đủ bốn câu qua E08/R01/D02/R02 và các thẻ đọc, xem §8.2. **Viết:** nhận diện 7 chữ mới, luyện 爱/小 theo bảng dưới. Ôn lại 3 từ khó ở buổi sau.

## 3. P04 — Mô tả và liên kết

Ôn 大家/小朋友/朋友, 书/家, 爸爸/妈妈, 是/吗/谁. 8 từ chia cụm mô tả và mức độ (大、小、好、很、非常、太) với kết cấu (的、和). Có thể giới thiệu 的/和 trước các mẫu sở hữu; membership plan giữ nguyên. 

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / reading |
|---|---|---|---|
| 25 / 80 | [大](https://zdic.net/hans/大) · dà / 形 | To, lớn. Mô tả kích thước trong mẫu, không dạy các nghĩa tuổi, vai vế hay cách đọc khác tại đây; chữ 大 đã gặp trong 大家. | 27728 / da4 |
| 234 / 85 | [小](https://zdic.net/hans/小) · xiǎo / 形、前缀 | Nhỏ, bé; tiền tố 小—. Tính từ về kích thước; liên hệ cụm 小朋友 đã học, nhận biết sắc thái gọi trẻ/thân mật của tiền tố, không tự ghép vào mọi tên. Checkpoint toàn tiền tố vẫn P10. | 34457 / xiao3 |
| 71 / 81 | [好](https://zdic.net/hans/好) · hǎo / 形、（副）、（动） | Tốt, hay. Chức năng tính từ ở HSK1; đã gặp trong lời chào. PDF ghi cấp phụ 2/4 và POS phụ; không dạy phó từ/động từ hoặc hào như mục tiêu HSK1 của bài. | 30128 / hao3 |
| 79 / 81 | [很](https://zdic.net/hans/很) · hěn / 副 | Rất, khá; phó từ mức độ. Trước tính từ hoặc một số động từ tâm lý như 喜欢; câu mô tả trung tính có thể không nhấn mạnh rất. Không nhầm mức độ ngữ nghĩa với thanh nhẹ: hěn vẫn có thanh gốc 3. Không quy tắc mọi tính từ bắt buộc 很. | 40074 / hen3 |
| 54 / 81 | [非常](https://zdic.net/hans/非常) · fēicháng / 副 | Rất, hết sức. Mức độ cao trong mẫu; không dạy nghĩa khác thường như tính từ. Không kiểm chọn duy nhất giữa 很/非常 nếu câu thiếu ngữ cảnh. | 118187 / fei1 chang2 |
| 206 / 85 | [太](https://zdic.net/hans/太) · tài / 副 | Quá; rất (cảm thán). Ở mẫu sách quá to so với nhu cầu, 太 chỉ vượt mức phù hợp. 太好了 có thể khen, không phải mọi 太 đều tiêu cực. 了 cuối công thức có chức năng ngữ khí; không dịch máy móc là rồi hoặc suy hành động đã hoàn thành. Chưa dạy toàn bộ 了. | 29092 / tai4 |
| 30 / 80 | [的](https://zdic.net/hans/的) · de / 助 | Trợ từ kết cấu (của). Trong bài 的1 nối định ngữ với danh từ trung tâm, ví dụ 我的书; không dạy cụm 的 tỉnh lược hoặc 的 ngữ khí. Quan hệ thân thuộc đôi khi lược 的, không bắt buộc mọi sở hữu. | 77293 / de5 |
| 78 / 81 | [和](https://zdic.net/hans/和) · hé / 介、连 | Và; với, cùng với. Mục từ PDF 和1, grammar phân 和1 giới từ/和2 liên từ. Dạy nối hai danh từ và giới thiệu người cùng hành động trong hai mẫu rõ cấu trúc; không gán hai mục từ, không dùng 和 để nối mọi câu. | 21262 / he2 |

**5 checkpoint ID:** R1-386-23/25 (和 giới từ/liên từ), R1-386-26 (的1), R1-387-01 (cụm liên hợp), R1-387-15 (vị ngữ tính từ). Mô tả: 我家很大 không cần 是; 很 có thể trung tính, 非常 nhấn mức độ, 太 trong sách vượt kích thước là quá. Câu hỏi 书大吗 không bắt buộc 很; bare adjective cũng có trong ngữ cảnh đối lập. 的 có danh từ trung tâm 书, không dùng mẫu tỉnh lược; đôi khi lược ở quan hệ thân thuộc. 爸爸和妈妈是老师 có 和 nối danh từ; 我今天和同学学习汉语 có chủ ngữ 我 + thời gian + cụm người cùng học. Tránh dùng câu có hai cách phân tích làm bài phân loại; không tuyên bố phân biệt mọi trường hợp 和. 小— chỉ liên hệ 小朋友, không đóng toàn nhóm. 了 trong 太…了 là support, checkpoint P19 giữ nguyên.

**Phát âm:** hěn xiǎo / hěn xǐhuan có thanh 3 liền nhau, ghi nguyên hěn trong chính tả và luyện biến điệu theo nhịp; de/le thanh nhẹ, hé thanh 2; fēicháng 1+2, tài 4. Không dùng biến điệu làm bài trắc nghiệm phát âm hoặc quy mọi thanh 3 luôn đọc đủ.

| ID | Câu mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E09 | 我家很大。 | Wǒ jiā hěn dà. | Nhà tôi lớn. |
| E10 | 我家很小。 | Wǒ jiā hěn xiǎo. | Nhà tôi nhỏ. |
| E11 | 他是个好老师。 | Tā shì gè hǎo lǎoshī. | Anh ấy là một giáo viên tốt. |
| E12 | 我很喜欢汉语。 | Wǒ hěn xǐhuan Hànyǔ. | Tôi rất thích tiếng Trung. |
| E13 | 我非常喜欢汉语。 | Wǒ fēicháng xǐhuan Hànyǔ. | Tôi rất thích tiếng Trung. |
| E14 | 书太大了。 | Shū tài dà le. | Sách to quá! |
| E15 | 这是我的书。 | Zhè shì wǒ de shū. | Đây là sách của tôi. |
| E16 | 爸爸和妈妈是老师。 | Bàba hé māma shì lǎoshī. | Bố và mẹ là giáo viên. |
| D06 | 我今天和同学学习汉语。 | Wǒ jīntiān hé tóngxué xuéxí Hànyǔ. | Hôm nay tôi học tiếng Trung cùng bạn học. |
| D07 | 这是谁的书？ | Zhè shì shéi de shū? | Đây là sách của ai? |
| D08 | 这是他的书。 | Zhè shì tā de shū. | Đây là sách của anh ấy. |
| D09 | 书大吗？ | Shū dà ma? | Sách có to không? |
| D10 | 书很大。 | Shū hěn dà. | Sách lớn. |
| D11 | 书很小。 | Shū hěn xiǎo. | Sách nhỏ. |

**Nghe:** D07→E15 và D09→D10 (sách đã được chỉ rõ); ghi chủ sở hữu/cỡ sách trước khi mở chữ; nếu nghe tā, dùng vai đã cho, không đoán chữ 他 từ âm. **Nói:** 4 thẻ P04-X1–X4 đổi chủ sở hữu và cỡ độc lập; người hỏi chỉ biết sách đã chỉ, người đáp có fact. Sau lượt chấp nhận cách nói khác đúng nghĩa, không chấm exact-match. **Đọc:** hai phiếu vai A: 这是我的书。书很小。 B: 这是他的书。书很大。 (người thứ ba đã định danh); nhận chủ và cỡ từ văn bản, đổi kết hợp sau khi luyện; R2 cố định vai C cho 他, tránh nhầm 我 là người học, xem §8.2. **Viết:** 6 chữ nhận đọc, luyện 的/和/很; chép rồi che mẫu, nhớ lại và đối chiếu nét, tách viết tay/gõ Pinyin. Không kiểm điểm thi viết HSK1.

## 4. Chữ Hán — nhận đọc và viết chung HSK1–2

| Buổi | ID nhận đọc | Chữ/âm trong bài | ID viết chung | Nhóm nét (1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập) | Chú ý |
|---|---:|---|---:|---|---|
| P03 | 1 | 爱 · ài | 1 | 3443451354 | Nhận diện 爫, 冖 và phần dưới; 10 nét. |
| P03 | 63 | 孩 · hái | — | — | 子 bên trái, 亥 bên phải; trong 孩子. |
| P03 | 73 | 欢 · huan (trong 喜欢) | — | — | 又 bên trái, 欠 bên phải; thanh nhẹ trong từ đã học. |
| P03 | 145 | 认 · rèn | — | — | 讠 bên trái, 人 bên phải; trong 认识. |
| P03 | 157 | 识 · shi (trong 认识) | — | — | 讠 bên trái, 只 bên phải; thanh nhẹ trong từ. |
| P03 | 192 | 喜 · xǐ | — | — | Nhận hình chữ trong 喜欢. |
| P03 | 198 | 小 · xiǎo | 82 | 234 | Ba nét: sổ móc, phẩy, chấm theo thứ tự nhóm 234. Đã gặp trong 小朋友. |
| P04 | 18 | 常 · cháng | — | — | Nhận đọc trong 非常; không dạy mục độc lập 常. |
| P04 | 32 | 的 · de | 13 | 32511354 | 白 bên trái, 勺 bên phải; 8 nét. |
| P04 | 47 | 非 · fēi | — | — | Nhận đọc trong 非常; phân biệt các nét ngang hai bên. |
| P04 | 68 | 和 · hé | 29 | 31234251 | 禾 bên trái, 口 bên phải; 8 nét. |
| P04 | 69 | 很 · hěn | 30 | 332511534 | 彳 bên trái, 艮 bên phải; 9 nét. |
| P04 | 174 | 太 · tài | — | — | 大 thêm chấm; chữ 大 đã gặp P01, ở P04 mới học nghĩa kích thước. |

5 mã nét đối chiếu actual metadata 汉典: [爱](https://zdic.net/hans/爱), [小](https://zdic.net/hans/小), [的](https://zdic.net/hans/的), [和](https://zdic.net/hans/和), [很](https://zdic.net/hans/很). Mã nhóm nét không thay hình động quỹ đạo, chưa kiểm asset/IME/device. 子/朋/友/大 đã gặp, không tính lại. Chữ 识/欢 đọc trong từ cụ thể, không tuyên bố âm nhẹ khi đứng độc lập. 100 chữ viết là danh mục chung HSK1–2, không gán yêu cầu thi viết riêng.

## 5. Bài nhận diện (không chấm nói, không nhập)

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Trong ngữ cảnh đã quen một người, chọn động từ nghĩa là quen/biết người đó. | 认识 | 见 | 爱 |
| Q02 | Hoàn thành lời hẹn gặp: 明天___！ | 爱 | 见 | 有 |
| Q03 | Trong phiếu quan hệ yêu đương hư cấu, chọn từ chỉ người yêu nam. | 女朋友 | 朋友 | 男朋友 |
| Q04 | Trong phiếu quan hệ yêu đương hư cấu, chọn từ chỉ người yêu nữ. | 女朋友 | 男朋友 | 同学 |
| Q05 | Trong 她有两个___, từ nào diễn đạt có hai người con? | 朋友 | 孩子 | 老师 |
| Q06 | Chọn từ mà nghĩa từ vựng trực tiếp chỉ/gọi trẻ em, không chỉ vai trò bạn học hoặc quan hệ yêu đương. | 女朋友 | 同学 | 小朋友 |
| Q07 | Muốn nói Tôi yêu mẹ, chọn động từ yêu/thương trong ba lựa chọn. | 爱 | 认识 | 见 |
| Q08 | Muốn nói Tôi thích tiếng Trung (sở thích), chọn từ mang nghĩa thích trong ba lựa chọn. | 有 | 喜欢 | 见 |
| Q09 | Từ nào có nghĩa to/lớn khi mô tả kích thước? | 小 | 好 | 大 |
| Q10 | Từ nào có nghĩa nhỏ/bé về kích thước? | 小 | 大 | 好 |
| Q11 | Trong mẫu 他是个___老师, chọn tính từ nghĩa tốt. | 大 | 好 | 小 |
| Q12 | Phó từ nào đọc hěn và thường đứng trước tính từ trong câu mô tả? | 太 | 非常 | 很 |
| Q13 | Từ hai âm tiết nào mang nghĩa rất/hết sức trong nhóm phó từ mức độ đang học? | 非常 | 很 | 太 |
| Q14 | Chọn từ có nghĩa từ vựng quá/vượt mức trong mẫu sách lớn hơn kích thước phù hợp. | 很 | 太 | 非常 |
| Q15 | Điền trợ từ kết cấu biểu thị sở hữu: 我___书 (sách của tôi). | 和 | 吗 | 的 |
| Q16 | Trong 爸爸___妈妈是老师, chọn liên từ nối hai danh từ với nghĩa và. | 和 | 的 | 吗 |

**Mở đáp án sau khi làm:**

- Q01: A (认识). 认识 là quen/biết; 见 là gặp/thấy; 爱 là yêu. Không suy thân thiết.
- Q02: B (见). 明天见 là lời hẹn gặp ngày mai. Trong ngữ cảnh lời hẹn đã cho, 爱/有 không diễn đạt lời hẹn đó; không kết luận 明天有 luôn sai trong câu khác.
- Q03: C (男朋友). 男朋友 trong ngữ cảnh này là bạn trai; 朋友 không tự xác định quan hệ yêu đương.
- Q04: A (女朋友). 女朋友 là bạn gái trong ngữ cảnh đã cho.
- Q05: B (孩子). 孩子 là con/trẻ em; hai từ kia có thể điền với nghĩa khác, không phải hai con.
- Q06: C (小朋友). 小朋友 trực tiếp chỉ/gọi trẻ em; 同学 chỉ quan hệ học cùng, 女朋友 trong bài chỉ quan hệ yêu đương.
- Q07: A (爱). 爱 là yêu/thương trong mẫu gia đình. Không suy từ khác không thể biểu thị tình cảm trong ngữ cảnh khác.
- Q08: B (喜欢). 喜欢 biểu thị thích; 有 là có, 见 là gặp/thấy.
- Q09: C (大). 大 đối lập 小 về kích thước; 好 đánh giá tốt.
- Q10: A (小). 小 nói kích thước nhỏ, không nhất thiết kém chất lượng.
- Q11: B (好). 好 ở đây đánh giá tốt. 大/小 có thể mang nghĩa khác trong cụm với danh từ, nhưng không mang ý đánh giá tốt như yêu cầu.
- Q12: C (很). 很 đọc hěn. Cả 非常/太 cũng biểu thị mức độ nhưng không đọc hěn.
- Q13: A (非常). 非常 là từ hai âm tiết fēicháng; 很/太 một âm tiết. Đây là nhận diện từ, không là chọn độ mạnh tuyệt đối.
- Q14: B (太). 太 có nghĩa quá/vượt mức trong mẫu này; 很/非常 nêu mức độ cao và có thể đi với tình huống quá mức, nhưng không trực tiếp mang nghĩa quá như yêu cầu. Không coi mọi 太 đều tiêu cực.
- Q15: C (的). 的 nối 我 với danh từ 书; 和/吗 không đảm nhiệm chức năng này.
- Q16: A (和). 和 nối 爸爸 và 妈妈; 的 biểu thị quan hệ định ngữ, 吗 là trợ từ hỏi.

## 6. Thẻ chuyển giao, chưa có learner evidence

| ID | Dữ kiện phía tổ chức | Mẫu sau lượt |
|---|---|---|
| P03-X1 | tiếng Trung, thích | E08 |
| P03-X2 | tiếng Trung, không thích | D02 |
| P03-X3 | sách, thích | D04 |
| P03-X4 | sách, không thích | D05 |
| P04-X1 | của mình, to | E15 + D10 |
| P04-X2 | của mình, nhỏ | E15 + D11 |
| P04-X3 | của vai thứ ba, to | D08 + D10 |
| P04-X4 | của vai thứ ba, nhỏ | D08 + D11 |

Canonical JSON tách askerPrivate/responderPrivate/fact/modelLineIds. Khi tổ chức, không đưa cả bảng cho hai vai; nếu tự học nhìn mẫu thì chỉ gọi là guided. Không lưu dữ kiện thật, không thu thông tin quan hệ nhạy cảm. Chưa có audio, người học, independent reviewer; không tự chấm. T01.1–4 (thông tin cá nhân) và T03.1–4 (đồ vật) chỉ hỗ trợ các hành động giới hạn, không nâng 59P/0S/0G. Ôn chủ động trước từ mới, sau P04 có lượt ôn liên kết Foundation/D/P01–04, không định ngày thi.

## 7. Kiểm thử và checkpoint

Exact #878/#879 parent của R2: both run complete success, 4/4 jobs. Exact current parent `5d294e1891427054b9308ead28810d57cfee48ffc09818152c84be299fe9d562`: [#880 push](https://github.com/phavathag/phanvanthang/actions/runs/47987150688)/[#881 PR](https://github.com/phavathag/phanvanthang/actions/runs/47987161642), 2/2 test jobs 147210264787/147210300464 completed/success (286 steps mỗi job), browser 147210264277/147210300100 in_progress ở lần kiểm, chưa full PASS. No log/artifact download, no local browser. New CI pending.

Actual container Python: three hashes, 16 PDF coordinate rows/crops and visual inspection; CEDICT lines for 16 targets and 了, text of 13/5 character locators and grammar. Web 15 汉典 pages and MOE fallback for 孩子, 5 stroke metadata; no raw sources published. Actual V8: 76 existing anchors from exact repo, 16 targets with row pins, 13/5 character rows, 5 checkpoints, 16 lexical examples +11 additional lines, 16 answer keys (6/5/5), 8 role cards (4+4), token projection/lesson prerequisites and exact JSON roundtrip; 17/17 mutation rejects. Reading illustrations in prose not included in 27 token-line checks. No new permanent checker/CI step, not proof of semantics/independent review.

R1 next step (historical): bounded review and structured reading; see R2 below. No new blind packet without actual evidence; prior independent replies not provided this turn. 92/300 independent word targets now initial content (35 Foundation, 57 draft), not approval. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 device candidate, original plan and P01/P02 R2 pins, 59P/0S/0G partial, 0 accepted listening, all independent/rights/audio/device/IME/owner gates. No runtime/import/score/approve/migrate/merge/deploy; 0đ.

## 8. R2 — rà soát và đọc hiểu có dữ kiện

**Same-author AI, NOT INDEPENDENT / NOT IMPORTED / NO SCORE.** R1 JSON exact blob `d1bced3366cd27a60fe89eec804f463548006a55f5aab8137ad6b906a745f837` preserved at [fixed commit](https://github.com/phavathag/phanvanthang/blob/80f54dd5ac80209ef8ae1442abb076f884457f20fecbb367e194bc34204623d8/docs/HSK1_SEQUENCE_P03_P04.json). Actual source reopen: all three local files match pinned SHA-256. PDF80–85 coordinate text for 16 word rows and no.108 了; PDF356–357/377 for 13/5 character locators; PDF386–388 text plus actual rendered/viewed PDF386–387; PDF5 T01.1–4/T03.1–4, ability first paragraph. All 16 CEDICT headword+reading+line pairs plus 了 line4607 directly reread. No new row-crop render this turn; R1 had those. 5/5 public stroke metadata reread ([爱](https://zdic.net/hans/爱), [小](https://zdic.net/hans/小), [的](https://zdic.net/hans/的), [和](https://zdic.net/hans/和), [很](https://zdic.net/hans/很)); no stroke path/device inspection. [MOE 孩子](https://dict.revised.moe.edu.tw/dictView.jsp?ID=80056&la=0&powerMode=0) read directly; 汉典 孩子 inaccessible again. Did not re-open every other Chinese–Chinese dictionary page this turn; previous R1 references retained, all local CEDICT checked again. No raw private source published.

### 8.1. Rà soát từ, câu và ngữ pháp

- [GB/T 16159-2012 registry](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74) current, [HTML text](https://pinyin.info/rules/GBT16159-2012.html) 5.1/5.2, 6.1.2, 6.1.4–9, 6.3.3 directly gives Hànyǔ, 6.5.1–2 original tone/neutral tone and teaching exception. All 27 original Hanzi and Pinyin candidates retained, no full speech transcription. [BLCU](https://manage.eblcu.cn/specls/cls/201073/coures/unit02/02_6_B_3.html) and [third-tone course](https://www.sxftc.edu.cn/cjc/info/1228/2998.htm) distinguish adjacent tones, half third and phrase grouping. E05/E09/E11/E12/D11 clarify speech; E12 three consecutive third tones wǒ hěn xǐ, not mechanically all tone 2. D05 bù before xǐ, D12 bù before dà (spoken bú), E14/D13 final le. No fixed pitch contours without actual recording.
- [很](https://zdic.net/hans/很) and [Zhang 2021](https://link.springer.com/article/10.1007/s10831-021-09225-z) contextual degree: semantic non-emphasis is not neutral tone. [太](https://zdic.net/hans/太) and [了](https://zdic.net/hans/了) support degree/exclamation. E14 translation now Sách to quá!, not automatically past or change; D13 positive exclamation. 了 remains single formula-only support, independent intro P19. [和](https://zdic.net/hans/和) has two functions (and other out-of-scope readings), PDF386 grammar split; E16 coordinated subject, D06 with time adverb and companion PP, no claim all 和 strings have one analysis. [的](https://zdic.net/hans/的) structural possession only here. Correct R1 scheduling wording: R1-386-14 checkpoint P25, not P25/P22; R1-386-01 P10, no plan mutation.
- 16/16 lexical rows, 27/27 existing examples and 16/16 recognition questions have author-side per-ID review records in JSON; 2 word usage clarifications, 8 line notes/context/translation changes, 4 question clarifications with all keys and option strings unchanged. No claim that alternative expressions cannot be grammatical in other contexts. Q12/13 are recognition of reading/form, not grammar mastery. Two added teaching lines:

| ID | Chữ Hán | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| D12 | 书不大。 | Shū bù dà. | Sách không to. |
| D13 | 太好了！ | Tài hǎo le! | Tuyệt quá! |

D12 is a negative response to D09, not by itself proof of small size; D11 remains the small-size model. D13 is positive, formula-only 太…了. No new official words/characters counted. Five guided grammar checks (keep separate from original MCQ):

| ID / R1 | Line | Câu hỏi | Mẫu giải thích sau lượt |
|---|---|---|---|
| GC01 / R1-386-23 | D06 | Trong câu này, 和同学 cho biết người cùng thực hiện hành động nào? | Cùng bạn học học tiếng Trung; 和同学 giới thiệu đối tượng cùng hành động. [我] chủ ngữ [今天] thời gian [和同学] giới ngữ [学习汉语] vị ngữ. |
| GC02 / R1-386-25 | E16 | 和 nối hai danh từ nào? | 爸爸 và 妈妈. Hai danh từ đồng chức năng; 和 là liên từ. |
| GC03 / R1-386-26 | E15 | Trong 我的书, ai là chủ sở hữu và danh từ trung tâm là gì? | 我 là người sở hữu, 书 là danh từ trung tâm. [我] + 的 + [书]; không phân tích như 的 tỉnh lược. |
| GC04 / R1-387-01 | E16 | Cụm nào làm chủ ngữ liên hợp? | 爸爸和妈妈. Cụm hai danh từ nối bằng 和 làm chủ ngữ của 是老师. |
| GC05 / R1-387-15 | E09 | Cụm nào làm vị ngữ mô tả kích thước, có cần 是 không? | 很大; không cần 是 trong mẫu này. [我家] chủ ngữ [很大] vị ngữ tính từ; không tuyệt đối hóa 很. |

### 8.2. Bài đọc có cấu trúc, không dùng như bài thi

4 reading cards preserve the original 4 illustrations (two per lesson). Reuse six existing lines plus two new reading-only lines; do not count them as extra teaching words. Only reveal role/context and Hanzi, not translation, Pinyin, fact or answer before attempt. Optional support is recorded as guided, not independent reading. For P04 我 is the speaker of each card, 他 points to fictional C, not inferred from a voice/photo. Two facts per card, plus 2 missing-information checks (null ≠ 0 or false). The operator can ask in Vietnamese; answers are open, no score.

| Thẻ | Nội dung chữ Hán | Vai/ngữ cảnh |
|---|---|---|
| P03-R-A | 我喜欢汉语。 我有两个孩子。 | Lời tự giới thiệu hư cấu của A. |
| P03-R-B | 我不喜欢汉语。 我没有孩子。 | Lời tự giới thiệu hư cấu của B. |
| P04-R-A | 这是我的书。 书很小。 | Phiếu do A nói; 我 chỉ A; sách đang được chỉ rõ. |
| P04-R-B | 这是他的书。 书很大。 | Phiếu do B nói; 他 chỉ vai C đã xác định bằng nhãn chữ viết, không đoán giới từ âm/ảnh. |

| ID | Thẻ | Hỏi | Dữ kiện kỳ vọng sau lượt |
|---|---|---|---|
| RC01 | P03-R-A | A có thích tiếng Trung không? | Có |
| RC02 | P03-R-A | A có mấy người con? | 2 |
| RC03 | P03-R-B | B có thích tiếng Trung không? | Không |
| RC04 | P03-R-B | B có mấy người con? | 0 |
| RC05 | P03-R-A | Phiếu cho biết tuổi các con của A không? | Không có dữ kiện |
| RC06 | P04-R-A | Sách thuộc vai A, B hay C? | A |
| RC07 | P04-R-A | Sách được mô tả to hay nhỏ? | Nhỏ |
| RC08 | P04-R-B | Sách thuộc vai A, B hay C? | C |
| RC09 | P04-R-B | Sách được mô tả to hay nhỏ? | To |
| RC10 | P04-R-B | Phiếu cho biết giá cuốn sách không? | Không có dữ kiện |

Các phiếu P03 đối lập cả hai dữ kiện, P04 cũng chỉ hai tổ hợp đọc; không coi là đã cân bằng hoàn toàn hay chứng cứ chuyển giao. 8 thẻ nói trước đó giữ nguyên fact/model; chưa triển khai audio/learner. Kết hợp khác ở lượt sau phải được kiểm token/ý nghĩa, không tự chấm. T01.1–4/T03.1–4 và 59P/0S/0G unchanged.

### 8.3. Kiểm thử/checkpoint

Exact R2 P01/P02 `5d294e1891427054b9308ead28810d57cfee48ffc09818152c84be299fe9d562`: [#880](https://github.com/phavathag/phanvanthang/actions/runs/47987150688)/[#881](https://github.com/phavathag/phanvanthang/actions/runs/47987161642) 4/4 completed/success (286/67 steps each, no non-success; shared chain, CT16 ZIP, PWA browser/update/sealed readback). Exact R1 parent `80f54dd5ac80209ef8ae1442abb076f884457f20fecbb367e194bc34204623d8`: [#882](https://github.com/phavathag/phanvanthang/actions/runs/47987919671)/[#883](https://github.com/phavathag/phanvanthang/actions/runs/47987926755) test jobs 147212788567/147212811948 PASS 286 steps each, browser 147212788269/147212811551 in progress when checked. No log/artifact download or local full app browser. New CI pending.

Actual V8 authoring harness: exact 76 earlier anchors (actual 6 F/4 D + P01/P02 R2), 16/13/5 source rows, 31 line token projections (27 original +2 teaching +2 reading), 16 stable MCQ keys, 8 stable transfer cards, 4 structured reading cards/10 checks, 5 R1 function checks, prior pins and gate policy, exact JSON roundtrip; 22/22 negative controls rejected. Reading fact/text and missing-information checks are bounded projections for these exact examples, not generic semantic verification. No new CI checker/runtime, no independent response newly supplied, no new blind packet; no audio/learner/IME/device/rights/owner gates closed. Next P05/P06 bounded source/prerequisite draft, 8+8 terms if exact plan holds; use structured reading and grammar checks where useful, keep prior review pending. 92/300 initial content, not completion. Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, candidate and 59P/0S/0G unchanged. No import/approve/score/merge/deploy/migrate, 0đ.
