# Dev.20.19 — bộ nghiệm thu desktop đầy đủ
2026-12-04 · NOT APPROVED · Chỉ dữ liệu tổng hợp.

## Baseline
Exact tooling HEAD `3c5f13f794c8b181389fe22e50049e642ee7a7547753148de95727530c36d516`; [#268](https://github.com/phavathag/phanvanthang/actions/runs/47340048610)/[#269](https://github.com/phavathag/phanvanthang/actions/runs/47340059010) test jobs success (device-qa-report-test.py, HSK1 review-status), browser in progress lúc kiểm; #266/#267 test/browser jobs success. Candidate và hai ZIP không thay đổi. [External pair evidence](DEV2019_EXTERNAL_VERIFY_PAIR.md) là lịch sử kiểm thật ngoài runner; không suy diễn là physical/browser/audio/timing.

## Nguồn và thành phần
Khôi phục kit cũ dev2019-pwa-verified-pair-kit.zip: 658130 bytes, raw SHA-256 a49d7e5ee6df5714808837990e49205c77ebdcacf0f36e85b85f24a1b627d209. Giữ nguyên hai archive bên trong, xác minh lại bằng checker. Đọc lại chính xác các source sau từ HEAD và tính Git blob SHA-256 trên bytes của cả 9 file trước khi đóng gói (3 scripts +6 fixtures):
| Path | Git blob SHA-256 |
|---|---|
| scripts/pwa-release.py | 03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5 |
| scripts/serve-verified-pwa.py | b2c86b8bf54773fc47ff02f003c8110fb5c130c8a06cc3996de42f61347cbac7 |
| scripts/check-device-qa.py | 223c03eef0acd7f78d494fa9defb7c44cd61817a5d904a914327dec0e4f4bd94 |
| tests/fixtures/device-qa/synthetic-v1.json | a52eff62d62007ad9fc5556d62b6472be9efc36880ed03e65bcd7c2da678294b |
| tests/fixtures/device-qa/synthetic-v2.json | 386fb5193d0fcacb6b14da4f05b134f1b62688eed37615a1c43395da2be88c49 |
| tests/fixtures/device-qa/synthetic-v3.json | 82a05975d600999d5ddff0264eb39953d2f37e558ac45e639752efcd32e03b60 |
| tests/fixtures/device-qa/reject-unknown-field.json | 47231e68963a6dc5b816b1e752ea60b3074e134ed09ff566f47c8187189fbb63 |
| tests/fixtures/device-qa/reject-unknown-id.json | 86028527d1d9b500ca213994661a757ba5245d15d150c0f36687dcaf90af9c15 |
| tests/fixtures/device-qa/reject-duplicate-key.json | 8c8dcab04a9d7f659946e914f2db9d74e950b2f4854800813f583dacc3f9236c |

Bộ mới **dev2019-desktop-qa-kit.zip**, 668063 bytes, raw SHA-256 `a79c38a2445b43228322ecc0b96d2cc140d9f58920443ce2aeb51cbf5a39da63`. 15 file: 2 ZIP nguyên bản, 3 script nguyên bản, 6 fixture nguyên bản, QA-REPORT-BLANK.json (checker template, raw SHA-256 0286dcdd2ed0d0e03713f7bf3ac84711bbf6c974b40887c262d79f4308fba730), README-VI.md, VERIFY_RESULT.txt, SHA256SUMS.txt. 14 checksum entries (trừ checksum file); CRC và byte readback 15/15 PASS. ZIP đóng gói trong Python kernel từ exact source bytes và template; không có builder mới trong repo; không commit ZIP hoặc URL tải tạm, không đảm bảo file ChatGPT tồn tại lâu dài. Tái dựng từ đúng source+artifacts và checker theo [DEVICE_QA](DEVICE_QA.md) nếu cần; không tự repin.

## Thực nghiệm checker ngoài runner
Container.exec ClientError; Python kernel và subprocess -S hoạt động. Chạy exact checker cùng verifier; không chỉnh script hay ZIP inner. Kết quả:
| Test | Exit code | Kết quả |
|---|---:|---|
| --template | 0 | Tất cả step/audio NOT RUN, owner PENDING |
| Blank report, không ZIP | 1 | 17 blockers, pair NOT VERIFIED |
| Blank report, hai ZIP thật | 1 | 16 blockers, VERIFIED IN THIS INVOCATION, BLOCKED |
| Malformed JSON, duplicate key, sai revision, tự APPROVED, thiếu ZIP, cùng ZIP hai lần | 2 | 6/6 từ chối, stdout trống, không echo path |
| Complete synthetic report, hai ZIP thật | 0 | RECORDS COMPLETE / NOT APPROVAL, release_approved false, owner PENDING |
| Đọc lại kit mới, unpack outer vào temp, blank + pair | 1 | 16 blockers, VERIFIED IN THIS INVOCATION, BLOCKED |

Synthetic completion chỉ thử logic, không phải quan sát thực tế; không đưa report hoàn tất vào kit. 16 blockers = 10 bước D01–D10 +2 audio +3 timing +1 isolated-synthetic-profile. Không chạy lại HTTP smoke trong lượt này; không thử UI/fixture trên browser hay Windows của owner; không xác minh D01–D10, audio thật, timing hoặc mobile/staging. Không dùng dữ liệu learner.

## Dùng kit
Giải nén ZIP ngoài vào thư mục mới, giữ nguyên 2 ZIP bên trong; đọc README-VI.md, xác minh lại pair trước launcher, dùng profile browser QA riêng và chỉ synthetic. Mỗi browser/thiết bị sao chép mẫu QA-REPORT-BLANK.json ra file riêng ngoài kit; giữ owner PENDING. D08 cuối, không LAN, không production. Checklist tóm tắt trong kit, hướng dẫn đầy đủ DEVICE_QA.md. Chỉ ghi quan sát thật; báo cáo không đưa lên GitHub.
```powershell
py -3 scripts/check-device-qa.py --report QA-REPORT-BLANK.json --push dev2019-push.zip --pr dev2019-pr.zip
```
Mẫu trống phải exit1, 16 blockers; không coi exit1 là lỗi verifier. Sau test thật thay đường dẫn report; exit0 chỉ records complete, không duyệt release. macOS/Linux dùng python3. Mỗi invocation kiểm pair riêng. Mobile non-localhost/staging vẫn BLOCKED.

Giữ Dev.20.19 candidate, Blueprint, runtime, catalog, schema, learner data, dependency, main/production; 0đ. PR1 native/owner, physical/audio/timing, rights/provenance chưa nghiệm thu. HSK1 chưa có response thực, 32 A/B+10 C fields và 76 supplement records/6 gates pending riêng, 288 audit v1 +14 predicate +30 interrogative +38 pronoun +18 classifier riêng, reverse 30/35/9, 0 định nghĩa chỉ số xác minh, 75 token ID chưa mở rộng. Không đọc lại PDF/từ điển. NOT IMPORTED / NOT APPROVED, migration BLOCKED. Không merge/deploy/import.

## Tái tạo kit từ repository
2026-12-04 — Baseline `de1aeb90b5a82e8d4d1ae07f7038e3a51b8dbf64f352450f01cb48ccc891f83c`, #270/#271 test jobs PASS, browser đang chạy khi kiểm; #268/#269 test/browser PASS. Bổ sung [builder](../scripts/build-dev2019-desktop-kit.py) và [test suite](../tests/dev2019-desktop-kit-test.py). Không cần tệp ChatGPT; cần hai artifact gốc còn lưu local (mục 1 DEVICE_QA), không tự tải hoặc khôi phục artifact mất/hết hạn.

Từ [exact tooling source ZIP](https://github.com/phavathag/phanvanthang/archive/fd2337f35894f42e0cd55245ecdbcc55ff05f1341fb66af004e1e0982f95b290.zip) chứa builder và 9 file exact pin (đã kiểm Git tree ngày 2026-12-06; giữ nguyên bytes/LF, không CRLF conversion; không dùng runtime source ZIP bd5690f9 cho tooling), tạo thư mục output **ngoài repo** trước. PowerShell ví dụ:

```powershell
py -3 scripts/build-dev2019-desktop-kit.py --push C:/PVT-QA/dev2019-push.zip --pr C:/PVT-QA/dev2019-pr.zip --output C:/PVT-QA/desktop-rebuilt.zip
py -3 tests/dev2019-desktop-kit-test.py
```

macOS/Linux dùng python3 với đường dẫn thực. Python 3.9+ theo API dùng, đã kiểm trên 3.13.5 Linux kernel; Windows/3.9 chưa chạy. Nếu output có sẵn, chọn tên mới; không ghi đè. Builder đọc bounded input, kiểm 9 Git blob pins và 2 exact ZIP size/digests, chỉ chạy snapshot verifier/checker đã ghim bằng Python -I -B -S trong temp. Tạo blank template và xác minh cặp thật qua checker: exit1 đúng 16 blockers, pair VERIFIED IN THIS INVOCATION, NOT APPROVED. Không tạo report synthetic đầy đủ, không thực hiện physical QA. Kit gồm đúng 15 entries, 14 checksums; fixed ZIP_STORED/time/mode/order, CRC + byte readback trước khi ghi. Exit0 là tạo kit hợp lệ; exit2 fail, không in raw exception hoặc path đối với lỗi xác minh/ghi output. Argument parser có usage chuẩn. Không bảo đảm chống mọi race/I/O dở dang; nếu ghi lỗi, kiểm lại checksum, không dùng tệp dở. Không bảo đảm byte-identical trên mọi OS/Python chưa thử. Không dùng dữ liệu learner, không backend, không dependency mới.

### Kết quả thực chạy
- Container.exec ClientError, Python kernel 3.13.5 và subprocess -I -B -S hoạt động. Kiểm kit cũ đúng 668063 bytes/digest, dùng 9 file exact pins + hai ZIP gốc từ kit.
- 9/9 unit tests PASS (source pin, tamper, deterministic ZIP/checksums, inventory, wrong archive, same ZIP, blank boundary, output protection, README).
- CLI thật chạy hai lần, exit0/stderr trống, cả hai **707912 bytes, SHA-256 `730584d4daa6439486b437c0b7bc5aa04884a9e7ea74b4e25cc0094827d9f694`**, byte-identical. Mỗi lần kiểm cặp thật + blank report và readback. Outer ZIP mới dùng ZIP_STORED nên khác digest/size kit nén cũ; không đổi hai inner ZIP, candidate, fixture.
- CLI overwrite và sai ZIP exit2; output sai ZIP không được tạo. Exact Git blobs của hai file đã thực chạy: builder `f2adde35cbf77266f3613113eaa426351201b8089e3fccff9ba8a5a3594067cf`, tests `aefd7eee65e2a5cc0974023de3a85cca26d5ee241d77fc833199d6eeaab7e9ce`. Thêm 9 tests vào CI, không tải artifact thật trong CI test mới; CI commit mới chưa xác minh.
- Không commit ZIP hoặc URL tải tạm. Giữ bản ZIP gốc tại máy owner trước hạn; mọi lần tạo/nghiệm thu phải xác minh lại. Không thay pin để vượt kiểm định. Chưa chạy browser/physical/audio/timing trong lượt này; giữ owner PENDING và HSK1 NOT IMPORTED / NOT APPROVED, migration BLOCKED. Không merge/deploy/import.

## Browser smoke tùy chọn
[Script opt-in và kết quả thực tế](DEV2019_ARTIFACT_BROWSER.md): exact rebuilt kit được xác minh cặp; Chromium blocked by administrator tại navigation. Không có kết quả UI. Chạy trên máy nghiệm thu được phép; không sửa pin hoặc bypass guard. Physical/audio/timing NOT RUN.

## Cập nhật input browser smoke — 2026-12-04
[Loader theo thành phần](DEV2019_ARTIFACT_BROWSER.md#kiểm-định-theo-thành-phần) thay giới hạn exact outer kit: cả kit cũ, rebuilt và repacked hợp lệ PASS verify-only trên cặp ZIP thật; 12 pins không đổi. README/evidence trong kit không phải dữ liệu được xác thực, dùng hướng dẫn repo. Builder vẫn giữ deterministic output; không repin, không đổi candidate hoặc coi verify-only là browser/physical PASS.
