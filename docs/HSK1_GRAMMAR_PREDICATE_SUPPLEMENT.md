# HSK1 — bổ sung riêng bốn tiểu dạng vị ngữ unit22
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và căn cứ
Baseline 14465a0540f32daf495b9a9507eb0f85870b349cf52cf9552ee0f78823495a4b; audit revision 351e9b42fbee584bfb998b5147dde1513497f2e1c92993945e77145d9a7f1889. Push #230 và PR #231 completed/success. Từ lần đọc trực tiếp ảnh/text PDF387 (trang in384) của đề cương private, mục 谓语, và grammar tham khảo G50–52 (dòng 1417–1489), giữ nguyên phạm vi official; R1-387-09 là ID nội bộ. Không dùng quy tắc tuyệt đối về 很, 是, phủ định hoặc từ loại.

- [GF 0025—2021, A.2.4.1, 二48, trang in185](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf#page=191): text web ngày 2026-12-04 xác nhận có mẫu đại từ nghi vấn và số tuổi trần làm vị ngữ. Open/screenshot PDF web không thành công; [bản text đối chiếu](https://www.hanzi8.com/hsk/en/level-2_2.html). Chỉ dùng về cách phân tích, không dùng cấp độ của chuẩn 2021 thay đề cương 2025.
- [华中师范大学 — 动词单独作谓语的主谓句考察](https://ling.ccnu.edu.cn/info/1047/1769.htm): động từ đơn làm vị ngữ có giới hạn ngữ dụng, ngữ cảnh; không suy mọi động từ đều có thể đứng độc lập. Tính từ đơn trong hai vế đối chiếu là bản nháp cần phản biện.
- Đọc lại 300 mục HSK1 trong text hsk3_all.json của Project; 14 token/14 ID khớp Hanzi/Pinyin, 6 vị ngữ đích khớp từ loại nguồn. CC-CEDICT đã tra từ đích ở lượt trước. Pinyin câu là bản ghép từ nguồn, chưa xác nhận chính tả đầy đủ/biến điệu/audio. Container ClientError; chưa tính lại raw bytes/projection SHA, public/private identity; pin projection từ audit cũ. Không upload dữ liệu private.

Ví dụ, ngữ cảnh, giải thích và MCQ tự soạn. Giữ bảy lô, ledger, audit snapshot, reverse 30/35/9 và 288 pending nguyên vẹn. Đây là overlay draft riêng; không đóng focus-gap hoặc gộp inventory. ID mới không phải ID learner. Tuổi/thời tiết giả định.

## Bản nháp
### hsk1-grammar-predicate-supplement-01 — 代词

**你们的学校怎么样？** — Nǐmen de xuéxiào zěnmeyàng? — Trường của các bạn thế nào?

Một bạn hỏi một nhóm bạn đang học cùng trường về trường của họ.

怎么样 là đại từ nghi vấn hỏi tình trạng hoặc đánh giá, trực tiếp làm vị ngữ của cụm chủ ngữ 你们的学校. 的 nối 你们 với 学校; không cần thêm 是 trong mẫu này.

Từ nào trực tiếp làm vị ngữ để hỏi về trường?

A. 你们
B. 怎么样
C. 学校

Đáp án dự kiến: B. 怎么样.

Trạng thái: pending.

### hsk1-grammar-predicate-supplement-02 — 数词

**姐姐九，弟弟六。** — Jiějie jiǔ, dìdi liù. — Chị gái chín tuổi, em trai sáu tuổi.

Một phụ huynh đang trả lời câu hỏi về tuổi của hai người con; đơn vị tuổi đã được nêu rõ trước đó.

GF 0025—2021, A.2.4.1, có mẫu số từ làm vị ngữ trong lời nói tuổi. Ở đây 九 và 六 được hiểu là 九岁 và 六岁 nhờ ngữ cảnh; cũng có thể phân tích theo lược bỏ đơn vị tuổi. Ưu tiên cách đầy đủ có 岁 trong giao tiếp thông thường; mẫu này chỉ luyện nhận diện theo cách phân tích của chuẩn tham chiếu, không khẳng định số từ trần dùng tự do.

Trong vế 姐姐九, vị ngữ là phần nào theo cách phân tích trên?

A. 九
B. 姐姐
C. 姐姐九

Đáp án dự kiến: A. 九.

Trạng thái: pending.

### hsk1-grammar-predicate-supplement-03 — 动词（单独）

**我来。** — Wǒ lái. — Tôi sẽ đến.

Người tổ chức đang ở địa điểm gặp mặt hỏi ai sẽ đến chỗ mình; người nói nhận lời đến đó.

Trong lời đáp này, 来 là toàn bộ vị ngữ động từ, chỉ hướng đến chỗ người đang hỏi; ý tương lai do ngữ cảnh, không phải một thì của 来. Ở ngữ cảnh nhận làm việc gì đó, 我来 còn có thể nghĩa là để tôi làm; không gán nghĩa ấy cho câu đang học.

Toàn bộ vị ngữ của 我来 là gì?

A. 我
B. 我来
C. 来

Đáp án dự kiến: C. 来.

Trạng thái: pending.

### hsk1-grammar-predicate-supplement-04 — 形容词（单独）

**昨天冷，今天热。** — Zuótiān lěng, jīntiān rè. — Hôm qua lạnh, hôm nay nóng.

Hai người đối chiếu thời tiết hai ngày trong tình huống giả định.

冷 và 热 trực tiếp làm vị ngữ tính từ trong hai vế đối chiếu. Ngữ cảnh giúp tính từ đứng riêng mà không cần 很; không suy rằng mọi tính từ trần đều mang nghĩa so sánh hoặc mọi câu với tính từ đều phải có 很.

Trong vế 今天热, từ nào là toàn bộ vị ngữ?

A. 今天
B. 热
C. 今天热

Đáp án dự kiến: B. 热.

Trạng thái: pending.

## Rà soát biên tập 2026-12-04
Mở lại ảnh/text PDF387/trang in384 và G50–52; kiểm 14 ID từ nguồn HSK1. Đối chiếu [GF 0025—2021, trang 185, mục 二48](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf#page=191) qua text công khai (open/screenshot không tải được), [nghiên cứu SV của CCNU](https://ling.ccnu.edu.cn/info/1047/1769.htm) và [nghiên cứu về vị ngữ tính từ, mục III ngữ cảnh](https://xuebao.suibe.edu.cn/shdwjmdxxb/article/html/20180207). Không dùng chuẩn cũ thay đề cương 2025. Làm rõ đối tượng 你们, ngữ cảnh tuổi và cách phân tích lược 岁, nghĩa tương lai/hướng 来, điều kiện đối chiếu của tính từ. Giữ nguyên Hanzi/Pinyin nguồn, ID, span, khóa đáp án và pending. Đây là rà soát AI trong cùng phiên phát triển, không phải phản biện độc lập. Xem audit kế tiếp [HSK1_GRAMMAR_PREDICATE_REVIEW.md](HSK1_GRAMMAR_PREDICATE_REVIEW.md).

## Kiểm định
Span [clauseStart,clauseEnd,predicateStart,predicateEnd) zero-based, một token vị ngữ trong mỗi vế. Checker kiểm cấu trúc, token mirror, dấu câu, khóa và trạng thái pending; không phải parser ngữ pháp. 4 ví dụ/4 MCQ; 8 record và 6 gate riêng pending. Core JS chạy positive fixture với audit thật (chưa nạp prior ở lần này), 12/12 mutation rejects, 1 source mismatch reject, 14 token/6 span POS khớp text Project. Đối chiếu 109 câu partial ở lượt trước không trùng Hanzi chuẩn hóa; CI #232/#233 của bản gốc đạt. Bản sửa yêu cầu đủ 7 lô ngay ở core validator, đối chiếu row/ID và Pinyin theo từng token/vế; chưa gán CI cũ cho bản sửa. Không kiểm trùng ý nghĩa hoặc toàn catalog. Node CLI/subprocess local NOT RUN; CI mới cần nghiệm thu riêng.

```sh
node --test tests/hsk1-grammar-predicate-supplement-test.mjs
node scripts/check-hsk1-grammar-predicate-supplement.mjs
node scripts/check-hsk1-grammar-predicate-supplement.mjs --reference /private/hsk3_all.json
```

Chỉ dùng private source trong môi trường local được phép; CLI với source sẽ kiểm projection hash. Phản biện độc lập từng mẫu, sau đó thiết kế audit revision mới tham chiếu overlay, giữ audit/ledger cũ bất biến. Không merge/deploy/migrate/import. Runtime/candidate Dev.20.19 và Blueprint giữ nguyên.
