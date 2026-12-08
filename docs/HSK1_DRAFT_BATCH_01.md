# Lô HSK 1 thử nghiệm 01 — danh tính và trường học

**DRAFT / NOT IMPORTED / NOT APPROVED — chỉ để phản biện nội dung.** 2026-12-03. Đây là bản biên soạn mới, không phải trích nguyên văn giáo trình riêng, không phải danh mục HSK chính thức hay bài đã phát hành. Không đặt vào content/ hoặc import từ runtime; không tạo tiến độ/FSRS/backup mới. ID dưới đây chỉ là ID dự kiến trong tài liệu, chưa cấp cho runtime. Đã đối chiếu 12 mục với đề cương chính thức bản 2025-11/2026-07, giữ 学生 xuéshēng theo mục 248; vẫn DRAFT vì ngữ nghĩa, Pinyin toàn câu, phản biện độc lập, rights và gate thiết bị chưa hoàn tất.

## 1. Nguồn và cách đọc chứng cứ

- Catalog baseline: `content/foundation.json` tại `37bb86d4a425a2ed4d9890488ffda44acb62b149f2513820a145ae9bc1559f5d`, Git blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`. 36 mục Foundation hiện có; 12 mục mới không trùng Hanzi hoặc ID hiện hành. Bài dùng lại đại từ, cách gọi gia đình và giới thiệu tên đã học ở Foundation; không tạo thẻ mới cho các từ cũ.
- Nguồn tham khảo riêng hsk3_all.json: đọc lại dòng 1–303 trong milestone này; mỗi dòng từ mục id+3. Chỉ đối chiếu ID/level/Pinyin, không sao chép định nghĩa, không phân phối dữ liệu riêng. Đây chưa phải bằng chứng từ đề cương.
- CC-CEDICT, bản private cedict_1_0_ts_utf-8_mdbg.txt, mục từ tra trực tiếp ở dòng ghi kèm; header xác nhận CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), nguồn MDBG (https://www.mdbg.net/chinese/dictionary?page=cc-cedict), tra 03/12/2026. Dùng mục từ làm căn cứ đọc/nghĩa, tự viết giải thích, ví dụ và câu hỏi tiếng Việt; không trích phần định nghĩa tiếng Anh. Rà soát quyền/licensing trước khi đưa vào catalog; không khẳng định đã duyệt quyền.
- 学生: đề cương HSK cấp 1, trang in 83/PDF 86, mục 248 ghi xuéshēng (名), giống nguồn dự án ID 248; CC-CEDICT dòng 31837 ghi xue2 sheng5. Chọn xuéshēng làm cách ghi mục từ và ví dụ trong lô theo đúng phiên bản đề cương. Không suy luận cách ghi CC-CEDICT sai, không tự tuyên bố hai cách là biến thể chính thức của kỳ thi, không tạo câu hỏi chấm thanh điệu. Audio/nói thật chưa xác minh. 不是 ghi bù ở mục từ, bú shì trong câu theo biến điệu; cần phản biện quy ước Pinyin toàn bài.
- Đề cương chính thức (tệp dự án): 新版HSK考试大纲1219.pdf — HSK 考试大纲, 中外语言交流合作中心, 2025-11 发布 / 2026-07 实施 (406 trang PDF; trang in + 3 = số trang PDF), đọc 2026-12-03. Đã đọc bìa, mục lục, mục từ trang in 77–83 (PDF 80–86), nhiệm vụ cấp 1 trang 2–5 (PDF 5–8) và ngữ pháp trang 383–385 (PDF 386–388). Dùng trích xuất văn bản theo trang; ảnh render không khả dụng, container ClientError. Không chép hàng loạt bảng từ vựng chính thức. Đối chiếu mục từ/Pinyin và khung mục tiêu, không khẳng định đề thi hoặc rubric chính thức. Chưa review độc lập, chưa xác minh audio, quyền dùng nguồn. Dùng nhãn draft, không source-checked cho toàn bài.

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
| hsk1-draft-01-xuesheng | 学生 · xuéshēng | học sinh; người học. Ghi xuéshēng theo đề cương cấp 1, mục 248 trang in 83; CC-CEDICT ghi xue2 sheng5. Giữ ghi chú khác biệt nguồn; không tạo câu hỏi thanh điệu. | 他是学生。 Tā shì xuéshēng. — Anh ấy là học sinh. | 248 / 31837 |

### Câu hỏi nhận biết và đọc (draft, không chấm nói)
1. `hsk1-draft-01-q-shi` — Trong 我___老师。, chọn động từ mang nghĩa “là” để giới thiệu danh tính.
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
6. `hsk1-draft-01-q-xuesheng` — Trong cặp vai trò người dạy và người học, từ nào chỉ người học?
   - A. 学生 · B. 家人 · C. 老师
   - Đáp án dự kiến: A. 学生 chỉ người học, không phải người dạy.

### Tự luyện nói — không có đáp án duy nhất
Tình huống giả định: gặp người học mới. Hỏi họ có phải học sinh hay không và tự trả lời bằng danh tính tưởng tượng, sau đó hỏi tên. Tự kiểm: sử dụng 是/不是 đúng mục đích, 吗 ở câu hỏi có/không, trả lời phù hợp. Không ép dùng thông tin cá nhân. Dùng cách ghi xuéshēng theo đề cương; chưa có kiểm chứng audio/nói thật.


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

## 5. Bằng chứng đối chiếu theo phiên bản đề cương

Bảng dưới chỉ ghi 12 mục đang biên soạn. Số mục chính thức và reference ID private là hai trường độc lập, dù trùng số ở 12 mục này. Không dùng ID private làm ID chính thức.

| ID dự kiến | Trang in / PDF | Mục từ chính thức | Pinyin | Loại từ cấp 1 |
|---|---|---|---|---|
| hsk1-draft-01-shi | 81 / 84 | 188 是 | shì | động từ |
| hsk1-draft-01-bu | 77 / 80 | 13 不 | bù | phó từ |
| hsk1-draft-01-ma | 79 / 82 | 115 吗 | ma | trợ từ |
| hsk1-draft-01-shenme | 81 / 84 | 182 什么 | shénme | đại từ |
| hsk1-draft-01-laoshi | 79 / 82 | 107 老师 | lǎoshī | danh từ |
| hsk1-draft-01-xuesheng | 83 / 86 | 248 学生 | xuéshēng | danh từ |
| hsk1-draft-02-xuexiao | 83 / 86 | 250 学校 | xuéxiào | danh từ |
| hsk1-draft-02-xuexi | 83 / 86 | 249 学习 | xuéxí | động từ |
| hsk1-draft-02-hanyu | 78 / 81 | 69 汉语 | Hànyǔ | danh từ |
| hsk1-draft-02-shu | 81 / 84 | 190 书 | shū | danh từ |
| hsk1-draft-02-zhe | 83 / 86 | 279 这 | zhè | đại từ |
| hsk1-draft-02-na | 80 / 83 | 136 那 | nà | đại từ (liên từ ở cấp 2, không dạy tại đây) |

Khung nhiệm vụ và ngữ pháp (diễn giải gốc bằng tiếng Việt, chỉ chọn phần liên quan):
- Phiên 01: trang in 2, nhiệm vụ I hỏi đáp thông tin cá nhân (tên, danh tính); trang 3 nhiệm vụ VI giao tiếp thường ngày/giới thiệu. Trang 383: 不, 吗, 什么, đại từ nhân xưng; trang 384: câu hỏi có/không, câu hỏi có từ để hỏi và câu 是 chỉ đồng nhất/phân loại. Đây là căn cứ cho mục tiêu giới thiệu, hỏi danh tính và phủ định. Không khẳng định hoàn thành mọi nhiệm vụ trong đề cương.
- Phiên 02: trang in 2 nhiệm vụ III hỏi đáp đồ vật; trang 3 nhiệm vụ V hỏi đáp môi trường/địa điểm; trang 4–5 nhiệm vụ XII giới thiệu học tập, XIII thông tin trường học. Trang 383: đại từ chỉ định 这/那; trang 384: cấu trúc động–tân và câu 是. Đây là căn cứ chọn chủ đề, không dùng để chứng nhận năng lực thi.
- Kiểm từ hỗ trợ: Các ví dụ được rà bằng đọc từng câu, dùng mục từ của hai phiên và Foundation hiện có; không lấy số chữ Hán làm chỉ tiêu chính thức. 哪 chỉ xuất hiện ở ghi chú phân biệt, có ở mục 131, trang in 80/PDF 83, nhưng chưa phải mục học hoặc câu chấm của lô. Không yêu cầu biết lượng từ hoặc 的 để trả lời 12 câu.
- Chỉnh hai stem q-shi và q-xuesheng để khóa mang tính chức năng/đối lập vai trò; giữ lựa chọn, khóa và ID dự kiến. Đây là rà cùng phiên AI, chưa phải phản biện độc lập. Có thể đổi thứ tự lựa chọn khi nhập runtime nếu đã có QA; không đổi ID đã phát hành.

## 6. Gate trước khi cân nhắc nhập catalog

Đã kiểm cấu trúc draft bằng JS trong phiên biên soạn: 2 phiên x 6 mục, 12 câu MCQ mỗi mục một câu, 3 lựa chọn khác nhau, 2/2/2 vị trí khóa mỗi phiên, 26 ID dự kiến unique và không trùng ID catalog, 12 Hanzi mới không trùng 36 mục hiện tại, mỗi ví dụ có mục từ nguyên vẹn. Chỉ kiểm hình thức, chưa kiểm tính tự nhiên/duy nhất bằng người độc lập; không phải chạy test runtime.

- [x] Đối chiếu exact edition/page/entry cho 12 mục và chọn cách ghi 学生 theo đề cương. Đã ghi khung nhiệm vụ/ngữ pháp liên quan; chưa xác minh toàn bộ ngữ cảnh/ngữ nghĩa hoặc cách đọc audio.
- [ ] Phản biện độc lập từng ID, từng ví dụ, từng đáp án; kiểm từ hỗ trợ chưa học, cách đọc, nghĩa, collocation, uniqueness và mục tiêu.
- [ ] Xác minh quyền phân phối và attribution; ghi provenance, kiểm source-checked từng mục khi đủ chứng cứ.
- [ ] Chốt schema/ID trong Learning Engine khi owner cho phép và QA Foundation/device đủ; kiểm regression, export/backup/FSRS. Không sửa ID đã phát hành.
- [ ] Chỉ merge/deploy khi owner duyệt; không thay candidate Dev.20.19 ở milestone draft.
