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
