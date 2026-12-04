# HSK1 — bổ sung đại từ nghi vấn unit02
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Baseline 0c13a273ebf117bef16e219e37905b73aa628087fea48e1621ceae5764f7bafe, audit 43 mục blob 7ebe9fd5cee91580bd2262c8a1156c62ef60ca250060526014f964168f3b0fb4, audit v1 revision 351e9b42fbee584bfb998b5147dde1513497f2e1c92993945e77145d9a7f1889. Push #238/PR #239: cả hai test jobs thành công (15 word-class tests và CLI), browser còn chạy lúc kiểm ban đầu. Đọc lại ảnh/text PDF386/trang in383 của đề cương private và G40–47 dòng 1170–1367 trong grammar HSK1 v2; đề cương liệt kê 11 mục 疑问代词. Đối chiếu đủ 300 mục từ level1 và CC-CEDICT 10 headword đích (bao gồm các cách đọc khác); giữ chính xác token nguồn. [汉典 几](https://zdic.net/hans/几), [多](https://zdic.net/hans/多), [怎么](https://zdic.net/hans/怎么), [怎么样](https://www.zdic.net/hans/怎么样) đã đọc ngày 2026-12-04; 多少 page không truy cập được, đối chiếu CC-CEDICT/G44 và [bài tập 几/多少 Hanzistack](https://char.hanzistack.com/grammar/ji-duoshao-asking-quantities) làm nguồn bổ trợ, không dùng cấp độ của app thay đề cương chính thức. Không sao chép bài giảng hay ví dụ nguồn. Không khẳng định mọi cách dùng đã được bao phủ.

Bổ sung 12 câu và 12 MCQ cho 10 mục chưa là đích riêng unit02: 多少 có hai ngữ cảnh giá/số lượng, 怎么 có cách thức/nguyên nhân. 哪些 đã có hai mẫu tại hsk1-grammar-partial-02-ex-1 và -ex-2, giữ link không nhân bản. 哪儿 có mẫu production cũ và 怎么样 có mẫu predicate cũ, không coi token xuất hiện là đã đủ coverage. Lúc soạn thử câu nguyên nhân, phát hiện 没 không có record riêng trong nguồn 300 từ; thay bằng 不喝茶 để không cấp ID mới. Pinyin câu là bản ghi theo phân đoạn mục từ và chính sách giữ thanh nguồn, chọn shéi khi gặp 谁 nhưng giữ shéi/shuí ở token; không phải bản audio/biến điệu đã xác nhận. 个 gè ở token, khẩu ngữ có thể đọc nhẹ ge; chưa chấm phát âm. 哪/哪里 không áp đặt vị trí hoặc biến điệu tuyệt đối. G40 ghi shuí là cách đọc cổ, G42–47 có các quy tắc quá tuyệt đối; không sao chép. G44 学生 xuésheng khác nguồn xuéshēng; không sửa tài liệu private.

## Bản nháp
### hsk1-grammar-interrogative-supplement-01 — 多 / degree-age

**你妹妹多大？** — Nǐ mèimei duō dà? — Em gái bạn bao nhiêu tuổi?

Ngữ cảnh: Hai bạn hỏi tuổi của các thành viên trong gia đình, không hỏi kích thước cơ thể.

多 + 大 trong ngữ cảnh này hỏi tuổi. 多 hỏi mức độ; không thay bằng 多少大. Cách dùng 多 + tính từ phụ thuộc nghĩa và ngữ cảnh.

Người nói muốn biết điều gì?

A. Giá một món đồ
B. Tuổi của em gái
C. Nơi em gái ở

Đáp án dự kiến: B. Tuổi của em gái.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-02 — 多少 / price

**那件衣服多少钱？** — Nà jiàn yīfu duōshao qián? — Cái áo kia giá bao nhiêu?

Ngữ cảnh: Người mua chỉ một chiếc áo ở cửa hàng và hỏi người bán.

多少钱 hỏi số tiền phải trả; không thêm lượng từ 个 giữa 多少 và 钱 trong mẫu này.

Câu hỏi yêu cầu thông tin nào?

A. Giá của món quần áo kia
B. Số món quần áo
C. Ai là người bán

Đáp án dự kiến: A. Giá của món quần áo kia.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-03 — 多少 / quantity

**你们学校有多少老师？** — Nǐmen xuéxiào yǒu duōshao lǎoshī? — Trường các bạn có bao nhiêu giáo viên?

Ngữ cảnh: Một người đang tìm hiểu quy mô trường học, không biết số giáo viên khoảng bao nhiêu.

多少 + danh từ có thể hỏi số lượng chưa biết. Trong mẫu này không cần 个 trước 老师. Không quy định 多少 chỉ hỏi số trên 10.

Người nói hỏi về số lượng nào?

A. Số giờ học
B. Học phí
C. Số giáo viên

Đáp án dự kiến: C. Số giáo viên.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-04 — 几 / small-count

**你想买几个苹果？** — Nǐ xiǎng mǎi jǐ gè píngguǒ? — Bạn muốn mua mấy quả táo?

Ngữ cảnh: Hai người đang chọn vài quả táo cho bữa ăn; người hỏi cần số lượng muốn mua.

几 + lượng từ + danh từ hỏi số lượng trong mẫu đếm đồ vật. 几 thường gợi số lượng tương đối nhỏ, không có giới hạn bắt buộc 1–9. 个 là lượng từ của 苹果 ở đây.

Thông tin cần trả lời là gì?

A. Loại táo muốn mua
B. Giá một quả táo
C. Số quả táo muốn mua

Đáp án dự kiến: C. Số quả táo muốn mua.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-05 — 哪 / selection

**你想看哪本书？** — Nǐ xiǎng kàn nǎ běn shū? — Bạn muốn đọc quyển sách nào?

Ngữ cảnh: Trên bàn có vài quyển sách khác nhau; người hỏi muốn biết quyển người nghe chọn.

哪 + 本 + 书 hỏi lựa chọn một quyển trong tập hợp. 哪 khác 那; 哪些 có thể hỏi những mục nào trong một nhóm. Mẫu có 本 không phải quy tắc duy nhất của 哪.

Câu hỏi hướng đến thông tin nào?

A. Số quyển muốn đọc
B. Quyển sách được chọn
C. Giá của sách

Đáp án dự kiến: B. Quyển sách được chọn.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-06 — 哪儿 / work-place

**你哥哥在哪儿上班？** — Nǐ gēge zài nǎr shàngbān? — Anh trai bạn làm việc ở đâu?

Ngữ cảnh: Hai người nói về nơi anh trai của người nghe làm việc.

在 + 哪儿 đứng trước 上班, hỏi địa điểm làm việc. 哪儿 có âm cuốn lưỡi nǎr; không coi đây là vị trí duy nhất của từ hỏi nơi chốn.

Người nói muốn biết điều gì?

A. Nơi anh trai làm việc
B. Giờ bắt đầu làm việc
C. Tên anh trai

Đáp án dự kiến: A. Nơi anh trai làm việc.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-07 — 哪里 / residence

**你的朋友住在哪里？** — Nǐ de péngyou zhù zài nǎlǐ? — Bạn của bạn sống ở đâu?

Ngữ cảnh: Một người hỏi nơi cư trú của bạn người nghe, không hỏi địa điểm làm việc.

住在 + 哪里 hỏi nơi cư trú. 哪里 và 哪儿 thường thay được nhau khi hỏi nơi chốn; mẫu này minh họa cụm 在哪里 sau 住, khác mẫu 在哪儿上班.

Câu hỏi yêu cầu thông tin gì?

A. Thời gian hai người gặp nhau
B. Nơi người bạn cư trú
C. Tên người bạn

Đáp án dự kiến: B. Nơi người bạn cư trú.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-08 — 什么 / object

**你想吃什么？** — Nǐ xiǎng chī shénme? — Bạn muốn ăn gì?

Ngữ cảnh: Hai người chuẩn bị gọi món và hỏi nhau muốn ăn gì.

什么 làm tân ngữ của 吃, hỏi sự vật hoặc nội dung chưa biết. Ở cấu trúc khác 什么 có thể đứng trước danh từ; chưa dạy toàn bộ nghĩa phi nghi vấn.

Người nghe cần nêu thông tin nào?

A. Số người ăn
B. Nơi sẽ ăn
C. Món muốn ăn

Đáp án dự kiến: C. Món muốn ăn.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-09 — 谁 / identity

**谁是你的老师？** — Shéi shì nǐ de lǎoshī? — Ai là giáo viên của bạn?

Ngữ cảnh: Người hỏi muốn xác định một người trong số những người đang được nhắc đến.

谁 là đại từ nghi vấn làm chủ ngữ trong câu này. Hai cách đọc shéi và shuí đều được ghi nhận; dùng shéi trong Pinyin câu. Cách hỏi sở hữu 谁的 cần mẫu riêng.

Thông tin được hỏi là gì?

A. Người nào là giáo viên
B. Nơi dạy học
C. Giờ lên lớp

Đáp án dự kiến: A. Người nào là giáo viên.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-10 — 怎么 / manner

**你怎么去学校？** — Nǐ zěnme qù xuéxiào? — Bạn đến trường bằng cách nào?

Ngữ cảnh: Hai người đang nói về phương tiện đi học; người hỏi muốn biết cách di chuyển.

怎么 đứng trước 去 trong ngữ cảnh hỏi cách thức. Nếu ngữ cảnh khác, 怎么 có thể hỏi lý do; không tự suy mọi câu 怎么 + động từ đều chỉ cách thức.

Người nói hỏi điều gì trong tình huống này?

A. Cách di chuyển đến trường
B. Lý do nghỉ học
C. Tên trường

Đáp án dự kiến: A. Cách di chuyển đến trường.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-11 — 怎么 / reason

**你怎么不喝茶？** — Nǐ zěnme bù hē chá? — Sao bạn không uống trà vậy?

Ngữ cảnh: Người nói vừa mời trà; người nghe từ chối. Người nói muốn biết lý do từ chối.

怎么 kết hợp 不喝茶 trong ngữ cảnh này hỏi nguyên nhân, có thể mang sắc thái ngạc nhiên. Không dịch thành hỏi cách thức uống trà.

Người nói muốn biết điều gì?

A. Giờ uống trà lần sau
B. Cách pha trà
C. Lý do người nghe không uống trà

Đáp án dự kiến: C. Lý do người nghe không uống trà.

Trạng thái: pending.

### hsk1-grammar-interrogative-supplement-12 — 怎么样 / evaluation

**这本书怎么样？** — Zhè běn shū zěnmeyàng? — Quyển sách này thế nào?

Ngữ cảnh: Một người đã đọc sách; người còn lại hỏi ý kiến đánh giá, không hỏi giá bán.

怎么样 làm vị ngữ hỏi đánh giá về 这本书. Phân biệt cách thức 怎么 đi với hành động; không khẳng định 怎么样 luôn chỉ ở cuối câu trong mọi cấu trúc.

Người nói cần loại thông tin nào?

A. Giá bán của quyển sách
B. Nhận xét về quyển sách
C. Số trang của quyển sách

Đáp án dự kiến: B. Nhận xét về quyển sách.

Trạng thái: pending.

## Kiểm định và giới hạn
Checker kiểm exact 10 mục/12 chức năng mẫu, 12 câu/12 MCQ, 59 token/41 reference ID, Pinyin/Hanzi mirror, khóa 4/4/4, link 哪些, prior 149 ví dụ và pin word-class audit. Không phát hiện trùng câu chuẩn hóa với 109 partial +4 predicate +18 gap +18 production samples. Kiểm tra không thay thế phản biện ngôn ngữ, không kiểm mọi bài ngoài corpus đã ghim. 24 record +6 gate pending riêng; không cộng vào inventory 288 pending audit v1 hoặc 14 pending predicate overlay, không đổi 30/35/9, 5 focus-gap. HSK1 NOT IMPORTED / NOT APPROVED; migration BLOCKED. Core JS positive chạy với exact 149 ví dụ (projection từ 7 partial và 40 ví dụ còn lại), 17/17 mutation rejects, thiếu corpus và trùng câu cũ bị từ chối. Node CLI repo và CI mới chưa nghiệm thu. Source check tùy chọn dùng 300 record private với hash projection; không upload nguồn. Phản biện độc lập, provenance public/private, rights/audio/device/owner vẫn pending.

```sh
node --test tests/hsk1-grammar-interrogative-supplement-test.mjs
node scripts/check-hsk1-grammar-interrogative-supplement.mjs
node scripts/check-hsk1-grammar-interrogative-supplement.mjs --reference /private/hsk3_all.json
```

Tiếp theo kiểm exact HEAD CI, phản biện 12 mẫu và MCQ, bổ sung đại từ nhân xưng/chỉ thị (ưu tiên 您 và nơi chốn/số nhiều), rồi 口, 块 nghĩa miếng/khối và sense-index. Giữ candidate Dev.20.19, Blueprint, catalog/schema/learner data/deps, production, 0đ. Không merge/deploy/import.
