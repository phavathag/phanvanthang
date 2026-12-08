# Dev.20.4 — Bằng chứng nghiệm thu ngoài runner (2026-12-03)

## Nguồn và phạm vi
- Exact source SHA: `3ff135843e00862e24d4279460c06b91018888dfc19b54cd23aa7842902733f0`. HEAD/PR #2 khớp tại lúc kiểm. [Push #68](https://github.com/phavathag/phanvanthang/actions/runs/47051445607) và [PR #69](https://github.com/phavathag/phanvanthang/actions/runs/47051451077) completed/success, head_sha chính xác; 4/4 jobs success. Test IDs 144064103326/144064121139; browser IDs 144064103777/144064121352. Cả 8 bước artifact readback success, không skip; log chính xác run/artifact/commit/revision.
- Test Python 7 checkout, 13 PWA release, 6 PWA upload, 7 CI upload, 6 HSK reference; Node 20/54/15, Vitest 16/16. Hai engine 320px, FSRS, Hanzi 45 glyphs, PWA offline/waiting update; 5 npm audits mỗi run không báo vulnerability. Không thấy cảnh báo Node20 trong 4 logs.
- Đã tải **cả tám ZIP thực tế** qua GitHub connector, lưu trong môi trường cục bộ. Python chạy thành công ngoài runner ngày 2026-12-03. Đối chiếu raw SHA-256/byte count với API, CRC bằng ZipFile.testzip, không giải nén, giới hạn inventory/size, reject duplicate/traversal/encryption/entry type không an toàn; đọc toàn bộ file và so dictionary bytes giữa push/PR. PWA: recompute canonical manifest, source SHA/revision, hash/size từng file và đối chiếu log. Ba loại còn lại: recompute canonical inventory gồm commit/name/file hash/size và đối chiếu log. V3: kiểm release.json hash/size/SRI và worker/HTML revision/integrity. Không chạy website từ ZIP. Không coi là kiểm toán bảo mật bên thứ ba, chữ ký, hay approval.
- Dùng script Python ad hoc độc lập với verifier CI để so byte; không tuyên bố đã chạy CLI verify-pair của repository. Git CLI vẫn DNS lỗi, nhưng tính Git SHA-256 trực tiếp bằng hash của `blob <byte count>\0` + bytes, so blob SHA/size từ tree API đúng source. Không cần clone hay mở DB.

## Kết quả so byte bốn cặp
| Artifact | Push ID | PR ID | ZIP bytes mỗi file | Inventory files | Inventory bytes | Revision (cùng nhau trong cặp) |
|---|---:|---:|---:|---:|---:|---|
| pvt-react-pwa-preview | 15691634939 | 15693825570 | 329380 | 71 | 999632 | 96eb5150369a55e4a85004cad10f78199f8e7f81923df6fcc8c4572aa9173864 |
| pvt-v3-preview | 15691634609 | 15693785077 | 92267 | 6 | 256977 | 96284e955cc2bb86f1372425e84ba8d0f2160cc0f535f635a313b0825c8a72f4 |
| pvt-architecture-preview | 15693935135 | 15691699589 | 277413 | 64 | 825829 | b376dfb6845a58a569750b4c53855de02e3e76b743b11df69fa5f104f2ba7d2a |
| pvt-vitest-coverage | 15691849072 | 15692123601 | 13961 | 3 | 60763 | b4a4cf7cbe7d2328a13f7efc880ad73ee75de9f4074a1cac5bd89cdb0e98cfd1 |

PWA ZIP có 72 file bao gồm pwa-release.json; 71 là inventory không tính manifest. 4/4 cặp nội dung byte-identical (không yêu cầu cả ZIP container byte-identical).

| Artifact ID | SHA-256 thực tính, khớp API |
|---:|---|
| 15691634939 | 17d1c6d2aff6a1def981f79ba0bbf2ef281b9faf90ad80667251909c2b76e4a9 |
| 15693825570 | 044e1760e3fa4b15277ec636cff6fb589918f9f86dba15735787eb2d4221c178 |
| 15691634609 | 1e615cc3ea266b4fad4f397385e3951086222b7cdb7bab0a282904c0e5d42390 |
| 15693785077 | 5b890dedcd15796c060e3a9a043150634bd6e260afae5ea4a6078138a8ba4b01 |
| 15693935135 | 62c2733a1697d93967a8957ffe0beb26c1561fc9ca90f02bb3092683c894932e |
| 15691699589 | 12b2e2b5d33d51406eb33b91004fbfb2a520f5d85b5d33a5f16576b3e4a1f41b |
| 15691849072 | f033c8eafc567759c7f32326fc5b19bbac4b68eea35a9d77df2aff44ed4f18d1 |
| 15692123601 | 96058d39cbf0a5fb3089cabf5356f9c2b48a562c4e3281fe6ed0981c37bea458 |

## Lockfiles khớp source tree
| Path (dưới architecture-preview/) | Bytes | Git SHA-256 blob (tính từ ZIP và khớp tree) |
|---|---:|---|
| package-lock.json | 39092 | 624e961cd5cd2afe11e8ec1b4cde3e6ddc390a9e6c025fd4199551766d48b2d1 |
| data-layer/package-lock.json | 35991 | 5850dbd64bb54d96c870decffd77c505c11c010e3164e5b8f17b5314ace26208 |
| hanzi/package-lock.json | 999 | f89042820e6b4dcbbaa1d6063ed123acc17ba2c7d5059b8ed2e3c4630649279f |
| pwa/package-lock.json | 208587 | e8ee1349d2f9a8476735c343f2a0cc6924fc88b1f881fdfc57a3ce37a411ae5e |
| unit-tests/package-lock.json | 57232 | 2d0f9831251bf3d9f13baec2252c0b141b9fe9e72cfd7d577864dbd3fd96fc4c |

Coverage-summary.json trong hai ZIP chỉ có study-store.ts và src/review/session.ts ngoài total. Total lines 50/50, statements 97/97, functions 30/30, branches 57/57 (100% từng metric trong scope); không phải coverage toàn repo.

## PR #1 — cổng còn thiếu
- PR #1 open, unmerged, head `52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0`, base main `114fba47196fa69efb79dd75868a845d8fdd9299144fd1365d43b73b3eb3abdb`; merge_commit_sha `4bf37ef52492745fcfbb2d7c76c8b2272bab405942ba3db68643798159ec72bb` do GitHub báo, không phải merge đã thực hiện.
- Truy vấn push/pull_request/workflow_dispatch theo PR1 head, run theo branch, run theo merge SHA, head/merge check-runs đều rỗng; combined status head pending với 0 statuses. Main tree không có .github/workflows/, PR1 có alpha-ci.yml (push chỉ main, PR và workflow_dispatch, checkout v4, Node22, Python3.12, Playwright1.57.0). Đây là tình trạng quan sát được, không chứng minh duy nhất nguyên nhân thiếu CI. Connector không có dispatch workflow mới, fetch chỉ GET; không sửa main/PR1 để tạo run.
- Dev.20.5 thêm workflow riêng pr1-baseline-qa.yml trên nhánh phát triển, trigger push đúng nhánh và đúng path của workflow; quyền contents:read. Runner mới checkout ref PR1 trong thư mục tạm, bắt buộc đúng SHA pin (fail nếu ref thay đổi), chạy 9 Node test gốc và full HTTP Chromium smoke gốc trên dữ liệu tổng hợp, sau đó xác minh HEAD và tracked bytes không đổi. Pinned Node24 actions đã được dùng ở Dev.20.4. Không đọc learner DB thật, không chạy deploy, không có artifact mới hay quyền ghi. Workflow head SHA là commit Dev.20.5, log checkout SHA là PR1. Kết quả cross-revision source QA **không** phải check/status gắn trực tiếp PR #1 hoặc nghiệm thu merge tree; owner vẫn phải chấp thuận merge order, CI integrated SHA và phương án phát hành. Chưa chạy workflow khi ghi tài liệu này.
- Nếu PR1 pin thay đổi, dừng, đọc diff và cập nhật pin có kiểm soát; không tự đổi PR1. Nếu QA xanh, ghi run metadata + exact checkout logs + test output, không làm thêm workflow tương đương. Nếu đỏ, sửa QA hoặc báo lỗi nguồn PR1 để owner quyết định.
- Còn gate physical device, screen reader/native zoom, content review riêng + official HSK/license nếu gắn nhãn, migration/activation/rollback và owner approval. Không tự mở preview DB ngoài localhost. Mọi kết quả trong file này chỉ áp dụng exact Dev.20.4 SHA, không tái sử dụng như CI kết quả Dev.20.5.
