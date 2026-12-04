# HSK1 — lô dự thảo đọc hiểu 01 (AI biên soạn gốc)
2026-12-04 · draft · NOT IMPORTED / NOT APPROVED.

## Căn cứ và giới hạn
Baseline `cf0463cb30c0205856ae034ac5974799d491f11628a24563417ce228870c5ec6`: [#280](https://github.com/phavathag/phanvanthang/actions/runs/47347605042) / [#281](https://github.com/phavathag/phanvanthang/actions/runs/47347615690) test jobs success (17 exam-format Node tests và CLI); browser đang chạy lúc kiểm. #278/#279 test/browser PASS.

Đọc lại [website HSK1](https://www.chinesetest.cn/HSK/1), [HSK2](https://www.chinesetest.cn/HSK/2), [HSK3](https://www.chinesetest.cn/HSK/3) qua index và [thông báo CTI](https://admin.chinesetest.cn/gonewcontent.do?id=51336724) ngày 2026-12-04. HSK1 main 40 câu, 35 phút; ngày khai thi công bố 2026-12-13. [Bản minh họa HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), public mirror không phải URL phát hành gốc, 7 trang, bìa text ghi 2025-12/2026-07. Đã mở PDF và xem ảnh PDF trang 2–7 (đánh số in 1–6); ảnh bìa không tải được. Trang PDF2 ghi 4 phần nghe +4 phần đọc, mỗi phần 5 câu, khoảng 40 phút gồm điền thông tin/phiếu đáp án; không phải 35 phút main website cộng thêm thời gian tùy ý. [Cover đề mẫu đầy đủ trên mirror Confuci Barcelona](https://www.confuciobarcelona.cat/sites/default/files/2026-09/hsk30_hsk1_preguntas.pdf) index nêu 20 nghe khoảng 12 phút, 3 phút điền đáp án, 20 đọc, 5 phút thông tin trong khoảng 40; direct open lỗi, chưa xem ảnh cover này hoặc đối chiếu toàn bộ đề/ZIP private. Không khẳng định byte identity, giấy phép hay bản mẫu hoàn chỉnh đã xác minh.

Từ ảnh minh họa:
| Skill | Phần | Slot | Dạng quan sát |
|---|---:|---|---|
| Nghe | 1 | 1–5 | Nghe, chọn ảnh trong ba lựa chọn |
| Nghe | 2 | 6–10 | Nghe, chọn câu đáp trong ba lựa chọn chữ/Pinyin |
| Nghe | 3 | 11–15 | Ghép hội thoại với ảnh trong nhóm |
| Nghe | 4 | 16–20 | Nghe đoạn và câu hỏi, chọn đáp án |
| Đọc | 1 | 21–25 | Ghép câu với ảnh |
| Đọc | 2 | 26–30 | Ghép câu với lời đáp (PDF6) |
| Đọc | 3 | 31–35 | Chọn từ điền chỗ trống |
| Đọc | 4 | 36–40 | Đọc ngữ liệu ngắn và chọn đáp án (PDF7) |

Chỉ là dạng bài quan sát trên minh họa (một ví dụ/part), không suy mọi câu chính thức giống nhau. Chưa xác minh audio, số lần nghe, quy tắc dùng lại lựa chọn, timer hay cách chấm chính thức. Dự án chọn ghép một-một cho draft và dùng ba lựa chọn MCQ; đây là quyết định thiết kế riêng, cần review trước phát hành. Không sao chép ví dụ, ảnh, audio hoặc đáp án nguồn.

## Sản phẩm mới
[HSK1_READING_PILOT_01.json](HSK1_READING_PILOT_01.json), exact Git blob `65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173`.
- R2: 5 câu ghép hỏi/đáp, 1 ví dụ không tính điểm, 6 phương án chung. R4: 5 câu đọc MCQ có passage/question/3 choices. 10 ID scored ổn định riêng trong docs, 1 ID demo, 37 fields zh/Pinyin/referenceIds; mỗi câu có feedbackVi.
- AI tự viết ngữ liệu, câu hỏi, distractors và giải thích tiếng Việt. Dùng chủ đề đời sống, địa điểm, thời gian, ăn uống, học tập. Pinyin do AI soạn theo thanh từ điển và âm nhẹ, không phải bản ghi âm hay biến điệu phát âm. Không dùng 10 câu làm full HSK1, không đặt điểm/quy đổi điểm/đo năng lực HSK.
- Đọc lại toàn bộ 300 dòng từ cấp1 của hsk3_all.json (dòng 4–303), đối chiếu 66 mặt chữ và reference ID dùng trong draft; đọc extracted text đề cương 新版HSK考试大纲1219.pdf trang PDF80–87 (phần từ vựng cấp1). 64 khớp bằng tìm từ ở trang, 2 mục 家/休息 kiểm lại dòng có watermark chen; có locator từng từ. Số ID là ID nguồn Project, không là số thứ tự đề cương (thứ tự có thể khác). Không sao chép nghĩa nguồn, không kiểm nghĩa chỉ số hoặc toàn bộ từng usage/Pinyin. Render private PDF không được (container ClientError), chỉ kiểm văn bản. 66/66 chỉ đối chiếu mặt chữ, không phải 66 từ đã duyệt.
- Đọc lại 3 đề HSK1 nguồn (1672 dòng), ghép parse JSON; so text fields dự thảo dài ít nhất 6 ký tự sau bỏ spacing/punctuation với toàn bộ giá trị string đã normalize của nguồn, 0 exact full-string matches. Phép so không dò substring, không khẳng định tác quyền hoặc tuyệt đối mới lạ; câu đơn giản có thể phổ biến. Không upload source hoặc raw hash; chưa đối chiếu mọi giáo trình khác hay đề mẫu đầy đủ.

## Kiểm định và trạng thái
[Checker](../scripts/check-hsk1-reading-pilot.mjs) ghim blob của pilot và dùng loadSnapshot/compareSnapshot hiện có. Kiểm schema/gate, nguồn/locator, 66 ID/mặt chữ, token reconstruction, không trùng prompt/option, slot và ID, 6 matching keys gồm demo riêng, 3 MCQ choices và diversity; không nhận file reviewer ngoài, không chấm learner, không import. Report chỉ counts/status, không in keys/feedback/text. Không chứng minh đáp án đúng/duy nhất về nghĩa, Pinyin đúng, hay đề thi tương đương.

16/16 ca core JS chạy trực tiếp với actual draft blob đã đọc lại, snapshot đúng pin và synthetic mutations; 16 Node tests + CLI được thêm vào CI, chưa chạy Node mới/local hoặc CI mới. Một lần tạo code tổng hợp gặp SyntaxError trước khi chạy; tách thành các bước tạo draft, đọc lại blob, kiểm logic và tạo script/test, 16 checks chạy được; không ghi kết quả lần lỗi là PASS.
```sh
node --test tests/hsk1-reading-pilot-test.mjs
node scripts/check-hsk1-reading-pilot.mjs
```

Language, Pinyin, full sample, rights, owner đều pending. R1/R3 và 4 phần nghe chưa soạn; chưa audio hoặc hình gốc. Cần review phiên riêng 10 items và demo, kiểm Pinyin/senses, unique meaning, distractors, tiếng Việt, mapping source; xác minh ZIP thật trước làm full exam. Giữ 21 reference exams mismatch, 5 ordering blockers +176 review flags; 32 A/B+10 C fields, 76 supplement records/6 gates và các ledger cũ giữ riêng, không cộng coverage. Dev.20.19 runtime/candidate, catalog/schema/learner data/dependency/Blueprint/main/production giữ nguyên; 0đ. External pair/HTTP smoke PASS từ trước, physical/audio/timing/owner/PR1 native chưa nghiệm thu. Migration BLOCKED. Không merge/deploy/import.

### Phản biện sau baseline CI
Xem [báo cáo AI review 2026-12-04](HSK1_READING_PILOT_01_REVIEW.md). Giữ exact draft JSON và năm gate pending; không phê duyệt/import.
