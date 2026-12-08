# HSK1 — bảo vệ hồ sơ phản biện local
2026-12-04 · NOT IMPORTED / NOT APPROVED

## Baseline và phạm vi
Exact HEAD `13cea3235b6bdf5778d8447832da1146a66576568533991d5ced687b1a9845cc` · [push #262](https://github.com/phavathag/phanvanthang/actions/runs/47336476310) / [PR #263](https://github.com/phavathag/phanvanthang/actions/runs/47336484546) completed/success; cả hai test job (20 source-parity Node tests) và browser PASS. Tiếp tục bản sửa dang dở: ba CLI nhận JSON local bằng JSON.parse trực tiếp, có thể bỏ qua khóa trùng, kiểm size trước readFileSync nhưng file có thể đổi và exception có thể in nội dung/đường dẫn. Chỉ sửa công cụ biên tập, không đổi schema A/B/C, ID, tài liệu đã ghim, runtime, backup của learner hoặc dependency. Không coi kiểm tra JSON là xác minh nghĩa, quyền hay độc lập.

## Bản sửa
- Shared `scripts/local-review-input.mjs`: parseReviewText tách logic quét duplicate key decoded từ src/backup-input.ts; JSON.parse xác minh syntax trước khi quét, phân biệt object/array/string; reject khóa trùng kể cả Unicode escape/surrogate pair. Không normalize các khóa khác nhau. Byte wrapper dùng TextDecoder fatal từ node:util; từ chối byte rỗng/quá giới hạn/UTF-8 sai. Không đổi parser runtime. Schema validator cũ tiếp tục xác minh record/revision/evidence.
- Read-only regular-file open; lstat/fstat so dev/ino, từ chối symlink trực tiếp, O_NOFOLLOW/O_NONBLOCK khi nền tảng có; đọc tối đa kích thước khai báo +1 byte, kiểm count/size/mtime/ctime, đóng fd. Đây là kiểm tra thay đổi thông thường, không bảo đảm chống mọi race hoặc symlink thư mục cha. Không ghi tệp, không gửi mạng.
- Giữ giới hạn 1.000.000 byte cho response, 8.000.000 byte cho --match-ids private reference. SHA-256 tính raw bytes đã đọc, giữ tính ràng buộc A/B response đối với C (thay whitespace cũng đổi digest).
- Áp dụng cho check-hsk1-gloss-review.mjs (--check-response, --match-ids), check-hsk1-gloss-editorial-overlay.mjs (--phase-c, --check-c), check-hsk1-grammar-supplement-review-packet.mjs (--check-response). CLI lỗi exit 2, stderr generic, stdout trống, không echo raw exception, file path, notes/evidence; output hợp lệ và exit 0 không đổi. Lỗi không xác định được nguyên nhân cụ thể từ stderr; dùng synthetic fixture local để điều tra. Không thay loader của JSON đã ghim hay các CLI khác, không hứa bảo mật toàn repo.

## Kiểm thử thực hiện
Lượt trước bị chặn vì TextEncoder không có trong sandbox JS; tách pure string parser và chạy lại 16/16 ca text trực tiếp, gồm Unicode, escaped keys, nested, prototype key, syntax và error text. Container thử lại vẫn ClientError. Thêm 28 Node tests: 16 text +2 UTF-8/limit +3 file (symlink skip trên Windows) +4 invalid CLI +2 valid template/duplicate CLI +1 phase C raw digest/privacy; Node file/CLI tests chưa chạy local hoặc CI mới. Các hồ sơ response chỉ synthetic; không commit dữ liệu riêng tư, không ghi nhận review thực.

```sh
node --test tests/local-review-input-test.mjs
```
CI đã có các test và CLI review cũ; thêm suite mới, không thay kết quả cũ. Không đọc lại PDF/CC-CEDICT hay private reference lần này. Giữ 32 A/B +10 C fields và 76 supplement records/6 gates pending riêng, 288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier riêng, reverse 30/35/9, 0 định nghĩa chỉ số xác minh, 75 token ID chưa mở rộng. Dev.20.19 candidate giữ nguyên, external verify-pair/audio/physical QA NOT RUN; rights/provenance/owner pending. MASTER BLUEPRINT/catalog/schema/learner data/deps/main/production giữ nguyên; 0đ. NOT IMPORTED / NOT APPROVED, migration BLOCKED. Tiếp theo kiểm CI đúng SHA, sửa lỗi nếu đỏ, tiếp tục review A/B/C phiên riêng, tải đúng candidate ZIP trước hạn và physical QA. Không merge/deploy/import.
