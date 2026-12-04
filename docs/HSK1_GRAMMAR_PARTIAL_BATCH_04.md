# HSK1 — bổ sung cấu trúc cụm từ, lô 04
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Đã render và đọc trực tiếp ảnh trang PDF387 (trang in 384) từ `新版HSK考试大纲1219.pdf` private Project, SHA-256 bytes `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Bảng đề cương có 联合短语、偏正短语、动宾短语、数量短语、介宾短语. Đối chiếu text trang public cùng mục tại [PDF public](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf#page=387); chưa so byte identity public/private. Năm đơn vị R1-387-01/02/03/05/06 là ID nội bộ, không phải số mục chính thức. Cụm chủ–vị đã có gap02; cụm phương vị direct trong reverse; không sửa phân loại cũ.

Đọc lại grammar HSK1 v2.0.0 bytes SHA-256 `909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5` khớp reverse: G32, G07/12/36, G50, G10/11/12/13, G28/49. Nguồn này chưa dạy độc lập các cấu trúc cụm; một số diễn giải quá tuyệt đối (和 chỉ nối danh từ, luôn cần lượng từ, vị trí địa điểm luôn trước động từ), không kế thừa nguyên quy tắc. Đối chiếu tài liệu ngữ pháp hiện đại của Đại học Ngôn ngữ Bắc Kinh [phân loại cấu trúc cụm](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_4_B_1.html) và [bài tự kiểm tra](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_4_D.html), truy xuất 2026-12-04: phân biệt cấu trúc và chức năng, định–trung/trạng–trung, lượng từ và giới–tân. Đây là nguồn lý thuyết, không thay đề cương cấp độ. Câu mẫu, diễn giải, bản dịch và câu hỏi đều do AI soạn, không chép bài mẫu. Chưa tra riêng toàn bộ 47 mục CC-CEDICT trong lượt này, chưa phản biện độc lập/kiểm audio.

Đọc 300 mục từ HSK1 trong `hsk3_all.json`: projection SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; 47 bộ ba [referenceId,Hanzi,Pinyin] theo ID SHA-256 `f7c390df56e034f1d33960ab349b97c23032af6f32fcd404065986f1d30bb125`, 58 lượt token từ nguồn. Pinyin theo mục từ nguồn, chưa xử lý biến điệu hoặc chính tả liền/tách ở cấp văn bản. Không gán officialNumber khi migration BLOCKED. Span là chỉ số token bắt đầu từ 0, start bao gồm/end không bao gồm. Role là nhãn biên tập, không phải phân tích tự động hoặc ID chính thức.

## Bài giảng dự thảo

### hsk1-grammar-partial-16 — Cụm liên hợp (R1-387-01)

**Mục tiêu:** Nhận diện hai thành phần ngang hàng nối bằng 和 trong cụm danh từ, phân biệt cụm làm chủ ngữ và làm tân ngữ.

**Mẫu:** Danh từ/cụm danh từ A + 和 + danh từ/cụm danh từ B.

Trong các ví dụ, hai thành phần danh từ có quan hệ ngang hàng; 和 nối chúng thành một cụm liên hợp. Cả cụm có thể làm chủ ngữ hoặc tân ngữ. Loại cấu trúc bên trong cụm khác với chức năng của cụm trong câu.

**Lưu ý:** Không suy rằng mọi cụm có 和 đều là liên hợp: 和 cũng có thể dẫn người cùng tham gia hành động. Cụm liên hợp không giới hạn ở danh từ, có thể có hơn hai thành phần và không nhất thiết dùng 和. Quan hệ ngang hàng không đồng nghĩa mọi thứ tự đều tự nhiên; lô này chỉ luyện mẫu danh từ.

**Phần còn thiếu:** Còn luyện liên hợp không dùng 和 và các kiểu thành phần khác phù hợp cấp.

**Ví dụ 1:** 妈妈和姐姐都喜欢唱歌。 — Māma hé jiějie dōu xǐhuan chàng gē. — Mẹ và chị gái đều thích hát.

**Cụm phân tích:** 妈妈和姐姐 (token [0, 3); coordinate-subject).

妈妈 và 姐姐 là hai thành phần ngang hàng; cả cụm 妈妈和姐姐 làm chủ ngữ.

Cụm 妈妈和姐姐 có quan hệ nào?

- A. Động từ và tân ngữ
- B. Hai danh từ ngang hàng
- C. Định ngữ và danh từ trung tâm

Đáp án dự kiến: B. 和 nối hai người được nói đến; 都 xác nhận cả hai cùng thích hát.

**Ví dụ 2:** 我买了鸡蛋和面包。 — Wǒ mǎi le jīdàn hé miànbāo. — Tôi đã mua trứng gà và bánh mì.

**Cụm phân tích:** 鸡蛋和面包 (token [3, 6); coordinate-object).

鸡蛋和面包 là cụm liên hợp làm tân ngữ của 买.

Cụm nào là tân ngữ liên hợp của 买?

- A. 我买
- B. 买了
- C. 鸡蛋和面包

Đáp án dự kiến: C. Hai loại thực phẩm cùng là đối tượng được mua.

### hsk1-grammar-partial-17 — Cụm thiên chính (R1-387-02)

**Mục tiêu:** Nhận diện thành phần bổ nghĩa và thành phần trung tâm trong cụm định–trung và trạng–trung.

**Mẫu:** Định ngữ + (的) + danh từ trung tâm; trạng ngữ + động từ/tính từ trung tâm.

Cụm thiên chính gồm thành phần phụ bổ nghĩa cho thành phần trung tâm. Trong 新衣服 và 她的手机, danh từ là trung tâm (định–trung); trong 非常高兴, tính từ 高兴 là trung tâm được phó từ mức độ bổ nghĩa (trạng–trung). Hai loại cùng thuộc thiên chính, không đồng nghĩa cả hai là cụm danh từ.

**Lưu ý:** Không thêm 的 một cách máy móc vào mọi cụm, hoặc coi 非常高兴 là cụm động–tân. Phân tích cả cấu trúc bên trong và vai trò của cụm; các ví dụ không bao quát mọi trường hợp.

**Phần còn thiếu:** Còn luyện trạng ngữ bổ nghĩa động từ và điều kiện dùng 的 trong các cấu trúc khác.

**Ví dụ 1:** 新衣服很好看。 — Xīn yīfu hěn hǎokàn. — Quần áo mới rất đẹp.

**Cụm phân tích:** 新衣服 (token [0, 2); attributive).

新 bổ nghĩa cho 衣服; 衣服 là trung tâm của cụm danh từ.

Trong 新衣服, từ trung tâm là gì?

- A. 衣服
- B. 新
- C. 好看

Đáp án dự kiến: A. 新 nêu đặc điểm của quần áo, không phải một thành phần ngang hàng với 衣服.

**Ví dụ 2:** 她的手机很贵。 — Tā de shǒujī hěn guì. — Điện thoại của cô ấy rất đắt.

**Cụm phân tích:** 她的手机 (token [0, 3); attributive).

她的 nêu quan hệ sở hữu; 手机 là danh từ trung tâm.

Trong 她的手机, 她的 đóng vai trò gì?

- A. Chủ ngữ độc lập của câu
- B. Định ngữ bổ nghĩa cho 手机
- C. Trạng ngữ chỉ mức độ

Đáp án dự kiến: B. 她 nêu người sở hữu, 的 nối thành phần bổ nghĩa với danh từ trung tâm 手机.

**Ví dụ 3:** 他们非常高兴。 — Tāmen fēicháng gāoxìng. — Họ rất vui.

**Cụm phân tích:** 非常高兴 (token [1, 3); adverbial).

非常 bổ nghĩa mức độ cho 高兴; đây là cụm trạng–trung.

Trong 非常高兴, thành phần trung tâm là gì?

- A. 他们
- B. 非常
- C. 高兴

Đáp án dự kiến: C. 非常 nêu mức độ, 高兴 nêu trạng thái chính.

### hsk1-grammar-partial-18 — Cụm động–tân (R1-387-03)

**Mục tiêu:** Tách động từ trung tâm và tân ngữ trong cụm động–tân nằm bên trong câu.

**Mẫu:** Động từ + tân ngữ (ở đây là danh từ).

Cụm động–tân gồm động từ và tân ngữ do động từ chi phối. Trong 看电影 và 喝牛奶, động từ nêu hành động, danh từ nêu đối tượng của hành động. Cả cụm có thể đứng sau 想 hoặc 喜欢 trong hai mẫu này; không phải mọi thành phần đứng sau động từ đều là tân ngữ.

**Lưu ý:** Không coi mọi từ đứng sau động từ là tân ngữ; có thể là bổ ngữ, hoặc phần khác. Không đồng nhất phân tích cấu trúc cụm với từ ghép/từ ly hợp; các mẫu ở đây chọn hai thành phần từ vựng riêng.

**Phần còn thiếu:** Còn luyện tân ngữ đại từ, cụm danh từ và các dạng kết cấu khác.

**Ví dụ 1:** 弟弟想看电影。 — Dìdi xiǎng kàn diànyǐng. — Em trai muốn xem phim.

**Cụm phân tích:** 看电影 (token [2, 4); verb-object).

看 là động từ, 电影 là tân ngữ; cả 看电影 là nội dung mong muốn.

Trong 看电影, 电影 giữ vai trò nào?

- A. Tân ngữ của 看
- B. Chủ ngữ của 看
- C. Phó từ bổ nghĩa 看

Đáp án dự kiến: A. 看 nêu hành động xem, 电影 nêu đối tượng được xem.

**Ví dụ 2:** 我们喜欢喝牛奶。 — Wǒmen xǐhuan hē niúnǎi. — Chúng tôi thích uống sữa bò.

**Cụm phân tích:** 喝牛奶 (token [2, 4); verb-object).

喝牛奶 là cụm động–tân nêu hoạt động được yêu thích.

Trong 我们喜欢喝牛奶, cụm nào gồm động từ 喝 và tân ngữ của nó?

- A. 我们喜欢
- B. 喜欢喝
- C. 喝牛奶

Đáp án dự kiến: C. 喝 là động từ, 牛奶 (sữa bò) là tân ngữ trực tiếp của 喝; không cắt cụm giữa 喜欢 và 喝.

### hsk1-grammar-partial-19 — Cụm số lượng (R1-387-05)

**Mục tiêu:** Nhận diện cụm số từ + lượng từ và phân biệt cụm số lượng với danh từ đi sau.

**Mẫu:** Số từ + lượng từ; cụm số lượng + danh từ.

三件 và 两本 là cụm số lượng; khi đặt trước 衣服 hoặc 书, chúng nêu số lượng của đối tượng. 件 phù hợp với quần áo trong ví dụ, 本 phù hợp với sách. Chọn 两 trước 本 trong mẫu đếm này.

**Lưu ý:** Không đánh đồng cả 三件衣服 với phần số lượng 三件. 件 đếm từng món quần áo ở đây, không mặc nhiên là một bộ. Không áp dụng một lượng từ cho mọi danh từ, hoặc suy mọi biểu đạt số lượng đều bắt buộc có lượng từ độc lập. 两本 ghi thanh gốc liǎng běn theo nguồn; biến điệu thanh ba trong lời nói là vấn đề phát âm riêng, chưa kiểm audio.

**Phần còn thiếu:** Còn luyện lượng bất định, cụm số lượng làm thành phần khác và lựa chọn lượng từ trong nhiều ngữ cảnh.

**Ví dụ 1:** 我有三件衣服。 — Wǒ yǒu sān jiàn yīfu. — Tôi có ba món quần áo.

**Cụm phân tích:** 三件 (token [2, 4); number-classifier).

三件 là phần số lượng; 衣服 là danh từ được bổ nghĩa.

Trong 三件衣服, cụm số lượng là phần nào?

- A. 三件衣服
- B. 三件
- C. 件衣服

Đáp án dự kiến: B. 三 là số từ, 件 là lượng từ; 衣服 đứng sau cụm số lượng.

**Ví dụ 2:** 他买了两本书。 — Tā mǎi le liǎng běn shū. — Anh ấy đã mua hai quyển sách.

**Cụm phân tích:** 两本 (token [3, 5); number-classifier).

两本 là cụm số lượng bổ nghĩa cho 书.

Trong 两本书, cụm 两本 giữ chức năng nào?

- A. Nêu số lượng sách
- B. Nêu người sở hữu sách
- C. Nêu đặc điểm của sách

Đáp án dự kiến: A. 两 là số từ, 本 là lượng từ; cả 两本 nêu số lượng của danh từ trung tâm 书.

### hsk1-grammar-partial-20 — Cụm giới–tân (R1-387-06)

**Mục tiêu:** Nhận diện giới từ và thành phần được dẫn trong ba cụm chỉ nơi chốn, người cùng tham gia và đối tượng hướng tới.

**Mẫu:** Giới từ + danh từ/cụm danh từ; trong mẫu: cụm giới–tân đứng trước động từ.

在学校 nêu nơi học, 和妈妈 nêu người cùng tham gia, 对学生 nêu đối tượng hướng tới của hành động nói. Trong ba câu, cả cụm làm trạng ngữ. Giới từ và thành phần được dẫn tạo một cụm; phân biệt chức năng của cả cụm với cấu trúc bên trong. Các ví dụ chỉ luyện vị trí trước động từ, không quy định mọi cụm giới–tân đều làm trạng ngữ.

**Lưu ý:** Không đồng nhất 在 chỉ nơi chốn với 在 tiếp diễn; 和 trong mẫu này dẫn người cùng đi chứ không tạo cụm chủ ngữ liên hợp với 弟弟; 对 ở đây không mang nghĩa đúng. Không suy vị trí trạng ngữ luôn cố định ở mọi kết cấu.

**Phần còn thiếu:** Còn luyện 在 dẫn thời gian, giới từ với đại từ và phân biệt chi tiết các chức năng khác của giới từ.

**Ví dụ 1:** 姐姐在学校学习。 — Jiějie zài xuéxiào xuéxí. — Chị gái học ở trường.

**Cụm phân tích:** 在学校 (token [1, 3); preposition-place).

在 dẫn địa điểm 学校; 在学校 nêu nơi diễn ra 学习.

Cụm giới–tân 在学校 cho biết điều gì?

- A. Người học
- B. Thời điểm học
- C. Nơi học

Đáp án dự kiến: C. 在学校 nêu địa điểm của hoạt động học.

**Ví dụ 2:** 弟弟明天和妈妈去超市。 — Dìdi míngtiān hé māma qù chāoshì. — Ngày mai em trai đi siêu thị cùng mẹ.

**Cụm phân tích:** 和妈妈 (token [2, 4); preposition-companion).

和妈妈 nêu người cùng tham gia việc đi; 弟弟 là chủ ngữ hiển ngôn.

和妈妈 trong câu có chức năng gì?

- A. Nêu người đi cùng em trai
- B. Nêu nơi em trai đến
- C. Nêu thời gian em trai đi

Đáp án dự kiến: A. 和 dẫn 妈妈; cả cụm cho biết người cùng đi, 明天 là thời gian.

**Ví dụ 3:** 老师对学生说话。 — Lǎoshī duì xuéshēng shuōhuà. — Thầy/cô nói với học sinh.

**Cụm phân tích:** 对学生 (token [1, 3); preposition-target).

对学生 chỉ đối tượng mà lời nói hướng tới.

Trong 老师对学生说话, 对 dẫn thành phần nào?

- A. Thời gian của lời nói
- B. Đối tượng hướng tới của lời nói
- C. Địa điểm nói chuyện

Đáp án dự kiến: B. 对 dẫn 学生 là đối tượng lời nói hướng tới; cả 对学生 làm trạng ngữ cho 说话, không phải tính từ nghĩa đúng.

## Kiểm định và giới hạn
Xem [hồ sơ rà soát partial04](HSK1_GRAMMAR_PARTIAL_BATCH_04_REVIEW.md): sửa 4 câu hỏi, 2 bản dịch và diễn giải; bảo toàn Hanzi/Pinyin/token/role/span/ID/khóa. Checker chặn dấu câu hoặc khoảng trắng chen giữa token trong 12 câu đơn giản của lô; ledger chưa nghiệm thu.

5 nhóm/12 ví dụ/12 MCQ, 12 span, khóa A/B/C 4/4/4, không trùng 82 mẫu cũ sau khi bỏ dấu câu và khoảng trắng. Tổng 20/35 partial có draft bổ sung, 15 chưa có; reverse 30/35/9 giữ nguyên. Checker kiểm cấu trúc, token, ID, role/span cố định theo lô, mirror và Pinyin; không phải parser hoặc xác minh ngữ nghĩa, không nhập giáo trình. Còn cần phản biện riêng, ledger, provenance, rights, audio, device, owner.

```sh
node scripts/check-hsk1-grammar-partial04.mjs
node --test tests/hsk1-grammar-partial04-test.mjs
node scripts/check-hsk1-grammar-partial04.mjs --reference /private/hsk3_all.json
```
Default integrity-only exit0, sourceCheck NOT_RUN; optional source chỉ đọc projection và token, invalid exit2, không --apply. NOT IMPORTED / NOT APPROVED.
