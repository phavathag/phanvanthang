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

也 là phó từ đứng trong vế sau, trước vị ngữ trong các mẫu này. Nó liên hệ thông tin tương đồng với vế trước: hai người có cùng sở thích/khả năng hoặc hai vật có cùng đặc điểm. Hai vế cùng được khẳng định, không biểu thị nguyên nhân hay thứ tự thời gian.

**Lưu ý:** Không dùng 也 như liên từ 和 nối trực tiếp hai danh từ. Không đòi hai vế phải dùng mọi từ giống nhau trong tất cả ngữ cảnh. Không coi 也 và 还 là hai từ luôn thay thế được cho nhau.

**Phần còn thiếu:** Cần luyện thêm vế phủ định và các tình huống chủ ngữ giống nhau; chưa bao quát toàn bộ quan hệ song song.

**Ngữ cảnh 1:** Nói về sở thích của bố và mẹ.

**Ví dụ 1:** 爸爸喜欢喝茶，妈妈也喜欢喝茶。 — Bàba xǐhuan hē chá, māma yě xǐhuan hē chá. — Bố thích uống trà, mẹ cũng thích uống trà.

**Dấu hiệu:** 也 @5; parallel-ye; ngắt vế: 4.

也 trước 喜欢 ở vế sau cho biết mẹ có cùng sở thích với bố.

Hai vế có quan hệ gì?

- A. Cùng sở thích
- B. Nguyên nhân và kết quả
- C. Hai lựa chọn loại trừ nhau

Đáp án dự kiến: A. 也 đánh dấu điểm tương đồng, không yêu cầu chọn một trong hai.

**Ngữ cảnh 2:** Giới thiệu khả năng viết của hai em.

**Ví dụ 2:** 弟弟会写汉字，妹妹也会写汉字。 — Dìdi huì xiě Hànzì, mèimei yě huì xiě Hànzì. — Em trai biết viết chữ Hán, em gái cũng biết viết chữ Hán.

**Dấu hiệu:** 也 @5; parallel-ye; ngắt vế: 4.

也 đứng trước 会 ở vế sau, không đứng trước chủ ngữ 妹妹.

Trong vế sau, 也 đứng trước thành phần nào?

- A. 妹妹
- B. 会
- C. 汉字

Đáp án dự kiến: B. 也 bổ nghĩa cho vị ngữ 会写汉字.

**Ngữ cảnh 3:** So sánh giá hai quyển sách.

**Ví dụ 3:** 这本书很贵，那本书也很贵。 — Zhè běn shū hěn guì, nà běn shū yě hěn guì. — Quyển sách này đắt, quyển sách kia cũng đắt.

**Dấu hiệu:** 也 @8; parallel-ye; ngắt vế: 5.

也 rất tự nhiên trước cụm tính từ 很贵; hai sách có chung đặc điểm về giá.

Vế sau cho biết điều gì về 那本书?

- A. Quyển sách kia rẻ hơn
- B. Quyển sách kia chưa được bán
- C. Quyển sách kia cũng đắt

Đáp án dự kiến: C. 也很贵 nêu đặc điểm tương đồng, không khẳng định giá hai quyển bằng nhau.

### hsk1-grammar-partial-27 — Câu ghép song song với 还 (R1-388-03)

**Mục tiêu:** Dùng 还 ở vế sau để bổ sung một thông tin cùng chủ thể trong ngữ cảnh liệt kê.

**Mẫu:** S + vị ngữ 1，(S) + 还 + vị ngữ 2; trong mẫu này lược chủ ngữ lặp.

还 đọc hái, bổ sung thông tin vào điều đã nêu. Ba mẫu nêu thêm dự định, khả năng hoặc quan hệ gia đình của cùng chủ thể. Vế sau có thể lược chủ ngữ khi đã rõ. Không suy hai hoạt động phải xảy ra theo thứ tự hay nhất thiết có quan hệ tăng tiến.

**Lưu ý:** Phân biệt hái với huán nghĩa trả lại, và nghĩa bổ sung với nghĩa vẫn còn. Không thay 还 bằng 和 để nối hai vị ngữ một cách máy móc; không dạy 还 chỉ có thể dùng cùng một chủ ngữ trong mọi ngữ cảnh.

**Phần còn thiếu:** Cần luyện thêm chủ ngữ hiển ngôn ở vế sau và các ngữ cảnh phân biệt 也 với 还; chưa gán chỉ số nghĩa.

**Ngữ cảnh 1:** Liệt kê những món muốn mua.

**Ví dụ 1:** 我想买手机，还想买电脑。 — Wǒ xiǎng mǎi shǒujī, hái xiǎng mǎi diànnǎo. — Tôi muốn mua điện thoại, còn muốn mua máy tính nữa.

**Dấu hiệu:** 还 @4; parallel-hai; ngắt vế: 4.

还 bổ sung dự định mua máy tính; chủ ngữ 我 được hiểu tiếp ở vế sau.

还 bổ sung thông tin nào?

- A. Muốn mua máy tính
- B. Đã trả lại điện thoại
- C. Không muốn mua gì nữa

Đáp án dự kiến: A. 还想买电脑 nêu thêm một dự định; không khẳng định đã mua.

**Ngữ cảnh 2:** Nói về hai khả năng của chị gái.

**Ví dụ 2:** 姐姐会唱歌，还会写汉字。 — Jiějie huì chàng gē, hái huì xiě Hànzì. — Chị gái biết hát, còn biết viết chữ Hán nữa.

**Dấu hiệu:** 还 @4; parallel-hai; ngắt vế: 4.

还 đứng trước 会, thêm một khả năng của 姐姐.

Vế sau bổ sung khả năng nào?

- A. Biết uống trà
- B. Biết viết chữ Hán
- C. Biết mua máy tính

Đáp án dự kiến: B. 还会写汉字 bổ sung khả năng viết, không biểu thị hành động đang diễn ra.

**Ngữ cảnh 3:** Giới thiệu anh chị em của một người.

**Ví dụ 3:** 他有一个姐姐，还有一个哥哥。 — Tā yǒu yī gè jiějie, hái yǒu yī gè gēge. — Anh ấy có một chị gái, còn có một anh trai nữa.

**Dấu hiệu:** 还 @5; parallel-hai; ngắt vế: 5.

还 bổ sung thông tin có anh trai; 有 là động từ chỉ sở hữu/quan hệ trong câu.

还 ở đây biểu thị điều gì?

- A. Trả lại một vật
- B. Hành động đang tiếp diễn
- C. Có thêm một thông tin về gia đình

Đáp án dự kiến: C. 还 là hái bổ sung ý; không phải huán.

### hsk1-grammar-partial-28 — Tiếp diễn với 在 hoặc 正在 (R1-388-06)

**Mục tiêu:** Nhận diện 在/正在 trước động từ trong lời kể một hành động đang diễn ra, không có 呢.

**Mẫu:** S + 在/正在 + V (+ O)。

在 hoặc 正在 đặt trước hành động để biểu đạt hành động đang diễn ra tại thời điểm quy chiếu. Trong lô này, ngữ cảnh là hiện tại. 正在 có thể nhấn vào việc đang thực hiện. Không coi cấu trúc là biến đổi hình thái của động từ hay một dấu hiệu chỉ thời hiện tại.

**Lưu ý:** 在 trước địa điểm có chức năng khác với 在 trước động từ trong các mẫu này. Không thêm 正 độc lập vì không thuộc đúng dòng đề cương đang đối chiếu. Không khái quát tuyệt đối về mọi động từ trạng thái.

**Phần còn thiếu:** Chưa luyện phủ định, câu hỏi và thời điểm quy chiếu quá khứ/tương lai; giữ mẫu khẳng định cơ bản.

**Ngữ cảnh 1:** Nhìn thấy em gái đang uống nước.

**Ví dụ 1:** 妹妹在喝水。 — Mèimei zài hē shuǐ. — Em gái đang uống nước.

**Dấu hiệu:** 在 @1; progressive-zai; ngắt vế: không.

在 đứng trước 喝, biểu thị việc uống đang diễn ra.

在 trong câu này có chức năng nào?

- A. Biểu thị đang thực hiện hành động
- B. Nêu địa điểm
- C. Nối hai danh từ

Đáp án dự kiến: A. Sau 在 là 喝水 (hành động), không phải cụm địa điểm.

**Ngữ cảnh 2:** Trả lời về hoạt động hiện tại của nhóm.

**Ví dụ 2:** 我们正在学习汉语。 — Wǒmen zhèngzài xuéxí Hànyǔ. — Chúng tôi đang học tiếng Trung.

**Dấu hiệu:** 正在 @1; progressive-zhengzai; ngắt vế: không.

正在 đứng trước 学习汉语, cho biết việc học đang diễn ra.

Thành phần nào trực tiếp biểu thị tiếp diễn?

- A. 我们
- B. 正在
- C. 汉语

Đáp án dự kiến: B. 正在 là phó từ đứng trước động từ 学习.

**Ngữ cảnh 3:** Thấy anh trai đang nói qua điện thoại.

**Ví dụ 3:** 哥哥正在打电话。 — Gēge zhèngzài dǎ diànhuà. — Anh trai đang gọi điện thoại.

**Dấu hiệu:** 正在 @1; progressive-zhengzai; ngắt vế: không.

正在 bổ nghĩa cho hành động 打电话; mục từ 打电话 được giữ một token với Pinyin có khoảng trắng.

Câu kể anh trai đang làm gì?

- A. Đã tắt điện thoại
- B. Sắp mua điện thoại
- C. Đang gọi điện thoại

Đáp án dự kiến: C. 正在打电话 cho biết hành động đang diễn ra, không phải đã hoàn thành.

### hsk1-grammar-partial-29 — Tiếp diễn với 在/正在…呢 (R1-388-07)

**Mục tiêu:** Nhận diện kết hợp phó từ trước động từ và trợ từ cuối câu, dùng trong lời kể đang diễn ra.

**Mẫu:** S + 在/正在 + V (+ O) + 呢。

在/正在 trực tiếp biểu thị tiếp diễn; 呢 cuối câu có thể nhấn vào tình huống đang diễn ra và tạo sắc thái hội thoại. Trong các lời kể dưới đây, 呢 không phải dấu hỏi. Không gán nghĩa đang hoàn toàn cho riêng 呢 khi đã có phó từ.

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

Trong lời kể này, 呢 có chức năng nào?

- A. Hỏi bánh bao ở đâu
- B. Nhấn tình huống đang diễn ra
- C. Biểu thị đã ăn xong

Đáp án dự kiến: B. 正在 nêu tiếp diễn, 呢 góp sắc thái hội thoại; không biểu thị hoàn thành.

**Ngữ cảnh 3:** Trả lời người đang hỏi bạn làm gì.

**Ví dụ 3:** 我正在写汉字呢。 — Wǒ zhèngzài xiě Hànzì ne. — Tôi đang viết chữ Hán.

**Dấu hiệu:** 正在 @1, 呢 @4; progressive-zhengzai-ne; ngắt vế: không.

正在 và 呢 bao quanh phần vị ngữ hành động 写汉字 theo mẫu đã học.

Câu trên là lời kể về điều gì?

- A. Tôi không viết chữ Hán
- B. Tôi đã viết xong chữ Hán
- C. Tôi đang viết chữ Hán

Đáp án dự kiến: C. Động từ 写 có 正在 trước và 呢 cuối câu, nêu hành động hiện thời.

### hsk1-grammar-partial-30 — Tiếp diễn chỉ dùng 呢 cuối câu (R1-388-08)

**Mục tiêu:** Nhận diện lời kể hành động đang diễn ra chỉ có 呢 cuối câu trong ngữ cảnh rõ ràng.

**Mẫu:** S + V (+ O) + 呢。 (ngữ cảnh đang hỏi/miêu tả hoạt động)

Trong lời đáp về hoạt động hiện thời, câu có động từ hành động và 呢 cuối câu có thể diễn đạt việc đang xảy ra dù không có 在/正在. Ngữ cảnh là một phần cần thiết để hiểu nghĩa. Đây là một cách dùng của 呢, không phải nghĩa duy nhất.

**Lưu ý:** Không biến mọi câu có 呢 thành câu tiếp diễn; cụm danh từ + 呢 trong câu hỏi có thể hỏi tiếp hoặc hỏi vị trí. Không suy mọi câu có động từ + 呢 đều chỉ thời hiện tại nếu thiếu ngữ cảnh.

**Phần còn thiếu:** Cần luyện đối chiếu với câu hỏi 呢 và các ngữ cảnh khác, xác minh ngữ điệu bằng audio thật.

**Ngữ cảnh 1:** Trả lời câu hỏi mẹ đang làm gì lúc này.

**Ví dụ 1:** 妈妈看电视呢。 — Māma kàn diànshì ne. — Mẹ đang xem tivi.

**Dấu hiệu:** 呢 @3; progressive-ne-only; ngắt vế: không.

看电视 là hành động; 呢 cuối câu, cùng ngữ cảnh trả lời, cho phép hiểu tiếp diễn.

Trong ngữ cảnh này, câu diễn đạt điều gì?

- A. Mẹ đang xem tivi
- B. Mẹ muốn mua tivi
- C. Hỏi tivi ở đâu

Đáp án dự kiến: A. Câu kể về hoạt động hiện thời của mẹ, không phải câu hỏi vị trí.

**Ngữ cảnh 2:** Trả lời người hỏi bố đang làm gì.

**Ví dụ 2:** 爸爸打电话呢。 — Bàba dǎ diànhuà ne. — Bố đang gọi điện thoại.

**Dấu hiệu:** 呢 @2; progressive-ne-only; ngắt vế: không.

Không có 在/正在; 呢 cuối lời kể và ngữ cảnh cho biết việc gọi điện đang diễn ra.

Dấu hiệu ngữ khí cuối lời kể là từ nào?

- A. 爸爸
- B. 呢
- C. 打电话

Đáp án dự kiến: B. 呢 là trợ từ cuối câu; 打电话 là hành động.

**Ngữ cảnh 3:** Nghe thấy họ đang hát và nói cho bạn biết.

**Ví dụ 3:** 他们唱歌呢。 — Tāmen chàng gē ne. — Họ đang hát.

**Dấu hiệu:** 呢 @3; progressive-ne-only; ngắt vế: không.

唱歌 nêu hoạt động; 呢 kết hợp với ngữ cảnh hiện tại, không phải từ để hỏi.

Vì sao hiểu câu là tiếp diễn?

- A. Vì có từ chỉ hoàn thành
- B. Vì 呢 luôn có nghĩa đang
- C. Vì lời kể hành động có 呢 và ngữ cảnh đang xảy ra

Đáp án dự kiến: C. Phải xét hành động và ngữ cảnh; không khái quát nghĩa của mọi 呢.

## Kiểm định và giới hạn
5 nhóm/15 ví dụ/15 MCQ, 6 ngắt vế, 18 dấu hiệu, 15 ngữ cảnh, khóa A/B/C 5/5/5. Không trùng 112 mẫu trong các draft trước sau chuẩn hóa dấu câu/khoảng trắng. Tổng 30/35 partial có draft, 5 chưa có; reverse 30/35/9 giữ nguyên. Chưa nhập hoặc nghiệm thu; cần phản biện độc lập, ledger, nguồn/quyền, audio/device/owner. Checker đối chiếu chính xác dấu phẩy trong Hanzi và Pinyin, ranh giới token, marker, đáp án biên tập và JSON/Markdown; không phải kiểm tra ngữ nghĩa hay chấm điểm HSK.

```sh
node scripts/check-hsk1-grammar-partial06.mjs
node --test tests/hsk1-grammar-partial06-test.mjs
node scripts/check-hsk1-grammar-partial06.mjs --reference /private/hsk3_all.json
```
Default integrity-only exit0, sourceCheck NOT_RUN; optional source chỉ đọc projection và token, invalid exit2, không --apply. NOT IMPORTED / NOT APPROVED.
