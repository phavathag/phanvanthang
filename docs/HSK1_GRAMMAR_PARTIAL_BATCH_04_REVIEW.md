# HSK1 — hồ sơ rà soát partial04
2026-12-04 · AI EDITORIAL REVIEW / NOT IMPORTED / NOT APPROVED.

## Chứng cứ và giới hạn
Đọc JSON/Markdown baseline `d5f79f504452dd3519bb11321d251b911c5b7750be08d1b90f3523a53ece5a05`, đọc lại grammar private HSK1 v2.0.0, SHA-256 `909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5`, G32/07/12/36/50/10/11/13/28/49. Các nhận định tuyệt đối về 和, lượng từ, vị trí địa điểm không được kế thừa máy móc. Dùng bằng chứng ảnh private/public PDF387 của milestone trước, không render lại, chưa xác nhận byte identity. Đối chiếu lại BLCU [phân loại cấu trúc cụm](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_4_B_1.html) và [bài tự kiểm tra](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_4_D.html) ngày 2026-12-04: cấu trúc khác chức năng, định–trung/trạng–trung cùng thiên chính, thứ tự liên hợp không hoàn toàn tự do, giới–tân chủ yếu làm trạng ngữ nhưng có chức năng khác. Sửa nhãn nguồn thứ hai từ “tổng kết” thành “bài tự kiểm tra”. Không sao chép bài mẫu nguồn.

Đọc private hsk3_all.json: Node projection 300 mục SHA-256 `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466`; Python 47 bộ ba [ID,Hanzi,Pinyin] theo ID SHA-256 `f7c390df56e034f1d33960ab349b97c23032af6f32fcd404065986f1d30bb125` khớp SHA của exact draft. 58 lượt token, giữ cách ghi Pinyin nguồn. Tra CC-CEDICT private 47/47 headword giản thể, không phải kiểm toàn bộ nghĩa/đọc; chú ý 本 55849, 件 6608, 和 21262, 对 34223, 都 110135, 了 4607, 牛奶 71764, 贵 103638, 说话 101718, 在 24966. Không upload private source; chưa kiểm phát âm, chính tả Pinyin văn bản hoặc biến điệu thật.

## Rà từng unit
| Unit | Nhận xét |
|---|---|
| 16 | Liên hợp không giới hạn hai thành phần/danh từ/和; thứ tự không hoàn toàn tự do. |
| 17 | Phân biệt định–trung và trạng–trung; không gọi cả hai là cụm danh từ. |
| 18 | Tân ngữ do động từ chi phối trong hai ví dụ; không gán mọi phần sau V là tân ngữ. |
| 19 | Phân biệt cụm số lượng và toàn cụm danh từ; 件 không mặc nhiên là bộ; giữ thanh gốc 两本, chưa kiểm audio. |
| 20 | Cụm giới–tân trong các ví dụ làm trạng ngữ, không khái quát thành quy tắc tuyệt đối. |

## Rà từng cặp example/question
Prefix hsk1-grammar-partial-; 16-1 tương ứng 16-ex-1 và 16-q-1. Rà soát AI cùng workflow, chưa là evidence độc lập.

| Cặp | Nhận xét |
|---|---|
| 16-1 | 妈妈和姐姐 chủ ngữ liên hợp, 都 nêu cả hai, giữ B. |
| 16-2 | 鸡蛋和面包 tân ngữ liên hợp của 买, giữ C. |
| 17-1 | 新 bổ nghĩa 衣服, giữ A. |
| 17-2 | 她的 định ngữ của 手机; cải thiện nhiễu, giữ B. |
| 17-3 | 非常 bổ nghĩa 高兴; phân biệt trạng–trung, giữ C. |
| 18-1 | 看 chi phối 电影; giữ A. |
| 18-2 | 喝牛奶 là cụm động–tân; sửa dịch sữa bò và hỏi chức năng, giữ C. |
| 19-1 | 三件 là cụm số lượng; 衣服 không thuộc span, giữ B. |
| 19-2 | 两本 là cụm số lượng; đổi câu hỏi từ 本 riêng sang chức năng cả cụm, giữ A. |
| 20-1 | 在学校 nêu nơi học; giữ C. |
| 20-2 | 弟弟 là chủ ngữ, 明天 tách khỏi 和妈妈; 和 dẫn người cùng đi; giữ A. |
| 20-3 | 对学生 là đối tượng hướng tới, sửa bản dịch/câu hỏi; giữ B. |

## Khắc phục checker và ledger
Validator cũ bỏ dấu câu/khoảng trắng trước khi so token nên có thể bỏ qua dấu ngắt bên trong cụm. Validator mới yêu cầu Hanzi đúng chuỗi token nối liền + 。 cho đúng 12 mẫu đơn giản của lô này; không áp dụng quy tắc này cho lô có câu phức. Thêm 3 ca reject dấu phẩy, dấu chấm nội bộ và khoảng trắng. Không phải bộ phân tích cú pháp. Giữ Hanzi/Pinyin/token/role/span/ID/khóa A/B/C 4/4/4.

[Ledger](HSK1_GRAMMAR_PARTIAL_BATCH_04.review.json): 29 record (5 unit/12 example/12 question) + 5 gate syllabus-provenance/rights/audio/device-qa/owner, 34 pending. Revision `b9ce3bd060a68be46eadd07a4b6197cd0e21d473edfe762b581f501c0b2cf254`, 11 pin gồm draft, Markdown, 6 context JSON và 3 prior partial draft. Canonical JSON sort keys, giữ array order; Markdown UTF-8. Input đổi phải reset evidence và lập revision mới; không repin để giữ evidence cũ. Pending evidence=[]/revision=null; recorded/needs-fix cần evidence đúng revision. Checker không xác thực evidence thủ công, ngữ nghĩa, duplicate raw JSON keys, PDF bytes, âm thanh hoặc quyền. Recorded không phải approval.

```sh
node scripts/check-hsk1-grammar-partial04.mjs
node scripts/check-hsk1-grammar-partial04-review.mjs
node scripts/check-hsk1-grammar-partial04-review.mjs --check-isolation
node --test tests/hsk1-grammar-partial04-review-test.mjs
```
Default ledger exit1 BLOCKED, exit0 RECORDS COMPLETE / NOT APPROVAL, exit2 invalid/stale; isolation exit0 kỹ thuật, sourceCheck NOT_RUN. Git trực tiếp lỗi DNS; Node CLI/subprocess mới cần CI. Phản biện độc lập, provenance, rights, audio, device, owner còn pending. 20/35 partial có draft, 15 chưa có; reverse 30/35/9 và migration BLOCKED giữ nguyên. NOT IMPORTED / NOT APPROVED.
