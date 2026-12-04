# HSK1 — bổ sung đại từ nhân xưng và chỉ thị unit03/04
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Baseline c5222ebce866fc276975b88ade54b6488b86051551e9348eb8e220ec96bc5cc7: push #240 và PR #241 completed/success, 22 interrogative tests + CLI và browser đạt. Đối chiếu phạm vi PDF386/trang in383 (ảnh/text đã đọc ở milestone trước, không tuyên bố render lại lần này), audit 43 mục blob 7ebe9fd5cee91580bd2262c8a1156c62ef60ca250060526014f964168f3b0fb4, interrogative blob 04c0b5069f06a2ea1cb6026b20378f9a6d396d8872ff037351f9e4c992fa7723, G03/G06/G07/G08/G12 (dòng 326–346, 393–455, 525–545 của grammar tham khảo), đọc đủ 300 record level1 và tra 16 headword CC-CEDICT. G03/G06 cần tránh tuyệt đối hóa 们 và giới tính; G07 không buộc mọi 这/那 có lượng từ; G08 không coi mọi biến thể nơi chốn tương đương hoàn toàn; G12 phân biệt 些 trong chỉ thị với hệ danh lượng từ chính thức.

Đối chiếu Trung–Trung ngày 2026-12-04: [汉典 您](https://zdic.net/hans/您), [那](https://zdic.net/hans/那), [那儿](https://zdic.net/hans/那儿), [这些](https://zdic.net/hans/这些), [那些](https://zdic.net/hans/那些). Chỉ dùng nghĩa/cách dùng bổ trợ, không thay phân loại đề cương. CC-CEDICT 那里 ghi na4 li5 khác nàlǐ nguồn; giữ token/Pinyin nguồn trong câu, không phán quyết biến thể. 一家 giữ yī trong bản ghi từ điển, lời nói thường yì jiā; chưa kiểm biến điệu hoặc audio. Mẫu đọc chữ/ngữ cảnh, không dùng âm tā/tāmen để buộc chọn chữ.

16 ví dụ/16 MCQ tự soạn cho 8+8 mục chưa là đích riêng. Giữ liên kết 8 mục đã dạy riêng (她们、它、它们、大家、这个、那个、有的、有些) vào đúng unit, không nhân bản. Không coi ví dụ có token hoặc có bản nháp là chứng nhận hoàn tất hệ đại từ. Mẫu 您 và 那里 có giới hạn ngữ cảnh rõ; dịch tiếng Việt theo tình huống, không quy định tương đương xưng hô cố định. Rà soát AI trong cùng phiên, không phải phản biện độc lập.

## Bản nháp
### hsk1-grammar-pronoun-supplement-01 — 我 / speaker

**我是你的新老师。** — Wǒ shì nǐ de xīn lǎoshī. — Tôi là giáo viên mới của bạn.

Ngữ cảnh: Một giáo viên giới thiệu mình với một học sinh.

我 chỉ người đang nói, làm chủ ngữ. Đại từ không đổi hình thức theo vai chủ ngữ/tân ngữ.

Trong câu viết này, 我 chỉ ai?

A. Người học đang nghe
B. Người giáo viên đang nói
C. Một giáo viên khác

Đáp án dự kiến: B. Người giáo viên đang nói.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-02 — 你 / addressee

**你今天上班吗？** — Nǐ jīntiān shàngbān ma? — Hôm nay bạn đi làm không?

Ngữ cảnh: Hai người bạn nói chuyện trực tiếp với nhau.

你 chỉ một người nghe trong ngữ cảnh này, không mặc định luôn thiếu lịch sự. 吗 đặt câu hỏi có/không.

你 đang chỉ ai?

A. Người bạn đang nghe
B. Người đặt câu hỏi
C. Một người thứ ba

Đáp án dự kiến: A. Người bạn đang nghe.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-03 — 您 / courteous

**您想喝什么？** — Nín xiǎng hē shénme? — Quý khách muốn uống gì ạ?

Ngữ cảnh: Nhân viên phục vụ hỏi một vị khách bằng cách xưng hô lịch sự.

您 là cách gọi tôn kính/lịch sự của 你. Sắc thái phụ thuộc quan hệ và tình huống; không bắt buộc dùng với mọi người lớn tuổi. Trong mẫu chuẩn cơ bản không tạo dạng 您们.

Vì sao người nói chọn 您 trong tình huống này?

A. Để chỉ nhiều khách cùng lúc
B. Để chỉ chính mình
C. Để xưng hô lịch sự với khách

Đáp án dự kiến: C. Để xưng hô lịch sự với khách.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-04 — 他 / third-person-object

**我认识他。** — Wǒ rènshi tā. — Tôi quen anh ấy.

Ngữ cảnh: Người nói chỉ một người nam đã được nhắc tới; câu được đọc bằng chữ, không phải nghe âm đơn lẻ.

他 chỉ người thứ ba, làm tân ngữ của 认识. Hình thức tā không thay đổi theo vị trí; chữ 他/她/它 đồng âm, phải dựa vào văn bản hoặc ngữ cảnh.

Trong câu, 他 giữ vai trò nào?

A. Chủ ngữ của 认识
B. Người được nhắc đến, làm tân ngữ
C. Người nghe được gọi trực tiếp

Đáp án dự kiến: B. Người được nhắc đến, làm tân ngữ.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-05 — 她 / third-person-female

**她是我的姐姐。** — Tā shì wǒ de jiějie. — Cô ấy là chị gái của tôi.

Ngữ cảnh: Người nói giới thiệu người chị đã được chỉ ra.

她 chỉ người nữ được nhắc đến, làm chủ ngữ. Không yêu cầu suy ra chữ 她 chỉ từ âm tā.

Trong câu viết, 她 chỉ ai?

A. Chị gái của người nói
B. Người nói
C. Người nghe

Đáp án dự kiến: A. Chị gái của người nói.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-06 — 我们 / speaker-group

**我们明天去医院。** — Wǒmen míngtiān qù yīyuàn. — Ngày mai chúng tôi đến bệnh viện.

Ngữ cảnh: Người nói kể với một người bạn không đi cùng về kế hoạch của mình và gia đình.

我们 chỉ nhóm có người nói; người nghe có thể được bao gồm hoặc không tùy ngữ cảnh. Trong tình huống này người nghe không đi cùng.

Nhóm 我们 trong tình huống này gồm ai?

A. Chỉ người bạn đang nghe
B. Người nói và người bạn đang nghe, nhất thiết phải có cả hai
C. Người nói và những người trong gia đình đi cùng

Đáp án dự kiến: C. Người nói và những người trong gia đình đi cùng.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-07 — 你们 / addressee-group

**你们都是学生吗？** — Nǐmen dōu shì xuéshēng ma? — Các bạn đều là học sinh à?

Ngữ cảnh: Một người đang nói trực tiếp với một nhóm người.

你们 chỉ nhóm người nghe; 都 nêu phạm vi toàn nhóm trong câu hỏi này. Không chỉ nhóm người nói.

你们 chỉ nhóm nào?

A. Nhóm đang được nói chuyện trực tiếp với
B. Nhóm có người nói nhưng không có người nghe
C. Một người đang nghe

Đáp án dự kiến: A. Nhóm đang được nói chuyện trực tiếp với.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-08 — 他们 / third-person-group

**他们明天上课。** — Tāmen míngtiān shàngkè. — Ngày mai họ có lớp học.

Ngữ cảnh: Hai người đang nói về một nhóm học sinh khác gồm cả nam và nữ.

他们 chỉ nhóm người thứ ba trong ngữ cảnh này; có thể là nhóm hỗn hợp, không mặc định toàn nam. Không phân biệt chữ 他们/她们/它们 chỉ bằng âm tāmen.

他们 trong câu chỉ ai?

A. Những người đang hỏi và trả lời
B. Nhóm học sinh khác được nhắc tới
C. Chỉ một học sinh nam

Đáp án dự kiến: B. Nhóm học sinh khác được nhắc tới.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-09 — 这 / near-identification

**这是我的手机。** — Zhè shì wǒ de shǒujī. — Đây là điện thoại của tôi.

Ngữ cảnh: Người nói đang cầm điện thoại và giới thiệu nó.

这 đứng độc lập làm chủ ngữ để chỉ đồ vật đã xác định. Không cần lượng từ giữa 这 và 是; không coi mẫu 这 + lượng từ + danh từ là cách dùng duy nhất.

这 trong câu chỉ gì?

A. Điện thoại ở một nơi chưa xác định
B. Một nhóm điện thoại
C. Chiếc điện thoại người nói đang cầm

Đáp án dự kiến: C. Chiếc điện thoại người nói đang cầm.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-10 — 那 / distal-identification

**那是我爸爸。** — Nà shì wǒ bàba. — Kia là bố tôi.

Ngữ cảnh: Người nói chỉ về phía một người ở xa hơn trong phòng.

那 đứng độc lập làm chủ ngữ, chỉ người được xác định qua tình huống. Phân biệt 那 nà chỉ định với 哪 nǎ hỏi lựa chọn; gần/xa không phải mọi cách dùng.

Người nói đang xác định ai?

A. Người bố đang ở phía kia
B. Một người chưa biết là ai
C. Chính người nói

Đáp án dự kiến: A. Người bố đang ở phía kia.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-11 — 这儿 / near-place-er

**这儿有一家书店。** — Zhèr yǒu yī jiā shūdiàn. — Ở đây có một hiệu sách.

Ngữ cảnh: Người nói đứng tại khu phố có hiệu sách và chỉ khu vực quanh mình.

这儿 chỉ nơi chốn đang được nói tới, làm thành phần nơi chốn trước 有; zhèr có âm cuốn lưỡi. Trong mẫu này có thể dùng 这里, nhưng không khẳng định mọi cách dùng thay thế hoàn toàn.

这儿 chỉ gì?

A. Hiệu sách được đếm bằng 家
B. Khu vực quanh người nói
C. Một thời điểm trong ngày

Đáp án dự kiến: B. Khu vực quanh người nói.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-12 — 那儿 / distal-place-er

**我朋友住在那儿。** — Wǒ péngyou zhù zài nàr. — Bạn tôi sống ở đó.

Ngữ cảnh: Người nói chỉ một khu nhà đã nhắc tới ở xa hơn.

那儿 là nơi cư trú trong cụm 住在那儿. Dạng này minh họa vị trí sau động từ; nàr có âm cuốn lưỡi. 我朋友 là cách nói thân thuộc, có thể nói 我的朋友.

那儿 chỉ thông tin nào?

A. Người bạn đang được nhắc tới
B. Thời gian người bạn ở nhà
C. Nơi người bạn sống đã được chỉ ra

Đáp án dự kiến: C. Nơi người bạn sống đã được chỉ ra.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-13 — 这里 / near-place

**这里有很多书。** — Zhèlǐ yǒu hěn duō shū. — Ở đây có rất nhiều sách.

Ngữ cảnh: Người nói đang ở trong phòng đọc, nói về sách có tại phòng.

这里 chỉ nơi chốn; 很多书 là lượng sách ở nơi đó. 多 trong 很多 là nghĩa nhiều, không phải chức năng nghi vấn 多大. Giữ 这里 như một mục từ.

这里 đang chỉ gì?

A. Phòng đọc nơi người nói đang đứng
B. Số lượng sách
C. Một người đang đọc sách

Đáp án dự kiến: A. Phòng đọc nơi người nói đang đứng.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-14 — 那里 / distal-place

**爸爸在那里工作。** — Bàba zài nàlǐ gōngzuò. — Bố làm việc ở đó.

Ngữ cảnh: Người nói vừa chỉ nơi làm việc của bố trên đường đi.

那里 chỉ nơi làm việc đã xác định trong cụm 在那里 trước 工作. Nguồn HSK ghi nàlǐ; CC-CEDICT ghi na4 li5, giữ dạng nguồn trong bản nháp, không chấm biến thể trước khi duyệt audio.

那里 chỉ gì?

A. Người bố
B. Nơi bố làm việc
C. Công việc của người bố

Đáp án dự kiến: B. Nơi bố làm việc.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-15 — 这些 / near-set

**这些苹果很大。** — Zhèxiē píngguǒ hěn dà. — Những quả táo này rất to.

Ngữ cảnh: Người nói chỉ một nhóm táo đặt gần mình.

这些 bổ nghĩa cho 苹果, chỉ tập hợp đã xác định; không thêm 个 trong mẫu 这些苹果. Không tự suy số lượng chính xác từ 些.

这些苹果 chỉ những quả táo nào?

A. Tất cả táo ở mọi nơi
B. Một quả táo duy nhất
C. Nhóm táo đang được chỉ ở gần

Đáp án dự kiến: C. Nhóm táo đang được chỉ ở gần.

Trạng thái: pending.

### hsk1-grammar-pronoun-supplement-16 — 那些 / distal-set

**我想买那些衣服。** — Wǒ xiǎng mǎi nàxiē yīfu. — Tôi muốn mua những món quần áo kia.

Ngữ cảnh: Người mua chỉ nhóm quần áo đặt ở phía xa hơn.

那些 bổ nghĩa cho 衣服, chỉ nhóm đã được xác định qua tình huống; không phải 哪些 hỏi chọn mục nào. Không suy số lượng cụ thể từ 些.

Người nói muốn mua nhóm nào?

A. Nhóm quần áo ở phía kia đã được chỉ
B. Những món chưa xác định, đang hỏi người nghe chọn
C. Một nhóm quần áo ở gần người nói

Đáp án dự kiến: A. Nhóm quần áo ở phía kia đã được chỉ.

Trạng thái: pending.

## Kiểm định và giới hạn
Kiểm exact 16 mục/16 chức năng mẫu, 16 ví dụ/16 MCQ, 71 token/51 reference ID; nguồn 300 record match, không trùng Hanzi chuẩn hóa với 161 mẫu đã ghim (149 cũ +12 interrogative). Ghim word audit/interrogative và kiểm 12 snapshot pins cũ qua loader. Liên kết 8 đích cũ và xác nhận token trong ví dụ được dẫn, kiểm Hanzi/Pinyin mirror, cấu trúc đáp án và phân bố 6/5/5. Không tự động xác minh tính đúng ngữ nghĩa của đáp án; cần phản biện. Core JS positive với exact corpus, 18/18 mutation rejects + 2 prior rejects, source token identity 71/71 từ text nguồn. Node CLI và CI của commit mới chưa nghiệm thu; chưa tính lại raw PDF/source projection hash trong lượt này. 32 record +6 gate pending riêng; giữ 288 pending audit v1,14 predicate,30 interrogative, reverse 30/35/9, 5 focus-gap, không cộng gộp inventory hoặc đóng coverage. Migration BLOCKED, NOT IMPORTED / NOT APPROVED. Không merge/deploy/import. Runtime Dev.20.19, Blueprint, catalog/schema/learner data/deps và production giữ nguyên.

```sh
node --test tests/hsk1-grammar-pronoun-supplement-test.mjs
node scripts/check-hsk1-grammar-pronoun-supplement.mjs
node scripts/check-hsk1-grammar-pronoun-supplement.mjs --reference /private/hsk3_all.json
```

Tiếp theo CI exact HEAD, phản biện các mẫu đại từ riêng, ưu tiên danh lượng từ 本、个、口、块、元 (đặc biệt 口 và 块 nghĩa miếng/khối khác tiền), rồi sense-index. Independent review, provenance public/private, rights/audio/device/owner vẫn pending.
