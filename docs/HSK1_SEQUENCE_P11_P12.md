# HSK1 — P11/P12: Năm, ngày, lịch và các buổi trong ngày

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

[R2 review](#10-r2--rà-soát-lịch-và-hẹn-giờ) · [R1 fixed revision](https://github.com/phavathag/phanvanthang/blob/a27daa8536a7ad4fa3d9913804bd4a9f3c3659f21867d107ecb80f67b702b1d5/docs/HSK1_SEQUENCE_P11_P12.md).

## 1. Nguồn và phạm vi

- [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json) exact blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`: 8+8 từ, 3+4 nhận đọc, 3+1 viết chung HSK1–2, 4+1 R1 checkpoints. Prior R2 pins: [HSK1_SEQUENCE_P01_P02.json](HSK1_SEQUENCE_P01_P02.json) `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`; [HSK1_SEQUENCE_P03_P04.json](HSK1_SEQUENCE_P03_P04.json) `5a1c505d068e869dbb6dbfb2b8cb8fa98ad1a7c4a87a37606624beca60470d2a`; [HSK1_SEQUENCE_P05_P06.json](HSK1_SEQUENCE_P05_P06.json) `864fa0966fa02c0451384b40603de58dc1153248b7eb27a5e9aa1a9ff97dd730`; [HSK1_SEQUENCE_P07_P08.json](HSK1_SEQUENCE_P07_P08.json) `76f253b73c624c3a152022d434616f65ccf9660190b0fb30934efedd53efc2a4`; [HSK1_SEQUENCE_P09_P10.json](HSK1_SEQUENCE_P09_P10.json) `a2a981f6480a3535a06f61deb1c2f62d156e9820e98feb32a592792b6eabe8e1`. Actual 59 F/D standalone +82 later draft terms =141 earlier anchors; không coi đã học thành thạo.
- Actually reopened Project 3 files, SHA-256 match: syllabus `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. PDF80/82/83/84/85/86/87 coordinate text and rendered 16-row montage viewed (all correct, PDF 明年129 vs 明天130). PDF356–357 7 recognition; PDF377 4 shared writing IDs; PDF386–388 all three grammar pages rendered/viewed, PDF5 task II, ability level1. No raw private source or crops published; public revision precedence not verified.
- Actual CEDICT 16 exact entries/readings, excluding surname 年38026; 星期日/星期天 CEDICT initial capitals as raw notation, PDF lower-case pinyin; 日 level1 classifier, secondary noun level4; no vulgar/other meanings introduced. PDF 去年 qùnián vs MOE revised qù nian, concise qù nián; preserve source reading, not an exclusive pronunciation. 晚上/早上 PDF and CEDICT light shang, [汉典 晚上](https://zdic.net/hans/晚上) header full shàng; [MOE 早上](https://dict.concised.moe.edu.tw/dictView.jsp?ID=37147&la=0&powerMode=0) lists both. 12 汉典 direct/search results (including 星期日); direct 明年/去年/星期天/早上 inaccessible, use MOE links in table; [去年 revised](https://dict.revised.moe.edu.tw/dictView.jsp?ID=103226) and [星期日 MOE](https://dict.revised.moe.edu.tw/dictView.jsp?ID=110421&la=0&powerMode=0) qí variant in Taiwan reference, not override PDF qī. No claim current public HSK revision was verified. CC-CEDICT CC BY-SA 4.0; overall rights pending.
- [GB/T 16159-2012 registry](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74), [HTML](https://pinyin.info/rules/GBT16159-2012.html) number/quantifier separation, number 11–99 joined, base-tone/teaching exception, apostrophe. Year digit groups separated in teaching candidate; month/weekday spacing remains candidate, not certified or scored. [Mandarin Temple time/date](https://mandarintemple.com/chinese-grammar/hsk-1/time-expressions), [HanziStack time-before-predicate](https://char.hanzistack.com/grammar/time-expressions-before-the-predicate) supplemental explanations, not syllabus authority; exclude 刻/差 and other words not yet scheduled. No external PDF used as reviewed visual evidence. Original AI examples, no copied dictionary examples.
- [Reverse map](HSK1_GRAMMAR_REVERSE.md) R1 historical classifications, 5 planned editorial IDs (not official item count); PDF386 时量词 and 在 introducing time/place; PDF387 谓语 and 名词谓语句; PDF388 年、月、日、星期. T02.1–3 partial only, T02.4 future/public notice depth pending. [JSON](HSK1_SEQUENCE_P11_P12.json) canonical; not actual listening/learner performance.

## 2. P11 — Năm, ngày và lịch

Ôn số 0–10, số ghép P07, 岁、月、号、星期、今天、明天、昨天. Chia 8 từ thành đơn vị năm/ngày, mốc năm tương đối, ngày lịch/Chủ nhật. Không đưa 去 động từ trước bài của nó: 去 trong 去年 là thành tố đã gặp. 明年 no.129, không thay thế 明天 no.130.

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 149 / 83 | [年](https://zdic.net/hans/年) · nián / 1 / 名、量 | Năm. Đơn vị năm (两年) hoặc mốc năm lịch (二零二八年). GB/T 6.1.5.1 minh họa tách chữ số năm. Dùng 二 trong năm lịch, không dùng 两; số đếm lượng năm theo quy tắc số đếm. | 38027 / nian2 |
| 207 / 85 | [天](https://zdic.net/hans/天) · tiān / 1 / 名、量 | Ngày; trời. Trong bài dùng số ngày (三天), và thành tố trong 今天/星期天; nghĩa trời chỉ nhận biết. 三天 là ba ngày, không phải ngày mùng ba; 三日 cũng có thể chỉ thời lượng trong văn cảnh khác. | 28724 / tian1 |
| 93 / 82 | [今年](https://zdic.net/hans/今年) · jīnnián / 1 / 名 | Năm nay. Năm của mốc nói đã cho; không tự gắn năm hiện tại thật. Năm giả định 2028 thì 今年 = 2028. | 6128 / jin1 nian2 |
| 129 / 83 | [明年](https://dict.concised.moe.edu.tw/dictView.jsp?ID=4883) · míngnián / 1 / 名 | Năm sau. Năm lịch tiếp sau 今年, không phải đúng 365 ngày sau. PDF no.129, phân biệt 明天 no.130 đã học. | 53119 / ming2 nian2 |
| 168 / 84 | [去年](https://dict.concised.moe.edu.tw/dictView.jsp?ID=25954) · qùnián / 1 / 名 | Năm ngoái. Năm lịch ngay trước mốc. PDF/CEDICT qùnián, MOE giản biên qù nián, bản tu đính qù nian. Giữ PDF, không chấm sai biến thể. | 18127 / qu4 nian2 |
| 172 / 84 | [日](https://zdic.net/hans/日) · rì / 1（4） / 量、（名） | Ngày (trong ngày tháng). Dùng sau số ngày trong tháng; 日 thường gặp văn viết/lịch, 号 thường gặp lời nói, không phân chia tuyệt đối. 日 cũng có thể chỉ ngày thời lượng trong văn cảnh khác; bài giới hạn mốc lịch. Danh từ cấp phụ 4 ngoài phạm vi. | 52683 / ri4 |
| 244 / 86 | [星期日](https://zdic.net/hans/星期日) · xīngqīrì / 1 / 名 | Chủ nhật. Cùng nghĩa chủ nhật với 星期天; có thể gặp ở lịch hoặc hội thoại. PDF qī; CEDICT ghi Xing1 qi1 ri4, MOE Đài Loan qí. Giữ PDF, không gọi khác biệt chuẩn khu vực là phương ngữ sai. | 53334 / Xing1 qi1 ri4 |
| 245 / 86 | [星期天](https://dict.revised.moe.edu.tw/dictView.jsp?ID=110420&la=0&powerMode=0) · xīngqītiān / 1 / 名 | Chủ nhật. Cùng nghĩa chủ nhật với 星期日, hay gặp hội thoại nhưng không giới hạn riêng khẩu ngữ. PDF qī, MOE Đài Loan qí. Không dùng 星期七 làm dạng đích; không suy ngày nghỉ. | 53332 / Xing1 qi1 tian1 |

**Ngày tháng:** năm → tháng → ngày; năm lịch đọc từng chữ số (二零二八年), không đọc theo số hàng nghìn/trăm như số lượng. 两年 chỉ hai năm thời lượng, 三天 chỉ ba ngày, 三月三日 là mốc ngày 3/3. 日 thường thấy văn viết/lịch, 号 thường thấy hội thoại, không chia tuyệt đối; 星期一 đến 星期六 là các tổ hợp, 星期日 và 星期天 cùng nghĩa Chủ nhật. Không ép Chủ nhật là ngày nghỉ, không suy ngày đầu tuần theo mọi lịch. Mốc năm 2028 hư cấu: 去年 2027, 今年 2028, 明年 2029. Không dùng đồng hồ hoặc ngày hiện tại thật. Năm nhuận/đổi năm dùng lịch Gregorian; không suy từ câu chỉ ngày/tháng nếu thiếu năm/thứ.

**Vị ngữ:** 今天二月二十七日, 今天星期日 là câu vị ngữ danh từ/biểu đạt ngày; 我今年十岁 là số lượng làm vị ngữ, có trạng ngữ 今年. Không cần 是 trong mẫu; 今天是星期日 cũng đúng. Khi phủ định nhận dạng/ngày trong mẫu có thể dùng 不是, không áp 不 + danh từ như quy tắc chung. R1-386-13/387-09/387-16/388-11; không gán bao phủ toàn bộ các loại vị ngữ. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E01 | 两年 | Liǎng nián | Hai năm. |
| E02 | 三天 | Sān tiān | Ba ngày. |
| E03 | 今年是二零二八年。 | Jīnnián shì èr líng èr bā nián. | Năm nay là năm 2028. |
| E04 | 明年我学习汉语。 | Míngnián wǒ xuéxí Hànyǔ. | Năm sau tôi học tiếng Trung. |
| E05 | 去年我是学生。 | Qùnián wǒ shì xuéshēng. | Năm ngoái tôi là học sinh. |
| E06 | 今天二月二十七日。 | Jīntiān èr yuè èrshíqī rì. | Hôm nay là ngày 27 tháng 2. |
| E07 | 今天星期日。 | Jīntiān xīngqīrì. | Hôm nay là chủ nhật. |
| E08 | 明天星期天。 | Míngtiān xīngqītiān. | Ngày mai là chủ nhật. |
| D01 | 今天几月几号？ | Jīntiān jǐ yuè jǐ hào? | Hôm nay là ngày mấy tháng mấy? |
| D02 | 今天二月二十九号。 | Jīntiān èr yuè èrshíjiǔ hào. | Hôm nay là ngày 29 tháng 2. |
| D03 | 今天星期几？ | Jīntiān xīngqī jǐ? | Hôm nay là thứ mấy? |
| D04 | 今天星期二。 | Jīntiān xīngqī èr. | Hôm nay là thứ ba. |
| D05 | 我今年十岁。 | Wǒ jīnnián shí suì. | Năm nay tôi mười tuổi. |
| D06 | 你今年几岁？ | Nǐ jīnnián jǐ suì? | Năm nay bạn mấy tuổi? |
| D07 | 二零二八年二月二十九日 | Èr líng èr bā nián èr yuè èrshíjiǔ rì | Ngày 29 tháng 2 năm 2028. |
| D08 | 二零二七年十二月三十一日 | Èr líng èr qī nián shí'èr yuè sānshíyī rì | Ngày 31 tháng 12 năm 2027. |
| D09 | 二零二八年一月一日 | Èr líng èr bā nián yī yuè yī rì | Ngày 1 tháng 1 năm 2028. |
| D10 | 二零二八年三月一日 | Èr líng èr bā nián sān yuè yī rì | Ngày 1 tháng 3 năm 2028. |
| D17 | 今天二月二十七号。 | Jīntiān èr yuè èrshíqī hào. | Hôm nay là ngày 27 tháng 2. |
| D18 | 明天星期一。 | Míngtiān xīngqī yī. | Ngày mai là thứ hai. |

**Nghe/nói:** D01→D17, D03→E07, D06→D05 chỉ script; luyện ngày/thứ/tuổi nhân vật, người đáp giữ lịch riêng. Không thu tuổi hoặc ngày sinh thật. **Đọc:** hai phiếu 6 dữ kiện (2 không cho), không cho năm 2028 trước phiếu A. **Viết:** 3 nhận đọc/3 viết chung, nhìn–chép–che–nhớ–so mẫu. 

## 3. P12 — Các buổi trong ngày

Ôn ngày, giờ P10, 在 nơi chốn, 见、学习、有时间、太. Chia 8 từ thành danh từ chỉ khoảng trong ngày và tính từ sớm/muộn. 白天 là khoảng ban ngày (chồng lấp sáng/trưa/chiều), 早上/上午 chồng lấp, 中午 quanh giữa ngày, 下午 sau trưa, 晚上 buổi tối theo ngữ cảnh. Không dạy một bảng giờ cứng. Ví dụ 早上七点/上午八点/中午十二点/下午三点/晚上八点; 08:00 và 20:00 cùng mặt đồng hồ nhưng buổi khác. 早/晚 theo kỳ vọng của nhân vật, không dựa số giờ tuyệt đối.

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 5 / 80 | [白天](https://zdic.net/hans/白天) · báitiān / 1 / 名 | Ban ngày. Khoảng có ánh sáng ban ngày, không đồng nghĩa chỉ buổi sáng; có thể bao gồm buổi trưa/chiều. Không quy định giờ cứng theo mọi mùa/nơi. | 76712 / bai2 tian1 |
| 178 / 84 | [上午](https://zdic.net/hans/上午) · shàngwǔ / 1 / 名 | Buổi sáng (trước trưa). Dùng 上午八点 trong lịch; có vùng nghĩa chồng lấp 早上. Không bắt buộc ranh giới giờ giữa 早上/上午. | 1621 / shang4 wu3 |
| 229 / 85 | [下午](https://zdic.net/hans/下午) · xiàwǔ / 1 / 名 | Buổi chiều. Dùng 下午三点 chỉ 15:00 trong cảnh thông thường; không gán ranh giới kết thúc cố định. | 1930 / xia4 wu3 |
| 217 / 85 | [晚上](https://zdic.net/hans/晚上) · wǎnshang / 1 / 名 | Buổi tối, ban đêm (theo ngữ cảnh). PDF/CEDICT âm cuối nhẹ shang; 汉典 header shàng, giữ dạng PDF và ghi biến thể. 晚上八点 = 20:00 trong lịch mẫu, không định nghĩa toàn bộ ban đêm. | 53727 / wan3 shang5 |
| 291 / 87 | [中午](https://zdic.net/hans/中午) · zhōngwǔ / 1 / 名 | Buổi trưa, khoảng giữa ngày. 中午十二点 = 12:00 trong cảnh; 中午 là khoảng quanh giữa ngày, không chỉ đúng 12:00. | 3309 / zhong1 wu3 |
| 273 / 86 | [早](https://zdic.net/hans/早) · zǎo / 1 / 形 | Sớm. Tính từ sớm so với mốc/kỳ vọng, 八点太早 trong lịch hẹn cụ thể. Không đồng nhất với danh từ 早上; chức năng khác của từ để ngoài bài. | 52863 / zao3 |
| 215 / 85 | [晚](https://zdic.net/hans/晚) · wǎn / 1 / 形 | Muộn, trễ. Tính từ muộn/trễ so với kỳ vọng. Trong hai cảnh khác nhau cùng 08:00 có thể là quá sớm hoặc quá muộn. Không đồng nhất với 晚上. | 53726 / wan3 |
| 275 / 86 | [早上](https://dict.concised.moe.edu.tw/dictView.jsp?ID=37147&la=0&powerMode=0) · zǎoshang / 1 / 名 | Buổi sáng, sáng sớm. PDF/CEDICT shang nhẹ; MOE có shàng/shang. 早上七点 hoặc 早上八点 đều phù hợp trong cảnh thường gặp; 上午 có thể dùng cùng mốc, không quy định ranh giới cứng. | 52865 / zao3 shang5 |

**Ngữ pháp:** ngày + buổi + giờ trước động từ trong lịch hẹn: 我们明天上午八点见。 在引出时间、处所 (PDF386): 我们在上午八点见。 / 我们上午八点见。 cùng mốc giờ, không bắt buộc 在; 在学校见 chỉ nơi chốn. Không coi 在 + thời gian là tiến hành. Dạy mẫu đơn giản, chưa mở toàn bộ các trạng ngữ. R1-386-22; phần tiến hành giữ lộ trình sau.

**Phát âm:** báitiān 2+1, shàngwǔ/xiàwǔ 4+3, zhōngwǔ 1+3, wǎnshang/zǎoshang âm cuối nhẹ theo PDF; ghi biến thể shàng, không chấm phát âm độc nhất. zǎo/wǎn thanh 3, đọc trong cụm theo nhịp; giữ thanh gốc trong chính tả. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E09 | 白天我在学校。 | Báitiān wǒ zài xuéxiào. | Ban ngày tôi ở trường. |
| E10 | 我们明天上午八点见。 | Wǒmen míngtiān shàngwǔ bā diǎn jiàn. | Ngày mai chúng ta gặp lúc tám giờ sáng. |
| E11 | 我们明天下午三点见。 | Wǒmen míngtiān xiàwǔ sān diǎn jiàn. | Ngày mai chúng ta gặp lúc ba giờ chiều. |
| E12 | 我们明天晚上八点见。 | Wǒmen míngtiān wǎnshang bā diǎn jiàn. | Ngày mai chúng ta gặp lúc tám giờ tối. |
| E13 | 我们明天中午十二点见。 | Wǒmen míngtiān zhōngwǔ shí'èr diǎn jiàn. | Ngày mai chúng ta gặp lúc mười hai giờ trưa. |
| E14 | 八点太早。 | Bā diǎn tài zǎo. | Tám giờ quá sớm. |
| E15 | 八点太晚。 | Bā diǎn tài wǎn. | Tám giờ quá muộn. |
| E16 | 我今天早上七点学习。 | Wǒ jīntiān zǎoshang qī diǎn xuéxí. | Hôm nay tôi học lúc bảy giờ sáng. |
| D11 | 我们明天几点见？ | Wǒmen míngtiān jǐ diǎn jiàn? | Ngày mai chúng ta gặp lúc mấy giờ? |
| D12 | 我今天晚上学习。 | Wǒ jīntiān wǎnshang xuéxí. | Hôm nay tôi học buổi tối. |
| D13 | 我今天中午有时间。 | Wǒ jīntiān zhōngwǔ yǒu shíjiān. | Trưa nay tôi có thời gian. |
| D14 | 我们在上午八点见。 | Wǒmen zài shàngwǔ bā diǎn jiàn. | Chúng ta gặp lúc tám giờ sáng. |
| D15 | 我们上午八点见。 | Wǒmen shàngwǔ bā diǎn jiàn. | Chúng ta gặp lúc tám giờ sáng. |
| D16 | 我们在学校见。 | Wǒmen zài xuéxiào jiàn. | Chúng ta gặp ở trường. |
| D19 | 今天星期日，我们在学校见。 | Jīntiān xīngqīrì, wǒmen zài xuéxiào jiàn. | Hôm nay là chủ nhật, chúng ta gặp ở trường. |

**Nghe/nói:** D11→E10/E11/E12/E13 script-only. Hỏi cả buổi và giờ, nếu chỉ nghe 八点 thì hỏi lại; không suy sáng/tối từ mặt đồng hồ. **Đọc:** hai phiếu lời hẹn/kế hoạch, 6 kiểm dữ kiện. **Viết:** 4 chữ nhận đọc mới, 午 là 1 chữ viết chung. Không dạy 早/晚 như danh từ độc lập hoặc gán từ loại ngoài phạm vi.

## 4. Chữ Hán

| Buổi | ID nhận đọc | Chữ / âm | ID viết chung | Mã nhóm nét | Ghi chú |
|---|---:|---|---:|---|---|
| P11 | 127 | 年 · nián | 54 | 311212 | 6 nét; đọc trong 今年/明年/去年. |
| P11 | 142 | 去 · qù (去年) | 56 | 12154 | 土 trên, 厶 dưới; 5 nét. Chỉ đọc trong 去年, chưa dạy động từ 去. |
| P11 | 146 | 日 · rì | 58 | 2511 | 4 nét; phân biệt 日 với 目 (ngoài bài). |
| P12 | 5 | 白 · bái (白天) | — | — | Nhận đọc trong 白天; không tính chữ viết chung. |
| P12 | 182 | 晚 · wǎn | — | — | 日 bên trái, 免 bên phải; nhận đọc. |
| P12 | 188 | 午 · wǔ (上午/下午/中午) | 79 | 3112 | 4 nét; phân biệt 午 với 牛 khi gặp. |
| P12 | 228 | 早 · zǎo | — | — | 日 trên, 十 dưới; nhận đọc. |

4 stroke metadata checked on 汉典: [年](https://zdic.net/hans/年) 311212, [去](https://zdic.net/hans/去) 12154, [日](https://zdic.net/hans/日) 2511, [午](https://zdic.net/hans/午) 3112. 1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập; không phải asset nét/IME. Danh mục viết chung HSK1–2, không suy bài thi viết HSK1.

## 5. Luyện lịch và mốc giờ

Dữ kiện giả định, kiểm ngày hợp lệ bằng Gregorian UTC (không phụ thuộc múi giờ máy). Quy ước dữ liệu weekday 0=Chủ nhật, 1=Thứ hai…6=Thứ bảy; 0 không phải thiếu dữ kiện. Bốn nhãn ngày và bảy mẫu tương đối:

| ID / mẫu | Mốc cho trước hoặc ngày được nêu | Ngày đích | Thứ (0–6) |
|---|---|---|---|
| C1/D07 | 2028-02-29 | 2028-02-29 | 2 |
| C2/D08 | 2027-12-31 | 2027-12-31 | 5 |
| C3/D09 | 2028-01-01 | 2028-01-01 | 6 |
| C4/D10 | 2028-03-01 | 2028-03-01 | 3 |
| R1/E06 | 2028-02-27 (today) | 2028-02-27 | 0 |
| R2/E07 | 2028-02-27 (today) | 2028-02-27 | 0 |
| R3/E08 | 2028-02-26 (tomorrow) | 2028-02-27 | 0 |
| R4/D02 | 2028-02-29 (today) | 2028-02-29 | 2 |
| R5/D04 | 2028-02-29 (today) | 2028-02-29 | 2 |
| R6/D17 | 2028-02-27 (today) | 2028-02-27 | 0 |
| R7/D18 | 2028-02-27 (tomorrow) | 2028-02-28 | 1 |

Các trường date/weekday của author là dữ kiện tổ chức/kiểm lịch; chỉ hiện dữ kiện cần thiết cho từng bài, không biến ngày/weekday không nói trong câu thành dữ kiện đọc. 29/2/2028 hợp lệ; ngày sau là 1/3/2028. 31/12/2027 → 1/1/2028 qua năm. Ba mẫu mốc năm: 去年 → 2027; 今年 → 2028; 明年 → 2029 (anchor 2028). Không coi phép tính lịch là điểm năng lực ngôn ngữ.

| ID / mẫu | Buổi (locator) | Giờ 24h trong cảnh |
|---|---|---|
| T1/E10 | 上午 | 08:00 |
| T2/E11 | 下午 | 15:00 |
| T3/E12 | 晚上 | 20:00 |
| T4/E13 | 中午 | 12:00 |
| T5/E16 | 早上 | 07:00 |
| T6/D14 | 上午 | 08:00 |
| T7/D15 | 上午 | 08:00 |

Bảy mẫu giờ-buổi: đây là ví dụ xác định, không phải quy tắc đặt ranh giới toàn ngày. Không yêu cầu người học đổi 24h nếu nhiệm vụ chỉ hỏi cách nói; chấp nhận cách diễn đạt đúng nghĩa.

## 6. Đọc hiểu có dữ kiện

Chỉ hiện vai, context cấp phiếu và Hanzi. Không hiện fact, model, lineContext, lịch nội bộ hoặc Pinyin/nghĩa trước lượt; bật hỗ trợ ghi guided. 

| Phiếu | Chữ Hán | Ngữ cảnh |
|---|---|---|
| P11-R-A | 今天二月二十七日。 今天星期日。 | Hai câu của cùng một ngày giả định. |
| P11-R-B | 我今年十岁。 去年我是学生。 | Hai câu giới thiệu về một nhân vật. |
| P12-R-A | 我们明天上午八点见。 我今天晚上学习。 | Một lời hẹn và kế hoạch học của vai. |
| P12-R-B | 我们明天下午三点见。 我今天中午有时间。 | Một lời hẹn và thông tin thời gian rảnh của vai. |

| ID | Phiếu | Hỏi | Kỳ vọng sau lượt |
|---|---|---|---|
| RC01 | P11-R-A | Hôm nay là ngày mấy tháng mấy? | 02-27 |
| RC02 | P11-R-A | Phiếu ghi hôm nay là thứ mấy? | Chủ nhật |
| RC03 | P11-R-A | Hai câu có cho biết năm lịch cụ thể không? | Không có dữ kiện |
| RC04 | P11-R-B | Năm nay B mấy tuổi? | 10 |
| RC05 | P11-R-B | Năm ngoái B là học sinh phải không? | Có |
| RC06 | P11-R-B | Có biết năm nay B vẫn là học sinh không? | Không có dữ kiện |
| RC07 | P12-R-A | Ngày mai hẹn lúc mấy giờ, buổi nào (24h)? | 08:00 |
| RC08 | P12-R-A | Hôm nay A học buổi nào? | Buổi tối |
| RC09 | P12-R-A | Có biết giờ bắt đầu học hôm nay không? | Không có dữ kiện |
| RC10 | P12-R-B | Ngày mai hẹn lúc mấy giờ, buổi nào (24h)? | 15:00 |
| RC11 | P12-R-B | Hôm nay B có thời gian vào buổi nào? | Buổi trưa |
| RC12 | P12-R-B | Có biết B rảnh bao nhiêu phút không? | Không có dữ kiện |

## 7. Nhận diện và ngữ pháp

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Chọn đơn vị chỉ năm trong 两___ (hai năm). | 天 | 年 | 日 |
| Q02 | Chọn từ chỉ ngày trong khoảng ba ngày: 三___ (mẫu đếm ngày thông dụng). | 年 | 岁 | 天 |
| Q03 | Chọn từ chỉ năm của mốc nói. | 今年 | 明年 | 去年 |
| Q04 | Chọn từ chỉ năm tiếp theo của mốc nói. | 明天 | 明年 | 今年 |
| Q05 | Chọn từ chỉ năm lịch ngay trước năm mốc. | 明年 | 昨天 | 去年 |
| Q06 | Chọn đơn vị ngày trong lịch, đọc rì. | 日 | 号 | 天 |
| Q07 | Chọn cách viết chủ nhật kết thúc bằng 日. | 星期天 | 星期日 | 星期 |
| Q08 | Chọn cách viết chủ nhật kết thúc bằng 天. | 星期日 | 星期 | 星期天 |
| Q09 | Chọn từ chỉ ban ngày nói chung, không chỉ buổi sáng. | 白天 | 早上 | 上午 |
| Q10 | Chọn danh từ buổi trước trưa có chữ 午 và 上. | 下午 | 上午 | 早上 |
| Q11 | Chọn từ chỉ buổi chiều sau trưa. | 中午 | 上午 | 下午 |
| Q12 | Chọn danh từ chỉ buổi tối trong mẫu lịch hẹn. | 晚上 | 下午 | 早上 |
| Q13 | Chọn từ chỉ buổi trưa, quanh giữa ngày. | 上午 | 中午 | 晚上 |
| Q14 | Chọn tính từ chỉ sớm hơn mốc/kỳ vọng. | 晚 | 早上 | 早 |
| Q15 | Chọn tính từ chỉ muộn/trễ so với mốc. | 晚 | 晚上 | 早 |
| Q16 | Chọn danh từ buổi sáng có chữ 早. | 上午 | 早上 | 早 |

**Đáp án sau lượt:**

- Q01: B (年). 年 là năm; 天 là ngày.
- Q02: C (天). 三天 là ba ngày trong mẫu thông dụng; 三日 cũng có thể chỉ thời lượng, không nằm trong lựa chọn.
- Q03: A (今年). 今年 năm nay theo mốc.
- Q04: B (明年). 明年 năm sau; 明天 ngày mai.
- Q05: C (去年). 去年 năm ngoái; 昨天 hôm qua.
- Q06: A (日). 日 đọc rì; 号 cũng chỉ ngày tháng nhưng đọc hào.
- Q07: B (星期日). 星期日/星期天 cùng nghĩa chủ nhật; câu chỉ phân biệt chữ cuối, không đo nghe/nói.
- Q08: C (星期天). 星期天/星期日 đều đúng về nghĩa; câu chỉ hỏi chữ cuối 天.
- Q09: A (白天). 白天 có phạm vi ban ngày, không đồng nhất một buổi.
- Q10: B (上午). 上午 có 上/午. 早上 có thể dùng cùng mốc giờ; không loại trừ nhau.
- Q11: C (下午). 下午 chỉ buổi chiều.
- Q12: A (晚上). 晚上 buổi tối; không đặt ranh giới giờ tuyệt đối.
- Q13: B (中午). 中午 buổi trưa, không chỉ đúng 12 giờ.
- Q14: C (早). 早 là sớm so với kỳ vọng; 08:00 có thể quá sớm hoặc quá muộn ở cảnh khác.
- Q15: A (晚). 晚 là muộn/trễ; 晚上 là danh từ chỉ buổi tối.
- Q16: B (早上). 早上 là buổi sáng; 上午 cũng có thể chỉ sáng, câu phân biệt chữ/từ loại.

| ID / R1 | Mẫu | Hỏi | Giải thích sau lượt |
|---|---|---|---|
| GC01 / R1-386-13 | E01 | 两年 là mốc năm hay lượng thời gian? | Hai năm thời lượng; 年 là 时量词 trong mẫu này. So sánh E03 mốc năm. |
| GC02 / R1-387-09 | D05 | Phần nào làm vị ngữ trong 我今年十岁？ | 十岁 là cụm số lượng làm vị ngữ; 今年 chỉ thời gian. Chưa coi đã dạy mọi loại vị ngữ. |
| GC03 / R1-387-16 | E07 | Câu 今天星期日 có cần 是 trong mẫu này không? | 今天星期日 là câu vị ngữ danh từ không cần 是; 今天是星期日 cũng đúng. D23 phủ định bằng 不是, không đặt 不 trực tiếp trước 星期日. Riêng phủ định không cho biết thứ nào. |
| GC04 / R1-388-11 | D07 | Các phần năm/tháng/ngày theo thứ tự nào? | 2028 年, 2 月, 29 日. Năm đọc từng chữ số, tháng/ngày đọc số đếm; ngày hợp lệ trong năm nhuận. |
| GC05 / R1-386-22 | D14 | 在 dẫn thời gian hay nơi chốn trong câu? | D14 在上午八点 dẫn thời gian; D15 上午八点 là trạng ngữ không 在; D16 在学校 dẫn nơi. Không coi 在 luôn tiến hành hay bắt buộc với mọi mốc giờ. |

## 8. Giao tiếp đổi vai

| ID | Dữ kiện riêng người đáp | Model sau lượt |
|---|---|---|
| P11-X1 | date: 2028-02-27 | D17 |
| P11-X2 | date: 2028-02-29 | D02 |
| P11-X3 | weekday: 2028-02-27 | E07 |
| P11-X4 | weekday: 2028-02-29 | D04 |
| P12-X1 | 上午 08:00 | E10 |
| P12-X2 | 下午 15:00 | E11 |
| P12-X3 | 晚上 20:00 | E12 |
| P12-X4 | 中午 12:00 | E13 |

Không hiện lịch/ngày đáp trước lượt hỏi; vai hỏi chỉ biết loại dữ kiện. Ngày/giờ hẹn hư cấu, chấp nhận câu khác đúng nghĩa, cho hỏi lại, ghi guided nếu đã xem mẫu. Chủ nhật/日/号 không dùng như đáp án độc nhất về ngữ nghĩa. T02.1–3 hỗ trợ giới hạn, không nâng 59P/0S/0G. Không coi bài này là đề thi hoặc nghiệm thu.

## 9. Kiểm thử và checkpoint

Exact P09/P10 R1 `1321f74d30717096ba675d434bf082407f5018ae7955c7d78c4d8226e8dcc616`: [#894](https://github.com/phavathag/phanvanthang/actions/runs/48003459096)/[#895](https://github.com/phavathag/phanvanthang/actions/runs/48003465996) 4/4 completed/success (286/67 steps, no non-success). Exact parent R2 `84e324b31b5c57cf2652eda9133bf907954fa7feb48d7cf1fd5eca36ab156e50`: [#896](https://github.com/phavathag/phanvanthang/actions/runs/48004289681)/[#897](https://github.com/phavathag/phanvanthang/actions/runs/48004297280) tests 147266657502/147266683343 completed/success 286 steps, shared coverage-chain and CT16 exact ZIP PASS; browser 147266657366/147266682886 in_progress at observation. Metadata only, no downloaded logs/artifacts or local full browser. New CI pending.

Actual local three hashes, 16 coordinate rows + visual montage, grammar pages viewed, CEDICT exact 16 entries, 7 recognition/4 shared writing locators, 4 stroke metadata. Actual V8 on 141 earlier anchors: 16 word rows, 7/4 char rows, 36 lines (16 target, 19 additional, 1 reading), 16 keys, 4 absolute dates/7 relative date/3 year/7 period-clock projections, 8 role cards, 4 reading/12 fact checks (4 unknown), 5 grammar checks, exact pins/gates and JSON roundtrip, 27/27 mutation controls rejected. Date check validates exact bounded fixtures, not all calendars or semantics; no permanent checker/CI step. No new independent response or blind packet, no accepted audio/actual learner evidence. 157/300 initial content (35 Foundation+122 draft), 22/41 slots, not completion. R1 next step (historical): bounded review, see R2 below. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, 59P/0S/0G and independent/rights/audio/learner/IME/device/owner gates. No import/approve/score/migrate/merge/deploy; 0đ.

## 10. R2 — rà soát lịch và hẹn giờ

**Same-author AI / NOT INDEPENDENT / NOT IMPORTED / NO SCORE.** [R1 fixed JSON](https://github.com/phavathag/phanvanthang/blob/a27daa8536a7ad4fa3d9913804bd4a9f3c3659f21867d107ecb80f67b702b1d5/docs/HSK1_SEQUENCE_P11_P12.json) blob `d0fd263ae20c5ddfa87fbb8812a59f2c0d92c8bb26d93b368c81c03d718b247d`. Actual three Project files reopened; all SHA-256 match. 16 coordinate rows PDF80–87, 7 recognition PDF356–357, 4 shared writing PDF377, grammar PDF386–388 text and PDF387 rendered/viewed, task II PDF5 and ability level1. R1 visual word-row crops retained; no new vocab crop viewing. CEDICT 16 exact rows plus 6 composition/negative locators (JSON), not additional targets. Stroke metadata rechecked [年](https://zdic.net/hans/年) 311212, [去](https://zdic.net/hans/去) 12154, [日](https://zdic.net/hans/日) 2511, [午](https://zdic.net/hans/午) 3112; not stroke assets or IME. No raw private source published.

### 10.1. Source and Pinyin decisions

[GB/T 16159-2012 HTML](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.5.1/2/6, 6.5.2 and [Henan Normal University HTML](https://www.htu.edu.cn/yw/2018/1008/c14029a129573/page.htm) explicitly give separated year digits, 11–99 joined, numerals/units separate and base 一/不 with teaching exception. [MOE notice](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/201207/t20120717_139437.html) 2012 replaces 1996. No direct weekday spelling example in HTML: month/weekday segmentation remains teaching candidate, no spacing score. CEDICT raw initial capitals are dictionary notation, not authority to capitalize every sentence. PDF xīngqīrì/xīngqītiān, [MOE 星期日](https://dict.revised.moe.edu.tw/dictView.jsp?ID=110421&la=0&powerMode=0)/[星期天](https://dict.revised.moe.edu.tw/dictView.jsp?ID=110420&la=0&powerMode=0) qí is Taiwan reference, not an incorrect dialect. [去年 concise](https://dict.concised.moe.edu.tw/dictView.jsp?ID=25954) qù nián / [revised](https://dict.revised.moe.edu.tw/dictView.jsp?ID=103226) qù nian, keep PDF qùnián. [早上](https://dict.concised.moe.edu.tw/dictView.jsp?ID=37147&la=0&powerMode=0) shàng/shang, [晚上](https://zdic.net/hans/晚上) header shàng, keep PDF light endings. Selected public pages reopened, not all 16; actual local CEDICT all 16 reread. No external PDF used as reviewed visual evidence. 日/号 and 星期日/星期天 alternatives in context, not exclusive except specified character prompts. 8 usage clarifications, 18 notes/context changes, 6 feedback clarifications, 2 grammar explanations. 36 old Hanzi/tokens/both Pinyin fields and 16 MCQ options/keys stable. D23 new bù shì orthography / bú shì teaching.

### 10.2. Calendar boundaries and grammar

4 absolute and original 7 relative cases retained; add 4 relative cases and 3 year cases with anchor 2027. 4+11+6+8=29 projections. All hypothetical Gregorian dates; never use actual date or infer year from an unanchored reading card.

| ID | Chữ Hán | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| D20 | 明天三月一号。 | Míngtiān sān yuè yī hào. | Ngày mai là ngày 1 tháng 3. |
| D21 | 明天一月一号。 | Míngtiān yī yuè yī hào. | Ngày mai là ngày 1 tháng 1. |
| D22 | 昨天二月二十九号。 | Zuótiān èr yuè èrshíjiǔ hào. | Hôm qua là ngày 29 tháng 2. |
| D23 | 今天不是星期日。 | Jīntiān bù shì xīngqīrì. | Hôm nay không phải chủ nhật. |
| D24 | 上午八点吗？ | Shàngwǔ bā diǎn ma? | Tám giờ sáng phải không? |
| D25 | 我今年八岁。 | Wǒ jīnnián bā suì. | Năm nay tôi tám tuổi. |
| D26 | 我们明天早上八点见。 | Wǒmen míngtiān zǎoshang bā diǎn jiàn. | Ngày mai chúng ta gặp lúc tám giờ sáng. |
| D27 | 我们明天八点见。 | Wǒmen míngtiān bā diǎn jiàn. | Ngày mai chúng ta gặp lúc tám giờ. |
| D28 | 昨天十二月三十一号。 | Zuótiān shí'èr yuè sānshíyī hào. | Hôm qua là ngày 31 tháng 12. |

| ID | Mốc hôm nay | Quan hệ | Ngày đích | Thứ (0–6) |
|---|---|---|---|---|
| R8/D20 | 2028-02-29 | tomorrow | 2028-03-01 | 3 |
| R9/D21 | 2027-12-31 | tomorrow | 2028-01-01 | 6 |
| R10/D22 | 2028-03-01 | yesterday | 2028-02-29 | 2 |
| R11/D28 | 2028-01-01 | yesterday | 2027-12-31 | 5 |

Mốc 2027: 去年2026 / 今年2027 / 明年2028. [Noun-predicate explanation](https://mandarintemple.com/chinese-grammar/hsk-1/noun-predicate-sentences) supports 不是; PDF387 名词谓语句. E07 Sunday and D23 not Sunday are separate scenes; D23 alone cannot identify Tuesday (D04 or known calendar provides it). D14/D15/D16 time/place contrast, not universal 在 rule. 2 guided grammar contrast cases, retain 5 official-plan R1 IDs. Two age role cards P11-X5/X6 use fictional ages 10 and 8, never real personal data. Total 10 role cards.

### 10.3. Clarification and contextual time

08:00 may be too early if earliest 09:00 or too late if latest 07:30. Two cases reuse E14/E15. D26 and E10 both 08:00 in specified context; no rigid 早上/上午 boundary. P12-C1/C2 both start D27 我们明天八点见。 (period null); follow-up D24 上午八点吗？; only respondent has 08:00 or 20:00, E10/E12 after attempt. Accept alternate correct responses; no actual audio/rendered learner test. Add P11-R-C using D19: RC13 weekday 0, RC14 school, RC15 clock null; 5 reading cards/15 checks incl 5 missing, all previous 4 cards/12 checks stable. D19 also linked in P11 because all tokens already taught. No public notice coverage promotion; 59P/0S/0G unchanged.

### 10.4. Verification and next checkpoint

Exact #896/#897 at `84e324b31b5c57cf2652eda9133bf907954fa7feb48d7cf1fd5eca36ab156e50` full PASS 4/4 (286/67 steps, shared chain/CT16/PWA normal/update/sealed readback). Exact parent `a27daa8536a7ad4fa3d9913804bd4a9f3c3659f21867d107ecb80f67b702b1d5` [#898](https://github.com/phavathag/phanvanthang/actions/runs/48005512799)/[#899](https://github.com/phavathag/phanvanthang/actions/runs/48005528189) tests 147270676980/147270722810 completed/success 286 steps, browsers 147270677348/147270722996 in_progress at observation. No full PASS for parent yet; metadata/step summaries only, no logs/artifacts/local full browser. R2 exact CI pending.

Actual V8: 141 earlier exact anchors, 16/7/4 rows, 45 token lines (36 stable+9), 16 stable keys, 29 projections including boundary dates, 2 early/late/2 clarification/2 grammar contrasts, 10 roles, 5 reading/15 checks, 5 grammar checks; 30/30 negative controls and JSON roundtrip. Initial validation failed on property-order comparison of clarification fact; fixed by comparing period/time fields explicitly and reran. Bounded structural/fact checks, not semantic/independent approval. No permanent checker/runtime change, no new blind packet or independent replies. 157/300 initial content, 22/41 slots, no approval. Next P13/P14 source/prerequisite draft (8+9). Dev.20.97, MASTER BLUEPRINT, Dev.20.19 candidate and independent/rights/audio/learner/IME/device/owner gates unchanged. No import/approve/score/migrate/merge/deploy; 0đ.
