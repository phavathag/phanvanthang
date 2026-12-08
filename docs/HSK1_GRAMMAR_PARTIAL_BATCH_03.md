# HSK1 — bổ sung chức năng ngữ pháp còn thiếu một phần, lô 03
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Đọc trực tiếp ảnh trang 386 (trang in 383) của PDF private Project `新版HSK考试大纲1219.pdf`, 406 trang, SHA-256 bytes `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Render pdftoppm 150 dpi, quan sát bảng HSK（一级）语法: 关联副词 还¹/也; 介词 引出时间、处所 在; 结构助词 的¹; 语气助词 吧¹/呢¹/呢²/呢³. Đây là xác nhận trực tiếp trang của nguồn Project, chưa chứng minh byte identity với PDF public hoặc định nghĩa từng chỉ số nghĩa. Không tái phát hành PDF hay ảnh trang.

Đọc tệp tham khảo grammar HSK1 v2.0.0 từ bytes gốc, SHA-256 `909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5` khớp reverse. Đối chiếu riêng G26, G28/G49, G36, G39, G38/G61. Không mang 常/常常 vào phạm vi 还1, không giữ quy tắc địa điểm luôn trước động từ, không dạy cụm 的 tỉnh lược ở đây, không dùng xác suất 70–80% cho 吧, không gán số nghĩa 呢 khi chỉ có danh sách. Các mẫu/câu hỏi và bản dịch là AI soạn, không sao chép bài mẫu nguồn. Đối chiếu CC-CEDICT bytes Project: 还 hái dòng 109704 (huán 109705), 在 24966, 的 de 77293, 吧 ba5 20560, 呢 ne5 20957. Từ điển hỗ trợ nghĩa/cách dùng, không xác nhận chỉ số nghĩa official; riêng 在 chỉ thời gian dựa trên bảng đề cương và phân tích biên tập. Chưa phản biện độc lập/audio thật.

Đọc 300 mục từ HSK1 trong hsk3_all.json, projection SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; 42 bộ ba [referenceId,Hanzi,Pinyin] sắp theo ID có SHA-256 `edb9e9e59024d8b60b1bffd71a02cd0e74a6716f8b31e96ea0ae5b08f34bb76d`, 64 lượt token đối chiếu private source. Không dùng officialNumber khi migration BLOCKED; ID nguồn không phải ID learner. Role là chú thích chức năng biên tập, không phải official sense ID. Mốc giờ giả định.

## Bài giảng dự thảo

### hsk1-grammar-partial-11 — Phó từ liên kết 还 (R1-386-19)

**Mục tiêu:** Nhận biết 还 (hái) khi bổ sung một ý, hoạt động hoặc dự định.

**Mẫu:** Vế đã nêu, (chủ ngữ) + 还 + vị ngữ bổ sung.

Trong các ví dụ, 还 thêm một ý vào điều đã nêu. Khi hai vế cùng chủ ngữ, vế sau có thể lược chủ ngữ. Đây là ứng viên cách dạy chức năng liên kết 还1 theo nhóm đề cương, không phải xác minh tất cả chỉ số nghĩa.

**Lưu ý:** Không gán mọi 还 cho nghĩa thêm: 还 có nhiều nghĩa; hái khác huán nghĩa trả lại. Không dạy toàn bộ nghĩa vẫn còn, mức độ hoặc chuyển tiếp của 还 trong mục này. Mẫu hai vế là minh họa, chưa đóng phạm vi câu ghép với 还 ở PDF388.

**Phần còn thiếu:** Còn xác minh ranh giới chỉ số 还1, liên kết 还/也 và luyện sản sinh theo ngữ cảnh.

**Ví dụ 1:** 我想买书，还想买苹果。 — Wǒ xiǎng mǎi shū, hái xiǎng mǎi píngguǒ. — Tôi muốn mua sách, còn muốn mua táo nữa.

还 nêu thêm dự định mua táo bên cạnh dự định mua sách; câu không quy định thứ tự thực hiện hai việc.

还 trong vế thứ hai biểu thị gì?
- A. Hủy bỏ dự định mua sách
- B. Bổ sung dự định mua táo
- C. Hỏi giá của quả táo

Đáp án dự kiến: B. 还 nối ý bổ sung; không phủ định dự định thứ nhất.

**Ví dụ 2:** 我会写汉字，还会说汉语。 — Wǒ huì xiě Hànzì, hái huì shuō Hànyǔ. — Tôi biết viết chữ Hán, còn biết nói tiếng Trung.

还 bổ sung khả năng nói tiếng Trung bên cạnh khả năng viết chữ Hán.

Quan hệ giữa hai khả năng được nói đến là gì?
- A. Khả năng thứ hai thay thế khả năng đầu
- B. Hai khả năng loại trừ nhau
- C. Khả năng thứ hai được nêu thêm

Đáp án dự kiến: C. 还会说汉语 thêm một khả năng, không loại bỏ 会写汉字.

### hsk1-grammar-partial-12 — Giới từ 在 chỉ thời gian và nơi chốn (R1-386-22)

**Mục tiêu:** Phân biệt 在 dẫn thời gian và 在 dẫn địa điểm trong các câu cơ bản.

**Mẫu:** Chủ ngữ + 在 + cụm thời gian/nơi chốn + động từ.

在 đứng trước cụm thời gian hoặc nơi chốn để xác định lúc hoặc nơi sự việc diễn ra. Trong mẫu hẹn gặp, có thể nói thời gian mà không cần 在; không suy rằng 在 luôn lược được trong mọi cấu trúc. Trong câu về uống trà, 在家 nêu nơi diễn ra hoạt động.

**Lưu ý:** Không đồng nhất 在 trước cụm thời gian/nơi chốn với phó từ đang đứng trước động từ. Không khẳng định cụm địa điểm luôn luôn phải đứng trước mọi động từ trong mọi kết cấu tiếng Trung.

**Phần còn thiếu:** Còn kiểm cấu trúc cụm giới-tân và các vị trí khác của 在; không đồng nhất chức năng động từ chỉ vị trí.

**Ví dụ 1:** 我们在下午三点见。 — Wǒmen zài xiàwǔ sān diǎn jiàn. — Chúng ta gặp nhau lúc ba giờ chiều.

在下午三点 nêu mốc hẹn giả định; không phải hành động đang diễn ra.

在 trong 在下午三点 dẫn thành phần nào?
- A. Thời gian
- B. Nơi chốn
- C. Người được gặp

Đáp án dự kiến: A. 下午三点 là thời điểm hẹn; 在 dẫn thời gian, không phải phó từ tiếp diễn. Riêng mẫu hẹn gặp này có thể lược 在.

**Ví dụ 2:** 他在家喝茶。 — Tā zài jiā hē chá. — Anh ấy uống trà ở nhà.

在家 chỉ nơi diễn ra hành động 喝茶.

在家 trả lời cho câu hỏi nào về hành động uống trà?
- A. Khi nào?
- B. Ở đâu?
- C. Uống gì?

Đáp án dự kiến: B. 在家 nêu nơi chốn; 茶 mới là thứ được uống.

### hsk1-grammar-partial-13 — Trợ từ kết cấu 的 (R1-386-26)

**Mục tiêu:** Nhận diện 的 nối thành phần bổ nghĩa với danh từ trung tâm.

**Mẫu:** Danh từ/đại từ/tính từ làm định ngữ + 的 + danh từ.

的 trong các mẫu nối người sở hữu, quan hệ hoặc đặc điểm với danh từ được bổ nghĩa. Không phải mọi 的 đều phải dịch là của: trong 漂亮的衣服, 的 nối đặc điểm với danh từ.

**Lưu ý:** Không dạy rằng mọi định ngữ đều bắt buộc có 的. Cụm thân thuộc hoặc tổ hợp từ cố định có thể không cần 的. Chỉ dạy mẫu có danh từ trung tâm hiện diện; không gộp cụm 的 tỉnh lược vào phạm vi đã kiểm.

**Phần còn thiếu:** Cần đối chiếu chỉ số 的1, điều kiện có/không 的 và những kiểu định ngữ còn lại. Ba ví dụ chính gồm định ngữ danh từ/tính từ; đại từ làm định ngữ có xuất hiện ở câu 我的书呢？ của unit 15 nhưng cần mẫu luyện riêng. Chưa dạy tỉnh lược danh từ.

**Ví dụ 1:** 这是妹妹的电脑。 — Zhè shì mèimei de diànnǎo. — Đây là máy tính của em gái.

妹妹的 bổ nghĩa cho 电脑 và biểu thị quan hệ sở hữu trong câu.

妹妹的 bổ nghĩa cho danh từ nào?
- A. 妹妹
- B. 这
- C. 电脑

Đáp án dự kiến: C. 电脑 là danh từ trung tâm; 妹妹的 nói máy tính của ai.

**Ví dụ 2:** 学校的老师很好。 — Xuéxiào de lǎoshī hěn hǎo. — Giáo viên của trường rất tốt.

学校的 giới thiệu quan hệ giữa trường và giáo viên; không nhất thiết là sở hữu vật chất.

Quan hệ nào được 学校的老师 biểu thị?
- A. Giáo viên thuộc trường
- B. Trường thuộc sở hữu của giáo viên
- C. Học sinh đang học tại trường

Đáp án dự kiến: A. 老师 là danh từ trung tâm; 学校的 xác định quan hệ với trường, không nói giáo viên sở hữu trường.

**Ví dụ 3:** 我喜欢漂亮的衣服。 — Wǒ xǐhuan piàoliang de yīfu. — Tôi thích quần áo đẹp.

漂亮 bổ nghĩa cho 衣服 qua trợ từ 的.

漂亮 trong 漂亮的衣服 mô tả điều gì?
- A. Người nói
- B. Quần áo
- C. Hành động thích

Đáp án dự kiến: B. 漂亮 là đặc điểm của 衣服; 的 nối định ngữ với danh từ.

### hsk1-grammar-partial-14 — Trợ từ ngữ khí 吧 trong đề nghị (R1-386-28)

**Mục tiêu:** Nhận diện lời rủ hoặc đề nghị có 吧 ở cuối câu.

**Mẫu:** Câu rủ/đề nghị + 吧.

吧 (ba, thanh nhẹ) ở cuối các câu này tạo sắc thái đề nghị, lời mời hoặc lời khuyên, có thể dịch là nhé, đi, nào tùy quan hệ người nói và tình huống. Không suy rằng có 吧 thì giọng điệu luôn nhẹ. Đây là ứng viên chức năng đề nghị của 吧1; không gán chỉ số dựa riêng từ điển.

**Lưu ý:** Không quy định 吧 biểu thị một xác suất chắc chắn cụ thể. Sắc thái còn phụ thuộc ngữ điệu/ngữ cảnh; chưa đưa phỏng đoán và hỏi xác nhận vào phạm vi lô này.

**Phần còn thiếu:** Cần xác minh ranh giới 吧1/吧2 và nghe ngữ điệu thật; không chấm nói.

**Ví dụ 1:** 我们去书店吧！ — Wǒmen qù shūdiàn ba! — Chúng ta đến hiệu sách nhé!

吧 cuối câu rủ người nghe cùng đến hiệu sách.

Người nói đang làm gì?
- A. Rủ cùng đến hiệu sách
- B. Hỏi hiệu sách ở đâu
- C. Thông báo đã đến hiệu sách

Đáp án dự kiến: A. 我们...吧 ở đây là lời rủ cùng đi, không phải câu hỏi địa điểm.

**Ví dụ 2:** 你喝水吧。 — Nǐ hē shuǐ ba. — Mời bạn uống nước.

Trong tình huống mời nước, 吧 biểu thị lời mời hoặc đề nghị; ngữ cảnh tạo sắc thái lịch sự, không phải chỉ riêng 吧.

吧 trong tình huống mời nước thể hiện điều gì?
- A. Khẳng định người nghe đã uống
- B. Hỏi người nghe đang uống gì
- C. Đề nghị người nghe uống nước

Đáp án dự kiến: C. 喝水吧 là lời đề nghị; câu không xác nhận hành động đã xảy ra.

### hsk1-grammar-partial-15 — Trợ từ ngữ khí 呢 theo ngữ cảnh (R1-386-31)

**Mục tiêu:** Phân biệt hỏi tiếp, hỏi về vị trí trong ngữ cảnh tìm đồ và nhấn tình huống đang diễn ra.

**Mẫu:** Chủ đề + 呢？ / Cụm danh từ + 呢？ / Chủ ngữ + 正在 + động từ + 呢。

Trong lời hỏi tiếp, 呢 dựa vào câu vừa nêu để chuyển sang người hoặc chủ đề khác. Khi đang tìm đồ, cụm danh từ + 呢 có thể hỏi đồ đó ở đâu. Ở cuối câu kể hành động đang diễn ra, 呢 có thể nhấn mạnh tình huống hiện thời; trong ví dụ 3, 正在 trực tiếp biểu thị tiếp diễn. Ba cách dùng được minh họa, chưa gán từng cách cho chỉ số 呢1/2/3 khi chưa xác minh định nghĩa chính thức.

**Lưu ý:** Không suy mọi câu có 呢 đều là câu hỏi hoặc mọi 呢 đều tự biểu thị tiếp diễn. Ngữ cảnh quyết định cách hiểu của câu rút gọn. Không đưa 正 dùng riêng vào mẫu HSK1 này.

**Phần còn thiếu:** Còn xác minh từng chỉ số nghĩa và các cấu trúc tiếp diễn PDF388; nghe ngữ điệu, luyện sản sinh theo ngữ cảnh.

**Ví dụ 1:** 我想喝茶，你呢？ — Wǒ xiǎng hē chá, nǐ ne? — Tôi muốn uống trà, còn bạn thì sao?

Người nói hỏi tiếp mong muốn của người nghe, dựa vào vế trước.

Trong tình huống chọn đồ uống, 你呢 chuyển câu hỏi sang nội dung nào?
- A. Vị trí của người nghe
- B. Mong muốn của người nghe về đồ uống
- C. Việc người nghe đã mua trà

Đáp án dự kiến: B. 呢 chuyển chủ đề sang người nghe dựa vào vế trước; không xác định duy nhất một câu hỏi đầy đủ nếu thiếu thêm ngữ cảnh.

**Ví dụ 2:** 我的书呢？ — Wǒ de shū ne? — Sách của tôi đâu rồi?

Trong tình huống đang tìm sách, 呢 giúp hỏi về vị trí của sách.

Nếu người nói đang tìm sách, câu này hỏi điều gì?
- A. Sách của ai
- B. Sách có đẹp không
- C. Sách đang ở đâu

Đáp án dự kiến: C. 我的书呢？ trong ngữ cảnh tìm đồ là câu hỏi về vị trí, không phải mọi cụm + 呢 đều có nghĩa này.

**Ví dụ 3:** 爸爸正在做饭呢。 — Bàba zhèngzài zuò fàn ne. — Bố đang nấu cơm đấy.

正在 biểu thị tiến trình; 呢 cuối câu nhấn tình huống đang diễn ra.

Trong câu kể này, 呢 ở cuối câu có thể mang sắc thái gì?
- A. Nhấn mạnh tình huống đang diễn ra
- B. Hỏi bố đang ở đâu
- C. Báo rằng việc nấu cơm đã kết thúc

Đáp án dự kiến: A. 正在 trực tiếp biểu thị hành động đang diễn ra; 呢 cuối câu có thể nhấn mạnh tình huống hiện thời, không tự biểu thị hoàn thành hoặc biến câu này thành câu hỏi.

## Kiểm định và giới hạn
Xem [hồ sơ rà soát partial03](HSK1_GRAMMAR_PARTIAL_BATCH_03_REVIEW.md): chỉnh 3 câu hỏi, 1 bản dịch và diễn giải; giữ Hanzi, Pinyin nguồn, token/role/ID/khóa. Ledger vẫn pending, chưa nhập/duyệt.

5 nhóm bổ sung, 12 ví dụ/12 MCQ, khóa A/B/C 4/4/4, không trùng 70 mẫu cũ theo Hanzi bỏ dấu câu/khoảng trắng. Lũy kế 15/35 partial có draft bổ sung, 20 chưa có; reverse 30 direct/35 partial/9 gap giữ nguyên. Checker kiểm ID, trường dữ liệu, tham chiếu nguồn, ranh giới Pinyin, role/lexical anchors theo lô, mirror JSON/Markdown; không phải bộ phân tích cú pháp hoặc phê duyệt ngữ nghĩa. Cần phản biện riêng, ledger fail-closed, provenance public/private, rights, audio, device, owner; không nhập, không chấm nói hoặc tính điểm HSK.

```sh
node scripts/check-hsk1-grammar-partial03.mjs
node --test tests/hsk1-grammar-partial03-test.mjs
node scripts/check-hsk1-grammar-partial03.mjs --reference /private/hsk3_all.json
```
Mặc định integrity only exit0, sourceCheck NOT_RUN. Optional source chỉ đọc private projection/token, không ghi dữ liệu. Invalid exit2; không --apply. NOT IMPORTED / NOT APPROVED.
