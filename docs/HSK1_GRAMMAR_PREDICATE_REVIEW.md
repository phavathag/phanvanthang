# HSK1 — audit overlay v2: rà soát biên tập vị ngữ unit22
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

Baseline cf5d4c94c7f5c1f6333eee1fc370705e84d75919f20d8e6e60998bc39fd1c778, push #232 và PR #233 completed/success; 4/4 jobs, test + CLI predicate supplement success. Bản này là successor overlay tham chiếu audit v1 351e9b42fbee584bfb998b5147dde1513497f2e1c92993945e77145d9a7f1889, không sửa snapshot, reverse, 7 ledger hoặc 15 canonical pins cũ. Pin audit JSON, supplement JSON/Markdown theo Git blob SHA-256 (repo SHA-256), kiểm từ bytes thật trong CI; đây không phải SHA-256 raw của PDF hoặc private vocabulary. Nội dung đã mở lại từ PDF387/trang in384 và G50–52; text GF 0025—2021, CCNU và nghiên cứu SUIBE chỉ dùng làm chứng cứ ngữ pháp bổ trợ. Web PDF open/screenshot không tải được; chưa xác minh raw PDF bytes, public/private identity hoặc audio. Xem hồ sơ [supplement](HSK1_GRAMMAR_PREDICATE_SUPPLEMENT.md).

## Rà soát theo ID
| Tiểu dạng | Ví dụ / câu hỏi | Phát hiện biên tập | Trạng thái |
|---|---|---|---|
| 代词 | hsk1-grammar-predicate-supplement-01 / hsk1-grammar-predicate-supplement-01-q | Đại từ nghi vấn: làm rõ nhóm người nghe và cụm chủ ngữ; không nhầm 你们 hoặc 学校 riêng lẻ với toàn bộ chủ ngữ. | pending / pending |
| 数词 | hsk1-grammar-predicate-supplement-02 / hsk1-grammar-predicate-supplement-02-q | Số tuổi trần: chỉ dạy nhận diện trong ngữ cảnh đã biết đơn vị; nêu khả năng phân tích lược 岁 và ưu tiên mẫu đủ 岁 khi giao tiếp. | pending / pending |
| 动词（单独） | hsk1-grammar-predicate-supplement-03 / hsk1-grammar-predicate-supplement-03-q | Động từ đơn: sửa dịch thành Tôi sẽ đến; làm rõ hướng 来 và ngữ cảnh thời gian, phân biệt nghĩa nhận làm việc. | pending / pending |
| 形容词（单独） | hsk1-grammar-predicate-supplement-04 / hsk1-grammar-predicate-supplement-04-q | Tính từ đơn: làm rõ điều kiện đối chiếu; không biến việc có hoặc không có 很 thành quy tắc tuyệt đối. | pending / pending |

## Biên giới kiểm duyệt
Giữ 35 partial, 109 ví dụ/109 câu hỏi/288 pending trong audit v1, 30 direct/35 partial/9 gap, 5 focus-gap/5 sense-index/25 sample-only. Overlay có 4 ví dụ, 4 MCQ và 8 record + 6 gate pending riêng; không cộng gộp inventory hoặc hạ số focus-gap. Bốn tiểu dạng đã có mẫu dự thảo, chưa đóng coverage. Giữ ID, Hanzi, Pinyin, token, span, khóa; chỉnh context, giải thích và dịch 来. Đây là rà soát AI cùng phiên, không phải independent-content-review hoặc chuyên gia duyệt.

Checker supplement: bắt buộc 7 lô, exact ID theo audit, phát hiện reference conflict hai chiều, kiểm Pinyin theo từ/vế và chữ hoa đầu câu (không phải parser Pinyin tổng quát); core JS trên exact blob + 7 lô PASS 1 positive, 23/23 mutation rejects. Checker review: 1 positive + 13/13 mutation rejects + 1 pin mismatch reject với pin SHA do GitHub trả; chưa chạy Node crypto/CLI tại local do ClientError. CI mới phải chạy test và xác minh Git blob từ bytes thực, không gán CI cũ cho sửa đổi. Đọc text 300 mục nguồn và đối chiếu lại 14 ID/6 span POS; chưa chạy hash source projection lượt này.

```sh
node --test tests/hsk1-grammar-predicate-review-test.mjs
node scripts/check-hsk1-grammar-predicate-review.mjs
```

Tiếp theo: CI exact HEAD, phản biện độc lập riêng; rà các unit02/03/04/05 với G06/07/08/12/40–47 và mẫu liên quan, phân biệt thiếu trong unit với thiếu toàn giáo trình. Sau đó xử lý sense-index. Không import/merge/deploy/migrate, giữ candidate Dev.20.19, Blueprint, dữ liệu học, schema, catalog, deps và production.
