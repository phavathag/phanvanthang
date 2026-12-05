# HSK1 — bổ sung chức năng ngữ pháp còn thiếu một phần, lô 02
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Đọc lại text tệp Project `新版HSK考试大纲1219.pdf`, PDF386 (in383), và `hsk3_0_grammar_curriculum_hsk1_v2.json` đủ 2199 dòng. Đối chiếu [reverse](HSK1_GRAMMAR_REVERSE.md): R1-386-06 (G20 không bao đủ tám từ ly hợp), 13 (G12/G52/G63/G64 phân tán 时量词), 14 (G23 gộp 最 ngoài nhóm), 17 (G61 gộp 正), 18 (G26 gộp 常/常常/还 và chưa tách nghĩa 再1). Đề cương xác định phạm vi, bài giảng và ví dụ là AI soạn; không chép bài mẫu G20/G26. Phân biệt nguồn tham khảo và giải thích biên tập. 5 mục mới cộng 5 mục lô01 = 10/35 partial có draft bổ sung, chưa đủ căn cứ đóng phạm vi, không đổi reverse 30 direct/35 partial/9 gap.

CC-CEDICT Project đối chiếu 15 mục: 看病 78462, 睡觉 78898, 说话 101718, 上课 1840, 下课 2070, 上班 1776, 下班 2030, 生病 74725, 再 12366, 正在 60575, 分 13462/13463, 真 78503, 太 29092, 很 40074, 非常 118187. Tra trực tiếp (2026-12-04) [BLCU 离合词及其教学](https://manage.eblcu.cn/specls/cls/401053/course/1/1/sid003.htm), [Hán Điển 再](https://zdic.net/hans/%E5%86%8D), [正在](https://zdic.net/hant/%E6%AD%A3%E5%9C%A8), [太](https://zdic.net/hans/%E5%A4%AA). BLCU hỗ trợ khái niệm chèn thành phần của ly hợp; từ điển hỗ trợ nghĩa/cách dùng cụ thể, không thay xác minh phạm vi và chỉ số nghĩa chính thức. Các lượng từ khác dựa vào đề cương + source vocabulary + G12/G52/G63/G64, chưa tra riêng toàn bộ từ điển trong lượt này. Chưa phản biện độc lập. Container ClientError khi thử render PDF386; text Project đọc được, chưa xác minh ảnh/bytes Project với bản công khai.

Đọc lại 300 record hsk3_all.json dòng1–303, hash projection khớp crosswalk. Chỉ dùng referenceId/Hanzi/Pinyin; không officialNumber khi migration BLOCKED. Reference ID không phải ID learner/số mục chính thức. Pinyin theo mục từ nguồn, có khoảng cách theo token và dấu câu, không tự gán biến điệu giọng nói; ví dụ ngày/giờ là tình huống giả định. Split là metadata biên tập riêng: start inclusive/end exclusive (index token từ 0), chỉ có ở 看了病; không cấp ID cho cả cụm tách.

## Bài giảng dự thảo

### hsk1-grammar-partial-06 — Từ ly hợp trong sinh hoạt (R1-386-06)

**Mục tiêu:** Hiểu tám từ ly hợp trong tình huống sinh hoạt; nhận diện một dạng tách có 了.

**Mẫu:** Dạng liền: 看病/睡觉/...; dạng tách minh họa: 看 + 了 + 病.

Các từ trong nhóm có hai thành phần liên hệ chặt, thường có quan hệ động từ – tân ngữ. Một số cách dùng cho phép chèn thành phần vào giữa; 看病 có mẫu 看了病 trong câu kể việc đi khám đã xảy ra. 上课/下课 liên quan vào học hoặc tan học; 上班/下班 liên quan đi làm, bắt đầu ca hoặc tan làm. Giờ bắt đầu/kết thúc trong ví dụ là ngữ cảnh cụ thể, không phải nghĩa duy nhất của từ. 生病 là bị ốm; 看病 có thể là người bệnh đi khám hoặc bác sĩ khám bệnh, tùy chủ thể.

**Lưu ý:** Không bắt buộc tách mọi từ ly hợp khi có 了, không suy mọi động từ hai chữ đều có thể tách hoặc mọi dạng tách đều tự nhiên. 了 sau cả cụm và 了 chèn giữa không mặc nhiên tương đương; 看了病 ở ví dụ 2 là một cách kể sự việc, không phải mẫu duy nhất. Pinyin cụm liền theo mục từ dự án; dạng tách có khoảng cách từ.

**Phần còn thiếu:** Đã có ví dụ cho đủ tám mục, một dạng tách minh họa. Còn phải rà khả năng tách và phối hợp trợ từ/thời lượng riêng của từng từ; không gộp các từ ngoài danh sách này vào mục chính thức.

**Ví dụ 1:** 她生病了，想去医院看病。 — Tā shēngbìng le, xiǎng qù yīyuàn kànbìng. — Cô ấy bị ốm rồi, muốn đến bệnh viện khám bệnh.

生病 chỉ tình trạng bị ốm; 看病 là đi khám trong ngữ cảnh này.

Trong câu, 生病 và 看病 lần lượt biểu thị điều gì?

- A. Đi khám; bị ốm
- B. Bị ốm; đi khám bệnh
- C. Bị ốm; đi học

Đáp án dự kiến: B. 生病了 nêu tình trạng bị ốm; 看病 trong tình huống của người bệnh là đi khám.

**Ví dụ 2:** 昨天我去医院看了病。 — Zuótiān wǒ qù yīyuàn kàn le bìng. — Hôm qua tôi đã đến bệnh viện khám bệnh.

看了病 là dạng tách của 看病 trong câu này; 了 nằm giữa 看 và 病. (Span token 4–6: 看 + 了 + 病.)

Trong 看了病, 了 nằm ở vị trí nào?

- A. Giữa 看 và 病
- B. Trước 看
- C. Sau 病

Đáp án dự kiến: A. Chuỗi 看 + 了 + 病 biểu thị một cách dùng tách. Không kết luận mọi dạng 了 sau cụm đều sai.

**Ví dụ 3:** 上午八点上课，十点下课。 — Shàngwǔ bā diǎn shàngkè, shí diǎn xiàkè. — Buổi sáng vào học lúc tám giờ, tan học lúc mười giờ.

上课 và 下课 là hai hoạt động có quan hệ với buổi học.

下课 trong lịch này chỉ sự kiện nào?

- A. Bắt đầu đi làm
- B. Bắt đầu buổi học
- C. Kết thúc buổi học

Đáp án dự kiến: C. 下课 chỉ lúc kết thúc buổi học; 上课 chỉ vào học.

**Ví dụ 4:** 爸爸七点上班，下午五点下班。 — Bàba qī diǎn shàngbān, xiàwǔ wǔ diǎn xiàbān. — Bố bắt đầu làm việc lúc bảy giờ, tan làm lúc năm giờ chiều.

上班/下班 chỉ thời điểm bắt đầu và kết thúc làm việc trong câu.

Cặp từ chỉ bắt đầu làm việc và tan làm là gì?

- A. 上课、下课
- B. 上班、下班
- C. 看病、生病

Đáp án dự kiến: B. 上班 và 下班 nói về việc làm, không phải buổi học hay bệnh.

**Ví dụ 5:** 妈妈在睡觉。 — Māma zài shuìjiào. — Mẹ đang ngủ.

睡觉 dùng dạng liền trong câu biểu thị hoạt động đang diễn ra.

Từ ly hợp nào được dùng dạng liền trong 妈妈在睡觉?

- A. 妈妈
- B. 在
- C. 睡觉

Đáp án dự kiến: C. 睡觉 là từ ly hợp dùng liền ở đây; 妈妈 là chủ ngữ, 在 biểu thị đang diễn ra.

**Ví dụ 6:** 他们在说话。 — Tāmen zài shuōhuà. — Họ đang nói chuyện.

说话 dùng liền để nêu hành động nói chuyện.

Trong 他们在说话, từ ly hợp nào đứng sau 在?

- A. 说话
- B. 他们
- C. 在

Đáp án dự kiến: A. 说话 là từ ly hợp dùng liền; 在 đứng trước để biểu thị hoạt động đang diễn ra.

### hsk1-grammar-partial-07 — Lượng từ thời gian (R1-386-13)

**Mục tiêu:** Phân biệt ngày trong lịch, tuổi, giờ/phút trên đồng hồ và khoảng thời gian.

**Mẫu:** Tháng + số + 日/号; số + 岁; số + 点 + số + 分; số + 年/天.

日/号 trong hai mẫu ngày tháng nêu ngày trong lịch; 日 thường gặp trong văn bản và 号 thường gặp trong giao tiếp, không phải phân chia tuyệt đối. 岁 nêu tuổi. 点/分 trong mẫu giờ giấc nêu mốc giờ/phút; 年/天 có thể đo khoảng thời gian trong ví dụ, cũng có thể dùng trong biểu thức lịch ở ngữ cảnh khác. Dùng 零 khi nêu phút 05 trong mẫu này.

**Lưu ý:** Không thêm 个 vào 三年/两天/六岁 trong các mẫu cơ bản này. 九点零五分 là mốc 9:05 trên đồng hồ, không phải khoảng thời gian dài 9 giờ 5 phút. Không coi mọi 分 là phút vì từ có nhiều nghĩa. Không nói 两点 là cách biểu đạt duy nhất trong mọi ngữ cảnh. Pinyin ví dụ giữ dạng mục từ; mốc ngày giờ là tình huống giả định.

**Phần còn thiếu:** Đã minh họa đủ 7 mục; còn rà ngày/giờ và cấu trúc thời lượng ở các mục câu tương ứng PDF387–388; không đưa 一刻/差 vào phần này.

**Ví dụ 1:** 我五月三日去医院。 — Wǒ wǔ yuè sān rì qù yīyuàn. — Tôi đi bệnh viện vào ngày 3 tháng 5.

Ví dụ lịch hẹn giả định: 日 đi sau số ngày trong tháng.

三日 trong mẫu 五月三日 chỉ gì?

- A. Khoảng ba tháng
- B. Ba giờ
- C. Ngày mùng ba trong tháng

Đáp án dự kiến: C. 五月三日 là ngày 3 tháng 5 trong lịch; không phải khoảng ba ngày.

**Ví dụ 2:** 他六月八号来。 — Tā liù yuè bā hào lái. — Anh ấy đến vào ngày 8 tháng 6.

Ví dụ lịch giả định: 号 chỉ ngày trong tháng.

八号 trong câu chỉ gì?

- A. Ngày mùng tám trong tháng
- B. Tám giờ
- C. Tám tuổi

Đáp án dự kiến: A. 六月八号 là ngày 8 tháng 6; 号 không phải 点 hay 岁.

**Ví dụ 3:** 我妹妹今年六岁。 — Wǒ mèimei jīnnián liù suì. — Em gái tôi năm nay sáu tuổi.

六岁 nêu tuổi; 今年 xác định năm đang xét.

岁 dùng với số 六 để biểu thị điều gì?

- A. Ngày sinh
- B. Tuổi
- C. Số giờ

Đáp án dự kiến: B. 六岁 là sáu tuổi, không phải sáu ngày hay sáu giờ.

**Ví dụ 4:** 上午九点零五分上课。 — Shàngwǔ jiǔ diǎn líng wǔ fēn shàngkè. — Buổi sáng vào học lúc 9 giờ 05 phút.

点 và 分 biểu thị mốc đồng hồ; 零 báo phút 05.

Trong 九点零五分, 分 dùng làm đơn vị gì trên đồng hồ?

- A. Giờ
- B. Ngày
- C. Phút

Đáp án dự kiến: C. 点 xác định giờ, 分 xác định phút; toàn cụm là 9 giờ 05 phút.

**Ví dụ 5:** 我在中国学习了三年。 — Wǒ zài Zhōngguó xuéxí le sān nián. — Tôi đã học ở Trung Quốc ba năm.

三年 chỉ khoảng thời gian học; không tự suy hoạt động đã kết thúc hẳn.

三年 trong câu dùng để biểu thị điều gì?

- A. Ba tuổi
- B. Khoảng thời gian ba năm
- C. Năm thứ ba của một lịch

Đáp án dự kiến: B. 三年 là lượng thời gian của hoạt động 学习, không phải tuổi.

**Ví dụ 6:** 我想休息两天。 — Wǒ xiǎng xiūxi liǎng tiān. — Tôi muốn nghỉ hai ngày.

两天 chỉ khoảng thời gian muốn nghỉ.

两天 trực tiếp nêu điều gì?

- A. Khoảng thời gian muốn nghỉ
- B. Hai giờ
- C. Ngày mùng hai trong tháng

Đáp án dự kiến: A. 两天 là hai ngày, ở đây đo thời lượng nghỉ.

### hsk1-grammar-partial-08 — Phó từ mức độ cơ bản (R1-386-14)

**Mục tiêu:** Hiểu tác dụng của bốn phó từ trước vị ngữ trong ngữ cảnh cơ bản.

**Mẫu:** 很/非常 + tính từ hoặc một số động từ tâm lý; 真 + tính từ; 太 + tính từ + 了 trong mẫu cảm thán.

很 thường biểu thị mức độ hoặc giúp câu vị ngữ tính từ tự nhiên, không nhất thiết nhấn mạnh rất trong mọi câu. 非常 nhấn mạnh mức độ; 真 trong ví dụ nhấn mạnh đánh giá, thường có sắc thái cảm thán; 太...了 có thể thể hiện mức độ quá cao hoặc cảm thán mạnh tùy tình huống. Các phó từ đứng trước thành phần được bổ nghĩa trong mẫu.

**Lưu ý:** Không lập thang cứng buộc 很/真/太/非常 luôn có cùng thứ tự mức độ. 太 không luôn mang ý chê và không bắt buộc có 了 ở mọi cấu trúc. Không mở rộng 最 ở phần HSK1 này. Có thể biến điệu thanh 3 trong lời nói, không thay đổi Pinyin mục từ hoặc tự chấm âm.

**Phần còn thiếu:** Bổ sung bốn phó từ thuộc nhóm; 有（一）点儿 đã có draft riêng, vẫn phải rà kết hợp với vị ngữ, phủ định và ngữ dụng.

**Ví dụ 1:** 今天很热。 — Jīntiān hěn rè. — Hôm nay nóng.

很 đứng trước 热, câu có thể là nhận xét thông thường hoặc nhấn mức độ tùy ngữ cảnh.

很 trong câu đứng trước từ nào để bổ nghĩa?

- A. 今天
- B. 热
- C. Không có từ được bổ nghĩa

Đáp án dự kiến: B. 很 bổ nghĩa cho 热 trong vị ngữ, không bổ nghĩa cho 今天.

**Ví dụ 2:** 这件衣服太贵了！ — Zhè jiàn yīfu tài guì le! — Chiếc áo này đắt quá!

太...了 biểu thị cảm thán về mức giá cao.

Người nói trực tiếp bày tỏ nhận xét gì?

- A. Quần áo quá rẻ
- B. Quần áo đã được mua
- C. Quần áo đắt quá

Đáp án dự kiến: C. 太贵了 thể hiện đánh giá mức giá cao; câu không nói đã mua.

**Ví dụ 3:** 这个包子真好吃！ — Zhège bāozi zhēn hǎochī! — Cái bánh bao này ngon thật!

真 nhấn mạnh đánh giá của người nói trước 好吃.

真 trong câu có tác dụng nào?

- A. Nhấn mạnh lời khen ngon
- B. Chỉ thời điểm ăn
- C. Phủ định lời khen

Đáp án dự kiến: A. 真好吃 là lời nhận xét cảm thán, nhấn mạnh sự ngon.

**Ví dụ 4:** 我非常喜欢汉语。 — Wǒ fēicháng xǐhuan Hànyǔ. — Tôi rất thích tiếng Trung.

非常 đứng trước 喜欢, một động từ biểu thị tâm lý.

非常 bổ nghĩa trực tiếp cho thành phần nào?

- A. 喜欢
- B. 我
- C. 汉语

Đáp án dự kiến: A. 非常喜欢 biểu thị mức độ yêu thích, không bổ nghĩa cho danh từ 汉语.

### hsk1-grammar-partial-09 — Phó từ biểu thị đang diễn ra (R1-386-17)

**Mục tiêu:** Nhận biết 在 và 正在 trước hành động đang diễn ra.

**Mẫu:** Chủ ngữ + 在/正在 + động từ (có thể kèm tân ngữ).

在 và 正在 trong mẫu đứng trước vị ngữ chỉ hành động đang diễn ra ở thời điểm được nói tới. 正在 làm rõ tính đang diễn ra. 在 còn có chức năng chỉ nơi chốn khi đứng trước cụm nơi chốn; cần nhìn thành phần theo sau và ngữ cảnh.

**Lưu ý:** Không đồng nhất mọi 在 với nghĩa đang. Không cần thêm 呢 trong hai câu này; không đưa 正 dùng riêng vào mẫu HSK1 đang kiểm. Không dùng quy tắc tuyệt đối rằng mọi động từ đều đi được với 正在 hoặc mọi trạng thái đều cấm; chọn hành động có ngữ cảnh rõ.

**Phần còn thiếu:** Hai mẫu khẳng định cơ bản; chức năng giới từ 在, phủ định, 在/正在...呢 và 呢 đứng riêng cần rà theo các đơn vị khác.

**Ví dụ 1:** 他在写汉字。 — Tā zài xiě Hànzì. — Anh ấy đang viết chữ Hán.

在 đứng trước hành động 写汉字.

在 trong câu này biểu thị gì?

- A. Nơi ở của anh ấy
- B. Hành động đã kết thúc
- C. Hành động đang diễn ra

Đáp án dự kiến: C. 在 + 写汉字 chỉ hành động đang viết; câu không nêu địa điểm.

**Ví dụ 2:** 姐姐正在做饭。 — Jiějie zhèngzài zuò fàn. — Chị gái đang nấu cơm.

正在 đứng trước 做饭 và biểu thị hành động nấu cơm đang diễn ra.

正在 trong câu cho biết điều gì?

- A. Chị đã nấu xong
- B. Chị đang nấu cơm
- C. Chị sẽ không nấu

Đáp án dự kiến: B. 正在做饭 nói việc nấu cơm đang diễn ra, không khẳng định đã xong.

### hsk1-grammar-partial-10 — Phó từ lặp lại 再 (R1-386-18)

**Mục tiêu:** Dùng 再 trước một hành động dự định hoặc được đề nghị thực hiện lại.

**Mẫu:** 再 + động từ; mốc thời gian + 再 + động từ.

Trong hai tình huống này, 再 biểu thị hành động lặp lại dự kiến hoặc lời đề nghị lặp lại. Khi chưa nghe rõ lời vừa nói, có thể yêu cầu nói lại; khi đã đến một nơi và hẹn quay lại, có thể dùng 再来. Đây là ứng viên cách dạy nghĩa tần suất 再1 theo nhóm đề cương, không thay thế xác minh toàn bộ chỉ số nghĩa.

**Lưu ý:** Không dạy quy tắc tuyệt đối 再 chỉ dùng cho tương lai hoặc gộp mọi nghĩa nối tiếp/trình tự của 再 vào bài này. Không nhầm 再 (lại) với 在 (đang/trong, ở); hai từ đồng âm zài. 一下 ở lời yêu cầu có tác dụng làm nhẹ giọng, không nhất thiết nêu thời lượng chính xác. Dạng từ điển CC-CEDICT yīxià; nguồn dự án ghi yíxià theo biến điệu. Giữ cách ghi của nguồn trong mẫu, chưa nghiệm thu âm thanh.

**Phần còn thiếu:** Còn rà ranh giới chỉ số 再1 với nghĩa khác trong đề cương và các câu nhiều vế; không đưa 又/常/常常 vào nội dung chấm HSK1 ở lô này.

**Ví dụ 1:** 请再说一下。 — Qǐng zài shuō yíxià. — Xin nói lại giúp tôi.

Tình huống vừa nghe chưa rõ; 再 biểu thị lặp lại, 一下 làm nhẹ lời yêu cầu.

Trong tình huống vừa nghe chưa rõ, 再 nói đến điều gì?

- A. Đề nghị nói lại
- B. Đang ở một địa điểm
- C. Đã nói xong và không nói nữa

Đáp án dự kiến: A. 再 + 说 biểu thị đề nghị thực hiện lại hành động nói.

**Ví dụ 2:** 我下午再来。 — Wǒ xiàwǔ zài lái. — Buổi chiều tôi sẽ quay lại.

Tình huống người nói đã đến vào buổi sáng và đang hẹn trở lại; 再 biểu thị lặp lại.

Trong tình huống đã đến buổi sáng, câu nói dự định gì?

- A. Đã đến buổi chiều
- B. Quay lại vào buổi chiều
- C. Không đến nữa

Đáp án dự kiến: B. 下午 đặt mốc hẹn, 再来 nói lần đến tiếp theo trong ngữ cảnh này.


## Rà soát biên tập
Xem [hồ sơ review partial02](HSK1_GRAMMAR_PARTIAL_BATCH_02_REVIEW.md): chỉnh 4 MCQ, 2 bản dịch và diễn giải; giữ Hanzi, Pinyin nguồn, token/split/ID/khóa. Ledger vẫn pending, chưa nhập/duyệt.

## Kiểm định và giới hạn
20 ví dụ/20 MCQ nhận biết, 22 target đều có dạng liền, 1 dạng tách bổ sung có span kiểm được, 104 lượt token/71 reference IDs, khóa A/B/C 7/7/6. Không trùng 50 câu trước theo Hanzi bỏ dấu câu/khoảng trắng. Validator lô01 và Pinyin boundaries lô01 được tái dùng; kiểm ID với catalog/gap/production/partial01, scope, split span, token và ranh giới/dấu câu Pinyin, không xác nhận phát âm, nghĩa, ngữ dụng hoặc chất lượng mọi biến thể. 29 JS synthetic assertions + stale private reference reject đã chạy; Node runner/CLI mới chờ CI. Tất cả unit/example/question chưa nghiệm thu. Cần phản biện riêng, ledger fail-closed và bài sản sinh phù hợp; không nhập, không tính điểm HSK.

```sh
node scripts/check-hsk1-grammar-partial02.mjs
node --test tests/hsk1-grammar-partial02-test.mjs
node scripts/check-hsk1-grammar-partial02.mjs --reference /private/hsk3_all.json
```
Mặc định exit0 integrity only, sourceCheck NOT_RUN. Optional private source kiểm projection và từng token lô02; exit2 invalid/stale hoặc arg không hỗ trợ. Không đọc PDF hay kiểm audio trong CI, không ghi tệp/importer, luôn NOT APPROVED.

## Checkpoint
Biên soạn AI partial02, 5 đơn vị reverse partial PDF386/in383 R1-386-06/13/14/17/18: 8 từ ly hợp, 7 thời lượng từ, 4 mức độ, 在/正在, 再1 (ứng viên nghĩa lặp lại, chưa xác minh mọi sense). Đọc lại đúng text PDF386 và đủ 2199 dòng grammar reference HSK1 v2 (G20/12/52/63/64/23/61/26), tách các phần vượt phạm vi, không ép quy tắc tách/变调 tuyệt đối. 20 ví dụ/20 MCQ gốc, 22 target intact, 1 ví dụ 看了病 có split span [4,7) theo token, khóa A/B/C 7/7/6; đã có draft bổ sung cho 10/35 partial, 25 chưa có lô, không đóng coverage, reverse 30/35/9 giữ nguyên. Hồ sơ này và JSON draft reference-ID-only, cấm officialNumber; kiểm trùng với 50 mẫu cũ. Đọc lại 300 record private hsk3_all.json dòng1–303, projection digest và SHA-256 abc/empty khớp, 104/104 lượt token/71 ID nguồn khớp; 20/20 Pinyin boundaries dùng checker lô01; chưa nghe audio. Đối chiếu CC-CEDICT 15 mục (8 ly hợp/再/正在/分/真/太/很/非常), Hán Điển 再/正在/太 và BLCU 离合词及其教学, 2026-12-04. Không gán metadata chính thức từ từ điển; phân biệt bản dịch AI, mẫu giả định lịch. 29/29 JS synthetic assertions PASS, stale private source reject PASS, exact private source check PASS, Node runner/CLI mới chưa chạy. Baseline `69016a668b3879aefcdce4dd8a6dc4af79848444623b11b7f992e5346cafc4ea` #204/#205 test jobs 144805450602/144805482069 completed/success, log partial01 review 2/2 Node tests mỗi job, 38 pending, Pinyin14, BLOCKED; browser còn chạy lúc kiểm. Container ClientError khi thử render PDF386; text-only Project, provenance PDF public/private NOT_VERIFIED. Giữ 35 conflicts và migration rehearsal 17 token/16 mẫu/111 reset giả lập, reverse/crosswalk/pins/ledger cũ, catalog/runtime/candidate/Blueprint/learner IDs/schema/FSRS/backup/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo exact CI, phản biện partial02 từng ID/ledger (5+20+20 và gates), kiểm giới hạn sense/tách từ/độ tự nhiên, tiếp tục 25 partial chưa có draft bổ sung; provenance/rights/audio/device/owner còn pending. NOT IMPORTED / NOT APPROVED.
