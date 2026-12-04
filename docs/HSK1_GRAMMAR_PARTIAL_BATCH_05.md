# HSK1 — bổ sung thành phần câu, lô 05
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Render pdftoppm 150 dpi và đọc trực tiếp ảnh PDF387/trang in 384 của `新版HSK考试大纲1219.pdf` private Project; SHA-256 bytes `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Năm mục 主语、谓语、宾语、定语、状语 thuộc 句子成分. ID nội bộ R1-387-08/09/10/11/12 khớp reverse; không phải số mục chính thức. Đề cương phân nhóm chủ ngữ/tân ngữ danh từ, đại từ, cụm danh từ; vị ngữ danh từ/đại từ/số từ/cụm số lượng và động từ/cụm động từ/tính từ/cụm tính từ; định ngữ danh từ, cụm tính từ, cụm số lượng; trạng ngữ phó từ, tính từ, thời gian/nơi chốn. Lô này chưa bao quát hết các dạng vị ngữ (đại từ/số từ độc lập, động từ/tính từ đơn), không thay đổi trạng thái partial; bổ ngữ thuộc mục riêng. Chỉ xác minh ảnh private lượt này; chưa chứng minh đồng nhất bytes public/private.

Đọc lại grammar HSK1 v2.0.0 bytes SHA-256 `909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5`: G06/50/52, G51, G56, G07/12/36, G23/25/28/49. Không kế thừa máy móc quy tắc luôn phải có 很, luôn có lượng từ/的, vị trí địa điểm luôn trước động từ hay mọi phủ định danh từ đều dùng 不是. Đối chiếu [中国文化研究院 — 完整的句子由什么成分构成？](https://chiculture.org.hk/sc/china-five-thousand-years/2067) (đọc 2026-12-04) về chủ ngữ là đối tượng trần thuật và vị ngữ miêu tả, không thay phạm vi HSK hoặc coi mọi chủ ngữ là tác thể. Ví dụ, bản dịch, phân tích và MCQ tự soạn; ngày thứ/tuổi là tình huống giả định. Chưa phản biện độc lập.

Python đọc 300 mục HSK1 trong `hsk3_all.json`: projection SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; 55 bộ ba [referenceId,Hanzi,Pinyin] theo ID SHA-256 `737082125f05b64057223bc3544680238a6f790a18e1570d9f18a8619e047806`, 71 lượt token. Đối chiếu 55/55 headword giản thể CC-CEDICT private; ví dụ 早 dòng 52863, 只 19102/116024, 的 77293, 岁 60963, 认识 101454, 星期天 53332; khớp headword không đồng nghĩa mọi nghĩa và cách đọc được xác nhận. Chọn Pinyin theo nguồn dự án, giữ thanh gốc; không xác nhận biến điệu hoặc chính tả văn bản (个 theo nguồn gè, 星期天 theo nguồn xīngqītiān). Không gán officialNumber khi migration BLOCKED; source ID không phải ID learner. Span dùng chỉ số token bắt đầu từ 0, start bao gồm/end không bao gồm, cho phép một token hoặc cả cụm. Role là chú thích biên tập, không phải parser/ID chính thức. Với định ngữ có 的, span chọn thành phần bổ nghĩa trước dấu hiệu 的, ghi rõ phạm vi.

## Bài giảng dự thảo

### hsk1-grammar-partial-21 — Chủ ngữ (R1-387-08)

**Mục tiêu:** Nhận diện danh từ, đại từ và cụm danh từ làm chủ ngữ trong câu đơn.

**Mẫu:** Danh từ / đại từ / cụm danh từ + vị ngữ.

Chủ ngữ là thành phần được vị ngữ nói đến trong câu chủ–vị. Trong các mẫu, 医生 là danh từ, 你们 là đại từ, 两只狗 là cụm danh từ; vị ngữ nêu trạng thái hoặc hoạt động của chúng. Phân biệt toàn bộ chủ ngữ với từ trung tâm bên trong chủ ngữ; không đồng nhất chủ ngữ ngữ pháp với mọi chủ đề giao tiếp.

**Lưu ý:** Không đồng nhất chủ ngữ với người chủ động thực hiện hành động: 两只狗 được miêu tả về kích thước. Không suy mọi câu bắt buộc có chủ ngữ hiển ngôn hoặc mọi từ đứng đầu câu đều là chủ ngữ.

**Phần còn thiếu:** Luyện thêm nhận diện chủ ngữ dài và phân biệt chủ đề/trạng ngữ đầu câu; chỉ giới hạn ba loại được liệt kê trong đề cương HSK1.

**Ví dụ 1:** 医生很忙。 — Yīshēng hěn máng. — Bác sĩ bận.

**Thành phần phân tích:** 医生 (token [0, 1); noun-subject).

医生 là chủ ngữ, 很忙 là vị ngữ miêu tả.

Chủ ngữ của 医生很忙 là gì?

- A. 很忙
- B. 医生
- C. 忙

Đáp án dự kiến: B. 医生 là đối tượng được miêu tả; 很忙 nêu trạng thái.

**Ví dụ 2:** 你们学习汉语。 — Nǐmen xuéxí Hànyǔ. — Các bạn học tiếng Trung.

**Thành phần phân tích:** 你们 (token [0, 1); pronoun-subject).

你们 làm chủ ngữ; 学习汉语 là vị ngữ.

Trong 你们学习汉语, thành phần nào làm chủ ngữ?

- A. 汉语
- B. 学习
- C. 你们

Đáp án dự kiến: C. 你们 là đại từ làm chủ ngữ; 学习汉语 là vị ngữ, trong đó 汉语 là tân ngữ.

**Ví dụ 3:** 两只狗很小。 — Liǎng zhī gǒu hěn xiǎo. — Hai con chó rất nhỏ.

**Thành phần phân tích:** 两只狗 (token [0, 3); noun-phrase-subject).

Cả 两只狗 là chủ ngữ; 狗 là danh từ trung tâm, 两只 nêu số lượng.

Toàn bộ chủ ngữ của câu là phần nào?

- A. 两只狗
- B. 两只
- C. 狗很小

Đáp án dự kiến: A. Hai con chó là đối tượng được miêu tả; không chỉ lấy riêng 狗 hay 两只.

### hsk1-grammar-partial-22 — Vị ngữ (R1-387-09)

**Mục tiêu:** Nhận diện vị ngữ danh từ, cụm số lượng, cụm động từ và cụm tính từ trong những ngữ cảnh cơ bản.

**Mẫu:** Chủ ngữ + vị ngữ (danh từ/cụm số lượng trong ngữ cảnh phù hợp; hoặc động từ/cụm động từ, tính từ/cụm tính từ).

Vị ngữ nêu hoạt động, trạng thái hoặc thông tin về chủ ngữ. Trong ngữ cảnh hỏi về ngày thứ hoặc tuổi, tiếng Trung có thể dùng danh từ chỉ ngày thứ hoặc cụm số lượng trực tiếp làm vị ngữ. 买水果 và 很大 lần lượt là cụm động từ và cụm tính từ làm vị ngữ. Ở mức phân tích này, xét cả cụm vị ngữ, không chỉ từ trung tâm.

**Lưu ý:** Không tự thêm 是 vào mọi câu miêu tả tính từ; không suy mọi danh từ có thể trực tiếp làm vị ngữ trong mọi ngữ cảnh. 很 có thể ít nhấn mạnh mức độ trong nhận xét thông thường. Không biến mẫu khẳng định thành quy tắc phủ định tuyệt đối.

**Phần còn thiếu:** Đề cương còn liệt kê đại từ, số từ làm vị ngữ; cần mẫu ngữ cảnh xác minh riêng. Chưa bao quát vị ngữ động từ/tính từ đơn độc hoặc các dạng mở rộng.

**Ví dụ 1:** 明天星期天。 — Míngtiān xīngqītiān. — Ngày mai là Chủ nhật.

**Thành phần phân tích:** 星期天 (token [1, 2); noun-predicate).

Trong tình huống giả định hỏi ngày thứ, 星期天 là danh từ làm vị ngữ, không có 是.

Trong ngữ cảnh hỏi ngày mai là thứ mấy, vị ngữ của 明天星期天 là phần nào?

- A. 明天
- B. 星期天
- C. 明天星期天

Đáp án dự kiến: B. 星期天 là vị ngữ danh từ trong ngữ cảnh lịch giả định; 明天 là đối tượng được nói đến. Không phải thông báo lịch thực tế.

**Ví dụ 2:** 妹妹八岁。 — Mèimei bā suì. — Em gái tám tuổi.

**Thành phần phân tích:** 八岁 (token [1, 3); quantity-predicate).

八岁 là cụm số lượng nêu tuổi, trực tiếp làm vị ngữ.

Vị ngữ của 妹妹八岁 là phần nào?

- A. 妹妹
- B. 岁
- C. 八岁

Đáp án dự kiến: C. 八 là số từ, 岁 là lượng từ chỉ tuổi; cả 八岁 nêu tuổi.

**Ví dụ 3:** 哥哥买水果。 — Gēge mǎi shuǐguǒ. — Anh trai mua trái cây.

**Thành phần phân tích:** 买水果 (token [1, 3); verb-phrase-predicate).

买水果 là vị ngữ; 买 là động từ và 水果 là tân ngữ của 买.

Toàn bộ vị ngữ (gồm động từ và tân ngữ) là gì?

- A. 买水果
- B. 水果
- C. 哥哥

Đáp án dự kiến: A. 买水果 nêu hoạt động của 哥哥; 水果 nằm bên trong vị ngữ.

**Ví dụ 4:** 房间很大。 — Fángjiān hěn dà. — Căn phòng rất rộng.

**Thành phần phân tích:** 很大 (token [1, 3); adjective-phrase-predicate).

很大 là cả cụm tính từ làm vị ngữ; 大 là trung tâm, 很 là trạng ngữ chỉ mức độ. Trong nhận xét trung tính, 很 không nhất thiết phải dịch là rất.

Trong 房间很大, toàn bộ vị ngữ là phần nào?

- A. 房间
- B. 很大
- C. 房间很

Đáp án dự kiến: B. 很大 là cả vị ngữ miêu tả 房间, không chỉ riêng 大; 很 có thể nhấn mức độ hoặc ít nhấn mạnh trong nhận xét thông thường.

### hsk1-grammar-partial-23 — Tân ngữ (R1-387-10)

**Mục tiêu:** Nhận diện danh từ, đại từ và cụm danh từ làm tân ngữ do động từ chi phối.

**Mẫu:** Chủ ngữ + động từ (+ trợ từ thể trong mẫu) + tân ngữ.

Tân ngữ có quan hệ với động từ chi phối. Trong các mẫu, 饺子 là danh từ, 他 là đại từ, 三个苹果 và 这本书 là cụm danh từ. Toàn cụm có thể làm tân ngữ dù bên trong gồm nhiều từ.

**Lưu ý:** Không suy mọi từ đứng sau động từ đều là tân ngữ; có thể là bổ ngữ hoặc trợ từ. Không coi tân ngữ nhất thiết là vật bị tác động vật lý. Phạm vi này chưa dạy phân tích câu hai tân ngữ.

**Phần còn thiếu:** Luyện tân ngữ trong câu hỏi, phủ định và các kiểu động từ khác; đối chiếu mục hai tân ngữ riêng.

**Ví dụ 1:** 我吃饺子。 — Wǒ chī jiǎozi. — Tôi ăn sủi cảo.

**Thành phần phân tích:** 饺子 (token [2, 3); noun-object).

饺子 là danh từ làm tân ngữ của 吃.

Trong 我吃饺子, thành phần nào làm tân ngữ của 吃?

- A. 我
- B. 吃
- C. 饺子

Đáp án dự kiến: C. 饺子 là danh từ chỉ món ăn, làm tân ngữ của 吃.

**Ví dụ 2:** 老师认识他。 — Lǎoshī rènshi tā. — Giáo viên quen biết anh ấy.

**Thành phần phân tích:** 他 (token [2, 3); pronoun-object).

他 là đại từ làm tân ngữ của 认识; không phải chủ ngữ của câu.

Trong câu, 认识 chi phối tân ngữ nào?

- A. 他
- B. 老师
- C. 认识

Đáp án dự kiến: A. 他 chỉ người mà giáo viên quen biết.

**Ví dụ 3:** 她买了三个苹果。 — Tā mǎi le sān gè píngguǒ. — Cô ấy đã mua ba quả táo.

**Thành phần phân tích:** 三个苹果 (token [3, 6); noun-phrase-object).

三个苹果 là cả cụm danh từ làm tân ngữ; 了 là trợ từ thể gắn với 买 trong câu.

Trong 她买了三个苹果, toàn bộ tân ngữ của 买 là gì?

- A. 苹果
- B. 三个苹果
- C. 三个

Đáp án dự kiến: B. 三个苹果 là cả cụm danh từ làm tân ngữ; 苹果 chỉ là từ trung tâm, 三个 nêu số lượng; 了 là trợ từ thể.

**Ví dụ 4:** 我喜欢这本书。 — Wǒ xǐhuan zhè běn shū. — Tôi thích quyển sách này.

**Thành phần phân tích:** 这本书 (token [2, 5); noun-phrase-object).

这本书 là cụm danh từ làm tân ngữ của 喜欢.

Phần nào là toàn bộ tân ngữ của 喜欢?

- A. 我喜欢
- B. 这本
- C. 这本书

Đáp án dự kiến: C. 这本书 chỉ đối tượng được yêu thích; 这本 bổ nghĩa cho 书.

### hsk1-grammar-partial-24 — Định ngữ (R1-387-11)

**Mục tiêu:** Nhận diện định ngữ danh từ, cụm tính từ và cụm số lượng bổ nghĩa cho danh từ trung tâm.

**Mẫu:** Định ngữ + (的, tùy cấu trúc) + danh từ trung tâm.

Định ngữ làm rõ quan hệ, đặc điểm hoặc số lượng của danh từ. 爸爸 là thành phần danh từ, 很漂亮 là cụm tính từ, 两只 là cụm số lượng. 的 nối hai thành phần trong hai mẫu đầu; mẫu số lượng không có 的.

**Lưu ý:** Không coi 的 là phần từ vựng của danh từ trung tâm hoặc thêm 的 máy móc sau lượng từ. Để thống nhất quy ước đánh dấu trong lô, span chỉ phần từ/cụm từ bổ nghĩa trước 的; khi phân tích cả định ngữ có thể biểu diễn kèm dấu hiệu 的. Không đánh đồng hai quy ước.

**Phần còn thiếu:** Cần luyện đại từ/chỉ thị, nhiều định ngữ, điều kiện có hoặc không 的; không mở rộng sang mệnh đề định ngữ trong lô này.

**Ví dụ 1:** 爸爸的手机很好看。 — Bàba de shǒujī hěn hǎokàn. — Điện thoại của bố rất đẹp.

**Thành phần phân tích:** 爸爸 (token [0, 1); nominal-attribute).

爸爸 là danh từ chỉ người sở hữu; 爸爸的 bổ nghĩa cho 手机. Span chọn thành phần 爸爸 trước 的.

Trong 爸爸的手机, danh từ nào đứng trước 的 và bổ nghĩa cho 手机?

- A. 爸爸
- B. 手机
- C. 好看

Đáp án dự kiến: A. 爸爸 là thành phần danh từ bổ nghĩa cho 手机 qua 的; theo quy ước của bài, span chỉ 爸爸, không gồm dấu hiệu 的.

**Ví dụ 2:** 我喜欢很漂亮的衣服。 — Wǒ xǐhuan hěn piàoliang de yīfu. — Tôi thích quần áo rất đẹp.

**Thành phần phân tích:** 很漂亮 (token [2, 4); adjective-phrase-attribute).

很漂亮 là cụm tính từ bổ nghĩa cho 衣服 qua 的; không làm vị ngữ của cả câu.

Cụm tính từ nào bổ nghĩa cho 衣服?

- A. 我喜欢
- B. 很漂亮
- C. 漂亮的衣服

Đáp án dự kiến: B. 很漂亮 là thành phần nêu đặc điểm; 衣服 là danh từ trung tâm.

**Ví dụ 3:** 她有两只狗。 — Tā yǒu liǎng zhī gǒu. — Cô ấy có hai con chó.

**Thành phần phân tích:** 两只 (token [2, 4); quantity-attribute).

两只 là cụm số lượng làm định ngữ cho 狗; không có 的.

Cụm số lượng làm định ngữ là gì?

- A. 她有
- B. 两只狗
- C. 两只

Đáp án dự kiến: C. 两 chỉ số lượng, 只 là lượng từ; cả 两只 bổ nghĩa cho 狗.

### hsk1-grammar-partial-25 — Trạng ngữ (R1-387-12)

**Mục tiêu:** Nhận diện trạng ngữ phủ định, tính từ chỉ sớm, từ chỉ thời gian và cụm chỉ nơi chốn trong mẫu cơ bản.

**Mẫu:** Chủ ngữ + trạng ngữ + động từ/cụm động từ (cũng có mẫu trạng ngữ bổ nghĩa tính từ).

Trạng ngữ bổ nghĩa cho động từ, tính từ hoặc cụm trung tâm trong các mẫu này. 不 biểu thị phủ định, 早 nêu việc đến sớm, 晚上 chỉ thời gian và 在饭店 chỉ nơi làm việc. Một câu có thể có nhiều trạng ngữ, như 明天 và 早. Từ loại và chức năng cú pháp là hai khái niệm khác nhau; ở đây 早 được xếp vào tính từ theo từ vựng nguồn và dùng làm trạng ngữ.

**Lưu ý:** Không đồng nhất 早 trong 早来 với danh từ chỉ buổi sáng; không chuyển 不 ra sau 喝 trong mẫu này. Không coi thời gian/nơi chốn luôn phải đứng ở một vị trí cố định hoặc mọi tính từ đều có thể làm trạng ngữ không cần 地.

**Phần còn thiếu:** Luyện vị trí trạng ngữ đầu câu, phối hợp nhiều trạng ngữ và phó từ mức độ trước tính từ; xác minh thêm tính từ làm trạng ngữ khác.

**Ví dụ 1:** 他不喝牛奶。 — Tā bù hē niúnǎi. — Anh ấy không uống sữa bò.

**Thành phần phân tích:** 不 (token [1, 2); adverb-adverbial).

不 là phó từ làm trạng ngữ phủ định trước 喝.

Từ nào làm trạng ngữ phủ định?

- A. 不
- B. 喝
- C. 牛奶

Đáp án dự kiến: A. 不 phủ định hoạt động 喝牛奶; không phải tân ngữ.

**Ví dụ 2:** 你明天早来。 — Nǐ míngtiān zǎo lái. — Ngày mai bạn đến sớm nhé.

**Thành phần phân tích:** 早 (token [2, 3); adjective-adverbial).

Trong lời dặn giả định, 明天 chỉ ngày và 早 bổ nghĩa cho 来, nêu việc đến sớm. Cả hai là trạng ngữ theo phân tích đang dùng; span chỉ 早 vì câu hỏi nhắm vào thành phần này.

Trong 你明天早来, thành phần nào làm trạng ngữ chỉ việc đến sớm, không phải ngày đến?

- A. 明天
- B. 早
- C. 来

Đáp án dự kiến: B. 早 bổ nghĩa cho 来 và nêu việc đến sớm; 明天 cũng là trạng ngữ nhưng chỉ ngày. 来 là động từ trung tâm.

**Ví dụ 3:** 我晚上看电视。 — Wǒ wǎnshang kàn diànshì. — Tôi xem tivi vào buổi tối.

**Thành phần phân tích:** 晚上 (token [1, 2); time-adverbial).

晚上 là từ chỉ thời gian làm trạng ngữ cho 看电视.

Trạng ngữ nêu thời gian xem tivi là gì?

- A. 我
- B. 电视
- C. 晚上

Đáp án dự kiến: C. 晚上 cho biết lúc diễn ra hoạt động; 电视 là tân ngữ.

**Ví dụ 4:** 妈妈在饭店工作。 — Māma zài fàndiàn gōngzuò. — Mẹ làm việc ở nhà hàng.

**Thành phần phân tích:** 在饭店 (token [1, 3); place-adverbial).

在饭店 là cụm giới–tân làm trạng ngữ nơi chốn; 工作 là động từ trung tâm. Cả 在饭店工作 là vị ngữ của 妈妈 trong cách phân tích đang dùng.

Cụm nào làm trạng ngữ chỉ nơi chốn?

- A. 在饭店
- B. 饭店工作
- C. 妈妈

Đáp án dự kiến: A. 在 dẫn địa điểm 饭店; cả 在饭店 bổ nghĩa cho 工作. Phân biệt cụm trạng ngữ với cả vị ngữ 在饭店工作.

## Kiểm định và giới hạn
Xem [hồ sơ rà soát partial05](HSK1_GRAMMAR_PARTIAL_BATCH_05_REVIEW.md): cải tiến 7 câu hỏi, diễn giải và quy ước span; giữ Hanzi/Pinyin/token/role/span/ID/khóa. Checker buộc đáp án khớp span và các lựa chọn thuộc đoạn token liên tiếp; không khái quát quy tắc sang bài dịch nghĩa. Ledger chưa nghiệm thu.

5 nhóm/18 ví dụ/18 MCQ, 18 span, khóa A/B/C 6/6/6, không trùng 94 mẫu cũ trong các draft đã kiểm theo Hanzi bỏ dấu câu và khoảng trắng. Tổng 25/35 partial có draft bổ sung, 10 chưa có; reverse 30/35/9 giữ nguyên. Checker kiểm cấu trúc, token, ID, role/span cố định theo lô, mirror JSON/Markdown và Pinyin; quy tắc Hanzi nối token + 。 chỉ áp dụng 18 câu đơn giản này, không phải parser/kiểm ngữ nghĩa. Chưa nhập, chưa chấm nói/điểm HSK. Cần phản biện riêng, ledger, provenance, rights, audio, device, owner.

```sh
node scripts/check-hsk1-grammar-partial05.mjs
node --test tests/hsk1-grammar-partial05-test.mjs
node scripts/check-hsk1-grammar-partial05.mjs --reference /private/hsk3_all.json
```
Default integrity-only exit0, sourceCheck NOT_RUN; optional source chỉ đọc projection và token, invalid exit2, không --apply. NOT IMPORTED / NOT APPROVED.
