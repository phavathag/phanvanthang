# Kiểm thử thiết bị thật — bộ PWA QA cục bộ

**Chỉ dùng dữ liệu tổng hợp; chưa phải release, migration hoặc phê duyệt.** Dev.20.19 #118/#119 completed/success. Ghim candidate chính đúng source, revision và digest ở mục 1; Dev.20.18 trở về trước là baseline. External verify-pair PASS trong Python kernel ngày 2026-12-04; phải xác minh lại trên máy nghiệm thu. Physical/audio/timing NOT RUN.

**Cập nhật kit 2026-12-04:** [Bộ nghiệm thu desktop đầy đủ](DEV2019_DESKTOP_QA_KIT.md) gồm 2 ZIP nguyên bản, 3 exact scripts, 6 synthetic fixtures, mẫu report trống, checklist tiếng Việt và checksums. Đã chạy blank+pair thực tế: exit1, pair verified, 16 blockers; không phải physical PASS. Giữ ZIP inner nguyên byte, verify lại tại máy nghiệm thu; không commit kit hoặc report local. Hướng dẫn dưới đây vẫn là chuẩn.

**Tái tạo kit:** [builder offline](DEV2019_DESKTOP_QA_KIT.md#tái-tạo-kit-từ-repository) dùng đúng hai ZIP gốc và 9 source blobs, không cần tệp ChatGPT; 9/9 unit tests và hai lần rebuild thật byte-identical đã PASS. Chỉ tạo output mới ngoài checkout, không tự download, không thay nghiệm thu thiết bị.

**Browser smoke tùy chọn:** [Kiểm thử trên exact rebuilt kit](DEV2019_ARTIFACT_BROWSER.md) có script cho 5 routes/SW scope/6 backup viewer fixtures và outage. Cặp ZIP đã verify, Chromium trong môi trường ChatGPT bị chặn loopback (exit3), UI assertions chưa chạy. Chỉ chạy trên máy được phép, không thay D01–D10 hoặc audio/timing thật.

**Cập nhật browser input:** [kiểm định theo 12 thành phần đã ghim](DEV2019_ARTIFACT_BROWSER.md#kiểm-định-theo-thành-phần), hỗ trợ kit cũ/rebuilt/repacked hợp lệ. Dùng `--verify-only` trước browser smoke nếu chưa cài Playwright. Không xác thực README/evidence trong ZIP, xem hướng dẫn tại repo; không thay physical QA.

**Dev.20.20 riêng (2026-12-05):** [Cặp artifact CI đã kiểm byte và sửa lỗi retry QA](DEV2020_PWA_PAIR.md). Không thay candidate chính Dev.20.19, không dùng report/kit ghim Dev.20.19 cho Dev.20.20. #368/#369 runtime PASS, #370/#371 QA red đã sửa harness, new CI pending. Dev.20.20 desktop/physical/audio NOT RUN, NOT APPROVED.

**Dev.20.20 follow-up:** [cross-commit byte parity and local verification kit](DEV2020_PWA_PARITY.md), #372–#375 PASS, both exact verify-pair CLI calls PASS outside runner, 71/71 resource bytes identical between #368/#369 and #374/#375. Not full desktop kit/physical approval; do not auto-repin Dev.20.19.

**Dev.20.20 report riêng (2026-12-05):** [DEV2020_DEVICE_REPORT](DEV2020_DEVICE_REPORT.md) ghim cặp #374/#375, checker mới đã chạy local với ZIP thật (blank 16 blockers; synthetic complete không approval); không dùng checker/report Dev.20.19 cho bản mới. Candidate chính bên dưới giữ nguyên, chỉ owner chọn candidate; chưa kiểm thiết bị, audio hoặc timing. New CI pending.

**Dev.20.20 full kit riêng:** [DEV2020_DESKTOP_QA_KIT](DEV2020_DESKTOP_QA_KIT.md) có builder ghim #374/#375, 16 file, 2 builds byte-match, real pair/blank 16 blockers, HTTP localhost smoke PASS. Chromium navigation bị admin policy chặn, UI/physical/audio/timing NOT RUN. Không tự đổi candidate Dev.20.19.

## 1. Candidate chính Dev.20.19 — CI PASS, external verify-pair PASS (môi trường ChatGPT)

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f` |
| App/PWA build ID | dev.20.19 |
| Manifest revision | `5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841` |
| CI push | [#118](https://github.com/phavathag/phanvanthang/actions/runs/47110320957) |
| CI PR | [#119](https://github.com/phavathag/phanvanthang/actions/runs/47110330957) |
| Push ZIP | [15722600659](https://github.com/phavathag/phanvanthang/actions/runs/47110320957/artifacts/15722600659) |
| Push ZIP SHA-256 | `0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c` |
| PR ZIP | [15722296037](https://github.com/phavathag/phanvanthang/actions/runs/47110330957/artifacts/15722296037) |
| PR ZIP SHA-256 | `90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127` |
| Inventory | 71 files, 1010528 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP 332857 byte mỗi file theo API, expiry 2026-12-17 12:59:52/13:00:26 UTC. CI 4/4 jobs, 8/8 readbacks, cùng manifest revision/inventory; +473 byte so Dev.20.18. API/CI evidence không thay external verify-pair. **Cập nhật 2026-12-04:** [external verify-pair và HTTP smoke thực](DEV2019_EXTERNAL_VERIFY_PAIR.md) PASS trên hai ZIP thật ngoài runner, exact verifier, 71 files/1010528 bytes, 69 web GET + HEAD/query/8 rejection. Mỗi máy nghiệm thu vẫn phải chạy lại lệnh bên dưới; không đánh dấu physical/audio PASS. Tải đúng hai artifact; GitHub có thể yêu cầu đăng nhập để tải, không phải tài khoản học. Đặt tên `dev2019-push.zip` và `dev2019-pr.zip`; giữ nguyên ZIP. Tải [exact tooling source ZIP](https://github.com/phavathag/phanvanthang/archive/fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290.zip) (tooling SHA `fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290`), giải nén **source** vào thư mục mới; giữ LF/bytes của scripts và synthetic fixtures. Không dùng runtime source ZIP bd5690f9 làm bộ công cụ hoàn chỉnh: launcher ở đó là bản cũ, chưa có report checker và builders. Candidate runtime SHA ở bảng vẫn giữ nguyên. Đặt hai ZIP artifact nguyên byte tại thư mục gốc tooling nếu theo lệnh bên dưới; nếu dùng builder, đặt output ở thư mục khác ngoài checkout. Không giải nén ZIP artifact, không npm install.

PowerShell tại thư mục gốc:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2019-push.zip --compare dev2019-pr.zip --commit bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f --revision 5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841 --archive-sha256 0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c --compare-sha256 90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi PASS hai digest, exact source, sealed inventory 71 files/1010528 bytes. Nếu lỗi/hết hạn ghi BLOCKED hoặc FAIL, không reseal/bỏ tham số/trộn candidate. macOS/Linux dùng python3 và dừng khi exit code khác 0. Không repin vì docs-only.

**Kiểm lại metadata 2026-12-06:** cả bốn artifact trong bảng dưới đây có `expired=false`, đúng run, source SHA, digest và kích thước. Đây chỉ là metadata, không phải tải ZIP hay nghiệm thu mới. Lưu cặp Dev.20.19 về máy trước hạn; nếu mất/hết hạn, ghi BLOCKED và xin quyết định owner, không thay pin tự động.

| Bộ | Artifact / run | Bytes | Hết hạn UTC | Giờ Việt Nam (UTC+7) |
|---|---|---:|---|---|
| Dev.20.19 push | [15722600659](https://github.com/phavathag/phanvanthang/actions/runs/47110320957/artifacts/15722600659) / #118 | 332857 | 2026-12-17 12:59:52 | 17/12 19:59:52 |
| Dev.20.19 PR | [15722296037](https://github.com/phavathag/phanvanthang/actions/runs/47110330957/artifacts/15722296037) / #119 | 332857 | 2026-12-17 13:00:26 | 17/12 20:00:26 |
| Dev.20.20 push | [15930756001](https://github.com/phavathag/phanvanthang/actions/runs/47514901377/artifacts/15930756001) / #374 | 333344 | 2026-12-19 11:36:56 | 19/12 18:36:56 |
| Dev.20.20 PR | [15929614289](https://github.com/phavathag/phanvanthang/actions/runs/47514904407/artifacts/15929614289) / #375 | 333344 | 2026-12-19 11:37:04 | 19/12 18:37:04 |

Dev.20.20 chỉ là bộ riêng; xem [DEV2020_DESKTOP_QA_KIT](DEV2020_DESKTOP_QA_KIT.md), không trộn với #118/#119.

**Kiểm lại 2026-12-07 (chỉ cặp chính Dev.20.19):** metadata #118/#119 xác nhận cả hai artifact còn `expired=false`, đúng ID, source SHA, digest và kích thước 332857 byte mỗi ZIP như mục 1. Hạn tải 17/12/2026 lúc 19:59:52 / 20:00:26 giờ Việt Nam. Đây chỉ là kiểm tra metadata, chưa tải ZIP/verify-pair mới hoặc nghiệm thu thiết bị. Giữ cặp ZIP gốc trước hạn; không tự repin. Dev.20.20 chưa kiểm lại trong lượt này.

**Kiểm lại 2026-12-07 (cả hai cặp):** GitHub Actions run artifact listings #118/#119/#374/#375 khớp đúng bốn ID, byte size, digest, source SHA và expiry ở bảng/kit tương ứng, tất cả `expired=false` tại lần kiểm. Metadata only: chưa tải ZIP, không verify-pair mới, không nghiệm thu thiết bị. Lưu hai ZIP Dev.20.19 nguyên bản trước 17/12/2026 19:59:52 ICT; cặp riêng Dev.20.20 trước 19/12/2026 18:36:56 ICT. Nếu mất hoặc hết hạn, ghi BLOCKED, chủ dự án chọn lại; không tự repin. Runtime DEV hiện tại không thay pin desktop.

**Khôi phục ZIP 2026-12-07:** tải thành công đúng bốn artifact ID trong bảng bằng API; kiểm thực Python 3.13.5: 4/4 raw SHA-256/size khớp pin, 72/72 CRC và 71/71 inventory digest mỗi ZIP, đúng source/revision, manifest push/PR byte-identical trong từng cặp. Các ZIP gốc được cung cấp qua chat, không lưu trong repo; chưa xác nhận chủ dự án đã lưu về máy. Kiểm độc lập bằng stdlib, không phải chạy lại pinned verify-pair CLI. Giữ nguyên pin, không trộn hai cặp, không mở gate physical/audio/IME/native accessibility/approval. Vẫn phải thực hiện verify-pair trên máy nghiệm thu theo hướng dẫn dưới đây.

**External verify-pair thực 2026-12-07:** chạy lại đúng verifier/launcher blob pin từ tooling fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290 với 4 ZIP gốc. 2/2 verify-pair CLI PASS (Python 3.13.5, -I -B -S); 8/8 negative CLI bị chặn; 69/69 GET mỗi cặp, HEAD/query và 8/8 rejected requests mỗi cặp, shutdown sạch. Hai bộ kiểm định/launcher riêng (7 entries mỗi bộ, CRC/byte-readback, build lặp byte-identical và extracted-kit CLI PASS): `PVT-dev2019-verified-pair-2026-12-07.zip` 657357 bytes SHA-256 `2398f1b29ba63a82157d41713f226dd917dcc6e60a5617d38dcf40e6d81db334`; `PVT-dev2020-verified-pair-2026-12-07.zip` 658325 bytes SHA-256 `3b2c5c3e05e86d532191c51498fd863c324db30298034ea8167243557f71c90b`. Bàn giao qua chat, không commit ZIP; không thay full desktop QA kit/checker/fixtures. Chưa xác nhận lưu dài hạn hoặc chạy trên máy owner; phải lặp verify-pair và D01-D10, real audio/timing/native accessibility; NOT APPROVED. Không đổi candidate.

## 1.00. Candidate baseline Dev.20.18 — CI PASS, external verify-pair pending

Dev.20.18 source `bdb39358b04ca230aee96df0bce82622ab5521d61bf912088b9e18b3669b7920`, [push #116](https://github.com/phavathag/phanvanthang/actions/runs/47109581086)/[PR #117](https://github.com/phavathag/phanvanthang/actions/runs/47109592240) completed/success; 4/4 jobs (144264414481/144264414814/144264453650/144264454037), 8/8 readbacks, Node 107/107 + Vitest 16/16 mỗi test job, audit 0, assessment focus PASS hai engine. PWA revision `b44b91e67b4f36981baa15a3e1a2141c2f1bb8d35d57f0165ec70a94c9a3cee5`, 71 files/1010055 bytes, ZIP 332688 bytes mỗi file. Push [15722086538](https://github.com/phavathag/phanvanthang/actions/runs/47109581086/artifacts/15722086538) digest `eea59a220e0abe863148764998ff352bafb8a46c6d9da56e7c95e67ce28b7ba3`, expiry 2026-12-17 12:55:30 UTC; PR [15719429547](https://github.com/phavathag/phanvanthang/actions/runs/47109592240/artifacts/15719429547) digest `a303bd3b3310e22d73740f7996a6b771cf9b55d9c7552e5661cb233d668a633b`, expiry 2026-12-17 12:54:51 UTC. Chỉ baseline, không chứa Smart Review focus mới. External verify-pair NOT RUN.
Không dùng ZIP baseline này cho nghiệm thu Dev.20.19.

## 1.0a. Candidate baseline Dev.20.17 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `659d97ccb9c1e03ca35cdc095e34aca430d363ff857478c555ba049d462a5fea` |
| App/PWA build ID | dev.20.17 |
| Manifest revision | `c347c35125a0190258a314a348986c15e33dfe1c41c8af587dbc34a429497a27` |
| CI push | [#110](https://github.com/phavathag/phanvanthang/actions/runs/47100494993) |
| CI PR | [#111](https://github.com/phavathag/phanvanthang/actions/runs/47100505654) |
| Push ZIP | [15715222727](https://github.com/phavathag/phanvanthang/actions/runs/47100494993/artifacts/15715222727) |
| Push ZIP SHA-256 | `9e25d751c5736e400d3f4ebfe467161d127109519a7f5303bc266a2123b15f91` |
| PR ZIP | [15715733658](https://github.com/phavathag/phanvanthang/actions/runs/47100505654/artifacts/15715733658) |
| PR ZIP SHA-256 | `704213a4d3961fea7ea2a5711141761f9cecc36af4fd5ae05e111c9878c7ffa8` |
| Inventory | 71 files, 1009735 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 332646 bytes theo GitHub API; chưa hết hạn lúc kiểm 2026-12-03 (push hết hạn 2026-12-17 11:59:58 UTC, PR 12:00:15 UTC). Cả hai workflow success, 8/8 readbacks PASS, cùng manifest revision. Tăng 616 bytes so Dev.20.16 (khoảng 0,061%). Chưa kiểm chứng độc lập ngoài runner (container ClientError); không coi metadata là verify-pair. Tải đúng hai artifact (GitHub có thể yêu cầu đăng nhập để tải, không phải tài khoản học), giữ nguyên nội dung, đặt tên `dev2017-push.zip` và `dev2017-pr.zip`. Lấy scripts và synthetic fixtures từ [source đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/659d97ccb9c1e03ca35cdc095e34aca430d363ff857478c555ba049d462a5fea) hoặc [source ZIP](https://github.com/phavathag/phanvanthang/archive/659d97ccb9c1e03ca35cdc095e34aca430d363ff857478c555ba049d462a5fea.zip); chỉ giải nén source vào thư mục mới, không giải nén ZIP artifact. Đặt hai ZIP tại thư mục gốc source chứa scripts. Không cần npm install.

Trong PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2017-push.zip --compare dev2017-pr.zip --commit 659d97ccb9c1e03ca35cdc095e34aca430d363ff857478c555ba049d462a5fea --revision c347c35125a0190258a314a348986c15e33dfe1c41c8af587dbc34a429497a27 --archive-sha256 9e25d751c5736e400d3f4ebfe467161d127109519a7f5303bc266a2123b15f91 --compare-sha256 704213a4d3961fea7ea2a5711141761f9cecc36af4fd5ae05e111c9878c7ffa8
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi PASS cả hai digest, exact source và sealed inventory, 71 files/1009735 bytes. Nếu lỗi giữ ZIP và ghi BLOCKED/FAIL, không reseal hoặc bỏ tham số. Trên macOS/Linux dùng python3 và dừng nếu exit code khác 0. Nếu hết hạn, lấy cặp ZIP mới đã qua CI và cập nhật cả source/revision/digest, không trộn candidate. Không repin vì docs-only.

## 1.0. Candidate baseline Dev.20.16 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `8e420dd5c79bf342404fd18b7afc1da378479433feb3427d5eda7563bc1e0826` |
| App/PWA build ID | dev.20.16 |
| Manifest revision | `13f703064d42dc7e3aac39073ebba160927738347b9a59b026c19e3014b7792c` |
| CI push | [#106](https://github.com/phavathag/phanvanthang/actions/runs/47083738709) |
| CI PR | [#107](https://github.com/phavathag/phanvanthang/actions/runs/47083749386) |
| Push ZIP | [15708260553](https://github.com/phavathag/phanvanthang/actions/runs/47083738709/artifacts/15708260553) |
| Push ZIP SHA-256 | `4ffaae6a6e988a42e7a5ad817c49a67f630459d44083a84d6c5358bea057ce89` |
| PR ZIP | [15707978524](https://github.com/phavathag/phanvanthang/actions/runs/47083749386/artifacts/15707978524) |
| PR ZIP SHA-256 | `fe0d82b1a9c67d54ffeb1b0dec42063a8743e15ee29a945d8990e40f44d338c0` |
| Inventory | 71 files, 1009119 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 332400 bytes theo GitHub API; chưa hết hạn tại lần kiểm 2026-12-03 (push hết hạn 2026-12-17 10:17:57 UTC, PR 10:17:56 UTC). Cả hai workflow success, 8/8 readbacks PASS, cùng manifest revision. Tăng 127 bytes so Dev.20.15 (khoảng 0,013%). Chưa kiểm chứng độc lập ngoài runner (container ClientError), không coi metadata là verify-pair. Tải đúng hai artifact (GitHub có thể yêu cầu đăng nhập để tải, không phải tài khoản học), giữ nguyên nội dung và đặt tên `dev2016-push.zip` và `dev2016-pr.zip`. Lấy scripts và synthetic fixtures từ [source đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/8e420dd5c79bf342404fd18b7afc1da378479433feb3427d5eda7563bc1e0826) hoặc [source ZIP](https://github.com/phavathag/phanvanthang/archive/8e420dd5c79bf342404fd18b7afc1da378479433feb3427d5eda7563bc1e0826.zip); chỉ giải nén source vào thư mục mới, không giải nén ZIP artifact. Đặt hai ZIP tại thư mục gốc source chứa scripts. Không cần npm install.

Trong PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2016-push.zip --compare dev2016-pr.zip --commit 8e420dd5c79bf342404fd18b7afc1da378479433feb3427d5eda7563bc1e0826 --revision 13f703064d42dc7e3aac39073ebba160927738347b9a59b026c19e3014b7792c --archive-sha256 4ffaae6a6e988a42e7a5ad817c49a67f630459d44083a84d6c5358bea057ce89 --compare-sha256 fe0d82b1a9c67d54ffeb1b0dec42063a8743e15ee29a945d8990e40f44d338c0
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi PASS cả hai digest, exact source và sealed inventory, 71 files/1009119 bytes. Nếu lỗi giữ ZIP và ghi BLOCKED/FAIL, không reseal hoặc bỏ tham số. Trên macOS/Linux dùng python3 và dừng nếu exit code khác 0. Nếu hết hạn, lấy cặp ZIP mới đã qua CI và cập nhật cả source/revision/digest, không trộn candidate. Không repin vì docs-only.

## 1.1. Candidate baseline Dev.20.15 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `793c8a8cc964333016050e6969e5d859d669320c7757e46da5d2567bcf9c44f1` |
| App/PWA build ID | dev.20.15 |
| Manifest revision | `71665cf697ed72597693ed071544e6d2522ec8db078e475dea5660fe078a0e50` |
| CI push | [#102](https://github.com/phavathag/phanvanthang/actions/runs/47080435204) |
| CI PR | [#103](https://github.com/phavathag/phanvanthang/actions/runs/47080449430) |
| Push ZIP | [15706426932](https://github.com/phavathag/phanvanthang/actions/runs/47080435204/artifacts/15706426932) |
| Push ZIP SHA-256 | `aca0ede6ff13ab53adf75ccf445b170e18144479e17f6bc842d8abb18a65fa60` |
| PR ZIP | [15706277022](https://github.com/phavathag/phanvanthang/actions/runs/47080449430/artifacts/15706277022) |
| PR ZIP SHA-256 | `137c2a3f00f0425a741c1acf2724e3d8f0dbea5e38796c2cbdced8107bac8b6d` |
| Inventory | 71 files, 1008992 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 332327 bytes theo GitHub API; chưa hết hạn lúc kiểm 2026-12-03 (hết hạn push 2026-12-17 09:58:17 UTC, PR 2026-12-17 09:58:05 UTC). Cả hai workflow success, 8/8 readbacks PASS, cùng manifest revision. Tăng 742 bytes so với Dev.20.14 (0,074%). Chưa kiểm chứng độc lập ngoài runner (container ClientError); không coi metadata là verify-pair. Không thay candidate vì docs-only. Tải đúng hai artifact (GitHub có thể yêu cầu đăng nhập để tải, không phải tài khoản học), giữ nguyên nội dung và đặt tên `dev2015-push.zip` và `dev2015-pr.zip`. Lấy scripts và synthetic fixtures từ [source đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/793c8a8cc964333016050e6969e5d859d669320c7757e46da5d2567bcf9c44f1) hoặc [source ZIP](https://github.com/phavathag/phanvanthang/archive/793c8a8cc964333016050e6969e5d859d669320c7757e46da5d2567bcf9c44f1.zip); chỉ giải nén source vào thư mục mới, không giải nén ZIP artifact. Đặt hai ZIP tại thư mục gốc source chứa scripts. Không cần npm install.

Trong PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2015-push.zip --compare dev2015-pr.zip --commit 793c8a8cc964333016050e6969e5d859d669320c7757e46da5d2567bcf9c44f1 --revision 71665cf697ed72597693ed071544e6d2522ec8db078e475dea5660fe078a0e50 --archive-sha256 aca0ede6ff13ab53adf75ccf445b170e18144479e17f6bc842d8abb18a65fa60 --compare-sha256 137c2a3f00f0425a741c1acf2724e3d8f0dbea5e38796c2cbdced8107bac8b6d
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi PASS cả hai digest, exact source và sealed inventory, 71 files/1008992 bytes. Nếu lỗi, giữ ZIP và ghi BLOCKED/FAIL, không reseal hoặc bỏ tham số. Trên macOS/Linux dùng python3 và dừng nếu exit code khác 0. Nếu hết hạn, lấy cặp ZIP mới đã qua CI và cập nhật cả source/revision/digest; không trộn candidate.

## 1a. Candidate baseline Dev.20.14 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `e62efaf8991f9befe3edd1c799547b41a46e394c87ca240426928dde2ea05f4e` |
| App/PWA build ID | dev.20.14 |
| Manifest revision | `fa7cf31b8549f034f08c19d173773b456302dce61cfe9a211d7accf633bd7a65` |
| CI push | [#98](https://github.com/phavathag/phanvanthang/actions/runs/47076207450) |
| CI PR | [#99](https://github.com/phavathag/phanvanthang/actions/runs/47076220925) |
| Push ZIP | [15702914912](https://github.com/phavathag/phanvanthang/actions/runs/47076207450/artifacts/15702914912) |
| Push ZIP SHA-256 | `bf65190a176c3e08fa30928096f93d5741e66644a6bee8a3155d821a3471be61` |
| PR ZIP | [15704577745](https://github.com/phavathag/phanvanthang/actions/runs/47076220925/artifacts/15704577745) |
| PR ZIP SHA-256 | `a77329fdddb13993ac405d3b2968d0978712e4f455c190ed0e235f7c707f6520` |
| Inventory | 71 files, 1008250 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 332143 bytes theo GitHub API, chưa hết hạn tại lần kiểm 2026-12-03; cả hai workflow success, 8/8 readbacks PASS, cùng revision. Tăng 2720 bytes so với Dev.20.13 (0,271%). Chưa kiểm chứng ZIP độc lập ngoài runner (container ClientError); không coi metadata là verify-pair. Không thay candidate vì docs-only. Tải hai artifact đúng ID (GitHub có thể yêu cầu đăng nhập để tải, không phải tài khoản học), giữ nguyên nội dung, đặt tên `dev2014-push.zip` và `dev2014-pr.zip`. Lấy scripts và synthetic fixtures từ [source đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/e62efaf8991f9befe3edd1c799547b41a46e394c87ca240426928dde2ea05f4e) hoặc [source ZIP](https://github.com/phavathag/phanvanthang/archive/e62efaf8991f9befe3edd1c799547b41a46e394c87ca240426928dde2ea05f4e.zip); chỉ giải nén source vào thư mục mới, không giải nén artifact ZIP. Đặt hai ZIP tại thư mục gốc source chứa scripts. Không cần npm install.

Trong PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2014-push.zip --compare dev2014-pr.zip --commit e62efaf8991f9befe3edd1c799547b41a46e394c87ca240426928dde2ea05f4e --revision fa7cf31b8549f034f08c19d173773b456302dce61cfe9a211d7accf633bd7a65 --archive-sha256 bf65190a176c3e08fa30928096f93d5741e66644a6bee8a3155d821a3471be61 --compare-sha256 a77329fdddb13993ac405d3b2968d0978712e4f455c190ed0e235f7c707f6520
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi PASS cả hai digest, exact source và sealed inventory, 71 files/1008250 bytes. Nếu lỗi, giữ ZIP và ghi BLOCKED/FAIL, không reseal hoặc bỏ tham số. Trên macOS/Linux dùng python3 và dừng nếu exit code khác 0. Nếu hết hạn, lấy cặp ZIP mới đã qua CI và cập nhật cả source/revision/digest; không trộn candidate.

## 1b. Candidate baseline Dev.20.13 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `cb274e02a36f60b148c32b21d33f8742c032b66b4851d7d50024d3e99ae3bb9c` |
| App/PWA build ID | dev.20.13 |
| Manifest revision | `65829eef0c2ad1aabccfc9628a077af28d72f1de78d256d4b44a0e3d078a883b` |
| CI push | [#92](https://github.com/phavathag/phanvanthang/actions/runs/47072873502) |
| CI PR | [#93](https://github.com/phavathag/phanvanthang/actions/runs/47072885806) |
| Push ZIP | [15702693252](https://github.com/phavathag/phanvanthang/actions/runs/47072873502/artifacts/15702693252) |
| Push ZIP SHA-256 | `1e5af79ea1be1f47e1f10ec7e41cdf62d38f7f81ad85483a002a6c998788a788` |
| PR ZIP | [15702866724](https://github.com/phavathag/phanvanthang/actions/runs/47072885806/artifacts/15702866724) |
| PR ZIP SHA-256 | `76a4395664f8bfd5093a756b3f64f8aa881b790bf94e0e0731d358e23b148aba` |
| Inventory | 71 files, 1005530 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 331347 bytes theo GitHub API; cả hai workflow success, 8/8 readbacks PASS, cùng manifest revision. Tăng 392 bytes so với Dev.20.12 (0,039%). Chưa kiểm chứng độc lập ngoài runner: container ClientError, không báo PASS từ metadata. Không thay candidate chỉ vì cập nhật docs. Cần tài khoản GitHub để tải artifact nếu GitHub yêu cầu, không phải tài khoản học. Tải đúng hai ZIP, giữ nguyên nội dung và đặt tên `dev2013-push.zip` và `dev2013-pr.zip`. Lấy scripts và synthetic fixtures từ [source SHA đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/cb274e02a36f60b148c32b21d33f8742c032b66b4851d7d50024d3e99ae3bb9c) hoặc [source ZIP](https://github.com/phavathag/phanvanthang/archive/cb274e02a36f60b148c32b21d33f8742c032b66b4851d7d50024d3e99ae3bb9c.zip); chỉ giải nén source ZIP vào thư mục mới, không giải nén ZIP artifact. Đặt hai artifact ZIP tại thư mục gốc source chứa scripts. Không cần npm install.

Trước launcher, mở PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2013-push.zip --compare dev2013-pr.zip --commit cb274e02a36f60b148c32b21d33f8742c032b66b4851d7d50024d3e99ae3bb9c --revision 65829eef0c2ad1aabccfc9628a077af28d72f1de78d256d4b44a0e3d078a883b --archive-sha256 1e5af79ea1be1f47e1f10ec7e41cdf62d38f7f81ad85483a002a6c998788a788 --compare-sha256 76a4395664f8bfd5093a756b3f64f8aa881b790bf94e0e0731d358e23b148aba
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Chỉ sang mục 2 khi có PASS cả hai digest, source commit và sealed inventory giống nhau, 71 files/1005530 bytes. Nếu lỗi, giữ ZIP, ghi BLOCKED/FAIL; không reseal hoặc bỏ tham số. Trên macOS/Linux dùng python3 với cùng tham số và dừng nếu exit code khác 0. Khi artifact hết hạn, cần cặp ZIP mới từ CI đúng source SHA hoặc candidate mới và đổi cả bộ SHA/revision/digest; không dùng baseline thay candidate mới.

## 1c. Candidate baseline Dev.20.12 — CI PASS, external verify-pair pending

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `75f1fa9f8d9a7ac048c6e4abfa3a649489c8111e014be5bf6ac640564f8d591e` |
| App/PWA build ID | dev.20.12 |
| Manifest revision | `0e622984c145f2344b43a10fc3425616838c62e4aec28dc0248cadef67962192` |
| CI push | [push #86](https://github.com/phavathag/phanvanthang/actions/runs/47064595563) |
| CI PR | [PR #87](https://github.com/phavathag/phanvanthang/actions/runs/47064605715) (rerun success) |
| Push ZIP | [artifact 15699427089](https://github.com/phavathag/phanvanthang/actions/runs/47064595563/artifacts/15699427089) |
| Push ZIP SHA-256 | `75d6e0dbb66747fa3f028370ccf0a09376bf796a0d1ad9dd3d1b3f9484427e53` |
| PR ZIP | [artifact 15699762534](https://github.com/phavathag/phanvanthang/actions/runs/47064605715/artifacts/15699762534) |
| PR ZIP SHA-256 | `c4c888e90aea22910063d275ecda5d05acb8248c0bfa603fbff3a595a76f37ec` |
| Inventory | 71 files, 1005138 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP mỗi file 331258 bytes theo GitHub API; 8/8 CI readbacks PASS, cùng manifest revision. Đã tải hai ZIP nhưng container/Python báo ClientError, chưa chạy verify-pair ngoài runner. Không coi metadata là kiểm độc lập. Tải đúng hai artifact ID trên (có thể cần đăng nhập GitHub; không bắt buộc tài khoản khi học), lưu nguyên ZIP với tên dev2012-push.zip và dev2012-pr.zip. Artifact có hạn lưu giữ; nếu hết hạn, dùng candidate mới đã xác minh và cập nhật mọi tham số. Lấy scripts/serve-verified-pwa.py, scripts/pwa-release.py và tests/fixtures/device-qa từ [source SHA đã kiểm thử](https://github.com/phavathag/phanvanthang/tree/75f1fa9f8d9a7ac048c6e4abfa3a649489c8111e014be5bf6ac640564f8d591e), không dùng bản không rõ nguồn.

Trước launcher, chạy trong PowerShell tại thư mục chứa scripts và hai ZIP:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2012-push.zip --compare dev2012-pr.zip --commit 75f1fa9f8d9a7ac048c6e4abfa3a649489c8111e014be5bf6ac640564f8d591e --revision 0e622984c145f2344b43a10fc3425616838c62e4aec28dc0248cadef67962192 --archive-sha256 75d6e0dbb66747fa3f028370ccf0a09376bf796a0d1ad9dd3d1b3f9484427e53 --compare-sha256 c4c888e90aea22910063d275ecda5d05acb8248c0bfa603fbff3a595a76f37ec
```

Chỉ tiếp tục nếu lệnh báo PASS cả pair và inventory 71 files/1005138 bytes. Nếu thất bại, dừng, giữ ZIP, ghi lỗi; không bỏ tham số hoặc seal lại. Nếu không có py, dùng python hoặc python3.

## 1d. Candidate dự phòng cho baseline Dev.20.12 — không dùng thay Dev.20.15

Candidate baseline Dev.20.12 ở mục 1c chưa hết hạn lúc kiểm trước đó 2026-12-03. Checkpoint tài liệu #88/#89 cũng PASS 4/4 jobs và 8/8 readbacks; chỉ khác 7 tài liệu, app ID và số byte inventory không đổi. Chỉ dùng để tái hiện baseline Dev.20.12; không gán kết quả cho Dev.20.13. Nếu dùng dự phòng, dùng đúng source/revision/digest sau, không trộn ZIP hai bộ. Chưa tải hoặc verify-pair cặp dự phòng ngoài runner.

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `fc3bbeafade8ccf2ed5fbb25916ed8effec6db6e32147f832a8469b70769dbc6` |
| Revision | `ff9316e52c56df981e2eff88c6e049a749ec194045a79819baf4f064fb503450` |
| CI | [push #88](https://github.com/phavathag/phanvanthang/actions/runs/47070543422) / [PR #89](https://github.com/phavathag/phanvanthang/actions/runs/47070553215) |
| Push ZIP | [15700638511](https://github.com/phavathag/phanvanthang/actions/runs/47070543422/artifacts/15700638511) |
| Push SHA-256 | `6a7f2e80c707ea27d3716931fbd8eeb5434cb22a7cf00fb1e426db2daf4c4ddb` |
| PR ZIP | [15700938984](https://github.com/phavathag/phanvanthang/actions/runs/47070553215/artifacts/15700938984) |
| PR SHA-256 | `4e91b0bc621938c31f1242d1e851651ad6a4d64c1ee582f914dae215646e2c3a` |
| Inventory | 71 files/1005138 bytes, ZIP 331257 bytes mỗi file |

Lấy hai scripts và fixtures từ [source dự phòng](https://github.com/phavathag/phanvanthang/tree/fc3bbeafade8ccf2ed5fbb25916ed8effec6db6e32147f832a8469b70769dbc6), tải ZIP nguyên vẹn, đặt tên `dev2012-alt-push.zip` và `dev2012-alt-pr.zip`. Trong PowerShell, dùng:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2012-alt-push.zip --compare dev2012-alt-pr.zip --commit fc3bbeafade8ccf2ed5fbb25916ed8effec6db6e32147f832a8469b70769dbc6 --revision ff9316e52c56df981e2eff88c6e049a749ec194045a79819baf4f064fb503450 --archive-sha256 6a7f2e80c707ea27d3716931fbd8eeb5434cb22a7cf00fb1e426db2daf4c4ddb --compare-sha256 4e91b0bc621938c31f1242d1e851651ad6a4d64c1ee582f914dae215646e2c3a
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
py -3 scripts/serve-verified-pwa.py dev2012-alt-push.zip --commit fc3bbeafade8ccf2ed5fbb25916ed8effec6db6e32147f832a8469b70769dbc6 --revision ff9316e52c56df981e2eff88c6e049a749ec194045a79819baf4f064fb503450 --archive-sha256 6a7f2e80c707ea27d3716931fbd8eeb5434cb22a7cf00fb1e426db2daf4c4ddb
```

Chỉ tiếp tục khi verify-pair in PASS và đúng inventory. Ghi SHA/revision thực đã chạy ở báo cáo. Nếu cả hai candidate hết hạn, cần build CI mới đúng SHA rồi cập nhật toàn bộ thông số; không reseal ZIP hoặc bỏ gate.

## 1e. Candidate baseline đã kiểm chứng (app dev.20.9, không chứa feedback Dev.20.12)

| Thuộc tính | Giá trị |
|---|---|
| Source SHA | `83a9fa9c56d1244979b8ba6d55abaa2488fd19712c0e77f577b356e5cec25fbd` |
| App/PWA build ID | dev.20.9 |
| Manifest revision | `2ced311fdb36909d24b3c262ebb9ccb5385cfcde67a79ce45f71c263ff31c1e3` |
| CI push | [#80](https://github.com/phavathag/phanvanthang/actions/runs/47061052815) |
| CI PR | [#81](https://github.com/phavathag/phanvanthang/actions/runs/47061061197) |
| Push ZIP | [artifact 15696944066](https://github.com/phavathag/phanvanthang/actions/runs/47061052815/artifacts/15696944066) |
| Push ZIP SHA-256 | `76243d82b930681cb7ea2be3ca3fe4415d6ee2ac35b84792fd2c6a3384885377` |
| PR ZIP | [artifact 15697454094](https://github.com/phavathag/phanvanthang/actions/runs/47061061197/artifacts/15697454094) |
| PR ZIP SHA-256 | `dd291f1b47cb27b78ef9ab0ccdaebd763c6d7cc922358d3f43dc827fed293550` |
| Inventory | 71 files, 1002680 bytes (69 web files + 2 lockfiles; manifest riêng) |

Hai ZIP 330456 bytes mỗi file, đã chạy verify-pair thành công ngoài runner. Artifact GitHub có thời hạn lưu giữ; không lấy artifact cùng tên từ run khác mà dùng digest cũ. Nếu hết hạn, chọn exact candidate mới có CI xanh và cập nhật cả SHA/revision/digest. Giữ ZIP nguyên vẹn, không dùng manifest trong chính ZIP làm nguồn trust duy nhất. Digest/manifest chứng minh tính nhất quán, không phải chữ ký hay kiểm toán bảo mật bên thứ ba.

## 2. Chạy desktop (Windows, macOS, Linux)

Runtime Dev.20.19 có lịch sử sửa kiểm raw HTTP target (#114/#115 PASS). Để nghiệm thu, dùng **exact tooling source mục 1**, Python 3.9+ với thư viện chuẩn. Ưu tiên pair mode mục 2a. Lệnh single ZIP dưới đây chỉ dùng sau khi đã verify-pair PASS; không thay thế gate xác minh hai ZIP.

```powershell
py -3 scripts/serve-verified-pwa.py dev2019-push.zip --commit bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f --revision 5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841 --archive-sha256 0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c
```

Nếu không có py, dùng python hoặc python3. Ví dụ dùng push ZIP. Nếu dùng PR ZIP phải đổi cả tên và archive digest đúng mục 1. Dừng nếu verification thất bại; không bỏ tham số hay reseal.

Launcher chỉ bind IPv4 127.0.0.1 trên port OS chọn. Mở đúng URL /dist-pwa/ được in ra trong một **browser profile mới riêng biệt, không đăng nhập/sync**. Không dùng profile chứa tiến độ học thật, không mở website production song song trong profile đó. Không cần mở port firewall hoặc chia sẻ LAN. GET/HEAD chỉ phục vụ tài nguyên dist-pwa đã xác minh từ RAM. Không serve file ngoài inventory, manifest release, lockfiles, repository, backup hoặc log. Không giải nén ZIP artifact. Không phải server để công khai hoặc chạy lâu dài.

## 2a. Phương án một lệnh — launcher pair mode CI PASS

Baseline launcher source `3d2b4bac7fe14dd1a8e6d287b17309d6c4dda33c23569bfd23bd5218010a770f` đã qua [push #122](https://github.com/phavathag/phanvanthang/actions/runs/47112939209) và [PR #123](https://github.com/phavathag/phanvanthang/actions/runs/47112951117), 4/4 jobs; launcher 10/10 tests trong mỗi test job. Dùng [exact tooling source ZIP](https://github.com/phavathag/phanvanthang/archive/fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290.zip) ở mục 1, chứa launcher blob `b2c86b8bf54773fc47ff02f003c8110fb5c130c8a06cc3996de42f61347cbac7` và verifier `03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5` đúng pins của kit; hai ZIP candidate Dev.20.19 nguyên vẹn. Không lấy tùy chọn mới từ source runtime cũ. Phương án hai bước mục 1–2 vẫn dùng được. Cập nhật 2026-12-04: pair launcher chạy HTTP smoke PASS với hai ZIP thật trong Python kernel; physical NOT RUN. Xem [evidence](DEV2019_EXTERNAL_VERIFY_PAIR.md).

```powershell
py -3 scripts/serve-verified-pwa.py dev2019-push.zip --compare dev2019-pr.zip --commit bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f --revision 5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841 --archive-sha256 0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c --compare-sha256 90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127
```

Bắt buộc hai archive khác nhau, đúng source, revision, hai digest, và sealed inventory; launcher chỉ mở loopback khi kiểm chứng cả hai thành công. Cần thấy dòng `PASS both CI ZIP digests, exact source commit and identical sealed inventory` rồi URL; nếu FAIL thì dừng, không bỏ --compare hay --compare-sha256 để vượt gate. Single ZIP mode cũ chỉ xác minh một ZIP, không thay kiểm cặp. Không trộn scripts khác SHA, không repin ZIP vì tooling-only. Không mở LAN, không nhập dữ liệu thật. Ghi exact tooling SHA, candidate SHA/revision, kết quả verify và D01–D10 vào báo cáo cục bộ.

## 3. Checklist thao tác thực tế (chưa chạy)

Checklist dưới đây áp dụng candidate Dev.20.19 đã ghim. Bổ sung D02/D04: Enter nộp bài → focus kết quả; Enter Làm lại → focus radio đầu câu đầu, không tự chọn; backup parity, không thêm attempt khi reset. Smart Review due/free: focus empty/start/reveal/rating/advance/done, không tự mở đáp án hay chọn rating; free giữ nguyên JSON; khi rating lỗi không tiến thẻ; kiểm không giành focus từ nút khác trong lúc ghi. D08 kiểm focus/reveal offline. Chưa có kết quả kiểm thật.

Mỗi lượt ghi thiết bị/OS/browser/version, exact source SHA, revision, ngày, viewport/zoom/screen reader, mạng/cache và trạng thái PASS / FAIL / BLOCKED / NOT RUN. Ghi riêng từng engine/thiết bị. Không tải dữ liệu riêng lên GitHub.

| ID | Thao tác | Mong đợi |
|---|---|---|
| D01 | Mở URL mới; kiểm build ID, đủ năm màn hình, bài 06/deep link; back/forward | dev.20.19, đúng tiêu đề, không lỗi/tràn ngang |
| D02 | Tab đầu, Enter skip; Tab/Shift+Tab qua nav, quiz, tệp, nút FSRS; zoom thật 200% và text size của hệ điều hành nếu có | Focus rõ, không trap hoặc nội dung mất; ghi native zoom riêng |
| D03 | NVDA/VoiceOver/TalkBack hoặc reader có sẵn: tiêu đề, main, Hán/Pinyin, lựa chọn quiz, pressed state, alert, status | Ghi cách đọc thực tế và điểm chưa phù hợp; không kết luận WCAG |
| D04 | Phiên trống, học từ, làm bài và ôn đến hạn; thử các mức đánh giá, luyện tự do; kiểm pending assessment, TTS thật, mistake recall, review speech, assessment count/jump/feedback/reset (mục Dev.20.13–20.17 cuối tài liệu) | Tiến độ/lịch cập nhật đúng; free practice, điều hướng/TTS/mistake recall/reset không ghi tiến độ; không dùng điểm HSK giả |
| D05 | Export JSON tổng hợp; nhập lại; thử tệp sai JSON/field lạ; lưu thủ công rồi reload và mở checkpoint | Giữ bản xem khi lỗi, export parity, không tự import; dùng kho preview riêng |
| D06 | Hai tab cùng checkpoint, lưu từ A rồi B với revision cũ; export B | B báo xung đột, không ghi đè A, RAM B xuất được; autosave mặc định tắt |
| D07 | Luyện viết Hanzi bằng chuột/cảm ứng; kiểm tải glyph | Có hướng dẫn và asset cục bộ, không chấm điểm HSK |
| D09 | Nếu browser cho cài PWA, thử từ profile QA rồi mở lại khi server còn chạy | Ghi thực tế khả năng install và launch; nếu không hỗ trợ thì BLOCKED hoặc FAIL theo nguyên nhân |
| D10 | Kiểm báo lỗi theo ID tại bài đọc, quiz, phiên học; xem mục Dev.20.12 cuối tài liệu | Không tự gửi, chỉ ID catalog; không chứa đáp án/tiến độ |
| D08 | Chờ Service Worker báo ready; reload online; lưu và export synthetic JSON; **dừng server bằng Ctrl+C ở cuối lượt**, reload đúng URL cũ và thử đường dẫn/bài học mới, ID báo lỗi và TTS offline nếu có voice | Worker phục vụ offline, checkpoint phục hồi nếu đã lưu; không coi cache có thể không bị xóa |

D08 thực hiện cuối vì launcher không tái sử dụng port cố định; chạy launcher lại tạo origin khác. Không dùng nó cho two-version waiting-update QA cùng origin; CI đã kiểm synthetic update, kiểm thật cần quy trình staging riêng được duyệt. Trước reload/thoát luôn lưu hoặc xuất JSON tổng hợp. Dừng launcher không xóa IndexedDB/cache. Không xóa dữ liệu browser toàn cục để thử; chỉ đóng hoặc bỏ profile QA riêng sau khi lưu evidence. 
Ở iPhone/Android, 127.0.0.1 của máy tính không phải localhost của điện thoại. Launcher không có LAN mode và không bypass guard. PWA/checkpoint trên non-localhost vẫn bị chặn có chủ đích. Chưa có staging origin được phê duyệt: ghi BLOCKED cho các thao tác cần origin đó, không dùng production làm môi trường thử. Khi owner duyệt staging riêng, UI/RAM trên HTTPS có thể test theo phạm vi guard hiện có; install, SW/offline/checkpoint/cutover cần thiết kế/test riêng, không vô hiệu hóa bảo vệ.

## 3a. Bộ JSON tổng hợp có sẵn (Dev.20.11)

Các tệp nằm tại [tests/fixtures/device-qa](../tests/fixtures/device-qa/) trong repo hoặc thư mục fixtures trong bộ Desktop QA cập nhật. Chỉ dùng profile QA riêng; không sửa/xóa bản lưu cá nhân. Chọn từng file ở Cá nhân → Chọn tệp JSON. Trước khi mở phiên khác, xuất dữ liệu tổng hợp cần thiết rồi kết thúc phiên. Dùng viewer trước, không lưu tất cả các fixture vào cùng checkpoint vì CAS sẽ từ chối ghi đè phiên chưa mở bản lưu.

| Tệp | Kết quả mong đợi ở viewer | Khi mở phiên từ bản sao |
|---|---|---|
| synthetic-v1.json | Hợp lệ, 6 mẫu từ, 0 lượt ôn FSRS | 1 bài hoàn thành, 1 legacy card, 1 attempt |
| synthetic-v2.json | Hợp lệ, 6 mẫu từ, 0 lượt ôn FSRS | 1 bài hoàn thành, 2 legacy cards, 1 attempt có q1 sai |
| synthetic-v3.json | Hợp lệ, 6 mẫu từ, 1 lượt ôn FSRS | 1 bài hoàn thành, 1 FSRS + 1 legacy card, 1 attempt có q1 sai |
| reject-unknown-field.json | Báo lỗi, giữ bản xem hợp lệ trước đó | Không nhập tệp bị từ chối |
| reject-unknown-id.json | Báo lỗi, giữ bản xem hợp lệ trước đó | Không nhập tệp bị từ chối |
| reject-duplicate-key.json | Báo lỗi, giữ bản xem hợp lệ trước đó | Không nhập tệp bị từ chối |

Đầu tiên chọn V3 hợp lệ, sau đó lần lượt chọn từng reject fixture; xác nhận vẫn hiển thị 6 mẫu từ và 1 lượt ôn FSRS. Không tự sửa file reject để qua gate. V3 được tạo bằng pinned runtime thật tại timestamp cố định 2026-01-01 UTC, không chứa dữ liệu học thật. Để thử D05/D06 lưu/reload/conflict, chọn một fixture hợp lệ rồi sử dụng profile/origin mới riêng; không dùng nút xóa database để chuyển fixture. Đối chiếu D05 export với nội dung state (V1/V2 chuyển documented V3, không yêu cầu raw JSON byte-identical qua conversion). D09 làm trước D08 khi cần thử cài đặt; dừng server cuối cùng.

## 4. Đo hiệu năng thật

Đo trên desktop hoặc thiết bị được duyệt: ít nhất 3 lượt cold (profile mới, không SW/cache), 3 lượt warm (cùng origin đã sẵn sàng), 3 lượt offline (sau SW ready và server dừng) nếu khả dụng. Với launcher, mỗi cold run dùng profile tạm riêng và origin mới; warm/offline trong cùng lượt. Ghi thời gian navigation tới nội dung chính hiển thị/có thể tương tác bằng cùng phương pháp (DevTools Performance hoặc stopwatch), ghi cụ thể phương pháp và từng lần đo; phân biệt synthetic throttling với mạng thật. Báo median và min/max từ số đo thực, không tự ước tính. Server no-store khác CDN/production và không chứng minh latency production. Không dùng bytes artifact hoặc thời lượng CI làm thời gian tải.

Mẫu báo cáo giữ cục bộ (điền sau khi làm thật):
```text
Candidate SHA / revision:
Device / OS / browser / version:
Viewport / native zoom / reader:
Origin type / cache state / network / date:
D01: NOT RUN
D02: NOT RUN
D03: NOT RUN
D04: NOT RUN
D05: NOT RUN (ghi từng fixture nếu đã thử)
D06: NOT RUN
D07: NOT RUN
D09: NOT RUN (trước D08)
D10: NOT RUN (UI/ID, privacy, keyboard/reflow, form prefill riêng trước D08; kiểm ID offline trong D08)
D08: NOT RUN (cuối lượt)
Cold ms: NOT RUN
Warm ms: NOT RUN
Offline ms: NOT RUN
Phương pháp đo:
Lỗi, bước tái hiện, evidence tổng hợp không chứa dữ liệu riêng:
Owner review: PENDING
```

## 4a. Công cụ kiểm hồ sơ desktop Dev.20.19 (baseline CI PASS; chronology fix chờ CI)

Thêm `scripts/check-device-qa.py` và `tests/device-qa-report-test.py`. Chỉ áp dụng candidate đã ghim ở mục 1, không dùng cho candidate khác, mobile hoặc staging. Pin build/source/revision/digests/inventory trong code khớp mục 1; tests kiểm pin với tài liệu. Tool chỉ kiểm tính nhất quán hồ sơ và (nếu cung cấp hai ZIP) xác minh cặp thật bằng verifier hiện có. Không tự thử trình duyệt, không tạo chứng cứ physical/audio, không duyệt release. Baseline: Baseline checker source `5d38a66356cfe2949c3c1aeb22b67eb84c90e6ae7741786f1813e4d764b26642`: [push #142](https://github.com/phavathag/phanvanthang/actions/runs/47133979623) và [PR #143](https://github.com/phavathag/phanvanthang/actions/runs/47133995712) completed/success, 4/4 jobs, 8/8 artifact readback steps; test jobs 144350944802/144351004237 xác nhận 8/8 device-qa-report tests mỗi job. Sửa chronology audio và offset; 2 test methods mới, tổng 10, chưa chạy ở commit sửa (local container ClientError). Sau khi HEAD chứa bản sửa PASS, tải **exact tooling source checkout đã qua CI** (không trộn script từ các SHA khác), giữ nguyên hai candidate ZIP Dev.20.19.

Tạo mẫu **ngoài repository** (PowerShell, tạo thư mục QA riêng trước; không ghi đè báo cáo đã điền):

```powershell
$Report = Join-Path $HOME 'pvt-desktop-qa-dev2019.json'
if (Test-Path $Report) { throw "Use a new report filename; do not overwrite existing evidence" }
py -3 scripts/check-device-qa.py --template | Set-Content -Encoding Ascii $Report
```

macOS/Linux dùng `python3 scripts/check-device-qa.py --template` và lưu stdout vào file mới ngoài repo. Giữ JSON UTF-8 không BOM khi chỉnh sửa. Template toàn NOT RUN/null/arrays rỗng; **không** điền PASS trước khi làm thật. Thực hiện verify-pair và launcher mục 1–2a trước khi chạy thao tác; checker ở cuối không thay gate trước launcher. Mỗi thiết bị/browser riêng một report; dùng profile QA mới không sync, dữ liệu synthetic, không dùng tài khoản/backup thật. Điền:
- environment: thiết bị (loại/model không cần serial hoặc tên cá nhân), OS, browser/version, viewport, mạng/cache; isolated_profile và synthetic_only chỉ true nếu thực tế đúng. native_zoom_percent=200 chỉ sau thử zoom native 200%; reader/OS text size ghi thực tế. local_voice ghi voice Mandarin local đã dùng, không coi mock audio là audio thật.
- steps: D01–D07, D09, D10, D08. Mỗi PASS/FAIL/BLOCKED cần notes nêu quan sát hoặc lý do chặn và observed_at có timezone (ví dụ định dạng `2026-12-03T21:00:00+07:00`, **chỉ minh họa**, không dùng làm thời gian thử thật). NOT RUN thì notes/observed_at null. D09 nếu không hỗ trợ ghi BLOCKED; ghi D09/D10 trước D08, D08 thực hiện cuối, mốc hoàn thành riêng biệt theo giây. Không thử offline bằng origin khác.
- audio: online/offline ghi riêng kết quả nghe thực tế D04/D08. Record không NOT RUN cần bước tương ứng đã ghi; PASS/FAIL cần bước thực sự quan sát PASS/FAIL. Mốc audio không sau mốc hoàn thành bước chứa nó (có thể cùng giây); khi D08 được thực hiện (PASS/FAIL), mốc audio offline phải sau mọi bước online đã ghi, gồm D09/D10. Ghi timezone HH:MM hợp lệ (giờ 00–23, phút 00–59), không sửa timestamp để ép PASS. Nếu không có voice local, ghi BLOCKED hoặc NOT RUN phù hợp; không nâng kết quả audio. D08 offline UI có thể PASS trong khi audio BLOCKED. Tool không kiểm được phát âm, voice thực sự local hoặc nội dung notes.
- timing: method ghi cách đo thật; cold/warm/offline là mảng số ms từng lần, không nhập số ước tính, không đổi bytes/CI duration thành timing. Mỗi nhóm ít nhất 3 số đo để hồ sơ complete, tối đa 100; mỗi cold mới profile/origin, warm/offline cùng lượt theo mục 4. Tool tính count/median/min/max, không tự đưa ngưỡng hiệu năng. Khi không đo để arrays rỗng/method null. Không chạy thêm bước online sau D08 cùng lượt.
- Không chỉnh candidate/format/scope hoặc owner_approval (PENDING). Ghi chú giữ local; không đưa report riêng hoặc JSON backup lên GitHub.

Sau khi thực hiện các thao tác, kiểm report và cả hai ZIP nguyên vẹn từ exact tooling checkout:

```powershell
py -3 scripts/check-device-qa.py --report "$Report" --push dev2019-push.zip --pr dev2019-pr.zip
```

Nếu thiếu ZIP, có thể chạy chỉ --report để kiểm cấu trúc/tiến độ, nhưng luôn còn external-verify-pair blocker. Nếu có một ZIP, digest sai, cùng file hoặc manifest/inventory sai thì exit 2, dừng. Với hai ZIP đúng, tool chạy verify_ci_pair trong lần gọi đó; không nhận claim PASS từ report làm chứng cứ archive. Kết quả chỉ in identity public, statuses, blockers và thống kê, không in notes, path, thiết bị/voice/method. Exit 1 = BLOCKED còn kết quả thiếu/FAIL/BLOCKED; exit 2 = input không hợp lệ hoặc verification failure; exit 0 = RECORDS COMPLETE / NOT APPROVAL, không phải physical verification độc lập của manual claims, không phải owner approval. --template exit 0 chỉ in template. Không thay mẫu text cũ hoặc gate trước release.

Chạy regression (sau checkout exact source):
```powershell
py -3 tests/device-qa-report-test.py
```
Các test dùng synthetic report và synthetic sealed ZIPs, không chạy trên thiết bị thật hoặc actual candidate. Append rehearsal source `b7132b33123ee7396340b0de4f547a3dbe52b80c55bd1cec34aa557d9d0f5430`: [push #140](https://github.com/phavathag/phanvanthang/actions/runs/47132048744) / [PR #141](https://github.com/phavathag/phanvanthang/actions/runs/47132063380) completed/success, 4/4 jobs (test 144344097572/144344150428, browser 144344098301/144344151034); log xác nhận 6/6 Node append-rehearsal tests, 0 fail mỗi test job. Chỉ fixture synthetic, chưa nhập HSK1. Không đổi candidate ZIP, không repin vì tooling-only.

## 5. Trạng thái và giới hạn

- Dev.20.9 SHA 83a9fa9c56d1244979b8ba6d55abaa2488fd19712c0e77f577b356e5cec25fbd: [push #80](https://github.com/phavathag/phanvanthang/actions/runs/47061052815) và [PR #81](https://github.com/phavathag/phanvanthang/actions/runs/47061061197) completed/success đúng head_sha, 4/4 jobs, 8/8 artifact readbacks. Test logs 144096352637/144096381086: exact SHA, 14/14 (9 preflight + 5 checkpoint validation) trực tiếp TS, 32 artifact + 7 checkout + 6 HSK tests, Node 20/54/15, Vitest 16/16. Browser logs 144096352387/144096381468: mỗi job hai PASS strict checkpoint rejects unknown fields before read/write and inside CAS; RAM retained, strict backup, 6 migration rehearsals, Chromium/WebKit 320px, FSRS, offline, two-version waiting update, Hanzi 45 glyphs/83140 bytes. Audit logs 0 vulnerabilities; không thấy warning Node20. Cùng revision từng artifact: PWA 2ced311fdb36909d24b3c262ebb9ccb5385cfcde67a79ce45f71c263ff31c1e3 (71 inventory files/1002680 bytes, +915 bytes ~0.091% so Dev.20.8), V3 45e25876402b3c17bbdf590f5100de9430d9001a72734ecab699632f3351bcef, architecture 291426913ffbda1a9a69974d7a79f3c97c5cbec7375805eabe769e0787eb6f8b, coverage df673158f656739dd9aaaad3a0a0742fedea0f3ae8bcf1a4aa678ec5920e40b0.
- External verification Dev.20.9: thực sự tải hai PWA ZIP 15696944066/15697454094, 330456 bytes mỗi ZIP. SHA-256 tính lại khớp API: push 76243d82b930681cb7ea2be3ca3fe4415d6ee2ac35b84792fd2c6a3384885377, PR dd291f1b47cb27b78ef9ab0ccdaebd763c6d7cc922358d3f43dc827fed293550. Chạy CLI pwa-release.py verify-pair với exact SHA/revision/digests; PASS cả hai digest, CRC, canonical inventory và hash từng file; 71 files/1002680 bytes. Verifier local Git SHA-256 blob 03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5 đúng source. Không kiểm lại 6 ZIP non-PWA ngoài runner ở Dev.20.9; evidence Dev.20.4 riêng.
- Dev.20.10 — desktop manual QA kit: thêm scripts/serve-verified-pwa.py, tái sử dụng verifier để kiểm và phục vụ đúng cùng byte sequence ZIP có SHA/revision/digest lấy từ CI. Chỉ 69 web files (loại 2 lockfiles + release manifest) trong bản Dev.20.9 được phục vụ từ RAM, không extract hoặc đọc thư mục repo qua HTTP, không đổi ZIP. Bind 127.0.0.1 với port OS chọn, GET/HEAD exact asset path, Host chính xác, no-store/nosniff, MIME rõ, không LAN, không log URL/query, không upload. Không tự mở browser, không tạo/xóa browser DB, không đổi app, PWA guard hoặc activation. Không phải production server. Thêm 5 synthetic tests và CI test step; không thêm dependency. docs/DEVICE_QA.md hướng dẫn chạy trên Windows/Python, checklist keyboard/native zoom/screen reader/checkpoint/offline và đo timing thực tế, mẫu ghi evidence chưa điền. 
- Local evidence Python 3.13.5: py_compile và 5/5 tests PASS (0.015s); actual ZIP push Dev.20.9 load_verified PASS và HTTP loopback bằng http.client đọc 69/69 asset byte-identical, GET alias/SW query/HEAD, invalid host/manifest 400/404 đúng, ZIP gốc không đổi. Git blobs của launcher e4ac48a007344816ef5af98c5abbe5200830873d0633098e92db609652574710 và tests 3ea5abaacf797242655b92f578d82c692e63171b25fc6938d480138a7eab7642 khớp local. Đây là HTTP asset delivery test, không chạy trình duyệt hoặc thiết bị vật lý, không đo performance. CI HEAD mới chưa nghiệm thu. Tool mới dùng port ngẫu nhiên mỗi lần, không phải phương án test update hai version cùng origin. Không mở LAN/HTTPS tunnel; iPhone/Android PWA/checkpoint vẫn blocked do localhost guards, chỉ kiểm UI/RAM trên staging riêng khi owner duyệt. Desktop dùng browser profile tạm, synthetic data, không thử trên profile cá nhân. Không claim WCAG.
- PR1 pinned source QA #1 đã PASS; native PR1 status/approval riêng. Dev.20.10 QA-only, app/build ID vẫn Dev.20.9. Sau CI mới xanh, ưu tiên owner chạy desktop/thiết bị thật theo DEVICE_QA.md, phản biện giáo trình riêng và phê duyệt staging/cutover/rollback; không tạo thêm gate tương đương chỉ để lặp trạng thái. MASTER BLUEPRINT, catalog 6/36/36/45, schema/legacy stores, năm lockfile, root Alpha/standalone V3, production Alpha 0.1.0 giữ nguyên. Không tự merge/deploy/migrate hoặc phát sinh dịch vụ trả phí.

## Dev.20.11 — evidence mới
- Dev.20.10 SHA 52fad2e64236e82f712a2a2ac9fe62521090d1da952f513af4c20f30e0f88654: [push #82](https://github.com/phavathag/phanvanthang/actions/runs/47062390261), [PR #83](https://github.com/phavathag/phanvanthang/actions/runs/47062399060) completed/success đúng head_sha, 4/4 jobs, 8/8 readbacks. Test jobs 144100846886/144100877834: exact SHA, 5 launcher tests, 14 preflight/checkpoint, 32 artifact + 7 checkout + 6 HSK tests, Node 20/54/15, Vitest 16/16. Browser jobs 144100846492/144100877411: strict backup/checkpoint, 320px/accessibility, 6 synthetic migration PASS mỗi job, offline/FSRS/2-version waiting update. Audit logs báo 0 vulnerabilities, không thấy warning Node20 trong 4 logs. Cùng inventory revisions: PWA 7f4d04255bbe64f72ddae6291ab7b60c84417b7be1499446c12d255a5946c959 (71 files/1002680 bytes, không tăng), V3 bd211d0d0af6f3659838b581db39e115e0ff8c20af84b3afae4242df1eb04a99, architecture 2736c3b81c0eef138698e7e8b816a69079a875fec7d3ff3356f06574ad8ac0b6, coverage 86583ac5bf7c501f669ef4c15d02a4fd6dd8bdb1294862352a6858bea29a3b7d. Không kiểm ZIP Dev.20.10 ngoài runner; desktop kit dùng đúng PWA Dev.20.9 đã verify-pair ngoài runner, không gọi đó là artifact Dev.20.10.
- Dev.20.11 QA-only: thêm 6 file tests/fixtures/device-qa/ gồm 3 synthetic-v1/v2/v3 và 3 reject-unknown-field/unknown-id/duplicate-key. V1/V2/V3 cùng sáu word IDs bài 01 đã hoàn thành, một attempt; lần lượt có 1/2/2 cards, 1/2/1 legacy cards, 0/0/1 FSRS cards và 0/0/1 FSRS reviews. Fixture V3 được sinh thực tế bằng PVTReviewRuntime pinned ts-fsrs 5.4.2 từ artifact Dev.20.4 ID 15691634609 đã kiểm trước đó, rating 3 ở 1767225600000; hoàn toàn tổng hợp, không phải lịch sử người học. Fixture reject field lạ nằm trong FSRS card, ID lạ ở seen, duplicate decoded schema key cùng giá trị. Không nhập hoặc lưu dữ liệu người dùng. Thêm 1 test definition vào tests/backup-preflight.test.mjs chạy qua CI step hiện hữu (9->10 preflight, 15 tổng preflight/checkpoint), xác nhận counts, earlierCatalog, activationApproved=false, reject cases và file bytes không đổi. Không thêm gate mới hay đổi runtime, build ID dev.20.9 giữ nguyên.
- Local evidence: Node 22.16.0 trong /tmp/pvt2011, 15/15 PASS một lượt (0.973s) với mã preflight/checkpoint và compiled validators/createReviewStore từ Dev.20.4 đã xác minh, shim imports như Dev.20.9. Cả 6 fixture + test blob đối chiếu đúng byte local với Git; test blob d037c4b08efc3ac62247d56774840b5d8fee81a721524b3357880af0dd10757. Không báo đã chạy exact-source CI Dev.20.11 hoặc kiểm trên máy người dùng. Cập nhật DEVICE_QA với hướng dẫn chọn fixture, D09 trước D08 (dừng server cuối cùng), template kết quả riêng từng ID. Đồng bộ bảng gate đầu RC_ACCEPTANCE và trạng thái RELEASE_QA để phân biệt evidence baseline/candidate/head; không coi physical QA, content review, actual migration/activation hoặc owner approval đã đạt.
- PR1 head vẫn 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0, pinned source QA #1 PASS; native PR1 status/approval riêng. Sau CI HEAD mới xanh, owner thực hiện DEVICE_QA trên máy thật, gửi kết quả synthetic không chứa backup/hash cá nhân; ưu tiên sửa lỗi tái hiện, review giáo trình riêng, owner review staging/cutover/rollback. Không thêm gate tương đương nếu không có lý do. MASTER BLUEPRINT, catalog 6/36/36/45, runtime/schema/legacy stores, 5 lockfiles, PR1/main/production Alpha 0.1.0 nguyên vẹn. Không tự merge/deploy/migrate hay thêm dịch vụ trả phí.

## Dev.20.12 — D10: Báo lỗi giáo trình (chưa chạy trên thiết bị thật)

Gói Desktop QA Dev.20.11 đã cung cấp trước đó chứa app dev.20.9, chỉ dùng cho baseline D01-D09. Dev.20.12 CI đã xanh; Dev.20.15 candidate mục 1 giữ chức năng feedback. Kiểm verify-pair trước khi dùng; không dùng digest cũ với ZIP mới. Không triển khai công khai.

D10 (phần online làm trước D08; kiểm ID offline trong D08 sau khi dừng server): mở bài 06, mở mục báo lỗi bằng bàn phím/cảm ứng, chọn toàn bài hoặc từ f06-nver; kiểm mã hiển thị và link soạn sẵn. Mở bài thử, chọn f06-q1, đổi đáp án và kiểm link vẫn không chứa đáp án/tiến độ. Trong phiên học thử, kiểm cả hai loại báo lỗi; không có yêu cầu đăng nhập để học. Mở link GitHub chỉ khi chủ động muốn kiểm form, dùng dữ liệu tổng hợp và không nhấn Submit. GitHub công khai, có thể yêu cầu đăng nhập/mạng; nếu không mở form được ghi BLOCKED phần đó. Khi offline, mã ID vẫn xem được. Ghi PASS/FAIL/BLOCKED/NOT RUN cho UI/ID, privacy, keyboard/reflow, form prefill riêng. Không chia sẻ URL có dữ liệu cá nhân; không tạo issue thử trên repo public. D10: NOT RUN. Automated feedback checks Dev.20.12 PASS trên Chromium/WebKit; không thay physical QA hoặc form prefill thực tế.

## Dev.20.13 — tiếp tục bài đã gặp đủ từ nhưng chưa hoàn thành (2026-12-03; chưa phát hành)
D04 bổ sung (candidate dev.20.17 hoặc baseline dev.20.13–20.16 đúng bộ đã qua CI/verify-pair): học đủ từ của một bài chưa hoàn thành, chuyển sang bài đã hoàn thành nếu có, mở Kế hoạch. Nút Ôn trước vẫn xuất hiện nếu có thẻ đến hạn; “Tiếp tục bài để kiểm tra” đưa về đúng bài đang học. Kiểm backup synthetic trước/sau điều hướng không đổi, sau khi đạt bài kiểm tra nút biến mất. D04 phần này NOT RUN. Các ZIP Dev.20.12 không chứa thay đổi này.

Dev.20.13 CI #92/#93: 4/4 jobs, 8/8 readbacks, cả hai engine kiểm navigation/export parity từ catalog cũ 2 và 4 bài. Physical D01–D10 vẫn NOT RUN; external verify-pair chưa thực hiện. Không coi log CI là báo cáo thiết bị thật.

## Dev.20.14 — nghe từ vựng TTS cục bộ (chưa phát hành)
D04 bổ sung (candidate Dev.20.17 hoặc baseline Dev.20.14–20.16 đã qua CI và verify-pair): mở bài đọc và phiên học, chọn từ, thử Nghe mẫu/Nghe chậm/Dừng nghe, đổi từ và rời màn hình khi đang đọc. Ghi OS/browser/version, có hay không voice local phù hợp, chất lượng âm thanh thực tế và khả năng dừng; không có voice ghi BLOCKED phần audio, vẫn kiểm học chữ/Pinyin, thông báo rõ và không fallback remote. Kiểm backup synthetic trước/sau thao tác không đổi. D08 kiểm lại sau dừng server/mất mạng, chỉ coi PASS audio offline khi nghe thực tế; không cài voice trả phí hoặc gửi dữ liệu cá nhân. D04/D08 phần TTS NOT RUN. Mock JS không thay kiểm âm thanh/phát âm thật.

Dev.20.14 #98/#99: mock local Mandarin speech PASS trên cả Chromium/WebKit sau sửa harness; log ghi actual audio NOT RUN. External verify-pair và physical D01–D10 chưa chạy. Ghi riêng kết quả TTS có/không voice, offline, và các gate khác. Không suy diễn từ mock sang chất lượng phát âm.

## Dev.20.15 — tự nhớ lại trong Sổ tay lỗi sai (chưa phát hành)
D04 bổ sung (Dev.20.15–20.17 sau CI/verify-pair): tạo lần kiểm tra sai bằng fixture tổng hợp. Sổ tay hiển thị câu hỏi/lựa chọn, không đánh dấu đáp án trước mở. Dùng Tab/Enter mở đáp án, kiểm giải thích và focus, thử ẩn lại/độc lập giữa các câu/rời tab quay lại. So JSON trước/sau thao tác, không đổi điểm/tiến độ/lịch FSRS. Luyện lại đúng bài, sổ tay chỉ còn lỗi từ lần mới nhất có chi tiết. Kiểm tràn ngang/zoom/reader trên máy thật. D04 phần này NOT RUN; Dev.20.14 không chứa sửa mới.

Dev.20.15 #102/#103: learning-browser.py PASS cả Chromium/WebKit, gồm explicit reveal, keyboard/focus, reset, export parity và sửa đúng lại. External verify-pair, physical D01–D10 và audio thật NOT RUN. Không suy diễn từ browser CI/mock sang nghiệm thu thiết bị hoặc âm thanh thực tế.

D04 bổ sung (Dev.20.16/20.17 sau CI/verify-pair): mở Ôn FSRS, cả Ôn đến hạn và Luyện tự do. Trước reveal không có nút nghe; sau reveal thử Nghe mẫu/Nghe chậm/Dừng nghe, đúng chữ Hán đang ôn. Khi chuyển thẻ, rating, bắt đầu chế độ khác hoặc rời tab, kiểm yêu cầu phát dừng, không đọc tiếp thẻ cũ. So JSON tổng hợp trước/sau nghe (trước rating) và free review; rating thật chỉ ghi đúng một lượt. Không có voice local: ghi BLOCKED audio, kiểm cảnh báo và học tiếp. D08 sau dừng origin kiểm nút nghe sau reveal và thử audio nếu thiết bị có voice. Kiểm zoom/reader/320px, không tự phát/remote. D04/D08 phần review speech NOT RUN. Dev.20.15 không chứa thay đổi này.

## Dev.20.17 — điều hướng câu chưa trả lời và phản hồi kiểm tra (2026-12-03; chưa phát hành)
D04 bổ sung (chỉ với Dev.20.17 sau CI/verify-pair): mở bài thử độc lập và Kiểm tra cuối bài trong phiên học. Đếm 0/tổng, trả lời câu đầu và câu thứ ba, kiểm số đếm 2/tổng; dùng Tab/Enter hoặc chạm Tới câu chưa trả lời, focus radio đầu câu thứ hai, không tự chọn hay mất câu cũ. Nút nộp chưa đủ phải disable; đủ câu, nút jump disable, nộp rõ ràng. Câu sai hiện đáp án đúng và giải thích chỉ sau chấm; radio khóa. Làm lại reset lựa chọn/số đếm, không ghi thêm attempt. So JSON tổng hợp trước nộp và sau reset, chỉ nộp thật trong StudyLesson ghi kết quả. Bài thử độc lập không ghi dữ liệu. Kiểm focus/scroll, 320px/native zoom/reader. Phần này NOT RUN; Dev.20.16 không chứa sửa mới.

Dev.20.17 #110/#111: assertion assessment count, keyboard jump không chọn, explicit correct-answer feedback, reset và backup parity đã PASS Chromium/WebKit. D04 thiết bị thật vẫn NOT RUN; không dùng CI thay native zoom/reader/device QA.

## Dev.20.19 — ghim candidate đã qua CI và rút gọn bàn giao (2026-12-03; chưa phát hành)
Source `bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f`: [push #118](https://github.com/phavathag/phanvanthang/actions/runs/47110320957) và [PR #119](https://github.com/phavathag/phanvanthang/actions/runs/47110330957) completed/success; test jobs 144267054532/144267090478, browser jobs 144267055154/144267090969, 4/4 jobs và 8/8 CI upload readbacks đúng source. Node 20+54+18+15 = 107/107 mỗi test job; Vitest 16/16 mỗi job, audit logs 0 vulnerabilities. Chromium/WebKit cả hai runs PASS: assessment count/jump/result/reset focus không tự chọn, backup parity trước submit/sau reset; Smart Review focus empty/start/reveal/rating/advance/completion, TTS mock đúng từ, remote refusal, cancellation, 320px reflow, backup parity; origin outage offline learning/FSRS/Dexie/autosave/reload, two-version waiting update không forced reload, SHA-256 precache. Actual audio NOT RUN. PWA manifest revision `5463d683c90a44597569637daf2ea262d36bcfe2dbad3a46e2a38849ead14841`, 71 files/1010528 bytes (+473 byte so Dev.20.18 1010055; +793 so Dev.20.17 1009735), ZIP 332857 byte mỗi file. Push artifact [15722600659](https://github.com/phavathag/phanvanthang/actions/runs/47110320957/artifacts/15722600659) digest `0f8728f8ebc07775ef83529aa12be7d68a0edf1b34b0221c12ddab0618abfa1c`, expiry 2026-12-17 12:59:52 UTC; PR artifact [15722296037](https://github.com/phavathag/phanvanthang/actions/runs/47110330957/artifacts/15722296037) digest `90666e77bfabd08bab3663f64ce780818a4e844a5564a87fc6c688fd44ed8127`, expiry 2026-12-17 13:00:26 UTC. API metadata đúng source, log PWA readback cả hai cùng revision/inventory. Chưa tải/kiểm ZIP độc lập ngoài runner (container.exec ClientError); CI readback không thay external verify-pair/physical/audio. D01–D10 NOT RUN; PR1 native check-runs 0, statuses 0, combined pending ở head `52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0`; pinned source QA trước đó không thay native/approval.

Dev.20.18 source `bdb39358b04ca230aee96df0bce82622ab5521d61bf912088b9e18b3669b7920`, [push #116](https://github.com/phavathag/phanvanthang/actions/runs/47109581086)/[PR #117](https://github.com/phavathag/phanvanthang/actions/runs/47109592240) completed/success; 4/4 jobs (144264414481/144264414814/144264453650/144264454037), 8/8 readbacks, Node 107/107 + Vitest 16/16 mỗi test job, audit 0, assessment focus PASS hai engine. PWA revision `b44b91e67b4f36981baa15a3e1a2141c2f1bb8d35d57f0165ec70a94c9a3cee5`, 71 files/1010055 bytes, ZIP 332688 bytes mỗi file. Push [15722086538](https://github.com/phavathag/phanvanthang/actions/runs/47109581086/artifacts/15722086538) digest `eea59a220e0abe863148764998ff352bafb8a46c6d9da56e7c95e67ce28b7ba3`, expiry 2026-12-17 12:55:30 UTC; PR [15719429547](https://github.com/phavathag/phanvanthang/actions/runs/47109592240/artifacts/15719429547) digest `a303bd3b3310e22d73740f7996a6b771cf9b55d9c7552e5661cb233d668a633b`, expiry 2026-12-17 12:54:51 UTC. Chỉ baseline, không chứa Smart Review focus mới. External verify-pair NOT RUN.

Tách toàn bộ snapshot HANDOFF trước checkpoint (99837 ký tự, source bd5690f953054e71bcec79bb420efb2410510edc0abdea2209fc70479f4c626f) vào [HANDOFF_HISTORY_2026-12-03.md](https://github.com/phavathag/phanvanthang/blob/feature/core-learning-020/docs/HANDOFF_HISTORY_2026-12-03.md) với cảnh báo lịch sử. HANDOFF.md là checkpoint hiện hành ngắn, giữ nguồn sự thật, lệnh QA, ràng buộc, blocker và prompt tiếp tục; history không mất. Ghim candidate Dev.20.19 trong DEVICE_QA và cập nhật gate. Docs-only: không thay runtime/app/build ID, content/IDs, schema/FSRS/storage/legacy DB, dependencies/lockfiles, MASTER BLUEPRINT, main/production. Không merge/deploy/migrate. Chi phí bổ sung 0đ. Kiểm tĩnh tài liệu và provenance CI đã thực hiện, không chạy test runtime cục bộ; HEAD docs mới cần kiểm CI riêng, không repin runtime chỉ vì docs-only. Không coi CI là phê duyệt release.
