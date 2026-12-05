# Dev.20.19 — external verify-pair và loopback HTTP, 2026-12-04
**PASS kiểm định byte thật ngoài runner; NOT APPROVED.** Không phải release hoặc báo cáo thiết bị.

## Candidate và mã kiểm định
- Source: `bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f`; revision `5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841`, CI [#118](https://github.com/phavathag/phanvanthang/actions/runs/47110320957)/[#119](https://github.com/phavathag/phanvanthang/actions/runs/47110330957).
- Push [15722600659](https://github.com/phavathag/phanvanthang/actions/runs/47110320957/artifacts/15722600659): 332857 bytes, raw SHA-256 `0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c`.
- PR [15722296037](https://github.com/phavathag/phanvanthang/actions/runs/47110330957/artifacts/15722296037): 332857 bytes, raw SHA-256 `90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127`.
- Verifier từ exact candidate và tooling source [3d2b4bac](https://github.com/phavathag/phanvanthang/tree/3d2b4bac7fe14dd1a8e6d287b17309d6c4dda33c23569bfd23bd5218010a770f) đều blob `03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5`, 10646 byte. Launcher cùng tooling source blob `b2c86b8bf54773fc47ff02f003c8110fb5c130c8a06cc3996de42f61347cbac7`, 6823 byte. Tính Git blob SHA-256 trên bytes trước khi thực thi; không sửa mã.

## Thực hiện và kết quả
Tải hai ZIP từ GitHub connector, đọc bytes trong Python kernel; container.exec ClientError nhưng kernel đọc và thực thi được. Không dựa metadata đơn thuần. Tạo thư mục tạm cho scripts, chạy CLI bằng Python -S (stdlib), không extract ZIP artifact hoặc reseal. Lần đầu subprocess có warning startup spreadsheet không liên quan; chạy lại -S sạch, kết quả:

```text
PASS both CI ZIP digests, exact source commit and identical sealed inventory
PASS PWA release bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f 5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841 71 files 1010528 bytes
```

Exit 0, stderr trống lần -S. Kiểm trực tiếp mọi 72 entry non-directory (71 inventory + manifest), 72/72 nội dung byte-identical giữa hai ZIP. Thử sai push digest, sai revision, cùng ZIP hai lần: 3/3 exit 1 đúng lỗi, chạy lại -S. Không dùng learner data.

Chạy exact launcher pair mode từ Python -S với hai ZIP: PASS cặp và 69 web files, bind 127.0.0.1 port OS cấp. HTTP client local:
| Kiểm tra | Kết quả |
|---|---|
| GET tất cả dist-pwa assets, status 200, body exact, no-store/nosniff | 69/69 PASS |
| HEAD /dist-pwa/, body rỗng và đúng Content-Length | PASS |
| GET /dist-pwa/?qa=1, exact index | PASS |
| /, /pwa-release.json, /pwa/package-lock.json, /hanzi/package-lock.json, /dist-pwa/../pwa-release.json, /dist-pwa/%2e%2e/pwa-release.json | 6/6 status 404 |
| //dist-pwa/ và Host sai | 2/2 status 400 |

Đã dừng subprocess sau kiểm tra (terminate, không để server chạy). Đây là HTTP smoke thực, không phải browser UI, SW/offline, accessibility, FSRS/IndexedDB, physical audio hoặc performance. Không công khai server; không đoán D01–D10.

## Bàn giao kit local
Bộ dev2019-pwa-verified-pair-kit.zip tạo trong phiên ChatGPT: 658130 bytes, SHA-256 `a49d7e5ee6df5714808837990e49205c77ebdcacf0f36e85b85f24a1b627d209`. Đọc lại 7 entries, CRC PASS, byte-exact từng component, 2 archive digests khớp. Hai ZIP gốc, exact verifier/launcher cùng tooling source, README-VI.md, VERIFY_RESULT.txt, SHA256SUMS.txt. Không commit binary hoặc link tạm; không đảm bảo tệp local lưu lâu dài. Kit chỉ verification/launcher, chưa gồm 6 synthetic fixtures và report checker; lấy đúng checkout CI theo [DEVICE_QA](DEVICE_QA.md). Windows chưa chạy; trên máy owner giải nén ZIP ngoài vào thư mục mới, giữ nguyên hai ZIP trong, chạy verify-pair lại và launcher pair mode. Chỉ profile mới, synthetic data, D08 cuối, không LAN. Các lệnh và pin có tại DEVICE_QA mục 1–2a. Không dùng report này thay bằng chứng invocation/thiết bị.

## Trạng thái còn lại
Baseline `43d0066ae02fc369a9cccf9dc6ea4c1b109297e3f9b920276d1ab86b05e1c4bc`: [#266](https://github.com/phavathag/phanvanthang/actions/runs/47338454247)/[#267](https://github.com/phavathag/phanvanthang/actions/runs/47338462510) test jobs success (22 review-status tests + CLI), browser in progress lúc kiểm; #264/#265 test/browser jobs success. Chỉ docs/evidence mới; CI commit mới chưa xác minh. Không đổi candidate hoặc runtime, không đổi Blueprint/catalog/schema/learner data/deps/main/production, chi phí 0đ. External pair đã PASS trong môi trường này; physical D01–D10, actual audio, timing, owner và PR1 native gate chưa nghiệm thu. Device report checker phải nhận ZIP thật cho mỗi invocation; không auto-pass. HSK1 chưa có response review thật, không đọc lại PDF/CC-CEDICT, quyền/provenance pending, 32 A/B +10 C fields và 76 supplement records/6 gates pending riêng, các ledger cũ giữ nguyên (288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier; reverse 30/35/9; 0 định nghĩa chỉ số xác minh; 75 token IDs chưa mở rộng). NOT IMPORTED / NOT APPROVED, migration BLOCKED. Không merge/deploy/import.

## Cập nhật kit đầy đủ — 2026-12-04
Hạn chế thiếu checker/fixture trong kit trước đã được xử lý bằng [kit desktop mới](DEV2019_DESKTOP_QA_KIT.md). 9/9 exact Git blobs, 15 files readback; blank report + pair thật VERIFIED IN THIS INVOCATION nhưng 16 blockers. Physical/audio/timing NOT RUN; không duyệt phát hành.
