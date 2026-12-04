# HSK1 — bổ sung danh lượng từ chuyên dụng unit05
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Baseline e646d40b4324248dfc4e7066a7a142119eda38d9a7ec4f495712d2b062a5a092: push #242 và PR #243 completed/success, hai test jobs 23 pronoun tests + CLI và hai browser jobs đạt. Đọc lại ảnh/text PDF386/trang in383: 专用名量词 gồm 本、个、家、口、块、件、只、元 (8 mục); 杯 thuộc 借用名量词, 日/号/岁/点/分/年/天 thuộc 时量词. Đối chiếu audit 43 mục, G12/G44/G65 (dòng 525–545,1260–1280,1785–1805), đủ 300 record HSK1 và CC-CEDICT 本/个/口/块/元/面包. G12/G44/G65 có mẫu đếm người/tiền nhưng không phải bằng chứng đủ mọi chức năng. Không tuyệt đối hóa số từ + lượng từ, hoặc 几 dưới 10.

Đối chiếu ngày 2026-12-04: [汉典 本](https://zdic.net/hans/%E6%9C%AC), [个](https://zdic.net/hans/%E4%B8%AA), [口](https://zdic.net/hans/%E5%8F%A3), [塊](https://zdic.net/hans/%E5%A1%8A), [元](https://zdic.net/hans/%E5%85%83). Nguồn xác nhận 本 đếm sách, 个 là lượng từ thông dụng, 口 dùng đếm người trong gia đình, 块 đếm miếng/khối hoặc chỉ tiền, 元 là đơn vị tiền. CC-CEDICT ghi 面包 dùng được với 块; ngữ cảnh bánh mì đã chia miếng tránh lẫn số ổ nguyên. Các giá chỉ là ví dụ giả định. Không dùng từ điển thay phạm vi đề cương hoặc sao chép bài giảng.

6 ví dụ/6 MCQ tự soạn cho 5 mục còn thiếu đích riêng unit05. 块 có hai chức năng mẫu độc lập. Liên kết 家/件/只 đúng 3 ID đích cũ, không sao chép; 本 và 块/元 đã xuất hiện ở unit khác, không coi đó là đủ chức năng. Dùng Pinyin theo phân đoạn/thanh nguồn: 个 gè có biến thể thanh nhẹ, 一块 thường đọc yí kuài trong lời nói. Không tự thay source token hoặc tuyên bố audio đã duyệt. MCQ hỏi chức năng trong ngữ cảnh, tránh câu điền trống có nhiều lượng từ đúng.

## Bản nháp
### hsk1-grammar-classifier-supplement-01 — 本 / book

**妹妹有三本书。** — Mèimei yǒu sān běn shū. — Em gái có ba quyển sách.

Ngữ cảnh: Người nói giới thiệu số sách em gái mình có.

本 đếm sách trong 三本书: số từ 三, lượng từ 本, danh từ 书. Không dạy mọi nghĩa của 本 trong mẫu này.

本 đang dùng để đếm gì?

A. Số người
B. Số quyển sách
C. Số tiền

Đáp án dự kiến: B. Số quyển sách.

Trạng thái: pending.

### hsk1-grammar-classifier-supplement-02 — 个 / individual

**爸爸买了三个苹果。** — Bàba mǎi le sān gè píngguǒ. — Bố đã mua ba quả táo.

Ngữ cảnh: Người nói kể về số quả táo nguyên mà bố đã mua.

个 đếm từng quả táo trong 三个苹果. Đây là lượng từ thông dụng, không thay được mọi lượng từ chuyên dụng. Giữ gè theo nguồn; trong lời nói có thể đọc nhẹ ge.

个 đang đếm đơn vị nào?

A. Từng quả táo
B. Từng quyển sách
C. Từng miếng táo đã cắt

Đáp án dự kiến: A. Từng quả táo.

Trạng thái: pending.

### hsk1-grammar-classifier-supplement-03 — 口 / household

**我朋友家有五口人。** — Wǒ péngyou jiā yǒu wǔ kǒu rén. — Nhà bạn tôi có năm người.

Ngữ cảnh: Người nói kể về số thành viên trong gia đình người bạn.

口 đếm thành viên gia đình trong 五口人, không đếm miệng theo nghĩa đen. 家 ở đây là danh từ. 我朋友 có thể diễn đạt là 我的朋友. Có thể dùng 个 để đếm người trong ngữ cảnh phù hợp; 口 không thay 个 trong mọi tình huống.

五口人 biểu thị gì?

A. Năm miếng đồ ăn
B. Năm tệ
C. Năm thành viên gia đình

Đáp án dự kiến: C. Năm thành viên gia đình.

Trạng thái: pending.

### hsk1-grammar-classifier-supplement-04 — 块 / piece

**我想吃一块面包。** — Wǒ xiǎng chī yī kuài miànbāo. — Tôi muốn ăn một miếng bánh mì.

Ngữ cảnh: Trên đĩa có bánh mì đã được chia thành các miếng.

块 đếm miếng bánh mì trong 一块面包, không có nghĩa tiền. Giữ yī theo dữ liệu nguồn; khi đọc nối trước kuài thanh bốn, 一 thường đọc yí.

一块面包 chỉ gì trong tình huống này?

A. Một miếng bánh mì
B. Một tệ tiền bánh
C. Một ổ bánh mì nguyên

Đáp án dự kiến: A. Một miếng bánh mì.

Trạng thái: pending.

### hsk1-grammar-classifier-supplement-05 — 块 / money-colloquial

**这个面包六块钱。** — Zhège miànbāo liù kuài qián. — Cái bánh mì này giá sáu tệ.

Ngữ cảnh: Người bán trả lời giá của chiếc bánh đang được chỉ.

块 trong 六块钱 là đơn vị tiền thông dụng trong lời nói; với Nhân dân tệ tương ứng với 元. Không phân tích là sáu miếng bánh. 钱 không bắt buộc có trong mọi cách nói giá.

六块钱 cho biết điều gì?

A. Sáu miếng bánh mì
B. Sáu cái bánh mì
C. Giá sáu tệ

Đáp án dự kiến: C. Giá sáu tệ.

Trạng thái: pending.

### hsk1-grammar-classifier-supplement-06 — 元 / money-unit

**那本书十元。** — Nà běn shū shí yuán. — Quyển sách kia giá mười tệ.

Ngữ cảnh: Người bán đọc giá ghi trên nhãn sách.

元 là đơn vị tiền trong 十元. 块 thường dùng trong lời nói thông thường cho cùng đơn vị tiền này; 元 cũng dùng trong lời nói, không chỉ xuất hiện trên nhãn. 本 trong 那本书 đếm sách, không đếm tiền.

十元 chỉ thông tin nào?

A. Mười quyển sách
B. Giá mười tệ
C. Mười giờ

Đáp án dự kiến: B. Giá mười tệ.

Trạng thái: pending.

## Kiểm định và giới hạn
6 câu/6 MCQ, 5 đích/6 chức năng mẫu, 3 đích liên kết, 34 token/27 reference ID khớp text 300 record; 6 token đích khớp POS lượng từ nguồn. Không trùng Hanzi chuẩn hóa với 177 mẫu đã ghim (149 cũ +12 interrogative +16 pronoun). Checker pin word-audit/interrogative/pronoun và 12 snapshot pins cũ qua loader; exact target/frame, ID/Pinyin/Hanzi, link, key kind, phân bố 2/2/2, pending. Core JS positive trên exact corpus, 20/20 mutation rejects +2 prior rejects. Markdown và source identity/POS check thực tế. Đã phát hiện giới hạn core khi đổi ID một token chưa có trong corpus: core không xác minh ID lạ chưa đối chiếu được. Thêm kiểm xung đột hai chiều ID/Hanzi với corpus, tách negative reference conflict khỏi full-source check. Source match chỉ được báo khi có 300 record thật, tùy chọn --reference kiểm hash projection. Không tự động chứng minh nghĩa của phương án hoặc độ tự nhiên. Node CLI và CI mới chưa nghiệm thu, chưa tính lại raw PDF/hash projection lượt này; không upload nguồn private.

Bốn nhóm focus-gap có mẫu đích dự thảo 43/43 mục (11+12+12+8), không đồng nghĩa đủ mọi chức năng hoặc hoàn tất HSK1. Không sửa audit v1/overlay cũ, reverse 30/35/9, 5 focus-gap hoặc gộp pending. 12 record +6 gate pending riêng; giữ 288 audit v1 +14 predicate +30 interrogative +38 pronoun riêng. Independent review, provenance public/private, rights/audio/device/owner pending. Migration BLOCKED, NOT IMPORTED / NOT APPROVED. Dev.20.19 candidate, Blueprint/catalog/schema/learner data/deps/production giữ nguyên, 0đ. Không merge/deploy/import.

```sh
node --test tests/hsk1-grammar-classifier-supplement-test.mjs
node scripts/check-hsk1-grammar-classifier-supplement.mjs
node scripts/check-hsk1-grammar-classifier-supplement.mjs --reference /private/hsk3_all.json
```

Tiếp theo CI exact HEAD và audit chỉ số nghĩa 再1、还1、的1、吧1、呢1/呢2/呢3; đọc chính xác ký hiệu đề cương, không suy đoán nghĩa chỉ từ số chỉ mục. Đối chiếu từng mẫu đã có và G tương ứng; phản biện độc lập các overlay.
