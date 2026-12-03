# Lô HSK 1 thử nghiệm 01 — danh tính và trường học

**DRAFT / NOT IMPORTED / NOT APPROVED — chỉ để phản biện nội dung.** 2026-12-03. Đây là bản biên soạn mới, không phải trích nguyên văn giáo trình riêng, không phải danh mục HSK chính thức hay bài đã phát hành. Không đặt vào content/ hoặc import từ runtime; không tạo tiến độ/FSRS/backup mới. ID dưới đây chỉ là ID dự kiến trong tài liệu, chưa cấp cho runtime. Mục 学生 và các câu dùng mục này phải được xác minh trước khi chuyển trạng thái.

## 1. Nguồn và cách đọc chứng cứ

- Catalog baseline: `content/foundation.json` tại `37bb86d4a425a2ed4d9890488ffda44acb62b149f2513820a145ae9bc1559f5d`, Git blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`. 36 mục Foundation hiện có; 12 mục mới không trùng Hanzi hoặc ID hiện hành. Bài dùng lại đại từ, cách gọi gia đình và giới thiệu tên đã học ở Foundation; không tạo thẻ mới cho các từ cũ.
- Nguồn tham khảo riêng hsk3_all.json: đọc lại dòng 1–303 trong milestone này; mỗi dòng từ mục id+3. Chỉ đối chiếu ID/level/Pinyin, không sao chép định nghĩa, không phân phối dữ liệu riêng. Đây chưa phải bằng chứng từ đề cương.
- CC-CEDICT, bản private cedict_1_0_ts_utf-8_mdbg.txt, mục từ tra trực tiếp ở dòng ghi kèm; header xác nhận CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), nguồn MDBG (https://www.mdbg.net/chinese/dictionary?page=cc-cedict), tra 03/12/2026. Dùng mục từ làm căn cứ đọc/nghĩa, tự viết giải thích, ví dụ và câu hỏi tiếng Việt; không trích phần định nghĩa tiếng Anh. Rà soát quyền/licensing trước khi đưa vào catalog; không khẳng định đã duyệt quyền.
- 学生: nguồn dự án ID 248 ghi xuéshēng, dòng CC-CEDICT 31837 ghi xue2 sheng5. Không suy luận nguồn nào sai. Giữ tạm xuéshēng trong draft, ghi trạng thái cần xác minh nguồn đọc chính thức hoặc biến thể phù hợp. Các ví dụ chứa 学生 và bài nghe/nói liên quan chưa được phát hành. 不是 ghi bù ở mục từ, bú shì trong câu theo biến điệu; cần phản biện quy ước Pinyin toàn bài.
- Chưa đối chiếu phiên bản đề cương chính thức 新版HSK考试大纲1219.pdf trong milestone này, chưa review độc lập, chưa xác minh audio, quyền dùng nguồn, phạm vi HSK. Dùng nhãn draft, không source-checked cho toàn bài.

## 2. Phương pháp

Mỗi phiên 6 từ mới, ôn từ đến hạn trước, xem/nghe (chỉ TTS local nếu khả dụng), tự nhớ nghĩa/Pinyin trước khi hiện đáp án, luyện ghép câu, tự kiểm. Nếu ôn chưa xong, lùi phiên mới. Các câu ví dụ có thể dùng từ khác trong chính phiên hoặc từ đã học; hiển thị từ mới cả phiên trước khi ghép câu. Không yêu cầu dữ liệu cá nhân thật. Tách luyện đọc và nói; không tính trắc nghiệm nghĩa là điểm nói. Không đặt thời lượng bắt buộc hoặc điểm đỗ.

## 3. Danh tính: giới thiệu và hỏi đáp — hsk1-draft-01

Mục tiêu: Nói mình là ai, hỏi người khác có phải học sinh/giáo viên không, phân biệt 是 và 不是.

| ID dự kiến | Hanzi · Pinyin | Nghĩa và cách dùng | Ví dụ gốc | Căn cứ (ID tham khảo / dòng CC-CEDICT) |
|---|---|---|---|---|
| hsk1-draft-01-shi | 是 · shì | là (xác định danh tính). Nối chủ thể với danh từ chỉ người hoặc vai trò trong mẫu đang học. | 我是老师。 Wǒ shì lǎoshī. — Tôi là giáo viên. | 188 / 53521 |
| hsk1-draft-01-bu | 不 · bù | không (phủ định). Thanh 4 ở dạng từ điển; trước 是 thanh 4, trong cụm 不是 đọc bú shì. | 我不是老师。 Wǒ bú shì lǎoshī. — Tôi không phải giáo viên. | 13 / 2130 |
| hsk1-draft-01-ma | 吗 · ma | trợ từ hỏi có/không. Đặt cuối câu hỏi có/không trong mẫu danh tính; thanh nhẹ. | 你是学生吗？ Nǐ shì xuéshēng ma? — Bạn có phải là học sinh không? | 115 / 23039 |
| hsk1-draft-01-shenme | 什么 · shénme | gì; cái gì. Dùng tại vị trí thông tin cần hỏi; không thêm 吗 chỉ để đánh dấu câu hỏi có từ để hỏi. | 他叫什么？ Tā jiào shénme? — Anh ấy tên gì? | 182 / 6044 |
| hsk1-draft-01-laoshi | 老师 · lǎoshī | thầy/cô; giáo viên. Danh từ hoặc cách xưng hô với giáo viên; không chỉ riêng nam hay nữ. | 她是老师。 Tā shì lǎoshī. — Cô ấy là giáo viên. | 107 / 88864 |
| hsk1-draft-01-xuesheng | 学生 · xuéshēng | học sinh; người học. Tạm giữ cách ghi của nguồn dự án; CC-CEDICT mục tra được ghi xue2 sheng5. Cần xác minh cách ghi chuẩn/biến thể trước khi phát hành; không tạo câu hỏi thanh điệu. | 他是学生。 Tā shì xuéshēng. — Anh ấy là học sinh. | 248 / 31837 |

### Câu hỏi nhận biết và đọc (draft, không chấm nói)
1. `hsk1-draft-01-q-shi` — Chọn từ điền vào 我___老师。
   - A. 吗 · B. 是 · C. 什么
   - Đáp án dự kiến: B. 是 nối 我 với 老师.
2. `hsk1-draft-01-q-bu` — Trong 我___是老师。, từ nào phủ định 是?
   - A. 什么 · B. 吗 · C. 不
   - Đáp án dự kiến: C. 不 đặt trước 是 để phủ định.
3. `hsk1-draft-01-q-ma` — Để hỏi có/không trong 你是老师___？, dùng từ nào?
   - A. 吗 · B. 是 · C. 不
   - Đáp án dự kiến: A. 吗 đặt cuối câu trần thuật để tạo câu hỏi có/không.
4. `hsk1-draft-01-q-shenme` — Từ nào dùng để hỏi 'gì'?
   - A. 学生 · B. 老师 · C. 什么
   - Đáp án dự kiến: C. 什么 hỏi về thông tin chưa biết.
5. `hsk1-draft-01-q-laoshi` — Từ nào chỉ giáo viên?
   - A. 学生 · B. 老师 · C. 朋友
   - Đáp án dự kiến: B. 老师 chỉ người dạy học.
6. `hsk1-draft-01-q-xuesheng` — Từ nào chỉ người đang học ở trường?
   - A. 学生 · B. 家人 · C. 老师
   - Đáp án dự kiến: A. 学生 chỉ người học, không phải người dạy.

### Tự luyện nói — không có đáp án duy nhất
Tình huống giả định: gặp người học mới. Hỏi họ có phải học sinh hay không và tự trả lời bằng danh tính tưởng tượng, sau đó hỏi tên. Tự kiểm: sử dụng 是/不是 đúng mục đích, 吗 ở câu hỏi có/không, trả lời phù hợp. Không ép dùng thông tin cá nhân. Chờ thống nhất cách đọc 学生 trước audio/nói.


## 4. Trường học: đồ vật và hoạt động — hsk1-draft-02

Mục tiêu: Phân biệt vật ở gần/xa trong ngữ cảnh đơn giản; nói về học tiếng Trung và nhận biết trường, sách.

| ID dự kiến | Hanzi · Pinyin | Nghĩa và cách dùng | Ví dụ gốc | Căn cứ (ID tham khảo / dòng CC-CEDICT) |
|---|---|---|---|---|
| hsk1-draft-02-xuexiao | 学校 · xuéxiào | trường học. Chỉ nơi/tổ chức dạy học; không đồng nhất với người học. | 这是学校。 Zhè shì xuéxiào. — Đây là trường học. | 250 / 31820 |
| hsk1-draft-02-xuexi | 学习 · xuéxí | học; học tập. Động từ; có thể đi với nội dung học, như 汉语. | 我学习汉语。 Wǒ xuéxí Hànyǔ. — Tôi học tiếng Trung. | 249 / 31850 |
| hsk1-draft-02-hanyu | 汉语 · Hànyǔ | tiếng Hán; tiếng Trung. Tên ngôn ngữ; trong bài dùng để nói nội dung học. | 妈妈学习汉语。 Māma xuéxí Hànyǔ. — Mẹ học tiếng Trung. | 69 / 68148 |
| hsk1-draft-02-shu | 书 · shū | sách. Trong bài học nghĩa danh từ; chưa học các nghĩa khác. | 这是书。 Zhè shì shū. — Đây là sách. | 190 / 54575 |
| hsk1-draft-02-zhe | 这 · zhè | đây; này. Chỉ sự vật gần người nói theo tình huống; ở đây dùng độc lập trước 是. | 这是什么？ Zhè shì shénme? — Đây là gì? | 279 / 107959 |
| hsk1-draft-02-na | 那 · nà | đó; kia. Chỉ sự vật ở xa hơn trong tình huống; phân biệt 哪 (hỏi), chưa dạy các nghĩa khác. | 那不是书。 Nà bú shì shū. — Kia không phải là sách. | 136 / 109854 |

### Câu hỏi nhận biết và đọc (draft, không chấm nói)
1. `hsk1-draft-02-q-xuexiao` — Từ nào chỉ trường học?
   - A. 汉语 · B. 书 · C. 学校
   - Đáp án dự kiến: C. 学校 chỉ trường học.
2. `hsk1-draft-02-q-xuexi` — Trong 我___汉语。, từ nào chỉ hoạt động học?
   - A. 学习 · B. 学校 · C. 书
   - Đáp án dự kiến: A. 学习 là động từ chỉ hoạt động học.
3. `hsk1-draft-02-q-hanyu` — Từ nào gọi tên ngôn ngữ tiếng Trung?
   - A. 学校 · B. 汉语 · C. 书
   - Đáp án dự kiến: B. 汉语 chỉ ngôn ngữ tiếng Hán.
4. `hsk1-draft-02-q-shu` — Từ nào chỉ sách?
   - A. 学生 · B. 书 · C. 学校
   - Đáp án dự kiến: B. 书 trong bài chỉ sách.
5. `hsk1-draft-02-q-zhe` — Trong tình huống chỉ vật đang cầm gần mình, chọn đại từ chỉ 'đây'.
   - A. 这 · B. 那 · C. 吗
   - Đáp án dự kiến: A. 这 chỉ đối tượng gần người nói trong ngữ cảnh này.
6. `hsk1-draft-02-q-na` — Trong tình huống chỉ vật ở xa, chọn đại từ chỉ 'kia'.
   - A. 这 · B. 什么 · C. 那
   - Đáp án dự kiến: C. 那 chỉ đối tượng xa hơn trong ngữ cảnh này.

### Tự luyện nói — không có đáp án duy nhất
Tình huống giả định: chỉ hai đồ vật hoặc hình minh họa ở gần và xa. Hỏi đó là gì, trả lời theo vật thật hoặc tưởng tượng, nói một câu mình học tiếng Trung. Tự kiểm: 这/那 theo ngữ cảnh, dùng 是 hoặc 不是 thích hợp, 学习 đi với nội dung học. Không đối chiếu nguyên văn câu mẫu.

## 5. Gate trước khi cân nhắc nhập catalog

Đã kiểm cấu trúc draft bằng JS trong phiên biên soạn: 2 phiên x 6 mục, 12 câu MCQ mỗi mục một câu, 3 lựa chọn khác nhau, 2/2/2 vị trí khóa mỗi phiên, 26 ID dự kiến unique và không trùng ID catalog, 12 Hanzi mới không trùng 36 mục hiện tại, mỗi ví dụ có mục từ nguyên vẹn. Chỉ kiểm hình thức, chưa kiểm tính tự nhiên/duy nhất bằng người độc lập; không phải chạy test runtime.

- [ ] Đối chiếu exact edition/page/entry của đề cương chính thức và nguồn ngữ pháp/đọc đáng tin; giải quyết 学生.
- [ ] Phản biện độc lập từng ID, từng ví dụ, từng đáp án; kiểm từ hỗ trợ chưa học, cách đọc, nghĩa, collocation, uniqueness và mục tiêu.
- [ ] Xác minh quyền phân phối và attribution; ghi provenance, kiểm source-checked từng mục khi đủ chứng cứ.
- [ ] Chốt schema/ID trong Learning Engine khi owner cho phép và QA Foundation/device đủ; kiểm regression, export/backup/FSRS. Không sửa ID đã phát hành.
- [ ] Chỉ merge/deploy khi owner duyệt; không thay candidate Dev.20.19 ở milestone draft.
