# HSK1 — P07/P08: Số lượng, phạm vi và phương vị

2026-12-08 · AUTHOR-SIDE DRAFT R2 / NOT IMPORTED / NOT APPROVED / NO SCORE.

[R2 review](#9-r2--rà-soát-số-lượng-và-phương-vị) · [R1 fixed revision](https://github.com/phavathag/phanvanthang/blob/fb0e560334766a17d2ac1a91b4dc8438e3d19409fb4b187f8c532c803a96e473/docs/HSK1_SEQUENCE_P07_P08.md).

## 1. Căn cứ và phạm vi

- [Sequence V1](HSK1_CURRICULUM_SEQUENCE.json) exact blob `1790e37f69be72049874d88ddf9c1ae64a7ef84d6acc3082785a2aa44bc01a4e`: P07 9 từ/7 chữ nhận đọc/5 chữ viết chung, P08 8 từ/8 chữ nhận đọc/5 chữ viết chung, 5+1 R1 checkpoints. Correction: P08 has 8 recognition IDs, not 7. Prior drafts [P01/P02 R2](HSK1_SEQUENCE_P01_P02.json) `5535f659ce77f45dcbc269d2a8527dd4947f8c9c4c2609064ce33293e65ce288`, [P03/P04 R2](HSK1_SEQUENCE_P03_P04.json) `5a1c505d068e869dbb6dbfb2b8cb8fa98ad1a7c4a87a37606624beca60470d2a`, [P05/P06 R2](HSK1_SEQUENCE_P05_P06.json) `864fa0966fa02c0451384b40603de58dc1153248b7eb27a5e9aa1a9ff97dd730`; 59 earlier F/D standalone +49 new draft terms =108 exact anchors from actual repo. No assumption of mastery.
- Actually reopened Project files: syllabus 406 pages SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, ability `2f9ecd7d0b9c08248be3ed624d267bd94e131d61c44d9cbdcec01739505b6427`, CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. All match. PDF80–86 17 coordinate rows, 17 row crops visually examined (right edge of 多 clipped in montage, full POS read from expanded text rectangle); PDF356–357 15 recognition locators, PDF377 10 shared writing locators, PDF386–388 grammar, PDF5 tasks I–III, ability level1 simple daily communication. Not public revision verification. No private PDF/crops/raw dictionary committed.
- Actual CEDICT exact headword/reading/line below: 17/17; distinguish surname 百77113, 少 shào34961, 多少 duōshǎo27435, 都 dū110136, 后20385, 里110981, 边 suffix109750. 前边14600 / 后边40239 are compositional examples, not official standalone HSK1 targets (actual PDF 80–87 word scan; 这边 no.280 and 那边 no.137 remain P09). No new support vocabulary. 汉典 15 direct pages + 千 search result (direct page failed, search retrieved meaning); 一半 direct 汉典 failed, [MOE 一半](https://dict.revised.moe.edu.tw/dictView.jsp?ID=148816&la=0&powerMode=0) confirms half, Pinyin yī bàn. PDF yíbàn and CC-CEDICT yi1 ban4; separate base/speech, keep joined candidate pending orthography. 汉典 header 多少 duō shǎo, use PDF duōshao and CEDICT question sense; do not label variants always wrong. CC-CEDICT CC BY-SA 4.0, rights aggregate pending. Original Vietnamese explanations, practice and examples AI-authored.
- [GB/T 16159-2012 HTML](https://pinyin.info/rules/GBT16159-2012.html) §§6.1.1.1, 6.1.5.2/3/6, 6.1.6, 6.1.7, 6.5.2: separate noun/localizer and numeral/classifier; join 11–99 and digit + 百/千; base 一/不 with teaching exception. [Number examples](https://chinesehsk.edu.vn/huong-dan-cach-doc-so-dem-tieng-trung/) and [WordSwing localizers](https://hsk.wordswing.com/grammar/location-words/) supplemental teaching sources; use own examples and exact syllabus scope. Number source has conflicting 1010 forms; choose unambiguous full 一千零一十, no claim colloquial alternatives invalid. No external PDF relied on as visual source. [Reverse map](HSK1_GRAMMAR_REVERSE.md) exact R1 IDs; historical classification unchanged.
- [JSON](HSK1_SEQUENCE_P07_P08.json) canonical: 17 target models (16 utterances +1 phrase), 13 additional lines, 1 reading-only line, 11 full cardinal examples, 17 written recognition checks, 8 transfer cards, 4 reading cards/12 fact checks, 6 guided grammar checks. No audio or independent learner observation; Pinyin candidate only, Hán Việt not verified. Local IDs not learner IDs.

## 2. P07 — Số lượng và phạm vi

Ôn 0–10, 两、个、本、件、书、学校、学生、是、有、几、很、大、岁. Chia 9 từ thành cụm số (百、千、半、一半), lượng (多、少、多少), phạm vi/thêm ý (都、也). Ôn trước kiến thức mới, không ép học toàn bộ cùng một lượt.

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 6 / 80 | [百](https://zdic.net/hans/百) · bǎi / 1 / 数 | Trăm, đơn vị hàng trăm. Số từ; 一百 = 100, 两百/二百 = 200 trong số lượng. Không dạy họ Bǎi hoặc nghĩa rất nhiều. | 77114 / bai3 |
| 162 / 84 | [千](https://zdic.net/hans/千) · qiān / 1 / 数 | Nghìn, ngàn. Số từ; 一千 = 1000. Hai nghìn có thể 两千/二千; không mở 万 trước cấp/phạm vi của bài. | 16687 / qian1 |
| 7 / 80 | [半](https://zdic.net/hans/半) · bàn / 1（4） / 数、（副） | Nửa, một nửa. Chỉ chức năng số từ HSK1. 半本书 là nửa một quyển (phần nội dung/độ dày trong ngữ cảnh), không phải số quyển nguyên. Còn có dạng số + lượng từ + 半 (ví dụ về sau với giờ); không coi đã dạy hết. Chức năng phó từ cấp phụ 4 ngoài bài. | 16847 / ban4 |
| 255 / 86 | [一半](https://dict.revised.moe.edu.tw/dictView.jsp?ID=148816&la=0&powerMode=0) · yíbàn / 1 / 数 | Một nửa. Trong bài là một phần trong hai phần bằng nhau của tổng đã xác định. PDF ghi yíbàn, CEDICT yi1 ban4; MOE ghi cả thanh gốc yī bàn và biến điệu yí bàn. Ứng viên nối yībàn; không dùng khoảng trắng làm điểm. Có thể dùng xấp xỉ trong ngữ cảnh khác; bài giới hạn đúng một nửa. | 458 / yi1 ban4 |
| 46 / 81 | [多](https://zdic.net/hans/多) · duō / 1（2） / 形、动、代、（数、副） | Nhiều; bao nhiêu, đến mức nào (khi hỏi). Trong bài mô tả số lượng (tính từ) và hỏi mức độ trong 多大 (đại từ theo PDF386). Chức năng động từ cấp 1 chưa có mẫu riêng, cần bổ sung đúng ngữ cảnh sau; không tính đã dạy toàn bộ từ loại. Nghĩa số/phó từ cấp phụ 2 ngoài bài. | 27366 / duo1 |
| 180 / 84 | [少](https://zdic.net/hans/少) · shǎo / 1 / 形、动 | Ít; thiếu. Mô tả lượng ít và mẫu thiếu một quyển khi so với số đã định. Không suy ít là không có; không dạy shào chỉ trẻ. | 34960 / shao3 |
| 47 / 81 | [多少](https://zdic.net/hans/多少) · duōshao / 1 / 代 | Bao nhiêu, mấy. Hỏi số lượng chưa biết; có thể có lượng từ (多少本书) hoặc lược trong nhiều mẫu (多少学生). 几 và 多少 có vùng dùng chồng lấp; không cấm 几 chỉ vì số lớn hơn 10 trong mọi ngữ cảnh. Không dạy nghĩa duōshǎo của dòng27435. | 27436 / duo1 shao5 |
| 41 / 81 | [都](https://zdic.net/hans/都) · dōu / 1 / 副 | Đều, tất cả. 都1 phó từ phạm vi, bao quát nhóm đã xác định trong 我们都是学生. Không suy cả những người ngoài nhóm; không đồng nhất 也, không đọc dū trong nghĩa này. Các nghĩa nhấn mạnh và phạm vi phủ định khác chưa dạy. | 110135 / dou1 |
| 253 / 86 | [也](https://zdic.net/hans/也) · yě / 1 / 副 | Cũng. Nêu điều tương đồng/được thêm vào một thông tin đã biết; đứng trước vị ngữ trong mẫu. Không đồng nghĩa tất cả. Dùng hai vế rõ cùng thích tiếng Trung; không khẳng định mọi câu có 也 cần hai vế viết ra. | 4378 / ye3 |

**Số lượng:** dạng đầy đủ theo hàng nghìn/trăm/chục/đơn vị; 11–19 dùng 十 đầu số, trong 110 dùng 一百一十. Một 零 cho dãy hàng trống nằm giữa; không đọc zero cuối. Không lấy cách nói rút gọn 一百五 làm 105. 二百/两百 đều có thể dùng, 两 trước lượng từ thường dùng khi đếm. Chỉ giới thiệu đến hàng nghìn (không 万); table là ví dụ hữu hạn, không tuyên bố đã kiểm mọi số khi học. 一半 là 1/2 tổng xác định; 半本书 là cụm, không phải câu. 

| ID | Số | Chữ Hán | Pinyin ứng viên | Chú âm 一 |
|---|---:|---|---|---|
| N01 | 100 | 一百 | yībǎi | yìbǎi |
| N02 | 105 | 一百零五 | yībǎi líng wǔ | yìbǎi líng wǔ |
| N03 | 110 | 一百一十 | yībǎi yīshí | yìbǎi yīshí |
| N04 | 120 | 一百二十 | yībǎi èrshí | yìbǎi èrshí |
| N05 | 200 | 二百 | èrbǎi | èrbǎi |
| N06 | 200 | 两百 | liǎngbǎi | liǎngbǎi |
| N07 | 1000 | 一千 | yīqiān | yìqiān |
| N08 | 1005 | 一千零五 | yīqiān líng wǔ | yìqiān líng wǔ |
| N09 | 1010 | 一千零一十 | yīqiān líng yīshí | yìqiān líng yīshí |
| N10 | 1050 | 一千零五十 | yīqiān líng wǔshí | yìqiān líng wǔshí |
| N11 | 2000 | 两千 | liǎngqiān | liǎngqiān |

PinyinTeaching ở bảng chỉ ghi biến điệu 一 có chọn lọc, không phải phiên âm toàn bộ âm thanh. N03/N09/N12 giữ yī ở hàng chục như một mẫu dạy có thể dùng, không coi là duy nhất; xem R2. 半/一半 không gộp vào quy tắc số nguyên. 多少 hỏi số lượng, không khẳng định 几 không thể dùng cho số lớn trong mọi tình huống. 多大 trong D05 là hỏi tuổi theo vai; không tự hỏi tuổi thật. 少一本书 trong D07 chỉ thiếu so với mốc 3 quyển đã định, khác 很少. Chức năng động từ 多 còn pending; 多 số/phó từ và 半 phó từ có nhãn cấp phụ, không dạy như điểm cấp1.

**都 / 也:** 都1 chỉ toàn nhóm trong 我们都是学生, 也 thêm ý tương đồng trong 我喜欢汉语，他也喜欢汉语. Không đánh đồng phạm vi với thêm ý, không tuyệt đối hóa mọi ngữ cảnh phủ định hay thứ tự 都/也 khi kết hợp. R1-386-10/16/20, R1-387-05, R1-388-02 là 5 editorial checkpoints, dạy mẫu hai vế cho 也; chưa nghiệm thu toàn nhóm. 

**Phát âm:** bǎi/qiān/bàn, yíbàn (PDF), duō/shǎo/duōshao, dōu/yě. Tách mục từ yíbàn và ứng viên yībàn; thanh nhẹ shao trong câu hỏi; giữ 一 ở chữ Pinyin chính tả trừ lớp dạy âm. Biến điệu hěn shǎo và yě xǐhuan theo nhịp; không suy từ chữ một đường cao độ. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E01 | 学校有一百个学生。 | Xuéxiào yǒu yībǎi gè xuéshēng. | Trường có một trăm học sinh. |
| E02 | 学校有一千个学生。 | Xuéxiào yǒu yīqiān gè xuéshēng. | Trường có một nghìn học sinh. |
| E03 | 半本书 | Bàn běn shū | Nửa quyển sách. |
| E04 | 一半是我的书。 | Yībàn shì wǒ de shū. | Một nửa là sách của tôi. |
| E05 | 我的书很多。 | Wǒ de shū hěn duō. | Tôi có nhiều sách. |
| E06 | 我的书很少。 | Wǒ de shū hěn shǎo. | Tôi có ít sách. |
| E07 | 你有多少本书？ | Nǐ yǒu duōshao běn shū? | Bạn có bao nhiêu quyển sách? |
| E08 | 我们都是学生。 | Wǒmen dōu shì xuéshēng. | Chúng tôi đều là học sinh. |
| E09 | 我喜欢汉语，他也喜欢汉语。 | Wǒ xǐhuan Hànyǔ, tā yě xǐhuan Hànyǔ. | Tôi thích tiếng Trung, anh ấy cũng thích tiếng Trung. |
| D01 | 我有一百零五本书。 | Wǒ yǒu yībǎi líng wǔ běn shū. | Tôi có 105 quyển sách. |
| D02 | 我有一百二十本书。 | Wǒ yǒu yībǎi èrshí běn shū. | Tôi có 120 quyển sách. |
| D03 | 学校有多少学生？ | Xuéxiào yǒu duōshao xuéshēng? | Trường có bao nhiêu học sinh? |
| D04 | 学校有一千零五个学生。 | Xuéxiào yǒu yīqiān líng wǔ gè xuéshēng. | Trường có 1.005 học sinh. |
| D05 | 你多大？ | Nǐ duō dà? | Bạn bao nhiêu tuổi? |
| D06 | 我八岁。 | Wǒ bā suì. | Em tám tuổi. |
| D07 | 我少一本书。 | Wǒ shǎo yī běn shū. | Tôi thiếu một quyển sách. |
| D08 | 他们都学习汉语。 | Tāmen dōu xuéxí Hànyǔ. | Họ đều học tiếng Trung. |

**Nghe/nói:** E07→D01, D03→D04 chỉ script. Bốn thẻ số lượng 105/120 sách hoặc 1000/1005 học sinh, đổi thông tin, ghi số + đơn vị trước khi mở mẫu. Đừng đoán 105 từ từ khóa 百 nếu chưa nghe phần còn lại. **Đọc:** hai phiếu vai A/B, 6 câu dữ kiện, gồm hai không có thông tin. **Viết:** 7 nhận đọc, 5 chữ viết chung; ôn số theo hàng, nhìn–chép–che–nhớ–so mẫu. Không coi là phần thi viết HSK1.

## 3. P08 — Phương vị cơ bản

Ôn đồ dùng P05, 这/那, 大/小, 是/吗, 学校/老师/学生. Giới thiệu 前/后/边, 里/外, 上/下, 在; membership Sequence không đổi. 

| Project no. / PDF | Từ · Pinyin / cấp / POS | Nghĩa và cách dùng | CEDICT dòng / đọc |
|---|---|---|---|
| 11 / 80 | [边](https://zdic.net/hans/边) · biān / 1 / 名、后缀 | Bên, mép; hậu tố chỉ phía. Mục từ biān chỉ bên/mép; hậu tố —边 trong 前边/后边 có bian nhẹ theo CEDICT109750 và hai mục ghép. Không áp dụng thanh nhẹ bắt buộc cho mọi tổ hợp; 这边/那边 có cách đọc biān trong PDF và đến P09. Nghĩa danh từ mép chỉ nhận biết, chưa có mẫu sản xuất riêng. | 109749 / bian1 |
| 80 / 81 | [后](https://zdic.net/hans/后) · hòu / 1 / 名 | Sau, phía sau. Dùng không gian trong 老师后边; cũng có nghĩa thời gian sau, sẽ học theo ngữ cảnh. Giản thể 后 của 後 ở nghĩa này, không dùng entry hoàng hậu. | 40089 / hou4 |
| 110 / 82 | [里](https://zdic.net/hans/里) · lǐ / 1 / 名 | Trong, phía trong. Nghĩa bên trong 裡/裏 giản thể 里; không chọn đơn vị chiều dài/họ. Trong cụm 学校里 có thể đọc nhẹ li theo ngữ cảnh; giữ lǐ làm âm mục từ. | 99195 / li3 |
| 163 / 84 | [前](https://zdic.net/hans/前) · qián / 1 / 名 | Trước, phía trước. Phương vị đối lập 后; chỉ theo hướng đối tượng hoặc mốc đã xác định. Dạy 前边 trước nghĩa thời gian, không suy từ vị trí trái/phải trên hình. | 14428 / qian2 |
| 175 / 84 | [上](https://zdic.net/hans/上) · shàng / 1 / 名、动 | Trên, phía trên. Chỉ phương vị trong 桌子上; có thể đọc nhẹ shang trong cụm, không khẳng định mọi 上 sau danh từ đều nhẹ. Chức năng động từ sẽ được mở theo tổ hợp phù hợp; chưa coi đã dạy đủ. | 1579 / shang4 |
| 226 / 85 | [下](https://zdic.net/hans/下) · xià / 1 / 名、动、量 | Dưới, phía dưới. Chỉ phương vị trong 桌子下; không nhất thiết chạm sàn. Động từ và lượng từ chỉ lần động tác cần ngữ cảnh sau; không đưa vào điểm luyện phương vị. | 1899 / xia4 |
| 212 / 85 | [外](https://zdic.net/hans/外) · wài / 1 / 名 | Ngoài, phía ngoài. Dùng trường hợp ngoài phạm vi trường học đã xác định, đối lập 里. Không suy nước ngoài hoặc nơi cụ thể khác. | 27112 / wai4 |
| 272 / 86 | [在](https://zdic.net/hans/在) · zài / 1 / 动、介、副 | Ở, tại; chỉ nơi chốn. Dạy động từ vị trí trong 我在学校 và giới từ nơi chốn trước hành động trong 我在学校学习汉语. Cách nói thứ hai không tự khẳng định hành động đang diễn ra ngay lúc nói. Giới từ thời gian và phó từ tiến hành còn để checkpoint sau; không dùng 是 thay 在 khi muốn diễn đạt vị trí trong mẫu này. | 24966 / zai4 |

**Phương vị:** danh từ mốc + phương vị (桌子上/下, 学校里/外, 老师后边, 学生前边). 前/后 cần hướng tham chiếu; không suy trái/phải từ hình. 边 biān là mục từ, 后缀 bian nhẹ trong 前边/后边 theo CEDICT (2 tổ hợp, không thêm official target); các mục riêng 这边/那边 giữ P09. 在 là động từ vị trí ở E17, giới từ nơi chốn ở D11; phó từ tiến hành không dạy hoàn chỉnh ở đây. 上/下 chức năng động/lượng từ còn cần ngữ cảnh về sau. R1-386-04 tập sáu phương vị; 方位短语/存现句/đại từ hỏi địa điểm dành P09 và các checkpoint đúng plan. Chưa hỏi mở 哪里/哪儿 trước P09, dùng 吗 ở lượt này.

**Phát âm:** biān/bian, hòu/qián, lǐ/wài, shàng/xià, zài. lǐ và shàng có thể nhẹ theo cụm, không bắt buộc mọi ngữ cảnh; giữ ứng viên âm gốc. 前边/后边 nối, danh từ với phương vị tách. D12/D13 bù trước zài thanh 4 đọc bú trong câu nói, giữ bù trong chính tả. 

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| E10 | 我在前边。 | Wǒ zài qiánbian. | Tôi ở phía trước. |
| E11 | 学生在老师后边。 | Xuéshēng zài lǎoshī hòubian. | Học sinh ở phía sau giáo viên. |
| E12 | 老师在学校里。 | Lǎoshī zài xuéxiào lǐ. | Giáo viên ở trong trường. |
| E13 | 老师在学生前边。 | Lǎoshī zài xuéshēng qiánbian. | Giáo viên ở phía trước học sinh. |
| E14 | 书在桌子上。 | Shū zài zhuōzi shàng. | Sách ở trên bàn. |
| E15 | 书在桌子下。 | Shū zài zhuōzi xià. | Sách ở dưới bàn. |
| E16 | 老师在学校外。 | Lǎoshī zài xuéxiào wài. | Giáo viên ở ngoài trường. |
| E17 | 我在学校。 | Wǒ zài xuéxiào. | Tôi ở trường. |
| D09 | 书在桌子上吗？ | Shū zài zhuōzi shàng ma? | Sách ở trên bàn phải không? |
| D10 | 老师在学校里吗？ | Lǎoshī zài xuéxiào lǐ ma? | Giáo viên ở trong trường phải không? |
| D11 | 我在学校学习汉语。 | Wǒ zài xuéxiào xuéxí Hànyǔ. | Tôi học tiếng Trung ở trường. |
| D12 | 书不在桌子上。 | Shū bù zài zhuōzi shàng. | Sách không ở trên bàn. |
| D13 | 老师不在学校里。 | Lǎoshī bù zài xuéxiào lǐ. | Giáo viên không ở trong trường. |

**Nghe/nói:** D09→E14, D10→E16 chỉ script; fixed scene bàn T, trường S, sách B, giáo viên G. Cả hai biết mốc, vai hỏi không biết vị trí B/G; hỏi xác nhận, vai đáp có dữ kiện và nói hoặc xác nhận/phủ định. Chỉ phủ định trên không tự chứng minh dưới ngoài tình huống hai lựa chọn đã định; D12/D13 là mẫu phủ định bổ sung. Không suy giáo viên đang dạy từ 在学校里. **Đọc:** 2 phiếu theo vị trí, 6 câu hỏi, gồm 2 thiếu dữ kiện; không coi thuộc từ vị trí là năng lực chỉ đường. **Viết:** 8 chữ nhận đọc, 5 chữ viết chung.

## 4. Chữ Hán

| Buổi | Nhận đọc ID | Chữ / âm | Viết chung ID | Mã nhóm nét | Ghi chú |
|---|---:|---|---:|---|---|
| P07 | 6 | 百 · bǎi | 4 | 132511 | Nét ngang rồi phẩy, phần 白 phía dưới. |
| P07 | 8 | 半 · bàn | 5 | 43112 | Chấm, phẩy, hai ngang, sổ. |
| P07 | 38 | 都 · dōu | — | — | 者 bên trái, 阝 bên phải; nhận đọc. |
| P07 | 41 | 多 · duō | 16 | 354354 | Hai 夕 xếp trên/dưới. |
| P07 | 138 | 千 · qiān | — | — | Phẩy, ngang, sổ; không tính chữ viết mới. |
| P07 | 150 | 少 · shǎo | 60 | 2343 | Sổ, phẩy, chấm, phẩy; phân biệt 小. |
| P07 | 211 | 也 · yě | 87 | 525 | Gập, sổ, gập móc; ba nét. |
| P08 | 12 | 边 · biān / bian (hậu tố) | 7 | 53454 | 力 trước, 辶 sau. |
| P08 | 70 | 后 · hòu | 31 | 331251 | Hai phẩy, ngang, 口. |
| P08 | 100 | 里 · lǐ | — | — | Nhận đọc; chưa thêm chữ viết chung. |
| P08 | 139 | 前 · qián | — | — | Nhận đọc trong 前边. |
| P08 | 149 | 上 · shàng | 61 | 211 | Sổ, ngang ngắn, ngang dài. |
| P08 | 180 | 外 · wài | — | — | 夕 bên trái, 卜 bên phải. |
| P08 | 194 | 下 · xià | 81 | 124 | Ngang, sổ, chấm. |
| P08 | 227 | 在 · zài | 93 | 132121 | Ngang, phẩy, sổ rồi 土. |

10 mã nhóm nét đối chiếu metadata 汉典 từng chữ viết (百132511, 半43112, 多354354, 少2343, 也525, 边53454, 后331251, 上211, 下124, 在132121). 1 ngang, 2 sổ, 3 phẩy, 4 chấm/mác, 5 gập. Đây không phải đường đi nét/asset kiểm thử; không ép viết tất cả 15 chữ trong danh mục nhận đọc. Chữ 一 đã học, không đếm lại. Danh mục viết chung HSK1–2, không gán yêu cầu thi viết riêng.

## 5. Đọc hiểu có dữ kiện

Chỉ hiện vai, ngữ cảnh và chữ Hán trước lượt. Pinyin/nghĩa nếu bật ghi hỗ trợ. null = chưa có dữ kiện, không là 0/false.

| Thẻ | Chữ Hán | Ngữ cảnh |
|---|---|---|
| P07-R-A | 我有一百零五本书。 我喜欢汉语。 | Vai A tự giới thiệu trong tình huống hư cấu. |
| P07-R-B | 学校有一千零五个学生。 他们都学习汉语。 | B nói về một trường giả định; 他们 ở câu sau quy chiếu nhóm học sinh của trường vừa nêu. |
| P08-R-A | 书在桌子上。 老师在学校外。 | Một quyển sách, một bàn, một trường và một giáo viên đã được định danh. |
| P08-R-B | 书在桌子下。 老师在学校里。 | Tình huống hư cấu khác, cùng loại mốc bàn và trường. |

| ID | Thẻ | Câu hỏi | Kỳ vọng sau lượt |
|---|---|---|---|
| RC01 | P07-R-A | A có bao nhiêu quyển sách? | 105 |
| RC02 | P07-R-A | A có thích tiếng Trung không? | Có |
| RC03 | P07-R-A | Có biết loại sách A có không? | Không có dữ kiện |
| RC04 | P07-R-B | Trường có bao nhiêu học sinh? | 1005 |
| RC05 | P07-R-B | Tất cả học sinh của trường có học tiếng Trung không? | Có |
| RC06 | P07-R-B | Có biết số giáo viên không? | Không có dữ kiện |
| RC07 | P08-R-A | Sách ở trên hay dưới bàn? | Trên |
| RC08 | P08-R-A | Giáo viên ở trong hay ngoài trường? | Ngoài |
| RC09 | P08-R-A | Có biết sách thuộc về ai không? | Không có dữ kiện |
| RC10 | P08-R-B | Sách ở trên hay dưới bàn? | Dưới |
| RC11 | P08-R-B | Giáo viên ở trong hay ngoài trường? | Trong |
| RC12 | P08-R-B | Có biết giáo viên đang làm gì không? | Không có dữ kiện |

## 6. Luyện nhận diện và ngữ pháp

| ID | Câu hỏi | A | B | C |
|---|---|---|---|---|
| Q01 | Đơn vị hàng trăm là chữ nào? | 百 | 千 | 十 |
| Q02 | Đơn vị hàng nghìn là chữ nào? | 百 | 千 | 半 |
| Q03 | Chữ nào đọc bàn và biểu thị nửa? | 百 | 多 | 半 |
| Q04 | Chọn từ hai âm tiết biểu thị một nửa tổng đã xác định. | 一半 | 半 | 多少 |
| Q05 | Điền tính từ nghĩa nhiều: 我有很___书。 | 少 | 多 | 半 |
| Q06 | Chọn tính từ nghĩa ít trong 我的书很___。 | 多 | 好 | 少 |
| Q07 | Chọn từ hai âm tiết hỏi số lượng, đọc duōshao. | 多少 | 几 | 什么 |
| Q08 | Muốn nói cả nhóm đều là học sinh, chọn phó từ phạm vi: 我们___是学生。 | 也 | 都 | 很 |
| Q09 | Muốn nói người thứ hai cũng thích tiếng Trung, chọn phó từ thêm ý tương đồng: 他___喜欢汉语。 | 都 | 很 | 也 |
| Q10 | Chọn chữ làm hậu tố trong 前___/后___ chỉ phía trước/sau. | 边 | 里 | 外 |
| Q11 | Chọn chữ chỉ phía sau trong cặp đối lập trước/sau. | 前 | 后 | 上 |
| Q12 | Chọn chữ chỉ bên trong phạm vi trường. | 外 | 后 | 里 |
| Q13 | Chọn chữ chỉ phía trước trong cặp trước/sau. | 前 | 后 | 下 |
| Q14 | Chọn chữ chỉ trên trong mẫu 书在桌子___。 (sách trên bàn) | 下 | 上 | 外 |
| Q15 | Chọn chữ chỉ dưới trong mẫu 书在桌子___。 (sách dưới bàn) | 上 | 前 | 下 |
| Q16 | Chọn chữ chỉ bên ngoài phạm vi trường học. | 外 | 里 | 前 |
| Q17 | Chọn động từ chỉ vị trí ở/tại: 我___学校。 | 是 | 在 | 有 |

**Mở đáp án sau lượt:**

- Q01: A (百). 百 = trăm; 千 = nghìn; 十 = chục.
- Q02: B (千). 千 = nghìn.
- Q03: C (半). 半 đọc bàn, là một nửa.
- Q04: A (一半). 一半 là từ hai âm tiết, trong bài là đúng một nửa tổng; 半 cũng nghĩa nửa nhưng một âm tiết. Không suy số tuyệt đối nếu không biết tổng.
- Q05: B (多). 多 nghĩa nhiều; 很多书 = nhiều sách. 很少书 cũng có thể dùng với nghĩa ít sách, không mang nghĩa được hỏi.
- Q06: C (少). 少 mang nghĩa ít theo yêu cầu; 多 và 好 có thể phù hợp câu khác nhưng không mang nghĩa ít. Không suy số bằng 0.
- Q07: A (多少). 多少 hỏi bao nhiêu; 几 cũng hỏi số lượng nhưng đọc jǐ.
- Q08: B (都). 都 bao quát cả nhóm 我们 trong cảnh xác định; 也 thêm ý cũng, không tự mang nghĩa toàn bộ. Không xem 也是学生 luôn sai.
- Q09: C (也). 也 thêm thông tin tương đồng với vế đầu. 都 và 很 có chức năng khác; câu khác có thể dùng chúng, không phải ý cũng như yêu cầu.
- Q10: A (边). 边 là hậu tố chỉ phía trong hai tổ hợp.
- Q11: B (后). 后 đối lập 前 trong phạm vi không gian.
- Q12: C (里). 里 chỉ trong; 外 chỉ ngoài.
- Q13: A (前). 前 chỉ phía trước; cần mốc hướng.
- Q14: B (上). 上 chỉ trên theo dữ kiện; 下 chỉ dưới.
- Q15: C (下). 下 chỉ dưới; không tự suy chạm sàn.
- Q16: A (外). 外 chỉ ngoài, 里 chỉ trong.
- Q17: B (在). 在 là động từ vị trí trong mẫu này. 是 và 有 có thể đúng với cấu trúc khác nhưng không biểu thị tôi ở trường.

| ID / R1 | Mẫu | Câu hỏi | Giải thích sau lượt |
|---|---|---|---|
| GC01 / R1-386-10 | D01 | Trong 一百零五, 百 và 零 có chức năng gì? | 百 là hàng trăm, 零 giữ hàng chục trống; tổng 105. |
| GC02 / R1-386-16 | E08 | 都 bao quát ai? | Toàn bộ nhóm 我们 trong tình huống này. |
| GC03 / R1-386-20 | E09 | 也 thêm ý gì ở vế thứ hai? | Anh ấy cũng thích tiếng Trung, tương đồng với người nói. |
| GC04 / R1-387-05 | E03 | Trong 半本书, phần số lượng và danh từ trung tâm là gì? | 半本 là cụm số lượng (半 số từ + 本 lượng từ), 书 là danh từ trung tâm; cả 半本书 là cụm danh từ, không phải câu. |
| GC05 / R1-388-02 | E09 | Hai vế của câu ghép có điểm chung nào? | Hai vế 我喜欢汉语 và 他也喜欢汉语 có nội dung sở thích tương đồng; 也 là phó từ trong vế thứ hai, không phải liên từ nối danh từ. |
| GC06 / R1-386-04 | E14 | Từ phương vị nào theo sau 桌子, và chỉ quan hệ với mốc nào? | 上 theo sau 桌子, chỉ vị trí trên bàn. |

## 7. Giao tiếp đổi vai

| Thẻ | Dữ kiện phía tổ chức | Model sau lượt |
|---|---|---|
| P07-X1 | books: 105 | D01 |
| P07-X2 | books: 120 | D02 |
| P07-X3 | students: 1000 | E02 |
| P07-X4 | students: 1005 | D04 |
| P08-X1 | book: above-on, teacher: inside | E14 + E12 |
| P08-X2 | book: above-on, teacher: outside | E14 + E16 |
| P08-X3 | book: below, teacher: inside | E15 + E12 |
| P08-X4 | book: below, teacher: outside | E15 + E16 |

Chỉ người đáp thấy fact, người hỏi biết mốc/đối tượng cần hỏi. Không lộ đáp án qua hình, màu, thứ tự. Người tổ chức ghi lời thực tế/ý nghe được/suy ra/chưa rõ; cho hỏi lại, chấp nhận câu khác đúng ý. Nếu đã xem mẫu ghi guided. Không coi thẻ là đề thi hoặc nghiệm thu nghe/nói. T02.1–3/T03.1–4 được hỗ trợ giới hạn, không nâng 59P/0S/0G.

## 8. Kiểm thử và checkpoint

Exact #886/#887 (P05/P06 R1) 4/4 completed/success, 286/67 steps each, shared coverage-chain/CT16/PWA normal/update/sealed readback. Exact parent `d467649d6c6e4ba6141b9a6f19d7189fe92c960abf39efbc724e8c8f253cd393`: [#888](https://github.com/phavathag/phanvanthang/actions/runs/47990057875)/[#889](https://github.com/phavathag/phanvanthang/actions/runs/47990063694) test jobs 147219876302/147219895021 completed/success 286 steps, browser jobs 147219876207/147219894624 in_progress at observation. No full PASS for parent yet. No downloaded log/artifact or local full browser. New CI pending.

Actual local 3 hashes, 17 PDF coordinates and viewed row montage, 15 recognition/10 writing locators, grammar/task/ability text, CEDICT 17 rows and 2 composed entries. Selected Chinese dictionary/GB/T and public teaching sources; 10 stroke metadata verified, not assets. Actual V8 on 108 earlier anchors: 17 target rows, 15/10 character rows, 31 token lines, 11 full numerals checked by bounded canonical digit/unit parser and arithmetic, 17 keys, 8 fact/model cards, 4 reading/12 checks (4 unknown), 6 grammar IDs, prerequisite/pin/gates and exact roundtrip; 25/25 negative controls rejected. No new CI checker/runtime; semantic review still pending, no claim independent review. No new blind packet; independent replies not supplied. 

R1 next step (historical): bounded review completed author-side in R2 below. 125/300 initial content (35 Foundation +90 draft), 18/41 introduction slots, not completion. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, prior pins, 59P/0S/0G partial, 0 accepted audio and all independent/rights/learner/IME/device/owner gates open. No import/approve/score/merge/deploy/migrate; 0đ.

## 9. R2 — rà soát số lượng và phương vị

**Same-author AI / NOT INDEPENDENT / NOT IMPORTED / NO SCORE.** [R1 JSON fixed](https://github.com/phavathag/phanvanthang/blob/fb0e560334766a17d2ac1a91b4dc8438e3d19409fb4b187f8c532c803a96e473/docs/HSK1_SEQUENCE_P07_P08.json), blob `47bb863140e4cb81744dab15acea21508f685676a3bd641872bc73fa5ca3c9ed`. Lượt này mở lại actual 3 Project files: SHA-256 đều khớp pin; PDF80–86 coordinate text đúng 17/17 rows, PDF356–357 15 recognition, PDF377 10 shared writing, PDF386–388 render/view all 3 grammar pages, PDF5 tasks I–III và ability level1. CEDICT 17 exact rows, suffix109750, compounds14600/40239 and contrast lines27435/110136/110981. Không render lại 17 vocab crop lượt này; R1 đã xem. Không công bố raw private sources. No public-revision precedence claim.

### 9.1. Từ vựng, âm và chữ

- Đọc [GB/T 16159-2012](https://pinyin.info/rules/GBT16159-2012.html) §§5.1–2, 6.1.5.2/3/6, 6.1.6/7, 6.1.9.1, 6.5.2: nối đơn vị số, giữ thanh gốc 一/不 và cho phép ghi biến điệu trong giảng dạy. [Thông báo Bộ Giáo dục](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/201207/t20120717_139437.html) xác định bản 2012 thay 1996. [Giáo trình ngữ âm 甘肃交通职业技术学院](https://www.gsjtxy.edu.cn/jcjxb/content/169/t2024210-169-17094.html) phân biệt 一 ở cuối số và khả năng biến điệu ở hàng chục trong số phức; không gán một cách đọc duy nhất. [MOE 國語辭典簡編本 一半](https://dict.concised.moe.edu.tw/dictView.jsp?ID=39970&la=0&powerMode=0) ghi cả yī bàn/yí bàn; giữ yībàn ứng viên chính tả nối, yíbàn lớp dạy âm, không chấm khoảng trắng. 多少 PDF duōshao vs [汉典](https://zdic.net/hans/多少) header duō shǎo; giữ entry CEDICT question sense. [都](https://zdic.net/hans/都)/[也](https://zdic.net/hans/也)/[在](https://zdic.net/hans/在) xác minh phạm vi, thêm ý và vị trí/tiến hành khác nhau. [方位词研究](https://www.dzllzg.com/wszj/202308/t20230809_12527509.html) chỉ bổ trợ phân biệt từ đơn/ghép, không thay phân loại đề cương.
- 10 mã nhóm nét kiểm lại 汉典 simplified exact: [百](https://zdic.net/hans/百) 132511, [半](https://zdic.net/hans/半) 43112, [多](https://zdic.net/hans/多) 354354, [少](https://zdic.net/hans/少) 2343, [也](https://zdic.net/hans/也) 525, [边](https://zdic.net/hans/边) 53454, [后](https://zdic.net/hans/后) 331251, [上](https://zdic.net/hans/上) 211, [下](https://zdic.net/hans/下) 124, [在](https://zdic.net/hans/在) 132121. Không kiểm stroke animation hoặc IME. Direct 汉典 前边/后边 không truy cập được; actual CEDICT hai entry và hậu tố đã đọc. Không mở lại mọi 17 public dictionary pages, giữ link R1; all 17 local CEDICT reread. Không suy biān → bian mọi tổ hợp (P09 这边/那边 giữ PDF). Localizer 上/里 có biến thể nhẹ, GB/T có ví dụ, không buộc mọi câu phải nhẹ. 多 động từ, 上/下 chức năng khác, 在 thời gian/tiến hành còn pending; không tự đóng các gate từ loại.
- 7 usage clarifications, 17 contextual/speech/translation notes (including 8 selective pinyinTeaching changes for 一/不), 6 question/feedback clarifications. 17 word/31 old lines/17 questions have per-ID review records. All 31 original Hanzi/token/orthography and 17 options/keys stable. E05/E06 translation more natural; Q05 now blank, not answer visible in stem. 2 grammar explanations clarified. Orthography candidates not certification, no full speech transcription or actual audio. PinyinTeaching selected changes:

| ID | Chính tả ứng viên | Lớp chú âm |
|---|---|---|
| E01 | Xuéxiào yǒu yībǎi gè xuéshēng. | Xuéxiào yǒu yìbǎi gè xuéshēng. |
| E02 | Xuéxiào yǒu yīqiān gè xuéshēng. | Xuéxiào yǒu yìqiān gè xuéshēng. |
| D01 | Wǒ yǒu yībǎi líng wǔ běn shū. | Wǒ yǒu yìbǎi líng wǔ běn shū. |
| D02 | Wǒ yǒu yībǎi èrshí běn shū. | Wǒ yǒu yìbǎi èrshí běn shū. |
| D04 | Xuéxiào yǒu yīqiān líng wǔ gè xuéshēng. | Xuéxiào yǒu yìqiān líng wǔ gè xuéshēng. |
| D07 | Wǒ shǎo yī běn shū. | Wǒ shǎo yì běn shū. |
| D12 | Shū bù zài zhuōzi shàng. | Shū bú zài zhuōzi shàng. |
| D13 | Lǎoshī bù zài xuéxiào lǐ. | Lǎoshī bú zài xuéxiào lǐ. |

### 9.2. Số và một nửa

11 number examples giữ nguyên value/hanzi/2 Pinyin layers, add 6 edge forms. N03/N09/N12 retain teaching yī in tens, acknowledge possible sandhi. Numeral composition canonical full form: one 零 for internal skipped positions, no final zero; 一百五 can be a shortened form for 150, not model 105. Bounded range 1–9999; 二/两 before 百/千 alternatives where appropriate, no new 万. No claim about every contextual pronunciation. New examples:

| ID | Số | Chữ Hán | Chính tả ứng viên | Chú âm 一 |
|---|---:|---|---|---|
| N12 | 111 | 一百一十一 | yībǎi yīshíyī | yìbǎi yīshíyī |
| N13 | 1001 | 一千零一 | yīqiān líng yī | yìqiān líng yī |
| N14 | 1100 | 一千一百 | yīqiān yībǎi | yìqiān yìbǎi |
| N15 | 2001 | 两千零一 | liǎngqiān líng yī | liǎngqiān líng yī |
| N16 | 9999 | 九千九百九十九 | jiǔqiān jiǔbǎi jiǔshíjiǔ | jiǔqiān jiǔbǎi jiǔshíjiǔ |
| N17 | 2000 | 二千 | èrqiān | èrqiān |

4 guided half tasks reuse E04 一半是我的书。 and given total of fictional books. Public only total (or absence), Chinese line and question. Do not show translation/fact/expected before attempt. In this exact half scenario, not approx. Unknown total ≠ 0. Not mathematical test of language proficiency.

| ID | Tổng quyển (cho trước) | Số sách người nói có (sau lượt) |
|---|---:|---|
| P07-H1 | 6 | 3 |
| P07-H2 | 10 | 5 |
| P07-H3 | 20 | 10 |
| P07-H4 | Không cho | Không có dữ kiện |

### 9.3. Đọc và vị trí

R1 contextVi của 3 reading cards đã lộ thiếu dữ kiện (loại sách, chủ sách, hoạt động giáo viên). R2 removes cues from 3 cards and neutralizes B referent wording; keep 4 cards/12 checks (4 unknown), exact facts/keys. Only display card-level contextVi, never line context/speech notes before attempt. No implementation of renderer or learner observations. Two extra model lines and new scene with fixed G reference and common direction M; no position in public scene. Keep 8 original role cards, add 2:

| ID | Mẫu | Pinyin ứng viên | Nghĩa |
|---|---|---|---|
| D14 | 学生在老师前边吗？ | Xuéshēng zài lǎoshī qiánbian ma? | Học sinh ở phía trước giáo viên phải không? |
| D15 | 学生在老师前边。 | Xuéshēng zài lǎoshī qiánbian. | Học sinh ở phía trước giáo viên. |

| Thẻ | Dữ kiện riêng | Hỏi | Model sau lượt |
|---|---|---|---|
| P08-X5 | S ở trước G | D14 | D15 |
| P08-X6 | S ở sau G | D14 | E11 |

Cùng mốc hướng nhìn, không suy vị trí trái/phải màn hình. Đổi vai không đổi hướng chung. Khi đổi mốc G/S phải đổi quan hệ (E11/E13) trong cảnh hai người cùng hướng. Không suy vị trí cụ thể chỉ từ phủ định nếu ngoài lựa chọn đã thống nhất. Không tăng 59P/0S/0G, không coi là dạy chỉ đường hoặc hỏi mở P09.

### 9.4. Kiểm thử và checkpoint

Exact P05/P06 R2 `d467649d6c6e4ba6141b9a6f19d7189fe92c960abf39efbc724e8c8f253cd393`: [#888](https://github.com/phavathag/phanvanthang/actions/runs/47990057875)/[#889](https://github.com/phavathag/phanvanthang/actions/runs/47990063694) 4/4 jobs completed/success. Exact P07/P08 R1 `fb0e560334766a17d2ac1a91b4dc8438e3d19409fb4b187f8c532c803a96e473`: [#890](https://github.com/phavathag/phanvanthang/actions/runs/47990866068)/[#891](https://github.com/phavathag/phanvanthang/actions/runs/47990873131) 4/4 jobs completed/success: test 147222522316/147222543385 (286 steps each), browser 147222522010/147222543562 (67 steps each); all success. Shared coverage chain, CT16 ZIP, PWA normal/update/sealed readback PASS, metadata/step summaries only; no downloaded logs/artifacts or local full browser. New R2 exact CI pending.

Actual V8 on 108 earlier anchors: 17/15/10 rows, 33 token lines (31 stable+2), 17 numeric examples (canonical digit tokens and arithmetic), 4 half cases (including null), 17 stable answer keys, 10 role cards/2 shared scenes, 4 reading cards/12 checks with neutral context and 6 grammar checks; 27/27 negative controls rejected, exact JSON round trip. Bounded structural verification only, not independent semantics. No new checker/CI step/runtime, no new blind packet or actual learner/audio evidence; independent replies not supplied. 125/300 initial content, 18/41 slots, not approval. Next P09/P10 bounded draft (9+7), source/prerequisite review, P08 fixed scene policy. Keep Dev.20.97, MASTER BLUEPRINT V1.0 FINAL, Dev.20.19 candidate, 59P/0S/0G and all independent/rights/audio/learner/IME/device/owner gates. No import/approve/score/migrate/merge/deploy; 0đ.
