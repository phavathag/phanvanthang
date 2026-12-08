# HSK1 — P09/P10: Hỏi vị trí, giờ, phút và thứ tự

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

[R2 review](#10-r2--rà-soát-vị-trí-thời-lượng-và-thứ-tự) · [R1 fixed revision](https://github.com/phavathag/phanvanthang/blob/1321f74d30717096ba675d434bf082407f5018ae7955c7d78c4d8226e8dcc616/docs/HSK1_SEQUENCE_P09_P10.md).

## 1. Nguồn, phạm vi và tiền đề

- [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json) exact blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`: 9+7 từ, 0+7 chữ nhận đọc mới, 0+5 chữ viết chung HSK1–2, 4+3 R1 checkpoints. Prior R2 pins: [HSK1_SEQUENCE_P01_P02.json](HSK1_SEQUENCE_P01_P02.json) `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`; [HSK1_SEQUENCE_P03_P04.json](HSK1_SEQUENCE_P03_P04.json) `5a1c505d068e869dbb6dbfb2b8cb8fa98ad1a7c4a87a37606624beca60470d2a`; [HSK1_SEQUENCE_P05_P06.json](HSK1_SEQUENCE_P05_P06.json) `864fa0966fa02c0451384b40603de58dc1153248b7eb27a5e9aa1a9ff97dd730`; [HSK1_SEQUENCE_P07_P08.json](HSK1_SEQUENCE_P07_P08.json) `76f253b73c624c3a152022d434616f65ccf9660190b0fb30934efedd53efc2a4`. Exact 59 F/D standalone +66 later draft words = 125 earlier anchors from actual repo; not assumed mastery. No new support word.
- Actual local reopened 3 Project files: syllabus 406 pages SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability SHA-256 `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. All match. PDF80/81/83/84/85/86/87: 16 coordinate rows and 16 crops visually checked. PDF356–357 7 recognition IDs; PDF377 5 shared writing IDs; PDF386–388 grammar text and rendered 387/388 viewed; PDF5 task II dates/time/place/direction and task III items, ability level1. No raw private source committed; not verification of public revision precedence.
- Actual CC-CEDICT exact 16 simplified headword/readings/line locators; 14 readings align after treating r5 as 儿化 notation (not separate syllable); 那边 no.137 PDF nàbiān vs CEDICT na4 bian5, 那里 no.139 PDF nàlǐ vs na4 li5; keep PDF and note variants. 外边 PDF/CEDICT bian light; 汉典 header biān. [那里 MOE](https://dict.concised.moe.edu.tw/dictView.jsp?ID=12173&la=0&powerMode=0) supports nà lǐ. 汉典 15 entries (那边 first request failed, recovered by linked page from 哪里); 分钟 direct result not obtained, [MOE concise](https://dict.concised.moe.edu.tw/dictView.jsp?ID=5761&la=0&powerMode=0) checked. CEDICT CC BY-SA 4.0, aggregate rights pending. Vietnamese explanations/examples authored, no copied dictionary definitions/example sentences.
- [GB/T 16159-2012](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.4.1–2 (nǎlǐ/zhèbiān joined), 6.1.5.2/4/6 (numerals/ordinal hyphen/separation from classifier), 6.5.2 (base tones, optional teaching sandhi). 儿化 nǎr/nàr/zhèr from PDF and dictionary, not separate ér. [HanziStack time](https://char.hanzistack.com/grammar/dian-ban-hours-and-half-hours), [Laowai time](https://laowaiapp.com/grammar/structure-of-times-basic/), [HanyuGuide existence](https://hanyuguide.com/grammar/place-you-shi-existence), [Mandarin Temple existence](https://mandarintemple.com/chinese-grammar/hsk-1/existence-you-sentences) supplementary teaching sources, not authorities for HSK scope. Do not adopt absolute prohibitions on 二点 or 在 before an existential place from simplified teaching sources. No external PDF relied on.
- [Reverse map](HSK1_GRAMMAR_REVERSE.md) historical classifications remain; seven planned R1 checkpoint IDs, not seven new official grammar items. PDF386 点/分 in 时量词; 第— and 小—; PDF387 方位短语/存现句1 two functions, PDF388 ordinal/clock. Whole 时量词 and 特指问句 checkpoints retain Sequence. Time-duration examples are bounded exposure, not closure of quantity complement. 
- [JSON](HSK1_SEQUENCE_P09_P10.json) canonical: 16 target models (one phrase), 17 additional lines (two phrases) and one reading-only line, 16 written recognition checks, 8 transfer cards, 4 reading cards/12 fact checks, 7 guided grammar checks, 7 clock/5 duration/2 ordinal projections. Pinyin candidate, no audio/independent learner evidence. IDs local, no learner ID/runtime mutation.

## 2. P09 — Hỏi và xác định vị trí

Ôn 在, 上/下/里/外/前/后, 边, 这/那/哪, 书/学校/老师/学生, 有/是, 本/个. Dạy 9 mục theo nhóm hỏi (哪里/哪儿), chỉ xa (那边/那里/那儿), ngoài (外边), chỉ gần (这边/这里/这儿). Không thêm chữ nhận đọc mới.

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / reading |
|---|---|---|---|
| 133 / 83 | [哪里](https://zdic.net/hans/哪里) · nǎlǐ / 1 / 代 | Ở đâu, nơi nào. Hỏi địa điểm chưa biết trong mẫu 在哪里; 哪儿 cũng phù hợp trong bài. Giữ nǎlǐ nối theo GB/T 6.1.4.1, hai thanh gốc 3; không thêm 吗 vào mẫu hỏi thông tin. Không mở nghĩa phiếm chỉ/khiêm nhường. | 21872 / na3 li3 |
| 134 / 83 | [哪儿](https://zdic.net/hans/哪儿) · nǎr / 1 / 代 | Ở đâu, nơi nào. Dạng có âm cuốn lưỡi 儿化, một âm tiết; không đọc tách nǎ ér trong mẫu. Tương đương 哪里 trong câu hỏi địa điểm đang học; không bắt buộc chỉ một cách. | 21863 / na3 r5 |
| 137 / 83 | [那边](https://zdic.net/hans/那边) · nàbiān / 1 / 代 | Bên kia, đằng kia. Chỉ phía/vùng xa hơn hoặc đã xác định theo mốc. PDF nàbiān, CEDICT nàbian (âm cuối nhẹ); giữ cách đọc PDF và ghi biến thể nguồn, không dùng một bản ghi để cấm cách đọc khác. Trang 汉典 trực tiếp không truy cập được lượt R2, giữ tham chiếu R1. | 109894 / na4 bian5 |
| 139 / 83 | [那里](https://zdic.net/hans/那里) · nàlǐ / 1 / 代 | Ở đó, chỗ kia. PDF/汉典 nàlǐ; CEDICT nàli (âm cuối nhẹ). Giữ nàlǐ nguồn PDF. Đối lập 这里 trong cảnh có mốc, không suy xa tuyệt đối. | 109890 / na4 li5 |
| 140 / 83 | [那儿](https://zdic.net/hans/那儿) · nàr / 1 / 代 | Ở đó, chỗ kia. Dạng 儿化, một âm tiết; trong bài chỉ địa điểm. Không đồng nhất với 哪儿 nǎr; không mở nghĩa thời gian hoặc cách dùng vùng khác. | 109863 / na4 r5 |
| 213 / 85 | [外边](https://zdic.net/hans/外边) · wàibian / 1 / 名 | Bên ngoài, phía ngoài. PDF/CEDICT wàibian, 汉典 header wài biān. Giữ âm cuối nhẹ theo PDF. Cần mốc phạm vi; 外边 khác 那边: ngoài ranh giới không đồng nghĩa xa người nói. | 27319 / wai4 bian5 |
| 280 / 86 | [这边](https://zdic.net/hans/这边) · zhèbiān / 1 / 代 | Bên này, phía này. Chỉ vùng/phía theo mốc người nói. Không đồng nhất mọi hậu tố 边 với âm nhẹ, PDF/CEDICT biān. | 107992 / zhe4 bian1 |
| 282 / 87 | [这里](https://zdic.net/hans/这里) · zhèlǐ / 1 / 代 | Ở đây, chỗ này. Chỉ nơi đang được nhắc/chỉ, trong bài gần theo mốc chung. Không tự suy phải đứng ngay sát nơi đó. | 107990 / zhe4 li3 |
| 283 / 87 | [这儿](https://zdic.net/hans/这儿) · zhèr / 1 / 代 | Ở đây, chỗ này. Dạng 儿化, một âm tiết. Có thể thay 这里 trong mẫu địa điểm; không dạy như nghĩa trẻ em của 儿. | 107969 / zhe4 r5 |

**Ba mẫu phân biệt chức năng:** (1) vật/người đã định + 在 + nơi chốn (书在哪里？, 书在这儿。); (2) nơi chốn + 是 + danh từ/cụm danh từ (那边是我们的学校。) để nhận dạng địa điểm; (3) nơi chốn + 有 + số lượng + danh từ (桌子上有两本书。) giới thiệu cái có ở nơi đó. Không dùng 是 thay 在 trong mẫu định vị, cũng không cấm mọi 在 đầu câu có 有. 有 không bắt buộc nêu số lượng trong mọi câu, nhưng mẫu đích PDF387 có 数量短语. 不/没有 tùy cấu trúc, chưa mở rộng hệ thống. Cụm 学校外边/桌子上 cần mốc; 这里/那里 đã chỉ nơi, không thêm 里 máy móc. 哪里/哪儿 hỏi mở, không thêm 吗 vào câu hỏi đặc chỉ này; hỏi đặc chỉ toàn nhóm theo plan. R1-386-03/387-07/26/27. 

**Phát âm:** nǎlǐ hai thanh 3 theo nhịp, nǎr/nàr/zhèr một âm tiết (r5 trong CEDICT là ký hiệu hậu tố, không phải âm tiết nhẹ đọc riêng); nàbiān/nàlǐ giữ PDF, ghi biến thể trung tính âm nhẹ; 外边 bian nhẹ, 这边 biān. Không kiểm duy nhất cách phát âm khi nguồn có biến thể.

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E01 | 书在哪里？ | Shū zài nǎlǐ? | Sách ở đâu? |
| E02 | 老师在哪儿？ | Lǎoshī zài nǎr? | Giáo viên ở đâu? |
| E03 | 那边是我们的学校。 | Nàbiān shì wǒmen de xuéxiào. | Bên kia là trường của chúng tôi. |
| E04 | 老师在那里。 | Lǎoshī zài nàlǐ. | Giáo viên ở đằng kia. |
| E05 | 书在那儿。 | Shū zài nàr. | Sách ở đằng kia. |
| E06 | 老师在学校外边。 | Lǎoshī zài xuéxiào wàibian. | Giáo viên ở bên ngoài trường. |
| E07 | 这边有两本书。 | Zhèbiān yǒu liǎng běn shū. | Bên này có hai quyển sách. |
| E08 | 这里有三个学生。 | Zhèlǐ yǒu sān gè xuéshēng. | Ở đây có ba học sinh. |
| E09 | 我在这儿。 | Wǒ zài zhèr. | Tôi ở đây. |
| D01 | 书在这儿。 | Shū zài zhèr. | Sách ở đây. |
| D02 | 老师在这里。 | Lǎoshī zài zhèlǐ. | Giáo viên ở đây. |
| D03 | 桌子上有两本书。 | Zhuōzi shàng yǒu liǎng běn shū. | Trên bàn có hai quyển sách. |
| D04 | 学校外边有三个人。 | Xuéxiào wàibian yǒu sān gè rén. | Bên ngoài trường có ba người. |

**Nghe/nói:** E01→D01, E02→E04 chỉ script; sau khi có voice hợp lệ ghi vị trí nghe được trước khi mở chữ. 4 thẻ vai sử dụng một mốc chung, chấp nhận 这里/这儿 và 那里/那儿 hoặc 这边/那边 đúng vùng, hỏi lại nếu cần; không dùng âm thanh để suy mốc nếu không cho ngữ cảnh. **Đọc:** hai phiếu có ngữ cảnh trung tính, 6 kiểm dữ kiện. **Viết:** ôn viết 7 chữ chung đã gặp (这/那/边/在/书/有/是); 里/外 ôn nhận đọc, không đếm chữ viết mới.

## 3. P10 — Giờ, phút, thứ tự

Ôn số 0–10, số ghép P07, 两、半、几、个、本、今天、明天、见、学习. 7 mục chia số thứ tự (第), đồng hồ (点/分), thời lượng (分钟/小时), thời gian (时间/现在). Không đưa 刻/差 hoặc các buổi ngày trước plan; giờ mặt đồng hồ 12h chưa phân biệt sáng/tối.

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / reading |
|---|---|---|---|
| 32 / 80 | [第](https://zdic.net/hans/第) · dì / 1 / 前缀 | Thứ (tiền tố số thứ tự). 第 + số, ví dụ 第一本书, 第二本书. Một mục tiền tố, không dạy nghĩa văn ngôn. Pinyin dì-yī theo GB/T; 一 trong số thứ tự giữ yī. | 83156 / di4 |
| 33 / 80 | [点](https://zdic.net/hans/点) · diǎn / 1（3） / 量、（名） | Giờ (mốc trên đồng hồ). Điểm từ vựng 点1: lượng từ thời gian trong 八点/两点半. Bài dùng chỉ mốc giờ, không dùng thay 小时 cho khoảng thời gian. Danh từ cấp phụ 3 và nghĩa chấm/gọi món ngoài phạm vi; không gán từ loại ngoài PDF. | 124758 / dian3 |
| 55 / 81 | [分](https://zdic.net/hans/分) · fēn / 1（3） / 量、（动、名） | Phút (đơn vị thời gian). Trong bài chỉ số phút trong 八点十分; 分 có thể chỉ đơn vị thời lượng ở ngữ cảnh khác, nhưng dùng 分钟 để diễn đạt khoảng thời gian rõ hơn. Không mở động từ/danh từ cấp phụ 3 hay âm fèn. | 13462 / fen1 |
| 56 / 81 | [分钟](https://dict.concised.moe.edu.tw/dictView.jsp?ID=5761&la=0&powerMode=0) · fēnzhōng / 1 / 量 | Phút, đơn vị khoảng thời gian. Ví dụ 三十分钟, không đồng nhất mốc 八点三十分 với khoảng 30 phút. Có thể gặp 分 trong cách nói thời lượng khác; không cấm tuyệt đối. | 13694 / fen1 zhong1 |
| 186 / 84 | [时间](https://zdic.net/hans/时间) · shíjiān / 1 / 名 | Thời gian. Trong 有时间 là có thời gian rảnh/thu xếp được, không cho biết bao lâu. Cũng có nghĩa thời điểm/khoảng thời gian; bài giới hạn ngữ cảnh. | 53653 / shi2 jian1 |
| 236 / 85 | [小时](https://zdic.net/hans/小时) · xiǎoshí / 1 / 名 | Giờ (khoảng thời gian). Danh từ 小时 theo PDF. Dùng 一个小时/两个小时/半个小时; cũng có 一小时/半小时 trong tiếng Trung. Mẫu bài có 个 để dễ đối chiếu; không bắt buộc 个 ở mọi ngữ cảnh. Không đồng nhất 两点 và 两个小时. | 34670 / xiao3 shi2 |
| 232 / 85 | [现在](https://zdic.net/hans/现在) · xiànzài / 1 / 名 | Bây giờ, hiện tại. Danh từ thời gian theo PDF, có thể làm trạng ngữ. 现在 không tự là dấu hiệu thể tiến hành; ví dụ 现在我在学校 chỉ vị trí hiện tại. Đồng hồ trong bài là dữ kiện giả định, không phải thời gian thật. | 73581 / xian4 zai4 |

**Số thứ tự:** 第 + số, 第一本书/第二本书 là cụm danh từ có thứ tự đã xác định, khác 两本书 chỉ lượng. Pinyin dì-yī/dì-èr có dấu nối; 一 số thứ tự giữ yī. R1-386-01 bao gồm cả 小—: ôn nhận biết 小朋友 (P03) và scope 小— đã ghi P04, không tự gán đã dạy toàn bộ sắc thái gọi tên. R1-388-10 số thứ tự.

**Giờ:** 几点 hỏi mốc; số + 点 + số + 分, hoặc số + 点 + 半 (30 phút). 两点 mẫu ưu tiên cho 2:00, không cấm 二点 mọi ngữ cảnh. Mẫu 9:05 九点零五分, dùng dạng đầy đủ; không tuyên bố dạng lược luôn sai. 现在八点 không bắt buộc 是; không cấm 是 trong mọi câu giờ. 明天 + mốc giờ + 见 là lời hẹn; không suy sáng/tối, không lấy đồng hồ thật. **Thời lượng:** 两个小时 = 120 phút, 半个小时 = 30 phút, 三十分钟 = 30 phút; không thay bằng 两点/半点. 有时间 không nói số phút. E13/E15/D10/R01 ở ngữ cảnh kế hoạch dự định; không suy hoàn thành. R1-388-12 clock; 量词/时量词 và bổ ngữ động lượng giữ checkpoint plan. 

**Phát âm:** dì 4, diǎn 3, fēn 1, fēnzhōng 1+1, shíjiān 2+1, xiǎoshí 3+2, xiànzài 4+4. jǐ diǎn/liǎng diǎn biến điệu trong nhịp liền; chữ giữ thanh gốc. D10 yī gè → yí gè lớp chú âm; không ghi phiên âm đầy đủ. GB/T nối số 11–99 và dấu nối sau 第, số-lượng từ tách. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E10 | 第一本书 | Dì-yī běn shū | Quyển sách thứ nhất. |
| E11 | 现在八点。 | Xiànzài bā diǎn. | Bây giờ là tám giờ. |
| E12 | 现在八点十分。 | Xiànzài bā diǎn shí fēn. | Bây giờ là tám giờ mười phút. |
| E13 | 我今天学习三十分钟。 | Wǒ jīntiān xuéxí sānshí fēnzhōng. | Hôm nay tôi học 30 phút. |
| E14 | 你有时间吗？ | Nǐ yǒu shíjiān ma? | Bạn có thời gian không? |
| E15 | 我今天学习两个小时。 | Wǒ jīntiān xuéxí liǎng gè xiǎoshí. | Hôm nay tôi học hai giờ. |
| E16 | 现在我在学校。 | Xiànzài wǒ zài xuéxiào. | Bây giờ tôi ở trường. |
| D05 | 现在几点？ | Xiànzài jǐ diǎn? | Bây giờ mấy giờ? |
| D06 | 现在两点半。 | Xiànzài liǎng diǎn bàn. | Bây giờ là hai giờ rưỡi. |
| D07 | 现在九点零五分。 | Xiànzài jiǔ diǎn líng wǔ fēn. | Bây giờ là chín giờ năm phút. |
| D08 | 现在七点。 | Xiànzài qī diǎn. | Bây giờ là bảy giờ. |
| D09 | 你今天学习几个小时？ | Nǐ jīntiān xuéxí jǐ gè xiǎoshí? | Hôm nay bạn học trong bao nhiêu giờ? |
| D10 | 我今天学习一个小时。 | Wǒ jīntiān xuéxí yī gè xiǎoshí. | Hôm nay tôi học một giờ. |
| D11 | 第二本书 | Dì-èr běn shū | Quyển sách thứ hai. |
| D12 | 我有时间。 | Wǒ yǒu shíjiān. | Tôi có thời gian. |
| D13 | 我今天没有时间。 | Wǒ jīntiān méiyǒu shíjiān. | Hôm nay tôi không có thời gian. |
| D14 | 我们明天八点半见。 | Wǒmen míngtiān bā diǎn bàn jiàn. | Ngày mai chúng ta gặp lúc tám giờ rưỡi. |
| D15 | 我们明天几点见？ | Wǒmen míngtiān jǐ diǎn jiàn? | Ngày mai chúng ta gặp lúc mấy giờ? |
| D16 | 我们明天九点零五分见。 | Wǒmen míngtiān jiǔ diǎn líng wǔ fēn jiàn. | Ngày mai chúng ta gặp lúc chín giờ năm phút. |
| D17 | 半个小时 | Bàn gè xiǎoshí | Nửa giờ. |

**Nghe/nói:** D05→E12, D15→D14, D09→D10 script-only. Hai thẻ giờ hẹn (8:30/9:05), hai thẻ thời lượng (60/120 phút) tách kind, không trộn. Đọc mặt đồng hồ hoặc nêu thời lượng, không đòi cung cấp lịch riêng. **Đọc:** hai phiếu giờ hẹn/kế hoạch, 6 kiểm dữ kiện. **Viết:** 7 chữ nhận đọc mới; 5 chữ viết chung, luyện nhìn–chép–che–nhớ–so nét.

## 4. Chữ Hán

| ID nhận đọc | Chữ / âm | ID viết chung | Mã nhóm nét | Ghi chú |
|---|---|---:|---|---|
| 34 | 第 · dì | — | — | 竹 ở trên, phần dưới nhận diện trong 第; không yêu cầu luyện viết mới. |
| 35 | 点 · diǎn | 14 | 212514444 | 占 trên, 灬 dưới; 9 nét. |
| 48 | 分 · fēn | 19 | 3453 | 八 trên, 刀 dưới; 4 nét. |
| 81 | 间 · jiān (时间) | 35 | 4252511 | 门 bao 日; 7 nét. |
| 156 | 时 · shí | 65 | 2511124 | 日 bên trái, 寸 bên phải; 7 nét. |
| 196 | 现 · xiàn | 83 | 11212535 | 王 bên trái, 见 bên phải; 8 nét. |
| 237 | 钟 · zhōng (分钟) | — | — | 钅 bên trái, 中 bên phải; nhận đọc trong 分钟. |

5 stroke metadata checked on 汉典: [点](https://zdic.net/hans/点) 212514444, [分](https://zdic.net/hans/分) 3453, [间](https://zdic.net/hans/间) 4252511, [时](https://zdic.net/hans/时) 2511124, [现](https://zdic.net/hans/现) 11212535. 1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập; không thay đường đi nét/asset/IME. 第/钟 nhận đọc mới, không tính chữ viết chung. PDF377 là danh mục chung HSK1–2, không gán yêu cầu thi viết riêng.

## 5. Luyện mốc giờ, thời lượng và thứ tự

| ID / mẫu | Loại | Dữ kiện sau lượt |
|---|---|---|
| C1 / E11 | Mốc đồng hồ | 8:00, chưa cho sáng/tối |
| C2 / E12 | Mốc đồng hồ | 8:10, chưa cho sáng/tối |
| C3 / D06 | Mốc đồng hồ | 2:30, chưa cho sáng/tối |
| C4 / D07 | Mốc đồng hồ | 9:05, chưa cho sáng/tối |
| C5 / D08 | Mốc đồng hồ | 7:00, chưa cho sáng/tối |
| C6 / D14 | Mốc đồng hồ | 8:30, chưa cho sáng/tối |
| C7 / D16 | Mốc đồng hồ | 9:05, chưa cho sáng/tối |
| T1 / E13 | Thời lượng | 30 phút |
| T2 / E15 | Thời lượng | 120 phút |
| T3 / D10 | Thời lượng | 60 phút |
| T4 / D17 | Thời lượng | 30 phút |
| T5 / R01 | Thời lượng | 20 phút |
| O1 / E10 | Thứ tự | Thứ 1 |
| O2 / D11 | Thứ tự | Thứ 2 |

Dùng mặt đồng hồ 12 giờ giả định, số phút 0–59; không suy giờ trong ngày. C/T/O là dữ liệu luyện có hướng dẫn, không phải câu hỏi thi, không chấm năng lực. Tách giờ trong ngày, khoảng thời gian, thứ tự. Một giờ bằng 60 phút, 2:30 là mốc khác 150 phút. 

## 6. Đọc hiểu có dữ kiện

Chỉ hiện vai, contextVi trung tính cấp phiếu và Hanzi; không lộ fact, model, lineContextVi hoặc nghĩa/Pinyin. Nếu bật hỗ trợ ghi guided. null = không cho dữ kiện, không là 0/false.

| Phiếu | Chữ Hán | Ngữ cảnh |
|---|---|---|
| P09-R-A | 这边有两本书。 老师在那里。 | Hai vùng A/B theo mốc chung, người nói mô tả đồ vật và giáo viên. |
| P09-R-B | 那边是我们的学校。 学校外边有三个人。 | Vai B mô tả trường học và một nhóm người. |
| P10-R-A | 我们明天八点半见。 我今天学习二十分钟。 | Phiếu hẹn và kế hoạch học của vai A. |
| P10-R-B | 现在九点零五分。 我今天学习两个小时。 | Đồng hồ giả định và kế hoạch học của vai B. |

| ID | Phiếu | Hỏi | Kỳ vọng sau lượt |
|---|---|---|---|
| RC01 | P09-R-A | Bên này có bao nhiêu quyển sách được nêu? | 2 |
| RC02 | P09-R-A | Giáo viên ở gần hay xa theo mốc chung? | Xa theo mốc |
| RC03 | P09-R-A | Có biết sách thuộc về ai không? | Không có dữ kiện |
| RC04 | P09-R-B | Trường ở vùng gần hay xa theo mốc? | Xa theo mốc |
| RC05 | P09-R-B | Có bao nhiêu người được nêu ở bên ngoài trường? | 3 |
| RC06 | P09-R-B | Có biết những người này là giáo viên hay học sinh không? | Không có dữ kiện |
| RC07 | P10-R-A | Giờ hẹn ngày mai là mấy giờ trên mặt đồng hồ? | 8:30 |
| RC08 | P10-R-A | Hôm nay A dự định học bao nhiêu phút? | 20 |
| RC09 | P10-R-A | Có biết giờ hẹn là sáng hay tối không? | Không có dữ kiện |
| RC10 | P10-R-B | Đồng hồ giả định đang chỉ mấy giờ? | 9:05 |
| RC11 | P10-R-B | B dự định học bao nhiêu giờ (đổi ra phút)? | 120 |
| RC12 | P10-R-B | Có biết B đã học xong chưa? | Không có dữ kiện |

## 7. Nhận diện và ngữ pháp

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Chọn từ hỏi ở đâu có chữ 里. | 那里 | 这里 | 哪里 |
| Q02 | Chọn từ hỏi nơi chốn có âm 儿化 nǎr. | 哪儿 | 那儿 | 这儿 |
| Q03 | Chọn từ chỉ bên kia có chữ 边. | 这边 | 那边 | 外边 |
| Q04 | Chọn từ chỉ chỗ kia có chữ 里. | 哪里 | 这里 | 那里 |
| Q05 | Chọn từ chỉ chỗ kia có âm nàr. | 那儿 | 哪儿 | 这儿 |
| Q06 | Chọn từ hai chữ chỉ bên ngoài phạm vi đã nêu. | 这边 | 外边 | 那边 |
| Q07 | Chọn từ chỉ bên này có chữ 边. | 外边 | 那边 | 这边 |
| Q08 | Chọn từ chỉ chỗ này có chữ 里. | 这里 | 哪里 | 那里 |
| Q09 | Chọn từ chỉ chỗ này có âm zhèr. | 哪儿 | 这儿 | 那儿 |
| Q10 | Chọn tiền tố tạo số thứ tự: ___一本书 (quyển thứ nhất). | 半 | 本 | 第 |
| Q11 | Chọn lượng từ chỉ mốc giờ: 八___ (8 giờ trên đồng hồ). | 点 | 分 | 本 |
| Q12 | Chọn đơn vị phút trong 八点十___ (8 giờ 10 phút), một chữ. | 点 | 分 | 第 |
| Q13 | Chọn từ hai âm tiết biểu thị đơn vị phút của thời lượng. | 小时 | 时间 | 分钟 |
| Q14 | Chọn danh từ thời gian trong 你有___吗？ với ý hỏi có thời gian thu xếp không. | 时间 | 点 | 现在 |
| Q15 | Chọn đơn vị giờ của khoảng thời gian trong 两个___ (2 giờ thời lượng). | 分钟 | 小时 | 时间 |
| Q16 | Chọn danh từ chỉ hiện tại/bây giờ. | 明天 | 昨天 | 现在 |

**Đáp án sau lượt:**

- Q01: C (哪里). 哪里 là từ hỏi địa điểm; 这里/那里 là chỉ định. 哪儿 cũng có thể hỏi địa điểm.
- Q02: A (哪儿). 哪儿 nǎr hỏi nơi; 那儿 nàr và 这儿 zhèr là chỉ định. Đây là nhận diện chữ/âm ghi sẵn, không phải kiểm âm nghe.
- Q03: B (那边). 那边 là phía kia theo mốc; 外边 là ngoài phạm vi, không nhất thiết xa.
- Q04: C (那里). 那里 chỉ nơi kia theo mốc; 哪里 hỏi.
- Q05: A (那儿). 那儿 thanh 4, 哪儿 thanh 3 hỏi địa điểm.
- Q06: B (外边). 外边 là ngoài ranh giới; 这边/那边 nêu phía tương đối theo mốc. Không mặc định nơi xa là bên ngoài.
- Q07: C (这边). 这边 chỉ vùng này theo mốc.
- Q08: A (这里). 这里 chỉ nơi này; 哪儿/哪里 là hỏi.
- Q09: B (这儿). 这儿 chỉ ở đây, một âm tiết 儿化.
- Q10: C (第). 第 + số tạo số thứ tự, 第一, 第二.
- Q11: A (点). 八点 là mốc 8 giờ trong tình huống. 点 có nghĩa khác ngoài bài; 八分 có thể đúng trong ngữ cảnh đơn vị phút/điểm khác.
- Q12: B (分). 分 trong mẫu là phút. Không đọc fèn.
- Q13: C (分钟). 分钟 là phút, 小时 là giờ; 时间 là thời gian nói chung.
- Q14: A (时间). 有时间 hỏi có thời gian; không xác định số phút.
- Q15: B (小时). 小时 là đơn vị giờ thời lượng; 两个小时 = 120 phút. 两点 là mốc 2 giờ, không phải hai giờ thời lượng.
- Q16: C (现在). 现在 là hiện tại, không phải ngày mai/hôm qua.

| ID / R1 | Mẫu | Câu hỏi | Giải thích sau lượt |
|---|---|---|---|
| GC01 / R1-386-03 | E06 | Trong 外边, 边 góp phần biểu thị gì? | Phía/bên ngoài; —边 là hậu tố. Âm trong 外边 là bian nhẹ theo PDF; không suy mọi —边 đều nhẹ. |
| GC02 / R1-387-07 | D03 | Trong 桌子上, mốc là gì và phương vị là gì? | 桌子 là mốc, 上 chỉ phía trên; cả cụm chỉ nơi chốn. |
| GC03 / R1-387-26 | E03 | 那边是我们的学校 xác định điều gì? | Nơi chốn 那边 + 是 + 我们的学校 xác định cái ở khu vực đã chỉ. Đây là mẫu 存现句1 (1) theo PDF; không gán mọi 是 đều là tồn hiện. |
| GC04 / R1-387-27 | D03 | Câu này giới thiệu gì có ở trên bàn? | 桌子上 + 有 + 两本书 giới thiệu hai quyển sách ở mốc bàn; 存现句1 (2) theo PDF. Không cấm 在 đứng đầu mọi câu tồn hiện; phân biệt trọng tâm giao tiếp. |
| GC05 / R1-386-01 | E10 | 第 đứng ở đâu, làm gì? | 第 đứng trước số, tạo thứ tự; 小— đã tiếp xúc trong P03/P04, chưa có mẫu gọi tên mới ở đây. |
| GC06 / R1-388-10 | D11 | 第二本书 khác 两本书 ở điểm nào? | 第二本书 chỉ quyển thứ hai theo thứ tự; 两本书 chỉ số lượng hai quyển. |
| GC07 / R1-388-12 | E12 | 八点十分 là mốc giờ hay khoảng thời gian? | 八点十分 là mốc 8:10, 十分钟 là khoảng 10 phút; chưa cho sáng/tối, không quy mốc ra số phút thời lượng. |

## 8. Thẻ giao tiếp

| ID | Dữ kiện riêng người đáp | Model sau lượt |
|---|---|---|
| P09-X1 | Sách gần, giáo viên gần | D01 + D02 |
| P09-X2 | Sách gần, giáo viên xa | D01 + E04 |
| P09-X3 | Sách xa, giáo viên gần | E05 + D02 |
| P09-X4 | Sách xa, giáo viên xa | E05 + E04 |
| P10-X1 | Giờ hẹn: 8:30 | D14 |
| P10-X2 | Giờ hẹn: 9:05 | D16 |
| P10-X3 | Thời lượng: 60 phút | D10 |
| P10-X4 | Thời lượng: 120 phút | E15 |

Không hiện vị trí S/G trên scene chung, chỉ mốc/vùng; vai hỏi không biết fact. Không đổi mốc khi đổi vai. Giờ hẹn không có sáng/tối; thời lượng kế hoạch, không phải dữ liệu riêng người học. Cho hỏi lại và chấp nhận cách diễn đạt đúng nghĩa khác. Không exact-match. T02.1–3/T03.1–4 chỉ hỗ trợ giới hạn; T02.4 đọc thông tin nơi công cộng còn cần mẫu tương ứng, không nâng 59P/0S/0G. Không tuyên bố đã dạy chỉ đường hoặc đủ năng lực HSK1.

## 9. Kiểm thử và checkpoint

Exact parent `2083bb8e88d79fceaa6676c3bb59d56be2eb6eef87eadadd2706101575c432dc`: [#892 push](https://github.com/phavathag/phanvanthang/actions/runs/47997767961) and [#893 PR](https://github.com/phavathag/phanvanthang/actions/runs/47997773744) completed/success 4/4 jobs; tests 147245215989/147245235604 (286 steps), browser 147245216223/147245235167 (67 steps), no non-success steps. Shared coverage chain, exact CT16 ZIP, normal/update PWA and sealed readback PASS. Metadata/step summaries only; no downloaded logs/artifacts/local full browser. New exact CI pending.

Actual local hashes/16 rendered vocab rows viewed, CEDICT 16 exact entries including 2 reading conflicts, 7/5 character locators, 5 stroke metadata, grammar and tasks/ability; public dictionary and supplementary teaching sources. V8 exact 125 earlier anchors, 16 target rows, 7/5 chars, 34 token lines, 16 keys, 7 clock/5 duration/2 ordinal projections, 8 role cards/1 shared scene, 4 reading cards/12 fact checks (4 unknown), 7 grammar checks, pins/gates and JSON roundtrip; 27/27 malformed controls rejected. Bounded structural and fact checks, not proof of semantics, independent review or actual audio. No permanent new checker/CI step. No new blind packet or independent response supplied.

R1 next step (historical): bounded review; see R2 below. 141/300 initial content (35 Foundation+106 draft), 20/41 slots, not completion. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, prior pins, 59P/0S/0G partial and all independent/rights/audio/learner/IME/device/owner gates. No import/approve/score/migrate/merge/deploy; 0đ.

## 10. R2 — rà soát vị trí, thời lượng và thứ tự

**Same-author AI / NOT INDEPENDENT / NOT IMPORTED / NO SCORE.** [R1 fixed JSON](https://github.com/phavathag/phanvanthang/blob/1321f74d30717096ba675d434bf082407f5018ae7955c7d78c4d8226e8dcc616/docs/HSK1_SEQUENCE_P09_P10.json), blob `88af96a3512104dfe3c8e21099067e8e8485771772d8957543876f0393c86eda`. Reopened actual 3 Project files, SHA-256 match. PDF80/81/83/84/85/86/87 coordinate text 16/16, PDF356–357 7 recognition IDs, PDF377 5 writing and 7 review-writing locators, PDF386–388 grammar text, PDF387 rendered and viewed; PDF5 tasks II/III and ability level1. No new vocab row crop render this turn; R1 visual evidence retained. CEDICT actual 16 line/readings, two lexical reading discrepancies nàbiān/nàlǐ vs neutral endings, three r5 entries. No raw source published. Five stroke category codes rechecked 汉典 simplified pages: [点](https://zdic.net/hans/点) 212514444, [分](https://zdic.net/hans/分) 3453, [间](https://zdic.net/hans/间) 4252511, [时](https://zdic.net/hans/时) 2511124, [现](https://zdic.net/hans/现) 11212535. No stroke animation/IME review. Selected public pages: [哪里](https://zdic.net/hans/哪里), [那里](https://zdic.net/hans/那里), [外边](https://zdic.net/hans/外边); 那边 unavailable this turn (prior R1 link retained), no claim all 16 external dictionary pages reopened. [GB/T registry](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74) current; [HTML](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.4.1–2, 6.1.5.2/4/6, 6.5.2. Keep official source Pinyin, no exclusive pronunciation. 儿化 one syllable; 第 + hyphen, 一 base tone in ordinal; shí'èr apostrophe. No external PDF used as visual evidence.

### 10.1. Per-ID author review and corrected duration models

7 word usage clarifications, 17 line review edits (including 5 syntactic replacements), 5 question feedback clarifications, 3 grammar explanations clarified. Original 16 vocabulary rows and all 16 MCQ keys/options stable. All 34 original line IDs retained, 29 Hanzi/Pinyin unchanged; 5 replace tokens and Hanzi/Pinyin explicitly (historical original pinned above), not silent correction. [Duration teaching explanation](https://flumi.io/grammar/zh/shiliang-buyu-yu-dongzuo-chixu-shijian) and [Vietnamese teaching explanation](https://tiengtrungpanda.vn/ngu-phap/bo-ngu-thoi-luong/) distinguish duration with/without object; avoid generalizing object + duration order or presenting advanced duration syntax as an official HSK1 requirement. Use 学习 + duration without object as simpler beginner pattern; not claiming every old sentence is always ungrammatical. No subject of study given in revised sentence; context plan only, no completion inference. PDF387 explicitly lists 动词+动量补语, not a blanket 时量补语 requirement. Retain official checkpoints, time units only. D09/D10 remain linked to role cards; E15/R01 facts unchanged except no stated subject. RC13/14 test missing subject (null). Correct P09 writing scope: 7 previous shared-writing IDs 这 95, 那 52, 边 7, 在 93, 书 67, 有 90, 是 66, 里/外 recognition review only, no new writing.

| ID | R1 | R2 |
|---|---|---|
| E13 | 我今天学习汉语三十分钟。 | 我今天学习三十分钟。 |
| E15 | 我今天学习汉语两个小时。 | 我今天学习两个小时。 |
| D09 | 你今天学习汉语几个小时？ | 你今天学习几个小时？ |
| D10 | 我今天学习汉语一个小时。 | 我今天学习一个小时。 |
| R01 | 我今天学习汉语二十分钟。 | 我今天学习二十分钟。 |

### 10.2. Focus and clock boundary practice

[Teaching existence clauses](https://m.fx361.com/news/2010/1027/17440459.html) and [有/是 teaching analysis](https://m.fx361.com/news/2023/0612/23229840.html) motivate contrasting context, not universal restrictions. PDF387 存现句1 has place + 是 + noun and place + 有 + quantity phrase + noun. 在 locates a referent in the selected situation; 不 equate these three with all possible functions. Public prompt gives communicative intent; hide focus/model until attempt. Accept another response if appropriate. New D18 reuses P08 structure. Three context prompts:

| ID | Tình huống | Mẫu sau lượt |
|---|---|---|
| P09-F1 | Đã biết quyển sách nào, muốn nói quyển sách ở trên bàn. | 书在桌子上。 |
| P09-F2 | Người nghe chưa biết trên bàn có những gì; giới thiệu hai quyển sách. | 桌子上有两本书。 |
| P09-F3 | Chỉ khu phía kia, cho người nghe biết đó là trường của nhóm mình. | 那边是我们的学校。 |

Add 5 total lines (D18–D22, 2 phrase-only). 9 clock, 6 duration, 3 ordinal projections (18 total); preserve existing data IDs, add 7 mixed distinction cases. 12:00 has no period (not necessarily noon), 11:59 no period. Clock on 12-hour face; not elapsed minutes. 十分钟 vs 八点十分, 半个小时 vs 两点半, 两个小时 vs 第二本书. No audio or actual renderer. Two new role cards P10-X5/X6 use D05 current-clock question and D19/D20; original 8 roles retain fact/model links. No actual local clock. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| D18 | 书在桌子上。 | Shū zài zhuōzi shàng. | Sách ở trên bàn. |
| D19 | 现在十二点。 | Xiànzài shí'èr diǎn. | Bây giờ là mười hai giờ. |
| D20 | 现在十一点五十九分。 | Xiànzài shíyī diǎn wǔshíjiǔ fēn. | Bây giờ là mười một giờ năm mươi chín phút. |
| D21 | 第三本书 | Dì-sān běn shū | Quyển sách thứ ba. |
| D22 | 十分钟 | Shí fēnzhōng | Mười phút. |

| Bài phân biệt | Mẫu | Loại | Dữ kiện sau lượt |
|---|---|---|---|
| P10-M1 | 现在八点十分。 | clock | 8:10 |
| P10-M2 | 十分钟 | duration | 10 |
| P10-M3 | 现在两点半。 | clock | 2:30 |
| P10-M4 | 半个小时 | duration | 30 |
| P10-M5 | 我今天学习两个小时。 | duration | 120 |
| P10-M6 | 第二本书 | ordinal | 2 |
| P10-M7 | 第三本书 | ordinal | 3 |

4 reading cards, 12 old checks unchanged, RC13/14 missing study subject. 14 total checks incl 6 unknown. Card context only, not line context, no fact/translation/Pinyin before attempt. No additional official word. No higher coverage claims.

### 10.3. Kiểm thử và checkpoint

Exact P09/P10 R1 `1321f74d30717096ba675d434bf082407f5018ae7955c7d78c4d8226e8dcc616`: [#894](https://github.com/phavathag/phanvanthang/actions/runs/48003459096)/[#895](https://github.com/phavathag/phanvanthang/actions/runs/48003465996) both test jobs 147263888850/147263911191 completed/success, 286 steps, shared coverage chain and CT16 ZIP success; browser 147263888353/147263911554 in_progress at observation, no full PASS. Previous #892/#893 exact full PASS recorded R1; no log/artifact downloads or new local browser. New R2 CI pending.

Actual V8 check on exact 125 prior anchors: 16/7/5 source rows, 39 token lines (34 prior IDs, 5 replacements and 5 additions), 16 stable keys, 9/6/3 time/ordinal projections incl boundary forms, 7 mixed cases, 3 focus cases, 10 role cards, 4 reading/14 checks, 7 grammar IDs, 7 review-writing locators, pins and gates; 28/28 malformed controls rejected; exact JSON roundtrip. Bounded structural/fact checks, not independent semantic proof, no permanent checker or CI step. No new blind packet or independent response. 141/300 initial content, 20/41 slots. Next verify exact CI and P11/P12 bounded source/prerequisite draft (8+8). Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, 59P/0S/0G partial, all independent/rights/audio/learner/IME/device/owner gates. No import/approve/score/migrate/merge/deploy; 0đ.
