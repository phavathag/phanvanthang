# HSK1 — P01/P02: Đại từ, xưng hô, danh tính và tuổi

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

**R2:** [Kiểm định và thay đổi](#7-r2--rà-soát-nguồn-pinyin-và-chuyển-giao) · [Bản R1 cố định](https://github.com/phavathag/phanvanthang/blob/993aed3b0490c79f1ee02f5b3a1438a5151b6249bbd89e731edec186ea05a421/docs/HSK1_SEQUENCE_P01_P02.md).

## 1. Căn cứ và tiền đề

- [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json), exact blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`, giữ P01 9 mục/P02 8 mục, 4+7 chữ nhận đọc, 2+4 chữ viết chung. Không đổi plan. Đọc actual 6 Foundation/4 entry drafts: 59 mục độc lập, một tổ hợp 十一; 59 anchors khớp chữ. F/D chưa đủ gate và không coi đã học. Cần ôn lại đại từ, số 0–10, 是/不是/吗, 学生/老师, 几/个, 同学, 家. P02 ôn P01 trước.
- Đọc local PDF Project và rehash: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CC-CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. PDF80/81/83/84/85/87: 17/17 hàng tọa độ, render riêng từng hàng và xem montage 17 hàng; số, chữ, Pinyin và POS khớp. PDF356–357 nhận đọc, 377 viết chung cấp 1–2; PDF386–387 đại từ, —们, đại từ nghi vấn, thời lượng từ, vị ngữ danh từ, câu hỏi có/không/đặc chỉ, 是; PDF5 nhóm I, 4 mục T01.1–4. Không xác nhận bản public mới nhất. 4+7 chữ nhận đọc và 2+4 chữ viết theo plan, không coi dạy viết là phần thi HSK1.
- CC-CEDICT actual local line/reading ở bảng dưới (17/17 mục có căn cứ; 谁 shui2 là alternate ghi trong phần gloss). Các bản dịch/giải thích và ví dụ tự biên soạn, không chép nguyên định nghĩa. CC BY-SA 4.0 của từ điển; rights của nội dung/nguồn tổng hợp vẫn pending. Không công bố raw file/PDF/crops. Đối chiếu 汉典 từng mục (link trong bảng) ngày 2026-12-08; lấy chức năng/nghĩa hiện đại, không lấy thứ tự nghĩa hoặc nhãn cổ thay PDF. Lưu ý trang 大家 có nhãn đọc lẫn ở một đoạn; mục 它们 trong Quốc ngữ từ điển có cách đọc tuō men; Project và CC-CEDICT xác định dàjiā/tāmen cho bài này. 先生 có dòng từ điển xiān shēng; dùng xiānsheng theo PDF/CC-CEDICT, không khẳng định mọi phương ngữ giống nhau. [MOE 你們](https://dict.revised.moe.edu.tw/dictView.jsp?ID=57434&la=0&powerMode=0) bổ trợ ngôi hai số nhiều. Tham khảo [Oxford CTCFL Lesson 8](https://www.ctcfl.ox.ac.uk/materials_chinese_lessons_8_grammar_q7-state5/) về hỏi tuổi, không dùng 是 và hạn chế 几岁 với người lớn; không sao chép bài khóa.
- Đã đọc [pronoun supplement](HSK1_GRAMMAR_PRONOUN_SUPPLEMENT.md), [interrogative supplement](HSK1_GRAMMAR_INTERROGATIVE_SUPPLEMENT.md), [editorial review](HSK1_GRAMMAR_SUPPLEMENT_EDITORIAL_REVIEW.md): giữ pending và các đề xuất sửa chưa áp dụng. Tham chiếu mẫu 03/06/07/08 nhóm pronoun và 09 nhóm interrogative; các ví dụ cũ có 的/新/都 hoặc từ khác chưa đến lượt trong sequence, không tự nhập vào bài sớm. [Foundation05/06](FOUNDATION_05_06_INDEPENDENT_REVIEW.md), [guided grammar](HSK1_GUIDED_GRAMMAR_01_BLIND_REVIEW.md), [guided speech](HSK1_GUIDED_SPEECH_01_BLIND_REVIEW.md) chưa có bằng chứng phản hồi độc lập mới trong hồ sơ đọc được. Không tạo thêm blind packet/receipt, không gọi phản biện cùng phiên là độc lập.
- Canonical [JSON](HSK1_SEQUENCE_P01_P02.json) chứa 17 mục, 17 mẫu theo từ (E10 là nhận diện tổ hợp, không phải câu), 3 câu bổ sung, 17 bài nhận diện có giải thích, 2 kịch bản nghe theo ID, 2 hoạt động mở. ID E/Q/D chỉ cục bộ tài liệu này, không phải learner ID. 4 loại hỗ trợ: 好 no.71 (đã gặp trong 你好, P04 mới độc lập), 猫 no.119 (P25, giải nghĩa sẵn), 李/王 họ giả định ngoài danh mục; không cộng vào 17 từ, không kiểm như từ mới. Hán Việt chưa xác minh nguồn riêng, không tự điền. Pinyin dạy học theo token; nối/tách chuẩn GB/T và âm thanh cần review riêng.

## 2. P01 — Đại từ, số nhiều, xưng hô

Mục tiêu: đổi vai nói/nghe/nhóm được nói tới, gọi lịch sự, phân biệt số ít/nhiều và nhận dạng đại từ đồng âm trong chữ. Ôn 我、你、他、她、同学、老师、学生、是、吗. Học theo cụm 3+3+3 mục, ôn đến hạn trước; không ép học cả buổi nếu còn khó. 

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 26 / 80 | [大家](https://zdic.net/hans/大家) · dàjiā / 代 | Mọi người, cả nhóm. Chỉ toàn bộ nhóm đang nói tới, không nhất thiết là nhóm của người nói. Nghĩa khác của cùng chữ không thuộc mục tiêu bài này; có thể dùng để chào cả nhóm. | 27978 / da4 jia1 |
| 124 / 83 | [们](https://zdic.net/hans/们) · men / 后缀 | Hậu tố biểu thị số nhiều. Gắn sau đại từ hoặc một số danh từ chỉ người. Không dùng riêng như danh từ; thông thường không gắn sau danh từ đã có số lượng cụ thể. | 8639 / men5 |
| 148 / 83 | [你们](https://zdic.net/hans/你们) · nǐmen / 代 | Các bạn, các anh/chị. Nhóm đang được nói chuyện trực tiếp. Phân biệt với nhóm được nhắc đến. | 7535 / ni3 men5 |
| 150 / 83 | [您](https://zdic.net/hans/您) · nín / 代 | Ông/bà, anh/chị, ngài (lịch sự). Xưng hô kính trọng; không mặc định là người già. Mẫu cơ bản không ghép 您们; không khẳng định biến thể này không tồn tại. | 42245 / nin2 |
| 201 / 85 | [他们](https://zdic.net/hans/他們) · tāmen / 代 | Họ, những người ấy. Ngôi ba số nhiều; có thể chỉ nhóm nam hoặc nhóm có nhiều giới, không giới hạn toàn nam. | 6198 / ta1 men5 |
| 202 / 85 | [它](https://zdic.net/hans/它) · tā / 代 | Nó, cái/con ấy. Dùng thay một vật hoặc con vật trong ngữ cảnh. Không dạy như đại từ thông thường cho con người. | 31902 / ta1 |
| 203 / 85 | [它们](https://zdic.net/hans/它们) · tāmen / 代 | Chúng, những vật/con ấy. Chỉ nhiều vật hoặc con vật đã xác định. Không xác định chữ viết chỉ từ âm tāmen. | 31903 / ta1 men5 |
| 205 / 85 | [她们](https://zdic.net/hans/她们) · tāmen / 代 | Họ, các cô/chị ấy. Dạng chữ chỉ cụ thể nhóm nữ. Phân biệt chữ với 他们, không gán âm khác. | 30122 / ta1 men5 |
| 222 / 85 | [我们](https://zdic.net/hans/我们) · wǒmen / 代 | Chúng tôi, chúng ta. Bao gồm người nói; có thể bao gồm hoặc không bao gồm người nghe tùy ngữ cảnh. | 43994 / wo3 men5 |

**Ngữ pháp:** R1-386-02/08. 我→我们, 你→你们, 他/她/它→他们/她们/它们; 们 đọc nhẹ và viết liền với đại từ trong Pinyin. Có 同学们; mẫu số cụ thể 三个同学 không gắn thêm 们 trong bài cơ bản. 大家 không thêm 们. 您 là lịch sự chứ không phải số nhiều. 我们 bao gồm người nói, không quyết định người nghe nếu không có ngữ cảnh; 他们 có thể gồm nhiều giới. Giữ 他/她/它 và số nhiều đồng âm; không yêu cầu nghe âm trần rồi chọn chữ.

**Phát âm:** tập nǐ (thanh 3) và nín (thanh 2, có -n), men thanh nhẹ trong nǐmen/wǒmen/tāmen. Tập ghép mà không ép thanh 3 đầy đủ trước âm khác. Nghe âm khi có voice hợp lệ; hiện chỉ đọc Pinyin và tự luyện, không có nhận xét phát âm thực.

| ID | Mẫu tự soạn | Pinyin dạy học | Nghĩa |
|---|---|---|---|
| E01 | 大家好！ | Dàjiā hǎo! | Chào mọi người! |
| E02 | 同学们好！ | Tóngxuémen hǎo! | Chào các bạn học! |
| E03 | 你们是学生吗？ | Nǐmen shì xuéshēng ma? | Các bạn có phải là học sinh không? |
| E04 | 您好！ | Nín hǎo! | Xin chào ông/bà! |
| E05 | 他们学习汉语。 | Tāmen xuéxí Hànyǔ. | Họ học tiếng Trung. |
| E06 | 它是猫吗？ | Tā shì māo ma? | Nó có phải là mèo không? |
| E07 | 它们是猫。 | Tāmen shì māo. | Chúng là mèo. |
| E08 | 她们是老师。 | Tāmen shì lǎoshī. | Họ là giáo viên. |
| E09 | 我们是学生。 | Wǒmen shì xuéshēng. | Chúng tôi là học sinh. |

**Nghe–nói:** kịch bản E03→E09 (một người hỏi hai học viên, một người trả lời đại diện nhóm). Chỉ dùng sau khi người học chưa xem chữ ở lượt nghe; nếu đã đọc, ghi là luyện có hỗ trợ. Ghi riêng ai được hỏi và vai học sinh; không kiểm chữ 他们/她们/它们 chỉ bằng âm. Thực hành A là người nói, B/C là người nghe, D/E là nhóm được nhắc: đổi vai và gọi nhóm; dùng thẻ vai giả định, cho phép hỏi lại/dừng. Lượt chuyển giao không có bảng đại từ; ghi lời thực tế, người nghe ghi nghĩa trước khi mở mẫu. Không có audio/learner data thực.

**Đọc:** các vai A (người nói), B/C (người nghe), D/E (giáo viên ngoài cuộc). Trong chữ viết đọc E05/E08 với ngữ cảnh đã cho, xác định nhóm được nhắc tới; không suy giới từ giọng. Luyện đọc 4 chữ mới; viết thử 大/们 nếu phù hợp (chung HSK1–2).

## 3. P02 — Danh tính, tuổi, quốc tịch

Ôn số từ/是/吗/几 và đại từ P01. Học theo cụm quốc gia (国、中国), mô tả/xưng hô (男、女、女士、先生), tuổi và ai (岁、谁). Không yêu cầu kể thông tin cá nhân thật. 

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 66 / 81 | [国](https://zdic.net/hans/国) · guó / 名 | Nước, quốc gia. Thường gặp trong tổ hợp, ở đây nhận diện trong 中国. Không ép một câu có 国 đứng riêng. Không chọn mục họ Guo. | 24269 / guo2 |
| 142 / 83 | [男](https://zdic.net/hans/男) · nán / 形 | Nam, thuộc giới nam. Dùng làm yếu tố mô tả trước danh từ chỉ người trong ngữ cảnh phân loại hư cấu; không đoán giới từ ngoại hình. | 75120 / nan2 |
| 152 / 83 | [女](https://zdic.net/hans/女) · nǚ / 形 | Nữ, thuộc giới nữ. Dùng trước danh từ chỉ người; đã gặp chữ 女 trong 女儿 nhưng đây là mục từ riêng. | 29919 / nu:3 |
| 155 / 83 | [女士](https://zdic.net/hans/女士) · nǚshì / 名 | Bà, cô, quý bà (cách gọi lịch sự). Cách xưng hô, có thể sau họ; không suy tình trạng hôn nhân. Không đồng nghĩa từ mô tả giới tính 女. | 29950 / nu:3 shi4 |
| 231 / 85 | [先生](https://zdic.net/hans/先生) · xiānsheng / 名 | Ông, anh, ngài (cách gọi lịch sự). Dùng sau họ trong tình huống này, không suy mọi 先生 là giáo viên/chồng. Giữ thanh nhẹ ở sheng theo PDF/CC-CEDICT. | 10577 / xian1 sheng5 |
| 199 / 84 | [岁](https://zdic.net/hans/岁) · suì / 量 | Tuổi; đơn vị đếm tuổi. Số + 岁 làm cụm tuổi, không cần 是 trong câu tuổi cơ bản. Không dùng như lượng từ đếm vật. | 60963 / sui4 |
| 181 / 84 | [谁](https://zdic.net/hans/谁) · shéi/shuí / 代 | Ai. Hai cách đọc được PDF ghi rõ; CC-CEDICT có shéi và chú biến thể shui2. Mẫu chọn shéi, không coi shuí là sai. Hỏi người; không thêm 吗 vào mẫu hỏi ai thông thường. | 101738 / shei2 |
| 289 / 87 | [中国](https://zdic.net/hans/中国) · Zhōngguó / 名 | Trung Quốc. Tên riêng quốc gia, viết hoa chữ đầu Pinyin. 中国人 là cách tự giới thiệu hoặc chỉ người Trung Quốc; bài dùng dữ kiện quốc tịch hư cấu được cung cấp, không suy quốc tịch pháp lý từ tên, diện mạo hoặc một câu tự giới thiệu ngoài tình huống này. | 3329 / Zhong1 guo2 |

**Ngữ pháp và phạm vi:** liên hệ R1-386-07/13, R1-387-16/19/20/24, không chuyển checkpoint tổng hợp của plan. Ai: 谁是老师？; không thêm 吗 ở câu hỏi thông tin ai. Tuổi: chủ thể + số + 岁, 你几岁？ dùng hỏi trẻ em trong ngữ cảnh được phép, không áp dụng mặc định cho người lớn; mẫu 多大 cần 多 (P07), 大 (P04), dành sau đó. Ôn 是 + danh từ chỉ vai/người và 吗 cho câu hỏi xác nhận: 你是中国人吗？. Hỏi mở 你是哪国人？ cần 哪 (P06), chỉ nhắc hướng học sau, không làm câu kiểm ở đây. Không dạy 了 hoặc số chục mới trước mốc chỉ để thêm trường tuổi. Nam/nữ là nhãn hư cấu có sẵn, không suy từ tên/giọng/ảnh.

**Phát âm:** nán vs nǚ (ü giữ hai chấm sau n; không đọc thành nu), shéi/shuí đều thanh 2, suì thanh 4, xiānsheng với âm tiết sau nhẹ, Zhōngguó thanh 1+2. Không chấm nói từ Pinyin. Ở D03, 不 trước 是 thanh 4 đọc bú trong cụm; pinyin mục từ vẫn bù. Dùng chữ hoa cho tên riêng/họ; kiểm GB/T ở review, không gán dạng token là chuẩn chính tả tuyệt đối.

| ID | Mẫu tự soạn | Pinyin dạy học | Nghĩa |
|---|---|---|---|
| E10 | 中国 | Zhōngguó | Trung Quốc |
| E11 | 他是男学生。 | Tā shì nán xuéshēng. | Cậu ấy là học sinh nam. |
| E12 | 她是女学生。 | Tā shì nǚ xuéshēng. | Cô ấy là học sinh nữ. |
| E13 | 李女士，您好！ | Lǐ nǚshì, nín hǎo! | Chào bà Lý! |
| E14 | 王先生是老师。 | Wáng xiānsheng shì lǎoshī. | Ông Vương là giáo viên. |
| E15 | 我八岁。 | Wǒ bā suì. | Em tám tuổi. |
| E16 | 谁是老师？ | Shéi shì lǎoshī? | Ai là giáo viên? |
| E17 | 我是中国人。 | Wǒ shì Zhōngguó rén. | Tôi là người Trung Quốc. |
| D01 | 你几岁？ | Nǐ jǐ suì? | Em mấy tuổi? |
| D02 | 你是中国人吗？ | Nǐ shì Zhōngguó rén ma? | Bạn có phải là người Trung Quốc không? |
| D03 | 不，我不是中国人。 | Bù, wǒ bú shì Zhōngguó rén. | Không, tôi không phải người Trung Quốc. |

**Nghe–nói:** D01→E15, D02→E17, hội thoại đóng vai trẻ em đã đồng ý trao đổi dữ kiện hư cấu. D03 là câu phản hồi phủ định riêng để luyện biến thể, không suy quốc tịch khác. Không ép dùng 您几岁, không đòi tuổi/quốc tịch thật. Lượt chuyển giao: đổi tuổi 8/9, vai và phản hồi yes/no; người nghe ghi số tuổi và ý xác nhận trước khi xem chữ, ghi nghe/suy ra/chưa rõ; không dựa vào tên để đoán. Không yêu cầu mẫu đã xem là chứng cứ nghe độc lập.

**Đọc:** hai phiếu giả định (không dùng thông tin cá nhân): A: 八岁｜学生｜中国人; B: 九岁｜学生｜(quốc tịch không ghi). Người học nhận ra tuổi và vai, với B trả lời quốc tịch chưa biết, không suy từ tuổi hoặc giới; hai phiếu đều là học sinh nên không xem vai là dữ kiện độc lập. Đọc thẻ trước câu đáp; đổi tuổi ở lượt sau nếu có người tổ chức. Không cấp ID đề thi.

## 4. Chữ Hán và tự luyện viết

| Buổi | ID nhận đọc | Chữ/âm trong bài | ID viết chung HSK1–2 | Nhóm nét (1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập) | Chú ý |
|---|---:|---|---:|---|---|
| P01 | 27 | 大 · dà | 11 | 134 | Ba nét; thành tố trong 大家, nghĩa độc lập dạy P04. |
| P01 | 114 | 们 · men | 50 | 32425 | Bộ phận trái 亻; phải 门; luyện trong 我们. |
| P01 | 128 | 您 · nín | — | — | Phần trên 你, dưới 心; nhận mặt chữ, không yêu cầu viết mới. |
| P01 | 172 | 它 · tā | — | — | Phần trên 宀; phân biệt 他、她 theo hình chữ. |
| P02 | 60 | 国 · guó | 24 | 25112141 | Viết khung mở, phần trong, đóng khung cuối. |
| P02 | 122 | 男 · nán | 39 | 2512153 | 田 trên, 力 dưới. |
| P02 | 151 | 谁 · shéi/shuí | — | — | 讠 bên trái, 隹 bên phải; nhận đọc. |
| P02 | 158 | 士 · shì | — | — | Phân biệt 士 với 土: 士 có ngang trên dài hơn ngang dưới; 土 ngược lại trong dạng chữ thường dùng. |
| P02 | 170 | 岁 · suì | 70 | 252354 | 山 trên, 夕 dưới. |
| P02 | 195 | 先 · xiān | — | — | Nhận mặt chữ trong 先生, không gán nghĩa độc lập mới. |
| P02 | 236 | 中 · zhōng | 96 | 2512 | Nét dọc cuối xuyên qua hình 口. |

6 mã nét trên đối chiếu metadata 汉典 [大](https://zdic.net/hans/大), [们](https://zdic.net/hans/们), [国](https://zdic.net/hans/国), [男](https://zdic.net/hans/男), [岁](https://zdic.net/hans/岁), [中](https://zdic.net/hans/中). Đây là nhóm nét, không phải ảnh động quỹ đạo từng nét; chưa kiểm stroke asset/IME/device, không thêm glyph runtime. Luyện: nhận chữ trong từ → nhìn mẫu chép → che mẫu nhớ lại → so từng nét, ghi mức hỗ trợ. Tách gõ Pinyin và viết tay. 女 đã gặp qua 女儿; 生 đã gặp qua 学生; không đếm lại chữ mới. 大 được gặp trong 大家 trước khi học mục 大, 中 trong 中国; không coi mọi nghĩa của thành tố đã học.

## 5. Bài luyện đọc/nhận biết (không tính điểm nói, không nhập)

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Trong lời chào cả nhóm, từ nào có nghĩa là mọi người, không giới hạn nhóm của người nói? | 大家 | 我们 | 您 |
| Q02 | Chọn hậu tố số nhiều gắn sau đại từ trong mẫu đang học. | 个 | 们 | 吗 |
| Q03 | Bạn đang nói trực tiếp với hai học viên. Đại từ nào chỉ cả hai người nghe? | 我们 | 他们 | 你们 |
| Q04 | Khi chào một vị khách lịch sự, chọn đại từ kính trọng ở ngôi hai. | 您 | 我 | 它 |
| Q05 | Đọc: một nhóm khác có cả nam và nữ. Đại từ viết phù hợp trong ba lựa chọn? | 我们 | 他们 | 你们 |
| Q06 | Đọc chữ viết theo cách dùng thông thường: thay cho một con vật đã nhắc đến, không nhân hóa. | 他 | 她 | 它 |
| Q07 | Đọc chữ viết theo cách dùng thông thường: thay cho hai con vật đã nhắc đến, không nhân hóa. | 它们 | 它 | 他们 |
| Q08 | Dạng chữ nào biểu thị cụ thể nhóm nữ được nhắc đến, không phải dạng chung cho nhóm người? | 你们 | 她们 | 他们 |
| Q09 | Một trong hai học viên đang nói thay cho cả hai. Chọn đại từ ngôi một số nhiều. | 你们 | 它们 | 我们 |
| Q10 | Trong tên 中国, chữ nào là thành tố mang nghĩa nước/quốc gia? | 国 | 中 | 人 |
| Q11 | Chọn chữ mô tả nam trong danh sách nhân vật giả lập. | 女 | 男 | 人 |
| Q12 | Chọn chữ mô tả nữ trong danh sách nhân vật giả lập. | 男 | 人 | 女 |
| Q13 | Không biết nghề nghiệp hay tình trạng hôn nhân của khách nữ trưởng thành; chọn danh xưng lịch sự trong các lựa chọn. | 女士 | 男 | 学生 |
| Q14 | Không biết nghề nghiệp của một khách nam trưởng thành; chọn danh xưng lịch sự dùng sau họ trong các lựa chọn. | 学生 | 先生 | 同学 |
| Q15 | Điền đơn vị tuổi: 我八___。 | 个 | 人 | 岁 |
| Q16 | Hỏi ai là giáo viên: ___是老师？ | 谁 | 我 | 你 |
| Q17 | Tên nước Trung Quốc viết thế nào? | 汉语 | 中国 | 学校 |

**Đáp án và giải thích:** chỉ mở sau khi thử; không đưa bảng này cho reviewer blind.

- Q01: A (大家). 大家 chỉ mọi người trong phạm vi đang nói tới; 我们 là nhóm bao gồm người nói, 您 là cách gọi lịch sự ngôi hai.
- Q02: B (们). 们 là hậu tố; không phải lượng từ hay trợ từ nghi vấn.
- Q03: C (你们). 你们 là ngôi hai số nhiều.
- Q04: A (您). 您 là cách gọi kính trọng người đối diện.
- Q05: B (他们). 他们 chỉ nhóm được nói tới, có thể gồm nam và nữ.
- Q06: C (它). Trong ngữ cảnh này chọn 它 cho con vật; 他/她 thường chỉ người. Cả ba đọc tā nên đây chỉ là nhận diện chữ, không phải bài nghe.
- Q07: A (它们). 它们 chỉ nhiều vật/con vật trong ngữ cảnh này; 它 là số ít, 他们 thường chỉ nhóm người.
- Q08: B (她们). 她们 biểu thị cụ thể nhóm nữ. 他们 là dạng ngôi ba số nhiều có thể dùng chung; hai từ đồng âm tāmen, nên không chấm phân biệt chữ bằng âm.
- Q09: C (我们). 我们 luôn bao gồm người đang nói; không xác định có bao gồm người nghe trong mọi ngữ cảnh.
- Q10: A (国). 国 mang nghĩa nước; đây là câu nhận diện chữ trong tổ hợp.
- Q11: B (男). 男 ở đây mô tả giới nam.
- Q12: C (女). 女 ở đây mô tả giới nữ.
- Q13: A (女士). 女士 là danh xưng lịch sự phù hợp; không cần biết tình trạng hôn nhân. 男 chỉ đặc tính giới nam, 学生 chỉ vai trò học sinh.
- Q14: B (先生). 先生 là danh xưng lịch sự sau họ trong ngữ cảnh này; 学生/同学 không phải cách gọi mặc định khi chưa biết vai trò.
- Q15: C (岁). Số + 岁 biểu thị tuổi; không cần 是 ở mẫu cơ bản.
- Q16: A (谁). 谁 hỏi người nào là giáo viên. 我/你 có thể tạo câu hỏi xác nhận bằng ngữ điệu trong ngữ cảnh khác, nhưng không mang ý hỏi ai như yêu cầu.
- Q17: B (中国). 中国 là tên nước; 汉语 là ngôn ngữ, 学校 là trường.

Kết thúc buổi: ôn chủ động 3–5 mục khó, thử lại ở buổi tiếp theo; ghi đọc/viết/nghe/nói riêng, không đặt điểm đạt. T01.1–4 được hỗ trợ một phần (tuổi/danh tính/quốc tịch xác nhận); chưa đủ nhiều nước, tên, thói quen/kỹ năng, trường dữ kiện phối hợp và tự phát. Không đổi coverage P/S/G hoặc thêm CT17.

## 6. Kiểm thử và bước tiếp

Exact parent `95f8baefa8fdd1a739f7ae604a838e15c1175b825f47df973032511f92bcd618`, [#876 push](https://github.com/phavathag/phanvanthang/actions/runs/47983198716) / [#877 PR](https://github.com/phavathag/phanvanthang/actions/runs/47983207359): exact SHA, 4/4 jobs completed/success (test 147197217627/147197243534; browser 147197218048/147197243901; 286/67 steps mỗi job, không non-success). CT16/coverage-chain/PWA normal/update/sealed readback PASS. Không tải artifact/log hoặc chạy browser local. New exact CI pending.

Local Python source hashes + coordinate extraction/17 rendered row crops checked visually; actual CEDICT line lookup 17 words, 11 recognition IDs và 6 shared writing IDs đọc text. V8 on exact repo/observed source anchors: 59 existing standalone records, 17 planned targets/17 examples (16 utterances +1 word), 3 additional lines, 17 unique answer keys (6/6/5 positions), 20 line projections, sequence membership, named supports, 11 recognition/6 writing, exact JSON round trip; 13/13 mutation controls rejected (approval, duplicate target, locator, reading, recognition, writing, unknown token, malformed line, key, duplicate choices, early line, fake audio, fabricated review). Structural validation not a semantic proof or independent review; no permanent checker/CI step added. Audio:null, no actual student; Hanzi stroke assets not checked.

R1 next step (historical): separate linguistic review of P01/P02; see R2 below. No automatic blind-packet proliferation. Check exact new CI and source/rights/owner/audio/device gates before import. Then bounded P03/P04 only after prerequisite review. Keep MASTER BLUEPRINT V1.0 FINAL, Dev.20.97, Dev.20.19 candidate, 59P/0S/0G partial design, 0 accepted listening. No runtime/catalog/ID/FSRS/learner data/ledger/main changes, no import/approve/score/migrate/merge/deploy; 0đ.

## 7. R2 — rà soát nguồn, Pinyin và chuyển giao

**R2 chỉ là rà soát AI cùng phía biên soạn, không phải phản biện độc lập.** Bản JSON R1 blob `d5a4dca356eedb022b7a10441b95168a00666ca463883651121a87dec18d92e0` giữ tại [commit cố định](https://github.com/phavathag/phanvanthang/blob/993aed3b0490c79f1ee02f5b3a1438a5151b6249bbd89e731edec186ea05a421/docs/HSK1_SEQUENCE_P01_P02.json). Không đổi số mục, target, ID, đáp án hoặc pin Sequence. R2 thay giải thích hai mục (大家/中国), 8 câu hỏi/feedback, bổ sung lớp Pinyin và thẻ thực hành.

- Lượt này dùng Python đọc bytes thật, 3 SHA-256 khớp. Tái đọc tọa độ text PDF80/81/83/84/85/87 đúng 17/17 số/chữ/Pinyin/POS; PDF356–357/377 đúng 11/6 ID; PDF386–388 nhóm chức năng; PDF5 T01.1–4. Không render mới lần này (ảnh R1 giữ lịch sử). CEDICT 17/17 dòng exact, 谁 biến thể ghi trong gloss; 4 support locators: 好 30128, 猫 103209, 李 surname 56068, 王 surname 73162. 中国人 dòng 3334 có mục riêng trong CEDICT nhưng không có official number độc lập của HSK1, vẫn dùng token 中国 + 人. Không tuyên bố tất cả cách dùng 中国人 là quốc tịch pháp lý.
- [Registry GB/T 16159-2012](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74) ghi hiện hành; [toàn văn HTML 2012](https://pinyin.info/rules/GBT16159-2012.html) §§5.5, 6.1.4, 6.1.5.6, 6.1.6, 6.1.9.2, 6.2.1.2, 6.3, 6.5.1–2: nối hậu tố 们; số/lượng từ và 吗 tách; họ và danh xưng tách; thanh nhẹ không dấu; chính tả ghi bù, có thể ghi bú khi dạy phát âm. 2012 không tìm thấy ví dụ trực tiếp 中国人; [bản 1996](https://infadm.shisu.edu.cn/_s107/cc/29/c6349a117801/page.psp) có ví dụ nối, [HSK东西词典](https://hskhsk.pythonanywhere.com/cidian?expand=yes&q=%E4%B8%AD%E5%9B%BD%E4%BA%BA) cũng nối (nguồn bổ trợ, không độc lập từ CEDICT). Chọn ứng viên Zhōngguórén trong E17/D02/D03, giữ Zhōngguó rén ở lớp token. E11/E12 giữ dấu cách với trạng thái segmentation-review-pending, không gán chuẩn tuyệt đối. Không dùng khoảng trắng làm câu hỏi chấm. 学生 giữ xuéshēng theo PDF, CEDICT xue2 sheng5; không chấm biến thể. 谁 shéi/shuí cùng chấp nhận. 20/20 mẫu có orthography candidate và speech note, thêm 5 dòng chuyển giao.
- Đọc lại từng trang 汉典 của 大/们/国/男/岁/中, 6/6 mã nét chính xác; header 们 của 汉典 ghi mén nhưng chức năng hậu tố trong PDF/CC-CEDICT là men. 士/土 đều 121, nét ngang trên 士 dài hơn dưới, 土 ngược lại; giữ ghi chú gốc (chỉ làm rõ câu). Không kiểm hình động asset/device. Không tự bổ sung âm Hán Việt chưa có chứng cứ riêng.
- Đọc lại 3 hồ sơ Foundation05/06, guided grammar, guided speech: chưa có phản hồi thật mới trong hồ sơ, không tìm/khẳng định nội dung riêng của người dùng ngoài repo; không tạo gói blind/receipt mới. Audio/null, independent/rights/device/owner pending.

### 7.1. Rà soát theo ID

| Số Project | Từ | Kết luận AI |
|---|---|---|
| 26 | 大家 | Đúng chức năng đại từ trong PDF386; nghĩa chỉ cả nhóm, không gộp nghĩa dòng họ/chuyên gia. |
| 124 | 们 | Đúng hậu tố men thanh nhẹ trong PDF/CC-CEDICT, không dùng độc lập; chữ mục từ điển 汉典 có header mén nhưng không thay cách đọc hậu tố. |
| 148 | 你们 | Ngôi hai số nhiều, giới hạn vào nhóm người nghe. |
| 150 | 您 | Lịch sự không bắt buộc người lớn tuổi; không dạy 您们 như mẫu cơ bản. |
| 201 | 他们 | Nhóm ngôi ba có thể gồm cả nam và nữ; không bắt buộc toàn nam. |
| 202 | 它 | Ngôi ba chỉ vật/con vật trong bài, không phủ nhận nhân hóa. |
| 203 | 它们 | Dạng số nhiều của 它; không phân biệt chữ chỉ bằng âm. |
| 205 | 她们 | Nhóm nữ được chỉ cụ thể; không khẳng định 他们 tuyệt đối không thể dùng cho nhóm nữ trong mọi ngữ cảnh. |
| 222 | 我们 | Bao gồm người nói; không khẳng định gồm/không gồm người nghe nếu thiếu ngữ cảnh. |
| 66 | 国 | 国 trong 中国; kiểm chức năng thành tố, không phải sản xuất độc lập. |
| 142 | 男 | Chỉ đặc tính trong ngữ cảnh phân loại; không suy từ tên/hình. |
| 152 | 女 | Chỉ đặc tính trong ngữ cảnh phân loại; không đồng nhất với 女士. |
| 155 | 女士 | Danh xưng lịch sự, không suy tình trạng hôn nhân. |
| 231 | 先生 | Giữ xiānsheng theo PDF và CEDICT, không phủ nhận cách đọc khác. |
| 199 | 岁 | PDF386 xếp vào 时量词; chỉ tuổi trong bài, không gộp nghĩa năm. |
| 181 | 谁 | PDF có cả hai; CC-CEDICT ghi shei2 và alternate shui2 trong gloss; chấp nhận cả hai trong bài nói. |
| 289 | 中国 | Tên riêng 中国; không suy quốc tịch từ tên/ảnh hoặc đồng nhất mọi cách dùng 中国人 với quốc tịch pháp lý. |

| ID | Pinyin chính tả ứng viên | Ghi chú âm/cách dùng |
|---|---|---|
| E01 | Dàjiā hǎo! | Lời chào cả nhóm; 好 là hỗ trợ đã gặp trong 你好; hǎo giữ nguyên thanh gốc. |
| E02 | Tóngxuémen hǎo! | —们 nối với danh từ chỉ người; thanh nhẹ men; không gắn sau số lượng cụ thể trong mẫu cơ bản. |
| E03 | Nǐmen shì xuéshēng ma? | 吗 thanh nhẹ tách riêng; 学生 giữ xuéshēng theo PDF, CEDICT có xue2 sheng5; không tạo bài kiểm khác biệt này. |
| E04 | Nín hǎo! | nín thanh 2, nǐ thanh 3, -n ở nín; không đòi bản ghi âm khi chưa có audio. |
| E05 | Tāmen xuéxí Hànyǔ. | 汉语 viết Hànyǔ; họ là nhóm ngoài cuộc, không xác định chữ 他 chỉ bằng âm. |
| E06 | Tā shì māo ma? | 猫 là từ hỗ trợ có giải nghĩa; không tính mục mới P01. |
| E07 | Tāmen shì māo. | Có thể dùng khi xác định loài; chỉ hình chữ theo ngữ cảnh, không chọn 它们 từ âm trần. |
| E08 | Tāmen shì lǎoshī. | 她们 chỉ cụ thể nhóm nữ trên thẻ; không suy giới từ giọng. |
| E09 | Wǒmen shì xuéshēng. | 我们 gồm người nói; ngữ cảnh hai học viên xác định nhóm. 学生 như E03. |
| E10 | Zhōngguó | Mẫu đọc từ không phải câu; 国 nhận diện trong tên 中国, không đếm 中国 thêm lần nữa. |
| E11 | Tā shì nán xuéshēng. | Cụm nán xuéshēng dùng phân loại trong bài; cách nối/tách cần kiểm thêm ngữ liệu 2012, giữ ứng viên có dấu cách. |
| E12 | Tā shì nǚ xuéshēng. | Cụm nǚ xuéshēng, ü sau n; tương tự E11. Không suy giới từ hình/giọng. |
| E13 | Lǐ nǚshì, nín hǎo! | Lǐ là họ giả định; danh xưng viết tách, nǚshì viết thường; ngữ điệu chào. |
| E14 | Wáng xiānsheng shì lǎoshī. | Wáng là họ giả định; xiānsheng thanh nhẹ theo PDF; danh xưng viết tách và thường. |
| E15 | Wǒ bā suì. | Số + 岁 viết tách; mẫu tuổi không cần 是; dùng nhân vật trẻ em. |
| E16 | Shéi shì lǎoshī? | Cả shéi/shuí đúng theo PDF; biến thể Shuí. Không thêm 吗 vào câu hỏi ai thông thường. |
| E17 | Wǒ shì Zhōngguórén. | 中国人 có entry CEDICT dòng 3334; ứng viên chính tả Zhōngguórén viết liền. Giữ dạng token Zhōngguó rén cho hiển thị thành tố; không chấm khoảng trắng. |
| D01 | Nǐ jǐ suì? | 几 + 岁 viết tách; hỏi trẻ em trong vai được phép; không ép hỏi tuổi thật. |
| D02 | Nǐ shì Zhōngguórén ma? | 吗 viết tách, thanh nhẹ; 中国人 ứng viên viết liền, không kiểm khoảng trắng. |
| D03 | Bù, wǒ bù shì Zhōngguórén. | 不 đứng độc lập ghi bù; trước 是 ghi nguyên điệu bù trong chính tả và bú khi chú phát âm. 中国人 như E17. |

17/17 câu nhận diện được đọc từng lựa chọn theo ý định. 8 câu Q01/Q06/Q07/Q08/Q09/Q13/Q14/Q16 làm rõ yêu cầu hoặc giải thích, giữ đáp án/target; Q06/Q08 đối chiếu các đại từ đồng âm trên chữ, Q16 phân biệt câu hỏi xác nhận bằng ngữ điệu với câu hỏi thông tin. Không đánh đồng khả năng chấm MCQ với nói/đọc tự phát. Q10 kiểm nhận diện thành tố 国, không coi là dùng độc lập. 9 câu còn lại retain-draft.

### 7.2. Bộ thẻ chuyển giao 8 tình huống (chưa sử dụng với người học)

Dùng JSON canonical (transferLines/transferCards/transferPolicy). Chỉ đưa askerPrivate cho vai hỏi và responderPrivate cho vai đáp; fact/modelLineIds giữ phía tổ chức đến sau lượt. Nếu tự học đã xem trước thì ghi mức hỗ trợ, không coi là blind. Không đưa toàn bộ thẻ kèm đáp án cho learner. Không chấm câu mở bằng exact match.

| ID | Mẫu bổ sung | Pinyin chính tả ứng viên | Dạy phát âm |
|---|---|---|---|
| T01 | 你们是老师吗？ | Nǐmen shì lǎoshī ma? | Nǐmen shì lǎoshī ma? |
| T02 | 我们是老师。 | Wǒmen shì lǎoshī. | Wǒmen shì lǎoshī. |
| T03 | 我们不是学生。 | Wǒmen bù shì xuéshēng. | Wǒmen bú shì xuéshēng. |
| T04 | 我们不是老师。 | Wǒmen bù shì lǎoshī. | Wǒmen bú shì lǎoshī. |
| T05 | 我九岁。 | Wǒ jiǔ suì. | Wǒ jiǔ suì. |

| Thẻ | Dữ kiện phía tổ chức | Mẫu tham khảo sau lượt |
|---|---|---|
| P01-X1 | nhóm 学生, hỏi 学生 | E09 |
| P01-X2 | nhóm 学生, hỏi 老师 | T04 |
| P01-X3 | nhóm 老师, hỏi 学生 | T03 |
| P01-X4 | nhóm 老师, hỏi 老师 | T02 |
| P02-X1 | tuổi 8, xác nhận 中国人 có | E15 + E17 |
| P02-X2 | tuổi 8, xác nhận 中国人 không | E15 + D03 |
| P02-X3 | tuổi 9, xác nhận 中国人 có | T05 + E17 |
| P02-X4 | tuổi 9, xác nhận 中国人 không | T05 + D03 |

Hai cặp yếu tố được đổi chéo: P01 vai hỏi/role thực; P02 tuổi và xác nhận quốc tịch. Các thẻ là thiết kế dạy học, không phải bài thi, không audio và chưa có quan sát. Hỏi mở quốc tịch chờ 哪 P06, hỏi 多大 chờ P07; không đòi khai thông tin thật. T01.1–4 vẫn partial, 59P/0S/0G không đổi.

### 7.3. Kiểm thử và checkpoint

Exact parent `993aed3b0490c79f1ee02f5b3a1438a5151b6249bbd89e731edec186ea05a421`: [#878 push](https://github.com/phavathag/phanvanthang/actions/runs/47986580179)/[#879 PR](https://github.com/phavathag/phanvanthang/actions/runs/47986586276), đúng SHA, 2/2 test jobs 147208393107/147208412816 completed/success (286/286 step mỗi job), 2 browser jobs 147208394060/147208413361 in_progress ở lần quan sát, chưa full PASS, chưa tải log/artifact. Không thêm CI checker/runtime.

V8 actual: so 17 source rows, 11/6 Hanzi/mã nét, giữ target và đáp án 17 câu, 20 dòng cũ+5 mới projection token và Pinyin, 4+4 thẻ fact/model, 4 support locators, exact round trip; 15/15 negative controls rejected (approval, source, stroke, audit count, support, projection, base tone, distractor, fact/model, hidden-before-attempt, audio, independent gate). Không xem validation cấu trúc là ngôn ngữ độc lập. No audio/learner/device observation, chưa chạy local browser. CI R2 pending. Next bounded P03/P04 scope/prerequisite/meaning review, giữ R2 candidate and independent/rights/audio/IME/device/owner gate; no CT17/import/merge/deploy/migrate, 0đ.
