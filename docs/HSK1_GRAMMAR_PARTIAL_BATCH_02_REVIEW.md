# HSK1 — hồ sơ rà soát partial02
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Chứng cứ
Đọc JSON/Markdown baseline `7a6afa659e5c8dcdc80146d02897dcc7e5aef29a813234dacc17bab58e4ae31a`, đối chiếu reverse đã ghim và CC-CEDICT Project từ tệp bytes gốc: 看病 78462, 睡觉 78898, 说话 101718, 上课 1840, 下课 2070, 上班 1776, 下班 2030, 生病 74725, 日 52683, 号 97170, 岁 60963, 点 124758, 分 13462/13463, 年 38027, 天 28724, 很 40074, 太 29092, 真 78503, 非常 118187, 在 24966, 正在 60575, 再 12366, 一下 378. Từ điển hỗ trợ nghĩa/cách đọc, không xác định phạm vi thi hoặc duyệt ví dụ. BLCU và Hán Điển đã được trích ở draft trước; không tuyên bố tra web lại. Python đọc tệp từ vựng private: projection 300 mục SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; 71 bộ ba [referenceId,Hanzi,Pinyin] sắp xếp theo ID SHA-256 `7b1e134eb8138b38e3babfd8494adca970e61b1edddf6631a067dea89379cad3` khớp toàn bộ bộ ba duy nhất của draft, 104 lượt token. Không ghi nguồn private vào repo. Không đọc lại PDF/ảnh hoặc kiểm phát âm thật; provenance public/private và phản biện độc lập pending.

## Rà từng đơn vị
| Unit suffix | Chủ điểm | Nhận xét / việc còn kiểm |
|---|---|---|
| 06 | Ly hợp | Chỉnh vai trò chủ thể 看病, phạm vi 上课/上班; không coi 了 sau cụm và chèn giữa mặc nhiên tương đương. Cần luyện sản sinh dạng tách từng từ. |
| 07 | Thời gian | Phân biệt mốc đồng hồ và thời lượng; không suy mọi 分 là phút. Cần rà cấu trúc thời lượng riêng. |
| 08 | Mức độ | 真 nhấn mạnh đánh giá, 很 có thể không nhấn mức độ, 太 không chỉ chê. Cần ngữ cảnh/phủ định. |
| 09 | Đang diễn ra | Sửa phân tích 正在, phân biệt hai chức năng 在. Cần phủ định/呢. |
| 10 | 再1 | Phân biệt lặp lại và trình tự; 一下 làm nhẹ yêu cầu, yīxià/yíxià ghi rõ. Chưa xác minh mọi sense. |

## Rà từng cặp example/question
Prefix `hsk1-grammar-partial-`, mã 06-1 tương ứng 06-ex-1 và 06-q-1. Nhận xét biên tập cùng workflow, chưa dùng làm evidence độc lập.

| Cặp | Nhận xét |
|---|---|
| 06-1 | 生病 vs 看病 phù hợp vai trò người bệnh; sửa câu hỏi, B. |
| 06-2 | 看了病 kể sự việc đã xảy ra; span [4,7), A; không suy mọi dạng tách tự nhiên. |
| 06-3 | 上课/下课 trong lịch giả định, C. |
| 06-4 | 上班/下班 theo giờ làm, B; không suy bắt buộc ở công sở. |
| 06-5 | 在睡觉; hỏi nhận diện từ ly hợp liền, C. |
| 06-6 | 在说话; hỏi nhận diện từ ly hợp sau 在, A. |
| 07-1 | 五月三日 là ngày lịch, C; không đồng nhất mọi 三日 với ngày mùng ba. |
| 07-2 | 六月八号 là ngày lịch, A. |
| 07-3 | 六岁 là tuổi, B. |
| 07-4 | 九点零五分 là 9:05; hỏi đơn vị 分, C. |
| 07-5 | 学习了三年 đo thời lượng, B; không suy học chấm dứt. |
| 07-6 | 休息两天 đo thời lượng dự định, A. |
| 08-1 | 很热 có thể nhận xét trung tính/nhấn mạnh, B. |
| 08-2 | 太贵了 đánh giá giá cao; sửa bản dịch, C; không nói đã mua. |
| 08-3 | 真好吃 khen cảm thán, A. |
| 08-4 | 非常喜欢 bổ nghĩa 喜欢, A. |
| 09-1 | 在 trước 写汉字 là đang thực hiện, C. |
| 09-2 | 正在做饭 chỉ quá trình, sửa diễn giải, B. |
| 10-1 | Chưa nghe rõ: 再 nói lại, 一下 làm nhẹ; sửa bản dịch, A. |
| 10-2 | Đã đến buổi sáng: 再来 quay lại, B; không suy mọi 再来 cùng ngữ dụng. |

## Ledger fail-closed
[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_02.review.json): 45 record (5 unit/20 example/20 question) + 5 gate syllabus-provenance/rights/audio/device-qa/owner, tất cả 50 pending. Revision `5771490b3e999e6160f5e79b7c16225b24e3e2b39646a9e0134acff8392f580e` pin 9 input (draft, Markdown, 6 context JSON, prior partial01). Canonical JSON sort keys, giữ array order, Markdown UTF-8 text. Bất kỳ input thay đổi phải reset evidence, không repin giữ evidence cũ. Pending evidence=[]/revision=null, recorded hoặc needs-fix cần evidence và revision đúng; recorded không thay owner approval. Checker xác minh Markdown mirror 20 cặp và ranh giới Pinyin, không xác nhận ngữ nghĩa, duplicate raw JSON keys, PDF bytes hoặc evidence thủ công. Giữ Hanzi/Pinyin/token/split/ID/khóa 7/7/6; không officialNumber.

```sh
node scripts/check-hsk1-grammar-partial02-review.mjs
node scripts/check-hsk1-grammar-partial02-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial02-review-test.mjs
```
Default exit1 BLOCKED, exit0 RECORDS COMPLETE / NOT APPROVAL, exit2 invalid/stale; isolation exit0 kỹ thuật, sourceCheck NOT_RUN, không importer/--apply. Chạy CI đúng SHA và mở phiên riêng phản biện từng record. Giữ 10/35 partial đã có draft, 25 chưa có; không đổi reverse 30/35/9 hoặc migration BLOCKED. Không nhập, không merge/deploy/migrate.
