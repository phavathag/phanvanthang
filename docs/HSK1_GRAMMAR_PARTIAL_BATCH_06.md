# HSK1 — câu ghép song song và thể tiếp diễn, lô 06
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Mở lại nguồn Project `新版HSK考试大纲1219.pdf`, đọc text và ảnh PDF387–388 (trang in 384–385). Lô này bám năm dòng trên PDF388: 并列复句 với 也/还 và 进行态 (1) 在/正在+动词, (2) 在/正在+动词……+呢, (3) ……呢. ID reverse R1-388-02/03/06/07/08 là ID nội bộ, không phải số mục chính thức. Không dạy 正 độc lập trong lô này dù một số tài liệu tham khảo có liệt kê. Chưa kiểm lại SHA bytes PDF private/public (môi trường local lỗi); không khẳng định byte identity.

Đọc lại đoạn grammar private HSK1 v2.0.0: G25 dòng 839–859, G26 dòng 863–883, G38 dòng 1115–1135, G61 dòng 1688–1708. Dùng để tham khảo, không sao chép. G25 dùng 也 ở cấp phó từ và nêu quy tắc vị trí/biến điệu quá tuyệt đối; G26 gộp nhiều nghĩa 还; G38/G61 chưa tách rõ mẫu chỉ 呢, G61 còn có 正 ngoài dòng đề cương này. Không kế thừa máy móc. Hash grammar và PDF giữ pin từ trước, chưa tính lại raw bytes lượt này. Đối chiếu [bài giảng 联合复句](https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_fromV2_=&_from_=&courseId=88724528&knowledgeId=88724575&nohead=1&rtag=) về 也/还 ở vế sau; [HSK Guide — progressive](https://www.hsk.guide/grammar/zai-progressive) về 在/正在/呢 (trang tự ghi chưa xác minh nguồn chính thức), truy xuất 2026-12-04. Các nguồn ngoài chỉ để đối chiếu ngữ pháp và phương pháp dạy, không quyết định cấp HSK. CC-CEDICT private: đọc 5 headword trọng tâm 也 dòng 4378, 还 109704/109705, 在 24966, 正在 60575, 呢 20957; phân biệt hái/huán, chức năng 在/呢 theo ngữ cảnh. Chưa kiểm riêng mọi mục từ.

Mở text 300 dòng mục từ level 1 trong `hsk3_all.json`, recompute projection SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466` khớp pin; 46 bộ ba [referenceId,Hanzi,Pinyin] theo ID SHA-256 `0cb3b8b48960dab96855829df4a2379197dd75b77cc67d6936bd64e1c8b87daf`, 92 lượt token đều khớp nguồn. Không upload nguyên nguồn private. Pinyin theo từng mục từ nguồn, giữ thanh gốc; có mục đa âm tiết với khoảng trắng bên trong một token (打电话). Chưa xác minh biến điệu/chính tả cấp văn bản hoặc audio. referenceId không phải officialNumber/ID người học, migration BLOCKED. Mỗi ví dụ có ngữ cảnh Việt tự soạn, 6 dấu ngắt vế (split là số token trước dấu phẩy, null nếu câu một vế), 18 dấu hiệu ngữ pháp (index bắt đầu từ 0). Marker và role là chú thích biên tập cố định, không phải parser. Đáp án nội dung ghim theo bản nháp, không coi script là xác minh ngữ nghĩa.

## Bài giảng dự thảo

### hsk1-grammar-partial-26 — Câu ghép song song với 也 (R1-388-02)

**Mục tiêu:** Nhận diện 也 nối ý tương đồng ở vế sau, với hai chủ ngữ hoặc hai đối tượng được nói đến.

**Mẫu:** S1 + vị ngữ 1，S2 + 也 + vị ngữ 2.

也 là phó từ đứng trước vị ngữ trong vế sau ở các mẫu này. Hai vế nêu thông tin tương đồng: sở thích, khả năng hoặc đặc điểm. 也 không tự nó khẳng định sự đồng thời, quan hệ nguyên nhân hay thứ tự thời gian. Các ví dụ đều là câu khẳng định; cấu trúc 也 còn có thể xuất hiện trong vế phủ định.

**Lưu ý:** Không dùng 也 như liên từ 和 nối trực tiếp hai danh từ. Không đòi hai vế phải dùng mọi từ giống nhau trong tất cả ngữ cảnh. Không coi 也 và 还 là hai từ luôn thay thế được cho nhau.

**Phần còn thiếu:** Cần luyện thêm vế phủ định và các tình huống chủ ngữ giống nhau; chưa bao quát toàn bộ quan hệ song song.

**Ngữ cảnh 1:** Nói về sở thích của bố và mẹ.

**Ví dụ 1:** 爸爸喜欢喝茶，妈妈也喜欢喝茶。 — Bàba xǐhuan hē chá, māma yě xǐhuan hē chá. — Bố thích uống trà, mẹ cũng thích uống trà.

**Dấu hiệu:** 也 @5; parallel-ye; ngắt vế: 4.

也 trước 喜欢 ở vế sau cho biết mẹ có cùng sở thích với bố.

Hai vế có quan hệ gì?

- A. Nguyên nhân và kết quả
- B. Cùng sở thích
- C. Hai lựa chọn loại trừ nhau

Đáp án dự kiến: B. 也 đánh dấu điểm tương đồng, không yêu cầu chọn một trong hai.

**Ngữ cảnh 2:** Giới thiệu khả năng viết của hai em.

**Ví dụ 2:** 弟弟会写汉字，妹妹也会写汉字。 — Dìdi huì xiě Hànzì, mèimei yě huì xiě Hànzì. — Em trai biết viết chữ Hán, em gái cũng biết viết chữ Hán.

**Dấu hiệu:** 也 @5; parallel-ye; ngắt vế: 4.

也 đứng trước 会 ở vế sau, không đứng trước chủ ngữ 妹妹.

Trong vế sau, 也 đứng trước thành phần nào?

- A. 会
- B. 妹妹
- C. 汉字

Đáp án dự kiến: A. 也 bổ nghĩa cho vị ngữ 会写汉字.

**Ngữ cảnh 3:** So sánh giá hai quyển sách.

**Ví dụ 3:** 这本书很贵，那本书也很贵。 — Zhè běn shū hěn guì, nà běn shū yě hěn guì. — Quyển sách này đắt, quyển sách kia cũng đắt.

**Dấu hiệu:** 也 @8; parallel-ye; ngắt vế: 5.

也 đứng trước 很贵, cho biết cả hai quyển sách đều đắt; không hàm ý chúng có cùng giá.

也很贵 cho biết gì về quyển sách thứ hai?

- A. Quyển sách kia rẻ hơn
- B. Hai quyển chắc chắn có cùng giá
- C. Quyển sách kia cũng đắt

Đáp án dự kiến: C. 也很贵 nêu cùng đặc điểm đắt; không khẳng định giá hai quyển bằng nhau.

### hsk1-grammar-partial-27 — Câu ghép song song với 还 (R1-388-03)

**Mục tiêu:** Dùng 还 ở vế sau để bổ sung một thông tin cùng chủ thể trong ngữ cảnh liệt kê.

**Mẫu:** S + vị ngữ 1，(S) + 还 + vị ngữ 2; trong mẫu này lược chủ ngữ lặp.

还 đọc hái, trong ba mẫu này nêu thêm một thông tin về cùng chủ thể: dự định, khả năng hoặc quan hệ gia đình. Chủ ngữ ở vế sau được lược khi đã rõ. Không bắt buộc hai hành động xảy ra theo thứ tự hoặc đồng thời. Đây là cách dùng bổ sung, không phải mọi nghĩa của 还.

**Lưu ý:** Phân biệt hái với huán nghĩa trả lại, và nghĩa bổ sung với nghĩa vẫn còn. Không thay 还 bằng 和 để nối hai vị ngữ một cách máy móc; không dạy 还 chỉ có thể dùng cùng một chủ ngữ trong mọi ngữ cảnh.

**Phần còn thiếu:** Cần luyện thêm chủ ngữ hiển ngôn ở vế sau và các ngữ cảnh phân biệt 也 với 还; chưa gán chỉ số nghĩa.

**Ngữ cảnh 1:** Liệt kê những món muốn mua.

**Ví dụ 1:** 我想买手机，还想买电脑。 — Wǒ xiǎng mǎi shǒujī, hái xiǎng mǎi diànnǎo. — Tôi muốn mua điện thoại, còn muốn mua máy tính nữa.

**Dấu hiệu:** 还 @4; parallel-hai; ngắt vế: 4.

还 bổ sung dự định mua máy tính; chủ ngữ 我 được hiểu tiếp ở vế sau.

Câu 我想买手机，还想买电脑 bổ sung dự định nào ở vế sau?

- A. Đã mua thêm máy tính
- B. Muốn trả lại máy tính
- C. Muốn mua máy tính

Đáp án dự kiến: C. 还 bổ sung dự định mua máy tính bên cạnh dự định mua điện thoại; 想 không khẳng định đã thực hiện.

**Ngữ cảnh 2:** Nói về hai khả năng của chị gái.

**Ví dụ 2:** 姐姐会唱歌，还会写汉字。 — Jiějie huì chàng gē, hái huì xiě Hànzì. — Chị gái biết hát, còn biết viết chữ Hán nữa.

**Dấu hiệu:** 还 @4; parallel-hai; ngắt vế: 4.

还 đứng trước 会, thêm một khả năng của 姐姐.

Vế sau bổ sung khả năng nào của chị gái?

- A. Biết đọc chữ Hán
- B. Biết viết chữ Hán
- C. Đang viết chữ Hán

Đáp án dự kiến: B. 会写汉字 nêu khả năng viết; không chỉ khả năng đọc và không khẳng định chị đang viết.

**Ngữ cảnh 3:** Giới thiệu anh chị em của một người.

**Ví dụ 3:** 他有一个姐姐，还有一个哥哥。 — Tā yǒu yī gè jiějie, hái yǒu yī gè gēge. — Anh ấy có một chị gái, còn có một anh trai nữa.

**Dấu hiệu:** 还 @5; parallel-hai; ngắt vế: 5.

还 bổ sung thông tin có anh trai; 有 là động từ chỉ sở hữu/quan hệ trong câu.

还 ở đây biểu thị điều gì?

- A. Có thêm một thông tin về gia đình
- B. Trả lại một vật
- C. Hành động đang tiếp diễn

Đáp án dự kiến: A. 还 là hái bổ sung ý; không phải huán.

### hsk1-grammar-partial-28 — Tiếp diễn với 在 hoặc 正在 (R1-388-06)

**Mục tiêu:** Nhận diện 在/正在 trước động từ trong lời kể một hành động đang diễn ra, không có 呢.

**Mẫu:** S + 在/正在 + V (+ O)。

在 hoặc 正在 đặt trước hành động để biểu đạt hành động đang diễn ra tại thời điểm quy chiếu. Trong lô này, ngữ cảnh là hiện tại. 正在 có thể nhấn vào việc đang thực hiện. Không coi cấu trúc là biến đổi hình thái của động từ hay một dấu hiệu chỉ thời hiện tại.

**Lưu ý:** Phân biệt 在 trước động từ hành động với 在 đứng trước cụm chỉ địa điểm hoặc dùng làm động từ chỉ vị trí. Không thêm 正 độc lập vào mẫu đề cương này. Không áp dụng tiếp diễn một cách máy móc cho mọi động từ.

**Phần còn thiếu:** Chưa luyện phủ định, câu hỏi và thời điểm quy chiếu quá khứ/tương lai; giữ mẫu khẳng định cơ bản.

**Ngữ cảnh 1:** Nhìn thấy em gái đang uống nước.

**Ví dụ 1:** 妹妹在喝水。 — Mèimei zài hē shuǐ. — Em gái đang uống nước.

**Dấu hiệu:** 在 @1; progressive-zai; ngắt vế: không.

在 đứng trước 喝, biểu thị việc uống đang diễn ra.

在 trong câu này có chức năng nào?

- A. Nêu địa điểm
- B. Biểu thị đang thực hiện hành động
- C. Nối hai danh từ

Đáp án dự kiến: B. Sau 在 là 喝水 (hành động), không phải cụm địa điểm.

**Ngữ cảnh 2:** Trả lời về hoạt động hiện tại của nhóm.

**Ví dụ 2:** 我们正在学习汉语。 — Wǒmen zhèngzài xuéxí Hànyǔ. — Chúng tôi đang học tiếng Trung.

**Dấu hiệu:** 正在 @1; progressive-zhengzai; ngắt vế: không.

正在 đứng trước 学习汉语, cho biết việc học đang diễn ra.

Thành phần nào trực tiếp biểu thị tiếp diễn?

- A. 我们
- B. 汉语
- C. 正在

Đáp án dự kiến: C. 正在 là phó từ đứng trước động từ 学习.

**Ngữ cảnh 3:** Thấy anh trai đang nói qua điện thoại.

**Ví dụ 3:** 哥哥正在打电话。 — Gēge zhèngzài dǎ diànhuà. — Anh trai đang gọi điện thoại.

**Dấu hiệu:** 正在 @1; progressive-zhengzai; ngắt vế: không.

正在 đặt trước hành động 打电话. Cả mục từ 打电话 được giữ một token dữ liệu theo nguồn; cách viết Pinyin và tách từ trong văn bản cần kiểm riêng, không coi token là một âm tiết.

哥哥正在打电话 cho biết điều gì tại thời điểm đang nói?

- A. Đang gọi điện thoại
- B. Anh trai đã gọi điện xong
- C. Anh trai sắp gọi điện

Đáp án dự kiến: A. 正在 cho biết cuộc gọi đang diễn ra, không khẳng định đã hoàn thành hoặc chỉ sắp diễn ra.

### hsk1-grammar-partial-29 — Tiếp diễn với 在/正在…呢 (R1-388-07)

**Mục tiêu:** Nhận diện kết hợp phó từ trước động từ và trợ từ cuối câu, dùng trong lời kể đang diễn ra.

**Mẫu:** S + 在/正在 + V (+ O) + 呢。

在/正在 trực tiếp biểu thị tiếp diễn trong các mẫu này; 呢 cuối câu cho thấy tình huống đang được nhắc tới vẫn diễn ra và góp sắc thái hội thoại. Không nhất thiết phải dịch 呢 thành một từ riêng trong tiếng Việt. Đây là lời kể, không phải câu hỏi chỉ vì có 呢.

**Lưu ý:** Không tự thêm dấu hỏi chỉ vì có 呢, hoặc đưa 呢 lên trước động từ. Không suy rằng mọi câu có 呢 đều là câu tiếp diễn. Chỉ luyện cấu trúc được ghi ở đề cương, không thêm 正.

**Phần còn thiếu:** Cần thêm mẫu hội thoại nhiều lượt, ngữ điệu và audio; phân biệt 呢 hỏi tiếp với 呢 trong lời kể.

**Ngữ cảnh 1:** Nói cho người hỏi biết cô ấy đang xem phim.

**Ví dụ 1:** 她在看电影呢。 — Tā zài kàn diànyǐng ne. — Cô ấy đang xem phim.

**Dấu hiệu:** 在 @1, 呢 @4; progressive-zai-ne; ngắt vế: không.

在 trực tiếp chỉ tiếp diễn; 呢 ở cuối lời kể nhấn tình huống hiện thời.

在 và 呢 xuất hiện ở đâu?

- A. 在 trước động từ, 呢 cuối câu
- B. Cả hai trước động từ
- C. Cả hai sau tân ngữ

Đáp án dự kiến: A. Cấu trúc 在看电影呢 có 在 trước 看 và 呢 sau 电影.

**Ngữ cảnh 2:** Báo cho người khác biết em trai đang ăn.

**Ví dụ 2:** 弟弟正在吃包子呢。 — Dìdi zhèngzài chī bāozi ne. — Em trai đang ăn bánh bao.

**Dấu hiệu:** 正在 @1, 呢 @4; progressive-zhengzai-ne; ngắt vế: không.

正在 trực tiếp biểu thị việc ăn đang diễn ra; 呢 đứng cuối.

Khi nói 弟弟正在吃包子呢 để trả lời về hoạt động hiện tại, 呢 có vai trò gì?

- A. Đặt câu hỏi về món ăn
- B. Đánh dấu việc ăn đã kết thúc
- C. Nhấn tình huống đang diễn ra

Đáp án dự kiến: C. 正在 biểu thị tiếp diễn; 呢 góp sắc thái của lời kể về tình huống đang diễn ra.

**Ngữ cảnh 3:** Trả lời người đang hỏi bạn làm gì.

**Ví dụ 3:** 我正在写汉字呢。 — Wǒ zhèngzài xiě Hànzì ne. — Tôi đang viết chữ Hán.

**Dấu hiệu:** 正在 @1, 呢 @4; progressive-zhengzai-ne; ngắt vế: không.

正在 đứng trước 写汉字, 呢 đứng cuối câu. 写汉字 là phần hành động, không phải toàn bộ vị ngữ trong mọi cách phân tích.

Câu trên là lời kể về điều gì?

- A. Tôi không viết chữ Hán
- B. Tôi đang viết chữ Hán
- C. Tôi đã viết xong chữ Hán

Đáp án dự kiến: B. Động từ 写 có 正在 trước và 呢 cuối câu, nêu hành động hiện thời.

### hsk1-grammar-partial-30 — Tiếp diễn chỉ dùng 呢 cuối câu (R1-388-08)

**Mục tiêu:** Nhận diện lời kể hành động đang diễn ra chỉ có 呢 cuối câu trong ngữ cảnh rõ ràng.

**Mẫu:** S + V (+ O) + 呢。 (ngữ cảnh đang hỏi/miêu tả hoạt động)

Trong lời đáp về hoạt động hiện thời, mẫu S + V (+ O) + 呢 có thể diễn đạt hành động đang xảy ra dù không có 在/正在. Chính hành động và ngữ cảnh giúp xác định cách hiểu này. 呢 còn có những chức năng khác; không phải dấu hiệu tiếp diễn bắt buộc hay duy nhất.

**Lưu ý:** Không biến mọi câu có 呢 thành câu tiếp diễn; cụm danh từ + 呢 trong câu hỏi có thể hỏi tiếp hoặc hỏi vị trí. Không suy mọi câu có động từ + 呢 đều chỉ thời hiện tại nếu thiếu ngữ cảnh.

**Phần còn thiếu:** Cần luyện đối chiếu với câu hỏi 呢 và các ngữ cảnh khác, xác minh ngữ điệu bằng audio thật.

**Ngữ cảnh 1:** Trả lời câu hỏi mẹ đang làm gì lúc này.

**Ví dụ 1:** 妈妈看电视呢。 — Māma kàn diànshì ne. — Mẹ đang xem tivi.

**Dấu hiệu:** 呢 @3; progressive-ne-only; ngắt vế: không.

看电视 là hành động; 呢 cuối câu, cùng ngữ cảnh trả lời, cho phép hiểu tiếp diễn.

Trong ngữ cảnh này, câu diễn đạt điều gì?

- A. Mẹ muốn mua tivi
- B. Hỏi tivi ở đâu
- C. Mẹ đang xem tivi

Đáp án dự kiến: C. Câu kể về hoạt động hiện thời của mẹ, không phải câu hỏi vị trí.

**Ngữ cảnh 2:** Trả lời câu hỏi bố đang làm gì ngay lúc nói, trong tình huống đang gọi điện.

**Ví dụ 2:** 爸爸打电话呢。 — Bàba dǎ diànhuà ne. — Bố đang gọi điện thoại.

**Dấu hiệu:** 呢 @2; progressive-ne-only; ngắt vế: không.

Không có 在/正在; 呢 cuối lời kể và ngữ cảnh cho biết việc gọi điện đang diễn ra.

Trong 爸爸打电话呢, từ nào là trợ từ ngữ khí đứng cuối lời kể?

- A. 呢
- B. 爸爸
- C. 打电话

Đáp án dự kiến: A. 呢 là trợ từ cuối câu; 打电话 là hành động, không phải trợ từ.

**Ngữ cảnh 3:** Nghe thấy họ đang hát và nói cho bạn biết.

**Ví dụ 3:** 他们唱歌呢。 — Tāmen chàng gē ne. — Họ đang hát.

**Dấu hiệu:** 呢 @3; progressive-ne-only; ngắt vế: không.

唱歌 nêu hoạt động; 呢 kết hợp với ngữ cảnh hiện tại, không phải từ để hỏi.

Với ngữ cảnh nghe thấy họ hát ngay lúc nói, vì sao 他们唱歌呢 được hiểu là tiếp diễn?

- A. Vì 呢 đánh dấu hành động đã xong
- B. Vì lời kể hành động có 呢 và ngữ cảnh đang xảy ra
- C. Vì mọi câu có 呢 đều biểu thị tiếp diễn

Đáp án dự kiến: B. Nghĩa tiếp diễn được xác định từ cả câu và ngữ cảnh; 呢 không luôn đồng nghĩa với đang.

## Kiểm định và giới hạn
Xem [hồ sơ rà soát partial06](HSK1_GRAMMAR_PARTIAL_BATCH_06_REVIEW.md). Cải tiến 7 câu hỏi, chỉnh diễn giải/ngữ cảnh; đổi vị trí đáp án của bản nháp để tránh A–B–C lặp, vẫn cân bằng 5/5/5. Checker ghim cả câu mẫu/ngữ cảnh/prompt/toàn bộ lựa chọn theo từng câu; không thay cho phản biện ngữ nghĩa. Giữ ID, Hanzi, Pinyin, token, role, split, marker, bản dịch. Ledger chưa nghiệm thu.

5 nhóm/15 ví dụ/15 MCQ, 6 ngắt vế, 18 dấu hiệu, 15 ngữ cảnh, khóa A/B/C 5/5/5. Không trùng 112 mẫu trong các draft trước sau chuẩn hóa dấu câu/khoảng trắng. Tổng 30/35 partial có draft, 5 chưa có; reverse 30/35/9 giữ nguyên. Chưa nhập hoặc nghiệm thu; cần phản biện độc lập, ledger, nguồn/quyền, audio/device/owner. Checker đối chiếu chính xác dấu phẩy trong Hanzi và Pinyin, ranh giới token, marker, đáp án biên tập và JSON/Markdown; không phải kiểm tra ngữ nghĩa hay chấm điểm HSK.

```sh
node scripts/check-hsk1-grammar-partial06.mjs
node --test tests/hsk1-grammar-partial06-test.mjs
node scripts/check-hsk1-grammar-partial06.mjs --reference /private/hsk3_all.json
```
Default integrity-only exit0, sourceCheck NOT_RUN; optional source chỉ đọc projection và token, invalid exit2, không --apply. NOT IMPORTED / NOT APPROVED.
