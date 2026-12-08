# HSK1 — P13/P14: sinh hoạt, giờ học, đọc và viết

2026-12-08 · DEVELOPMENT ONLY / AUTHOR DRAFT / NOT IMPORTED / NOT APPROVED. [JSON](HSK1_SEQUENCE_P13_P14.json) là bản cấu trúc. 8 + 9 mục đúng [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json); 174/300 mục có nội dung ban đầu, không phải độ hoàn thành hay năng lực. Không thay CT16, không mở CT17, 59P/0S/0G giữ nguyên.

## 1. Nguồn, tiên quyết và giới hạn

Project PDF hash `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`; ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`; CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Đã tính lại ba hash trên byte riêng, kiểm 17 dòng bằng text + crop trực tiếp PDF80–87, PDF356/357 (nhận đọc), PDF377 (viết chung HSK1–2), PDF387 (trạng ngữ, cụm động–tân, tân ngữ) bằng text và hình. 17 locator CEDICT chính xác; tra 汉典 các mục bên dưới, lưu locator thay vì sao chép định nghĩa. Không đưa PDF, crop, CEDICT gốc vào repo. Không giải quyết xung đột revision. Chọn nghĩa ngữ cảnh, không gán ID learner. Pinyin thanh gốc là ứng viên theo dạng PDF; chưa kiểm toàn bộ phiên âm thực. Hai mã nhóm nét từ 汉典 文/写, không phải asset hoặc IME.

T12 (học tập) và T13 (trường, sau giờ) có luyện hỏi giờ/môn/việc học một phần theo PDF7–8; không suy đủ tất cả nhiệm vụ hoặc thay overlay. Ôn số, giờ, buổi, ngày, 在 nơi, 有/没有, 是, 也, 本, 书, 汉语. R1-387-12/03/10 là locator checkpoint, không phải ba mục chuẩn mới. Không thêm từ thông thường ngoài P13/P14 và lộ trình trước; cụm 这本书, 十一点, 汉语课 không đếm thành mục mới.

## 2. P13 — Sinh hoạt và giờ học

Hỏi giờ dậy, giờ đi ngủ, vào học/tan học; phân biệt đi học với vào tiết. Nghỉ ngơi không nhất thiết ngủ. Mốc giờ đứng trước động từ, có thể nêu nơi bằng 在. Cùng giờ khác cảnh có thể khác hoạt động. Không coi giờ đi ngủ là thời lượng ngủ, không suy 下课 là về nhà. 

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
| --- | --- | --- | --- |
| 161 / 84 | [起床](https://zdic.net/hans/起床) · qǐchuáng / 动 | Thức dậy, rời giường. Chỉ việc dậy khỏi giường; không nhất thiết vừa tỉnh giấc. Hỏi giờ dậy bằng 几点起床. | 104748 / qi3 chuang2 |
| 194 / 84 | [睡](https://zdic.net/hans/睡) · shuì / 动 | Ngủ. Động từ một chữ, có thể dùng trong câu nói giờ đi ngủ. Không buộc phân biệt 睡 và 睡觉 thành hai hành động khác nhau. | 78873 / shui4 |
| 195 / 84 | [睡觉](https://zdic.net/hans/睡觉) · shuìjiào / 动 | Ngủ, đi ngủ. Trong bài chọn cách đọc jiào và nghĩa hiện đại về ngủ; không dạy nghĩa cổ với jué. Không khẳng định giờ đi ngủ chính là giờ ngủ thiếp đi. | 78898 / shui4 jiao4 |
| 246 / 86 | [休息](https://zdic.net/hans/休息) · xiūxi / 动 | Nghỉ ngơi. Tạm nghỉ hoạt động, không nhất thiết ngủ. Giữ xi nhẹ theo PDF và CEDICT; 汉典 có xī, phần 国语辞典 có xí. Không chấm biến thể phát âm bằng chữ. | 6903 / xiu1 xi5 |
| 177 / 84 | [上课](https://zdic.net/hans/上课) · shàngkè / 动 | Vào học, tham gia buổi học; lên lớp giảng dạy. Trong lịch của người học chỉ giờ vào học. Cũng dùng về giáo viên dạy lớp, không đồng nhất với 上学. | 1840 / shang4 ke4 |
| 228 / 85 | [下课](https://zdic.net/hans/下课) · xiàkè / 动 | Tan tiết học, kết thúc buổi học. Chỉ kết thúc hoạt động dạy học; không suy đã về nhà hoặc hết mọi tiết trong ngày. Nghĩa bóng không học ở đây. | 2070 / xia4 ke4 |
| 179 / 84 | [上学](https://zdic.net/hans/上学) · shàngxué / 动 | Đi học, theo học ở trường. Có thể nói giờ đi học hoặc việc theo học; không suy giờ bắt đầu tiết học hay phương tiện đi lại. | 1668 / shang4 xue2 |
| 103 / 82 | [课](https://zdic.net/hans/课) · kè / 名 | Buổi học, tiết học, môn học. 汉语课 là buổi hoặc môn tiếng Trung tùy ngữ cảnh. Trong 有课 chỉ có buổi học; không thêm lượng từ chưa học. | 101746 / ke4 |

| ID | Mẫu | Pinyin ứng viên | Nghĩa | Cảnh |
| --- | --- | --- | --- | --- |
| E01 | 我早上六点起床。 | Wǒ zǎoshang liù diǎn qǐchuáng. | Tôi dậy lúc sáu giờ sáng. | Lịch sinh hoạt giả định của người nói. |
| E02 | 我晚上十点睡。 | Wǒ wǎnshang shí diǎn shuì. | Tôi đi ngủ lúc mười giờ tối. | Lịch ngủ; không xác định lúc ngủ thiếp. |
| E03 | 他晚上九点睡觉。 | Tā wǎnshang jiǔ diǎn shuìjiào. | Anh ấy đi ngủ lúc chín giờ tối. | Một nhân vật khác, không cùng lịch E02. |
| E04 | 我中午休息。 | Wǒ zhōngwǔ xiūxi. | Tôi nghỉ vào buổi trưa. | Không nói ngủ hay chính xác mấy giờ. |
| E05 | 我上午八点上课。 | Wǒ shàngwǔ bā diǎn shàngkè. | Tôi vào học lúc tám giờ sáng. | Người học nói giờ vào học. |
| E06 | 我上午十一点下课。 | Wǒ shàngwǔ shíyī diǎn xiàkè. | Tôi tan học lúc mười một giờ sáng. | Cùng buổi học với E05 khi ghép phiếu B; không suy về nhà. |
| E07 | 她早上七点上学。 | Tā zǎoshang qī diǎn shàngxué. | Cô ấy đi học lúc bảy giờ sáng. | Giờ đi học, không phải mặc định giờ vào tiết. |
| E08 | 我今天有汉语课。 | Wǒ jīntiān yǒu Hànyǔ kè. | Hôm nay tôi có buổi học tiếng Trung. | Cảnh riêng, không gắn môn học này với phiếu giờ E05–E06. |
| D01 | 你早上几点起床？ | Nǐ zǎoshang jǐ diǎn qǐchuáng? | Bạn dậy lúc mấy giờ sáng? | Hỏi vai có lịch riêng. |
| D02 | 你上午几点上课？ | Nǐ shàngwǔ jǐ diǎn shàngkè? | Bạn vào học lúc mấy giờ sáng? | Hỏi giờ bắt đầu buổi học. |
| D03 | 你上午几点下课？ | Nǐ shàngwǔ jǐ diǎn xiàkè? | Bạn tan học lúc mấy giờ sáng? | Hỏi giờ kết thúc buổi học. |
| D04 | 你晚上几点睡觉？ | Nǐ wǎnshang jǐ diǎn shuìjiào? | Bạn đi ngủ lúc mấy giờ tối? | Hỏi lịch đi ngủ giả định. |
| D05 | 我晚上九点睡觉。 | Wǒ wǎnshang jiǔ diǎn shuìjiào. | Tôi đi ngủ lúc chín giờ tối. | Trả lời D04 trong cảnh riêng. |
| D06 | 她早上几点上学？ | Tā zǎoshang jǐ diǎn shàngxué? | Cô ấy đi học lúc mấy giờ sáng? | Hỏi giờ đi học của nhân vật E07. |
| D07 | 我在学校上课。 | Wǒ zài xuéxiào shàngkè. | Tôi học trên lớp ở trường. | Cụm 在学校 chỉ nơi. |
| D08 | 我也上学。 | Wǒ yě shàngxué. | Tôi cũng đi học. | Đáp lại người khác nói đi học. |
| D09 | 我今天上午没有课。 | Wǒ jīntiān shàngwǔ méiyǒu kè. | Sáng nay tôi không có tiết học. | Lịch khác E08; không suy nghỉ cả ngày. |
| D10 | 你今天有课吗？ | Nǐ jīntiān yǒu kè ma? | Hôm nay bạn có buổi học không? | Hỏi có buổi học, không hỏi môn. |

**Luyện nói/nhắc lại:** D01→E01, D02→E05, D03→E06, D04→D05, D06→E07. Chỉ script, chưa nghe thật. Ôn chữ 上、下、学 đã học; sáu chữ nhận đọc mới, không có chữ viết chung mới. Học viên chọn lịch giả định, không dùng giờ ngủ cá nhân.

## 3. P14 — Đọc, viết và việc học

读 + 这本书 (cụm danh từ làm tân ngữ), 学 + 汉语, 写 + 汉字. Đối chiếu 读书 trong cảnh đọc sách và theo học. Học 中文/Hànyǔ có vùng nghĩa chung; 汉字 là chữ, không đồng nhất với toàn bộ tiếng Trung. 大学 là trường, 大学生 là người. Không suy trình độ, tên trường, ngành. Giữ 读书 một locator từ dù có thể phân tích cấu trúc động–tân; không tăng số mục.

| Project no. / PDF | Từ · Pinyin / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
| --- | --- | --- | --- |
| 42 / 81 | [读](https://zdic.net/hans/读) · dú / 动 | Đọc. Đọc văn bản, có thể đọc thành tiếng hoặc đọc để hiểu; trong 读这本书 là đọc quyển sách này. Cũng có nghĩa theo học trong ngữ cảnh khác; dòu ngoài mục đích bài. | 102648 / du2 |
| 43 / 81 | [读书](https://zdic.net/hans/读书) · dúshū / 动 | Đọc sách; học hành, đi học. Có cả hai cách hiểu; xem tình huống. Trong cảnh đọc sách cụ thể nghĩa đọc sách; 在大学读书 thường nói về việc theo học đại học. | 102659 / du2 shu1 |
| 247 / 86 | [学](https://zdic.net/hans/学) · xué / 动 | Học. Động từ tiếp thu kiến thức/kỹ năng. 学汉语 và 学中文 nói học tiếng Trung; không suy mức độ thành thạo. | 31777 / xue2 |
| 70 / 81 | [汉字](https://zdic.net/hans/汉字) · Hànzì / 名 | Chữ Hán. Chỉ hệ chữ hoặc ký tự Hán trong ngữ cảnh; không đồng nhất với toàn bộ ngôn ngữ. Giữ viết hoa H theo PDF, không chấm khoảng trắng/viết hoa Pinyin. | 68106 / han4 zi4 |
| 296 / 87 | [字](https://zdic.net/hans/字) · zì / 名 | Chữ, ký tự. Trong 这是什么字 hỏi chữ cụ thể. Không mặc định mỗi 字 là một từ vựng độc lập. | 31442 / zi4 |
| 240 / 85 | [写](https://zdic.net/hans/写) · xiě / 动 | Viết. 写汉字 là viết chữ Hán; không suy chất lượng nét. Cách đọc xiè ở mục khác ngoài phạm vi. | 33699 / xie3 |
| 290 / 87 | [中文](https://zdic.net/hans/中文) · Zhōngwén / 名 | Tiếng Trung. Có thể bao gồm ngôn ngữ và chữ viết. Trong 学中文 có vùng nghĩa trùng 学汉语; không đặt đối lập cứng 'chỉ chữ viết' với 'chỉ tiếng nói'. | 3584 / Zhong1 wen2 |
| 27 / 80 | [大学](https://zdic.net/hans/大学) · dàxué / 名 | Trường đại học. Chọn nghĩa cơ sở giáo dục bậc cao; không chọn tên tác phẩm cổ 大学 với Da4 xue2 trong CEDICT. | 27961 / da4 xue2 |
| 28 / 80 | [大学生](https://zdic.net/hans/大学生) · dàxuéshēng / 名 | Sinh viên đại học. Chỉ người theo học bậc đại học trong bài; không suy tuổi, giới, năm học hoặc tên trường. | 27966 / da4 xue2 sheng1 |

| ID | Mẫu | Pinyin ứng viên | Nghĩa | Cảnh |
| --- | --- | --- | --- | --- |
| E09 | 我读这本书。 | Wǒ dú zhè běn shū. | Tôi đọc quyển sách này. | Một quyển sách đã được xác định trong cảnh. |
| E10 | 我喜欢读书。 | Wǒ xǐhuan dúshū. | Tôi thích đọc sách. | Cảnh nói sở thích đọc sách; không có cảnh thì cũng có thể hiểu thích học hành. |
| E11 | 我学汉语。 | Wǒ xué Hànyǔ. | Tôi học tiếng Trung. | Nói môn/ngôn ngữ đang học, không nêu mức độ. |
| E12 | 这些是汉字。 | Zhèxiē shì Hànzì. | Những chữ này là chữ Hán. | Người nói chỉ vào các chữ, không phải tên ngôn ngữ nói. |
| E13 | 这是什么字？ | Zhè shì shénme zì? | Đây là chữ gì? | Chỉ vào một chữ cần nhận diện. |
| E14 | 我写汉字。 | Wǒ xiě Hànzì. | Tôi viết chữ Hán. | Hành động viết, không phải bài đánh giá nét. |
| E15 | 我学中文。 | Wǒ xué Zhōngwén. | Tôi học tiếng Trung. | Cùng chủ đề với E11; không ép chỉ học chữ viết. |
| E16 | 他在大学学习。 | Tā zài dàxué xuéxí. | Anh ấy học ở trường đại học. | Không có tên trường, tuổi hay ngành học. |
| E17 | 她是大学生。 | Tā shì dàxuéshēng. | Cô ấy là sinh viên đại học. | Không suy cô ấy học ở trường cụ thể nào. |
| D11 | 你学什么？ | Nǐ xué shénme? | Bạn học gì? | Hỏi ngôn ngữ/môn học. |
| D12 | 你写什么？ | Nǐ xiě shénme? | Bạn viết gì? | Hỏi đối tượng được viết. |
| D13 | 你读什么？ | Nǐ dú shénme? | Bạn đọc gì? | Cảnh đọc sách, không hỏi trường học. |
| D14 | 你是大学生吗？ | Nǐ shì dàxuéshēng ma? | Bạn là sinh viên đại học phải không? | Hỏi thân phận của nhân vật giả định. |
| D15 | 我是大学生。 | Wǒ shì dàxuéshēng. | Tôi là sinh viên đại học. | Trả lời D14. |
| D16 | 他在哪儿学习？ | Tā zài nǎr xuéxí? | Anh ấy học ở đâu? | Hỏi nơi học, không hỏi ngành. |
| D17 | 他是大学生。 | Tā shì dàxuéshēng. | Anh ấy là sinh viên đại học. | Cùng người với E16 trong phiếu B. |
| D18 | 我认识他。 | Wǒ rènshi tā. | Tôi quen anh ấy. | Ôn tân ngữ là đại từ, không thêm từ mới. |
| D19 | 他在大学读书。 | Tā zài dàxué dúshū. | Anh ấy học ở trường đại học. | Cảnh nói về quá trình theo học, không phải chỉ đang đọc một cuốn sách. |
| D20 | 我读汉字。 | Wǒ dú Hànzì. | Tôi đọc chữ Hán. | Cảnh đọc chữ; đối chiếu E14 viết chữ. |

**Luyện nói/nhắc lại:** D11→E15, D12→E14, D13→E09, D14→D15, D16→E16. Chỉ script, không gán điểm nghe/nói. Ba chữ nhận đọc mới; luyện 文/写 theo nhìn–chép–che–nhớ–so mẫu, không giả có kiểm tra nét tự động.

## 4. Chữ Hán

| Buổi | ID nhận đọc | Chữ / âm trong cảnh | ID viết chung | Mã nhóm nét | Ghi chú |
| --- | --- | --- | --- | --- | --- |
| P13 | 25 | 床 · chuáng (起床) | — | — | Nhận đọc trong 起床. |
| P13 | 88 | 觉 · jiào (睡觉) | — | — | Nhận đọc jiào trong 睡觉; không dạy các cách đọc khác ở đây. |
| P13 | 93 | 课 · kè | — | — | Nhận đọc 课 và trong 上课/下课. |
| P13 | 166 | 睡 · shuì | — | — | Nhận đọc 睡, 睡觉. |
| P13 | 190 | 息 · xi (休息) | — | — | Âm nhẹ trong mục 休息 theo PDF; không gán thanh nhẹ cho chữ ở mọi từ. |
| P13 | 206 | 休 · xiū (休息) | — | — | Nhận đọc trong 休息. |
| P14 | 39 | 读 · dú | — | — | Nhận đọc nghĩa đọc, không dạy dòu. |
| P14 | 184 | 文 · wén (中文) | 76 | 4134 | 4 nét: chấm, ngang, phẩy, mác. |
| P14 | 201 | 写 · xiě | 84 | 45151 | 5 nét; mã nhóm nét theo 汉典, không thay asset. |

1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập. [文](https://zdic.net/hans/文) 4134, [写](https://zdic.net/hans/写) 45151. Không suy yêu cầu thi viết HSK1 từ danh mục chung.

## 5. Luyện giờ và đối chiếu ngữ cảnh

| ID | Mẫu | Hoạt động | Giờ trong cảnh (24h) |
| --- | --- | --- | --- |
| S01 | E01 | 起床 | 06:00 |
| S02 | E02 | 睡 | 22:00 |
| S03 | E03 | 睡觉 | 21:00 |
| S04 | E05 | 上课 | 08:00 |
| S05 | E06 | 下课 | 11:00 |
| S06 | E07 | 上学 | 07:00 |
| S07 | D05 | 睡觉 | 21:00 |

E04 chỉ 中午, không mặc định 12:00. 24h là biểu diễn hỗ trợ đọc lịch, không phải điểm ngôn ngữ.

| ID | Mẫu | Hỏi | Kỳ vọng sau lượt |
| --- | --- | --- | --- |
| P13-C1 | E05/E06/E07 | Phân biệt ba mốc vào học, kết thúc buổi học, đi học. Có thể suy giờ bắt đầu tiết từ E07 không? | Không. 上课/下课 là hai mốc buổi học; 上学 chỉ việc đi học trong câu này. |
| P13-C2 | E02/E03/E04 | Câu nào nêu nghỉ mà không xác định ngủ? Hai cách nói ngủ có phải đối lập nghĩa cứng không? | E04 chỉ nghỉ; 睡 và 睡觉 có vùng nghĩa chung. E02/E03 là hai nhân vật, không kết luận từ khác tạo giờ ngủ khác. |
| P14-C1 | E11/E15/E14/D20 | Phân biệt ngôn ngữ đang học và chữ được đọc/viết. | 学汉语/学中文 đều có thể nói học tiếng Trung trong ngữ cảnh; 写汉字/读汉字 là hoạt động đối với chữ. |
| P14-C2 | E10/D19 | 读书 trong hai tình huống có thể mang nghĩa nào? | Trong cảnh sở thích sách là đọc sách; trong cảnh giới thiệu việc học đại học là học hành/theo học. Không có cảnh thì không ép nghĩa duy nhất. |

## 6. Đọc hiểu có dữ kiện

Chỉ hiện người nói, context cấp phiếu, câu Hán. Không hiện phần đáp án, nội bộ, Pinyin/nghĩa trước lượt; nếu mở trợ giúp ghi guided. Không ghép E08/D09 vào phiếu B.

| Phiếu | Chữ Hán | Ngữ cảnh |
| --- | --- | --- |
| P13-R-A | 我早上六点起床。 我晚上十点睡。 | Hai mốc sinh hoạt của cùng nhân vật giả định. |
| P13-R-B | 我上午八点上课。 我上午十一点下课。 | Hai mốc của một buổi học của B. |
| P14-R-A | 我学中文。 我写汉字。 | C tự giới thiệu việc học và viết. |
| P14-R-B | 他在大学学习。 他是大学生。 | D giới thiệu cùng một người bằng hai câu. |

| ID | Phiếu | Hỏi | Kỳ vọng sau lượt |
| --- | --- | --- | --- |
| RC01 | P13-R-A | A dậy lúc mấy giờ (24h)? | 06:00 |
| RC02 | P13-R-A | A nói đi ngủ lúc mấy giờ (24h)? | 22:00 |
| RC03 | P13-R-A | Có biết A ngủ thực tế bao nhiêu giờ không? | Không có dữ kiện |
| RC04 | P13-R-B | B vào học lúc mấy giờ (24h)? | 08:00 |
| RC05 | P13-R-B | B tan học lúc mấy giờ (24h)? | 11:00 |
| RC06 | P13-R-B | Phiếu có cho biết môn học không? | Không có dữ kiện |
| RC07 | P14-R-A | C học ngôn ngữ nào? | 中文 |
| RC08 | P14-R-A | C nói viết chữ gì? | 汉字 |
| RC09 | P14-R-A | Phiếu có cho biết C nói tiếng Trung thành thạo đến mức nào không? | Không có dữ kiện |
| RC10 | P14-R-B | Người được giới thiệu học ở loại trường nào? | 大学 |
| RC11 | P14-R-B | Người đó là sinh viên đại học phải không? | 大学生 |
| RC12 | P14-R-B | Phiếu có nêu tên trường cụ thể không? | Không có dữ kiện |

## 7. Nhận diện từ và ngữ pháp

| ID | Câu hỏi | A | B | C |
| --- | --- | --- | --- | --- |
| Q01 | Chọn từ chỉ việc dậy khỏi giường. | 睡 | 起床 | 休息 |
| Q02 | Chọn động từ một chữ đọc shuì, nghĩa ngủ. | 睡 | 课 | 睡觉 |
| Q03 | Chọn từ hai chữ gồm 睡 và 觉, nghĩa ngủ/đi ngủ. | 起床 | 睡 | 睡觉 |
| Q04 | Chọn từ chỉ nghỉ ngơi, không nhất thiết ngủ. | 上课 | 休息 | 睡觉 |
| Q05 | Chọn từ chỉ tham gia buổi học hoặc lên lớp giảng dạy. | 上课 | 下课 | 上学 |
| Q06 | Chọn từ chỉ buổi học kết thúc. | 上学 | 上课 | 下课 |
| Q07 | Chọn từ có chữ 学 chỉ đi học/theo học ở trường. | 下课 | 上学 | 起床 |
| Q08 | Chọn danh từ kè chỉ buổi học hoặc môn học. | 课 | 上课 | 下课 |
| Q09 | Chọn động từ một chữ đọc dú dùng để nói đọc văn bản. | 写 | 学 | 读 |
| Q10 | Chọn từ hai chữ có 书, có thể nói đọc sách hoặc học hành. | 学 | 读书 | 汉字 |
| Q11 | Chọn động từ một chữ đọc xué để nói học một ngôn ngữ. | 学 | 读 | 写 |
| Q12 | Chọn danh từ chỉ chữ dùng để ghi tiếng Hán. | 中文 | 大学 | 汉字 |
| Q13 | Chọn danh từ một chữ đọc zì trong 这是什么___？ | 课 | 字 | 书 |
| Q14 | Chọn động từ đọc xiě chỉ việc viết chữ. | 写 | 读 | 学 |
| Q15 | Chọn danh từ có chữ 文, nghĩa tiếng Trung trong học ngôn ngữ. | 汉语 | 汉字 | 中文 |
| Q16 | Chọn danh từ chỉ trường bậc đại học. | 大学生 | 大学 | 学生 |
| Q17 | Chọn danh từ chỉ cụ thể người theo học bậc đại học. | 大学生 | 大学 | 老师 |

**Đáp án sau lượt** (nhận diện có hướng dẫn, không chấm nói):

- Q01: B (起床). 起床 là dậy khỏi giường; 休息 là nghỉ ngơi.
- Q02: A (睡). 睡 đọc shuì; 睡觉 cũng chỉ ngủ nhưng là từ hai chữ.
- Q03: C (睡觉). 睡觉 đọc shuìjiào trong nghĩa này; không coi 睡 là sai nghĩa chung.
- Q04: B (休息). 休息 là nghỉ, có thể không ngủ.
- Q05: A (上课). 上课 nói hoạt động trên lớp; 上学 rộng hơn, đi học/theo học.
- Q06: C (下课). 下课 là kết thúc buổi học, không nhất thiết về nhà.
- Q07: B (上学). 上学 có nghĩa đi học hoặc theo học; không đồng nhất giờ vào tiết.
- Q08: A (课). 课 là danh từ; 上课 và 下课 là động từ trong bài.
- Q09: C (读). 读 có cách đọc dú ở nghĩa này.
- Q10: B (读书). 读书 có hai nghĩa thông dụng; ngữ cảnh quyết định.
- Q11: A (学). 学 là học; đọc và viết là những hoạt động cụ thể.
- Q12: C (汉字). 汉字 chỉ chữ Hán; 中文 là ngôn ngữ/chữ viết nói chung.
- Q13: B (字). 字 là chữ/ký tự; câu hỏi muốn biết chữ cụ thể.
- Q14: A (写). 写 là viết; 读 là đọc.
- Q15: C (中文). 中文 và 汉语 có nghĩa chồng lấp trong cảnh học tiếng Trung; câu hỏi phân biệt chữ viết của từ.
- Q16: B (大学). 大学 là trường; 大学生 là sinh viên.
- Q17: A (大学生). 大学生 là sinh viên đại học, không suy tuổi/ngành học.

| ID / R1 | Mẫu | Hỏi | Phản hồi |
| --- | --- | --- | --- |
| GC01 / R1-387-12 | E01 | Cụm nào nói thời gian của 起床? | 早上六点 đứng trước động từ, nêu mốc giờ. |
| GC02 / R1-387-12 | D07 | Cụm nào nêu nơi diễn ra 上课? | 在学校 là cụm chỉ nơi đứng trước động từ; không phải đang tiến hành. |
| GC03 / R1-387-12 | D08 | 也 có tác dụng gì? | 也 là phó từ, trước 上学, bổ sung ý cũng đi học. |
| GC04 / R1-387-03 | E11 | Tách động từ và tân ngữ trong 学汉语. | 学 là động từ; 汉语 là tân ngữ. Đây là một cụm động–tân. |
| GC05 / R1-387-10 | E09 | Đối tượng được đọc là gì? | 这本书 là cụm danh từ làm tân ngữ của 读; không chỉ 书. |
| GC06 / R1-387-10 | E14 | Danh từ nào làm tân ngữ? | 汉字 làm tân ngữ của 写. |
| GC07 / R1-387-10 | D18 | Đại từ nào làm tân ngữ? | 他 làm tân ngữ của 认识; đây là ôn từ đã học. |

R1-387-12: thời gian/nơi và phó từ 也; chưa bổ sung ví dụ riêng về tính từ làm trạng ngữ. R1-387-03/10: phân tích cụm động–tân, tân ngữ danh từ, đại từ và cụm danh từ; không nâng phạm vi toàn nhóm.

## 8. Thẻ giao tiếp tách vai

Người hỏi chỉ thấy loại dữ kiện và câu hỏi, người đáp giữ dữ kiện giả định. Không hiện cả bảng này trước lượt; đây là bản tác giả, **không phải gói neutral/blind**. Mẫu chỉ sau thử; chấp nhận đáp đúng nghĩa, không ép nguyên chuỗi. Không lấy thông tin sinh hoạt/học vấn thật.

| ID | Mẫu hỏi | Dữ kiện riêng phía đáp | Mẫu đáp | Ghi chú |
| --- | --- | --- | --- | --- |
| P13-X1 | D01 | 06:00 | E01 | Vai hỏi không thấy giờ dậy. |
| P13-X2 | D02 | 08:00 | E05 | Hỏi giờ vào học, không hỏi giờ đến trường. |
| P13-X3 | D03 | 11:00 | E06 | Hỏi giờ tan tiết, không suy đã về nhà. |
| P13-X4 | D04 | 21:00 | D05 | Giờ đi ngủ của vai, không phải giờ ngủ thiếp. |
| P14-X1 | D11 | 中文 | E15 | Chấp nhận 学汉语 trong cảnh cùng nghĩa; không yêu cầu đúng chuỗi. |
| P14-X2 | D12 | 汉字 | E14 | Hỏi đối tượng viết, không suy khả năng viết. |
| P14-X3 | D13 | 这本书 | E09 | Quyển sách trong tình huống giả định đã xác định cho người đáp; không cần cung cấp tên sách. |
| P14-X4 | D14 | 大学生 | D15 | Vai giả định, không thu thân phận thật. |

## 9. QA và việc tiếp theo

Actual V8: 17 source rows, 9 recognition/2 shared-writing rows, 37 lines/17 stable keys, 7 schedule projections, 8 role cards, 4 reading cards/12 checks, 7 R1 checks, 4 context contrasts. Exact plan partition, token reconstruction/prerequisites, reading fact references, role exposure, locks, JSON round-trip; 28/28 mutations rejected (approval; score; pin; source hash; duplicate vocab; source locator; future token; token reconstruction; target coverage; duplicate line; word order; answer; duplicate options; recognition; stroke; audio; grammar link; schedule; role exposure; role wrong model; role fact; reading exposed; reading wrong fact; reading unsupported; reading link; learner evidence; review gate; unassigned contrast). Kiểm V8 chạy trong phiên soạn; không phải checker CI mới hay kiểm ngữ nghĩa độc lập. CI baseline exact #898/#899/#900/#901 test/browser success; CI commit mới chưa có kết quả tại lúc commit. 174/300 nội dung ban đầu, không phải phê duyệt. Tiếp theo R2 cùng phía tác giả, kiểm đối chiếu nghĩa/cách đọc, tính tự nhiên, dữ kiện và ambiguity; không mở lô mới nếu gate còn thiếu. Independent/rights/audio/learner/IME/device/owner pending; không import, score, migrate, merge/deploy.

## 10. R2 — rà soát sinh hoạt và việc học

2026-12-08 · AI SAME-AUTHOR REVIEW / NOT IMPORTED / NOT APPROVED. R1 snapshot: [exact parent](https://github.com/phavathag/phanvanthang/blob/93a09b76ed75039547208e862e6ab789123c4ce4bae35540128b474c008f7832/docs/HSK1_SEQUENCE_P13_P14.md). JSON là bản cấu trúc R2; phần 1–9 ghi lại bản soạn R1; các giải nghĩa/phiếu dưới đây ưu tiên khi có khác biệt.

### Nguồn và điều chỉnh

Ba SHA-256 nguồn khớp các pin R1; đối chiếu lại 17 mục từ, 9 chữ nhận đọc, 2 chữ viết chung, 2 mã nét 文 4134 và 写 45151, PDF387 ngữ pháp, T12/T13 mô tả năng lực. CC-CEDICT 17 locator giữ nguyên. Tra [上学](https://zdic.net/hans/上学), [下课](https://zdic.net/hans/下课), [读书](https://zdic.net/hans/读书), [睡觉](https://zdic.net/hans/睡觉), [休息](https://zdic.net/hans/休息), [汉字](https://zdic.net/hans/汉字), [中文](https://zdic.net/hans/中文), [文](https://zdic.net/hans/文), [写](https://zdic.net/hans/写). Tham chiếu GB/T 16159-2012; dạng chính tả và dạng luyện nói tách riêng; không chứng nhận phát âm.

- E02/E03: lịch đi ngủ không chứng minh lúc ngủ thiếp, thời lượng ngủ; không đối lập cứng 睡/睡觉. E05/E06: bắt đầu/kết thúc buổi học, không suy một tiết dài ba giờ, số tiết, giờ về nhà. 上学 không tự cho biết giờ 上课.
- E10/D19: cung cấp cảnh công khai riêng (chọn sách đọc lúc nghỉ / nói về loại trường theo học), không ép nghĩa 读书 khi thiếu cảnh. E09/D13/D20: sách A và thẻ chữ B cùng hiện diện, lựa chọn của người đáp giữ riêng. 汉字 khác ngôn ngữ đang học; 汉语/中文 có thể tương đương theo cảnh.
- RC05 hỏi kết thúc buổi học; RC11 đổi câu hỏi yes/no thành câu mở về thân phận để khớp dữ kiện. Chấp nhận diễn đạt tương đương nghĩa. Phủ định 大学生 không cho biết thân phận thay thế.

### Bổ sung câu và ô lịch (không thêm mục từ)

| ID | Chữ Hán | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| D21 | 我早上七点起床。 | Wǒ zǎoshang qī diǎn qǐchuáng. | Tôi dậy lúc bảy giờ sáng. |
| D22 | 我上午九点上课。 | Wǒ shàngwǔ jiǔ diǎn shàngkè. | Tôi bắt đầu buổi học lúc chín giờ sáng. |
| D23 | 我不是大学生。 | Wǒ bù shì dàxuéshēng. | Tôi không phải sinh viên đại học. |
| R01 | 星期一 | Xīngqī yī | Thứ Hai. |
| R02 | 星期二 | Xīngqī èr | Thứ Ba. |
| R03 | 上午八点 | Shàngwǔ bā diǎn | Tám giờ sáng. |
| R04 | 上午九点 | Shàngwǔ jiǔ diǎn | Chín giờ sáng. |
| R05 | 汉语课 | Hànyǔ kè | Buổi học tiếng Trung. |

D23 dạng luyện nói: Wǒ bú shì dàxuéshēng. Không có audio.

Phiếu P13-R-C (chỉ phần hiển thị trước lượt, guided headers):

| Ngày | Giờ bắt đầu | Môn học |
|---|---|---|
| 星期一 | 上午八点 | 汉语课 |
| 星期二 | 上午九点 | 汉语课 |

RC13–17 sau lượt: thứ Hai 08:00; thứ Ba 09:00; môn cả hai ngày tiếng Trung; giờ kết thúc thứ Hai **không có dữ kiện**. Không suy đây là lịch cả tuần. Không hiện fact, expected, ID ô hay Pinyin trước lượt.

### Bốn cặp thẻ tương phản

| Cặp | Câu hỏi chung | Dữ kiện riêng phía đáp |
|---|---|---|
| P13-X1/X5 | D01 | 06:00 / 07:00 |
| P13-X2/X6 | D02 | 08:00 / 09:00 |
| P14-X3/X5 | D13 | Sách A / thẻ chữ B |
| P14-X4/X6 | D14 | Là / không phải sinh viên đại học |

Không đưa cả cặp đáp án cho người hỏi. Chưa có bản xuất phiếu tách vai hoặc lần làm thật; model chỉ sau lượt. T12/T13 chỉ rehearsal từng phần, không đổi 59P/0S/0G. R1-387-12 tính từ làm trạng ngữ vẫn chưa có ví dụ riêng.

### QA R2

V8 actual: 17/9/2 rows, 2 stroke codes; 45/45 token reconstruction + lexical Pinyin (không chứng nhận word boundaries); 17 keys giữ nguyên; 9 routine-clock projections, 12 roles/4 contrast pairs, 5 reading cards/17 checks, 7 R1 checks, 4 context contrasts; JSON round-trip; 31/31 negative controls rejected: approval; score; pin; hash; duplicate vocabulary; locator; future token; Hanzi; Pinyin; duplicate line; stable sentence; key; recognition; stroke; audio; assignment; schedule; role exposure; role model; role fact; role contrast; role referent; reading exposure; reading fact; table projection; unknown; reading link; grammar; context; review; learner. Bản kiểm lần đầu thiếu mục từ đã học 有 trong bảng đối chiếu, sửa map và kiểm lại với prerequisite thật, không bỏ gate. #902/#903 exact test/browser jobs PASS tại thời điểm kiểm. CI R2 chưa có. 174/300 mục có nội dung ban đầu, không phải độ hoàn thành học viên hay tỷ lệ phê duyệt. Independent/rights/audio/learner/IME/device/owner pending. Không CT17/import/score/migrate/merge/deploy. Tiếp P15/P16 bounded draft chỉ sau kiểm CI exact.
