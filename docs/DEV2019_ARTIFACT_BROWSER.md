# Dev.20.19 — opt-in browser smoke trên artifact thật
2026-12-04 · NOT APPROVED · Không thay physical QA.

## Baseline và thực nghiệm
HEAD `76e3e6c5c12df56afb0ce2c8ebc6c1842c2021c1f8b0946b4e8b297afb28115c`: [push #272](https://github.com/phavathag/phanvanthang/actions/runs/47342328891), [PR #273](https://github.com/phavathag/phanvanthang/actions/runs/47342336645), test jobs success, 9/9 builder tests PASS; browser in progress lúc kiểm. #270/#271 test/browser jobs success. Đọc lại exact rebuilt kit 707912 bytes, SHA-256 `730584d4daa6439486b437c0b7bc5aa04884a9e7ea74b4e25cc0094827d9f694`; 15 files. Hai script verifier/launcher đúng pin. Launcher CLI pair mode PASS trên hai ZIP thật, 69 assets. Python kernel có Playwright và Chromium 144.0.7559.96. Sync Playwright trong notebook gặp event loop; dùng async để kiểm khả năng truy cập. Chromium khởi động được nhưng navigation đến 127.0.0.1 bị `net::ERR_BLOCKED_BY_ADMINISTRATOR`. Không sửa policy, không dùng routing/mocking để giả lập PASS. Server dừng trong finally. Không chạy UI assertions hoặc thiết bị/audio/timing.

## Script mới
[tests/dev2019-artifact-browser.py](../tests/dev2019-artifact-browser.py), exact Git blob `19774a892a38a9e672271d0f854c3b2ea2d944c9ebc9a1153faefc29a31656e1` khớp mã đã chạy. Chỉ nhận **exact rebuilt kit** nêu trên, bounded read + outer digest/size + fixed 15 paths + CRC, ghi snapshot vào temp, dùng exact pinned launcher load_verified_pair và handler trên 127.0.0.1 cổng OS chọn; kiểm 69 web assets/71 inventory/1010528 bytes. Không extract ZIP inner, không đọc source chưa ghim, không ghi report, không sử dụng profile hoặc learner data thật. Mỗi lần chạy mở context riêng. Playwright optional (dev tooling), không thêm dependency runtime hay backend.

Các assertion dự kiến (chưa chạy thành công; lấy selectors từ tests/architecture-browser.py và tests/react-pwa-browser.py, đối chiếu DEVICE_QA mục 3/3a):
| Nhóm | Kiểm tra |
|---|---|
| Route/SW | 5 màn hình, heading, không tràn ngang 375px, exact SW scope/controller |
| Backup viewer | 3 valid fixture V1/V2/V3 hiển thị 6 mẫu từ/0,0,1 lượt ôn FSRS |
| Reject | 3 fixture field lạ, ID lạ, duplicate key; vẫn giữ V3 preview |
| Outage | Dừng server, mở URL query mới trên origin cũ, page controlled |
| Cleanup | Đóng browser context/server, không lưu profile hoặc report |

D05 chỉ viewer, không thử nhập phiên thật, export parity, checkpoint/CAS. Không đo hiệu năng, không native zoom, screen reader, install, audio, learner flow, mobile/staging hoặc production. Đây là subset automation, không thay bất kỳ D01–D10 manual PASS nào. Không khẳng định script selector tương thích đến khi chạy trên môi trường được phép.

## Chạy trên máy nghiệm thu được phép
Từ checkout có script, dùng rebuilt kit exact bytes bên ngoài repo. Nếu thiếu kit, dựng theo DEV2019_DESKTOP_QA_KIT.md từ hai ZIP gốc; nếu hash outer khác, không tự sửa pin, dùng hướng dẫn manual hoặc xem xét lại evidence trước khi thay pin. Python/Playwright và Chromium engine đã cài (dev-only, có thể cần mạng khi cài; không cần runtime thêm).
```powershell
py -3 -m pip install playwright==1.57.0
py -3 -m playwright install chromium
py -3 tests/dev2019-artifact-browser.py --kit C:/PVT-QA/dev2019-desktop-qa-rebuilt.zip
```
macOS/Linux dùng python3. Có --engine webkit nếu đã cài engine; --chromium-executable chỉ chọn binary Chromium được phép. Chưa thử Windows/WebKit. Exit0 = subset automated PASS, không phê duyệt; exit2 = lỗi input/automation (không tự phân biệt bug website với lỗi môi trường); exit3 = Playwright unavailable hoặc policy block cụ thể; không bypass. Tiếp tục manual QA riêng theo DEVICE_QA.

## Kết quả thực thi trong lượt này
- Python compile PASS; --help exit0; 3/3 negative input CLI chạy Python -B -S: missing file, corrupt kit cùng size, webkit + chromium executable đều exit2, stdout rỗng, stderr generic.
- Actual kit CLI chạy Python -B: exact outer kit/original pair PASS, Chromium 144.0.7559.96 khởi động, policy block tại navigation: exit3, không có dòng PASS routes/fixtures/offline. Server/browser cleanup trong finally. Có startup warning spreadsheet từ môi trường Python, không phải lỗi của script; negative checks -S sạch. Không coi kết quả này là browser PASS hoặc website FAIL.
- Thêm py_compile và --help vào CI test job; CI mới chưa xác minh, không chạy real kit trong workflow này. Không thêm test giả UI.
- Candidate Dev.20.19, Blueprint/runtime/catalog/schema/learner data/deps/main/production giữ nguyên; 0đ. Physical D01–D10/audio/timing NOT RUN, owner/PR1 native pending. External pair/HTTP smoke PASS trước đó. HSK1 32 A/B+10 C fields, 76 supplement records/6 gates pending riêng; các ledger cũ giữ nguyên (288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier; reverse 30/35/9; 0 định nghĩa chỉ số xác minh; 75 token ID chưa mở rộng). Không có review thật, không đọc lại PDF/từ điển. NOT IMPORTED / NOT APPROVED, migration BLOCKED. Không merge/deploy/import.
