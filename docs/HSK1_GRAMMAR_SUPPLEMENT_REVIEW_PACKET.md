# HSK1 — gói phản biện theo hai giai đoạn và cổng nghiệm thu
2026-12-04 · REVIEW PACKET / NOT IMPORTED / NOT APPROVED.

## Phạm vi
Baseline 3b68b7e5e3c72d480d89e58dbaa9d56bd336837683806aa7f1563517c5a89663, [push #248](https://github.com/phavathag/phanvanthang/actions/runs/47311508088) và [PR #249](https://github.com/phavathag/phanvanthang/actions/runs/47311514457) completed/success; hai test jobs 23 editorial review tests + CLI, hai browser jobs PASS. Dùng 4 supplement (38 ví dụ/38 MCQ), 9 patch đề xuất và 29 giữ draft; không viết đè nguồn. [Manifest](HSK1_GRAMMAR_SUPPLEMENT_REVIEW_PACKET.json) pin 7 Git blob SHA-256, gồm editorial review, 4 supplement, sense-index audit và partial audit. Revision là Git blob của editorial review, không phải official version hoặc chữ ký reviewer. Kiểm lại editorial validator và Markdown mirror trước khi dựng bản sao. Giữ nguyên 288 audit v1 pending và 14 predicate/30 interrogative/38 pronoun/18 classifier pending riêng, reverse 30/35/9; 7 sense labels, 0 định nghĩa chỉ số xác minh. Không tạo coverage hoặc approval mới.

## Quy trình thực hiện trong phiên riêng
Từ checkout giữ nguyên bytes đúng source trên nhánh DEV, Node 22, không cần npm install, mạng, tài khoản học hoặc private source để xuất packet. CLI chỉ đọc và in JSON, không tự tạo file. Chạy:
```sh
node scripts/check-hsk1-grammar-supplement-review-packet.mjs
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --phase-a
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --phase-b
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --template
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --check-response /path/to/local-response.json
node --test tests/hsk1-grammar-supplement-review-packet-test.mjs
```
Trên Windows CMD, nếu muốn lưu các JSON ra thư mục ngoài repo:
```bat
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --phase-a > "%TEMP%\pvt-review-phase-a.json"
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --phase-b > "%TEMP%\pvt-review-phase-b.json"
node scripts/check-hsk1-grammar-supplement-review-packet.mjs --template > "%TEMP%\pvt-review-response.json"
```
Giữ các file và báo cáo riêng; không commit phản hồi, tên reviewer/người học, nguồn private, backup, audio có quyền chưa rõ. Dùng bản sao riêng cho mỗi lần phản biện; không ghi đè kết quả cũ.

1. Mở cuộc trò chuyện mới trong Project HSK. Chỉ chuyển packet A (38 Hanzi/context/prompt/options và IDs), yêu cầu giải và ghi lý do theo ID trước khi xem keys, ghi chú cũ hoặc phase B. Không coi đây là bài thi: câu hỏi nhận diện có hướng dẫn, context có thể gợi đáp án. Repo public có thể chứa keys; tách projection giảm thiên lệch chứ không bảo đảm blind review hoặc chứng minh độc lập.
2. Sau khi lưu kết quả A, chuyển packet B (38 Hanzi/Pinyin/meaning/context/explanation/tokens đã dựng sau 9 patch). Rà nguồn thực tế, ngữ pháp, biến điệu, dịch, độ tự nhiên và các phương án nhiễu; không lấy model cũ làm căn cứ. Ghi kết quả vào template cùng revision và IDs, giữ đúng thứ tự.
3. Mỗi example/question có verdict pending/retain/needs-fix/uncertain. Pending rỗng; mục khác cần noteVi cụ thể, evidence 1–8 tham chiếu nguồn thật (không chứa dữ liệu cá nhân, bản sao nguồn private). Question chọn selectedIndex 0/1/2 tương ứng A/B/C; nếu không xác định đáp án duy nhất có thể null khi needs-fix/uncertain và giải thích. Retain phải có đáp án. Một câu có thể cần sửa cả ví dụ lẫn câu hỏi. Không điền hàng loạt bằng chứng giả.
4. Chạy --check-response sau khi ghi kết quả; báo EMPTY, PARTIAL hoặc RECORDS_COMPLETE, số record pending/needs-fix/uncertain, danh sách ID bất đồng khóa/record chưa giải quyết. Có thể ghi từng phần, không bỏ hàng. Kiểm đúng revision/ID, trường, kiểu, evidence không rỗng, đáp án hợp lệ. Validator chỉ kiểm cấu trúc, không xác minh nội dung evidence, độc lập, thời điểm hay tính đúng của reviewer. JSON.parse không phải bộ phát hiện duplicate JSON key; chỉ dùng file phản hồi local do reviewer soạn. Không đưa nội dung evidence hoặc note vào report. Kể cả RECORDS_COMPLETE, integration BLOCKED, independenceVerified/evidenceVerified false, 6 gates pending. Không có đường dẫn tự đổi approval hoặc ghi vào catalog. Hợp nhất/sửa nội dung cần successor revision sau khi đối chiếu bất đồng; giữ pin cũ.

## Checklist nghiệm thu, hiện tất cả pending
| Gate | Bằng chứng còn cần |
|---|---|
| independent-content-review | Phiên riêng, kết quả thực tế 38/38 ví dụ +38/38 câu hỏi, đối chiếu 9 patch và 29 mẫu giữ draft; xử lý bất đồng bằng nguồn. |
| syllabus-provenance | Exact public/private bytes, phiên bản, trang, chỉ mục; còn thiếu giải nghĩa cùng hệ số của 吧/呢, không suy thứ tự từ điển. |
| rights | Kiểm giấy phép từng nguồn/asset, attribution, phạm vi tái phân phối; CC-CEDICT có CC BY-SA 4.0, không suy nguồn khác cùng license. |
| audio | Nghe thật, kiểm biến điệu/giọng và quyền audio/TTS local; không giả chấm nói, không phân phối asset chưa rõ quyền. |
| device-qa | Verify-pair candidate Dev.20.19, D01–D10 theo [DEVICE_QA](DEVICE_QA.md), dùng synthetic fixtures; không lấy CI thay thiết bị thật. Nếu candidate tích hợp đổi, QA lại đúng version mới. |
| owner | Duyệt riêng tích hợp/backup/schema/rollback và quyết định merge/deploy; theo [MIGRATION_PREFLIGHT](MIGRATION_PREFLIGHT.md) và [RELEASE_QA](RELEASE_QA.md). |

Tra cứu ngày 2026-12-04: [thông báo HSK 3.0 của đơn vị tổ chức](https://admin.chinesetest.cn/gonewcontent.do?id=51336724) ghi kỳ thi chính thức toàn cầu 2026-12-13; [trang HSK](https://www.chinesetest.cn/hsk?lang=cn) dẫn đề cương. Thông tin lịch thi không chứng minh PDF private trùng public hoặc quyền phân phối. Chưa tìm được bảng định nghĩa từng số mới từ nguồn phát hành trong lượt tìm này. [MDBG CC-CEDICT](https://www.mdbg.net/chinese/dictionary?lang=en&page=cc-cedict) nêu CC BY-SA 4.0, cần attribution và share-alike theo phạm vi áp dụng. Không suy giấy phép cho tài liệu tiếng Việt hoặc bộ HSK private, không kết luận quyền đã được duyệt. Không đọc lại PDF hoặc tính lại hash raw nguồn private trong lượt này.

## Kiểm định đã thực hiện
Core JS chạy trên exact snapshots đã lấy từ GitHub, editorial validator và Markdown mirror PASS; build 38+38 items, 9 patch, 76 bản ghi rỗng, 7 pins khớp metadata; giữ input không đổi. Phase A/B dùng allowlist trường, không xuất khóa; phase B có giải thích nên phải xem sau A. Synthetic empty 0/76, partial 2/76 (1 bất đồng), complete 76/76 (0 bất đồng theo keys đã chọn) đều BLOCKED; 21/21 mutation rejects (8 manifest, 13 response). Synthetic chỉ là test, không phải phản biện thật. 25 Node tests mới + CLI đưa vào CI, chưa chạy Node repo CLI cục bộ/CI mới. Loader tính lại Git blob SHA-256 từ bytes ở checkout, khác với kiểm core bằng metadata. Không sửa runtime, catalog, schema, learner data, deps, main hoặc production. Dev.20.19 candidate giữ nguyên, 0đ; không merge/deploy/import. Không gọi một phiên ChatGPT khác từ lượt hiện tại, chưa có reviewer độc lập hoặc thiết bị thật.

## Bước tiếp theo
Kiểm CI exact HEAD; nếu xanh, dùng gói này trong phiên riêng, thu 76 record thực, giải quyết bất đồng; nếu chưa có reviewer, tiếp tục chuẩn bị provenance/rights và kiểm thử an toàn bằng synthetic. Không thay đổi pending chỉ vì CI xanh.
