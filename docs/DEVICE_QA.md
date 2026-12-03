# Kiểm thử thiết bị thật — bộ PWA QA cục bộ

**Chỉ dùng dữ liệu tổng hợp; chưa phải release, migration hoặc phê duyệt.** Dev.20.10 bổ sung launcher QA, app candidate Dev.20.9 đã qua hai CI. Không thay đổi production.

## 1. Candidate đã kiểm chứng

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

Yêu cầu Python 3.9+ có thư viện chuẩn, launcher và pwa-release.py trong cùng thư mục scripts của branch Dev.20.10. Không npm install, không mạng runtime. Nếu dùng gói QA tải xuống, giải nén **gói QA ngoài** vào thư mục mới; giữ ZIP artifact bên trong nguyên vẹn. Mở PowerShell tại thư mục chứa scripts và ZIP, ví dụ tên ZIP `pvt-react-pwa-preview.zip` (đổi tên file tải về nếu cần).

```powershell
py -3 scripts/serve-verified-pwa.py pvt-react-pwa-preview.zip --commit 83a9fa9c56d1244979b8ba6d55abaa2488fd19712c0e77f577b356e5cec25fbd --revision 2ced311fdb36909d24b3c262ebb9ccb5385cfcde67a79ce45f71c263ff31c1e3 --archive-sha256 76243d82b930681cb7ea2be3ca3fe4415d6ee2ac35b84792fd2c6a3384885377
```

Nếu không có lệnh py, dùng python (Python 3.9+) hoặc python3. Ví dụ trên dùng **push** ZIP, nếu dùng PR ZIP thì thay archive digest bằng digest PR trong bảng. Nếu verification thất bại, dừng; không bỏ tham số hoặc seal lại ZIP để vượt qua.

Launcher chỉ bind IPv4 127.0.0.1 trên port OS chọn. Mở đúng URL /dist-pwa/ được in ra trong một **browser profile mới riêng biệt, không đăng nhập/sync**. Không dùng profile chứa tiến độ học thật, không mở website production song song trong profile đó. Không cần mở port firewall hoặc chia sẻ LAN. GET/HEAD chỉ phục vụ tài nguyên dist-pwa đã xác minh từ RAM. Không serve file ngoài inventory, manifest release, lockfiles, repository, backup hoặc log. Không giải nén ZIP artifact. Không phải server để công khai hoặc chạy lâu dài.

## 3. Checklist thao tác thực tế (chưa chạy)

Mỗi lượt ghi thiết bị/OS/browser/version, exact source SHA, revision, ngày, viewport/zoom/screen reader, mạng/cache và trạng thái PASS / FAIL / BLOCKED / NOT RUN. Ghi riêng từng engine/thiết bị. Không tải dữ liệu riêng lên GitHub.

| ID | Thao tác | Mong đợi |
|---|---|---|
| D01 | Mở URL mới; kiểm build ID, đủ năm màn hình, bài 06/deep link; back/forward | dev.20.9, đúng tiêu đề, không lỗi/tràn ngang |
| D02 | Tab đầu, Enter skip; Tab/Shift+Tab qua nav, quiz, tệp, nút FSRS; zoom thật 200% và text size của hệ điều hành nếu có | Focus rõ, không trap hoặc nội dung mất; ghi native zoom riêng |
| D03 | NVDA/VoiceOver/TalkBack hoặc reader có sẵn: tiêu đề, main, Hán/Pinyin, lựa chọn quiz, pressed state, alert, status | Ghi cách đọc thực tế và điểm chưa phù hợp; không kết luận WCAG |
| D04 | Phiên trống, học từ, làm bài và ôn đến hạn; thử các mức đánh giá, luyện tự do | Tiến độ/lịch cập nhật đúng, free practice không đổi lịch; không dùng điểm HSK giả |
| D05 | Export JSON tổng hợp; nhập lại; thử tệp sai JSON/field lạ; lưu thủ công rồi reload và mở checkpoint | Giữ bản xem khi lỗi, export parity, không tự import; dùng kho preview riêng |
| D06 | Hai tab cùng checkpoint, lưu từ A rồi B với revision cũ; export B | B báo xung đột, không ghi đè A, RAM B xuất được; autosave mặc định tắt |
| D07 | Luyện viết Hanzi bằng chuột/cảm ứng; kiểm tải glyph | Có hướng dẫn và asset cục bộ, không chấm điểm HSK |
| D08 | Chờ Service Worker báo ready; reload online; lưu và export synthetic JSON; **dừng server bằng Ctrl+C ở cuối lượt**, reload đúng URL cũ và thử đường dẫn/bài học mới | Worker phục vụ offline, checkpoint phục hồi nếu đã lưu; không coi cache có thể không bị xóa |
| D09 | Nếu browser cho cài PWA, thử từ profile QA rồi mở lại khi server còn chạy | Ghi thực tế khả năng install và launch; nếu không hỗ trợ thì BLOCKED hoặc FAIL theo nguyên nhân |

D08 thực hiện cuối vì launcher không tái sử dụng port cố định; chạy launcher lại tạo origin khác. Không dùng nó cho two-version waiting-update QA cùng origin; CI đã kiểm synthetic update, kiểm thật cần quy trình staging riêng được duyệt. Trước reload/thoát luôn lưu hoặc xuất JSON tổng hợp. Dừng launcher không xóa IndexedDB/cache. Không xóa dữ liệu browser toàn cục để thử; chỉ đóng hoặc bỏ profile QA riêng sau khi lưu evidence. 
Ở iPhone/Android, 127.0.0.1 của máy tính không phải localhost của điện thoại. Launcher không có LAN mode và không bypass guard. PWA/checkpoint trên non-localhost vẫn bị chặn có chủ đích. Chưa có staging origin được phê duyệt: ghi BLOCKED cho các thao tác cần origin đó, không dùng production làm môi trường thử. Khi owner duyệt staging riêng, UI/RAM trên HTTPS có thể test theo phạm vi guard hiện có; install, SW/offline/checkpoint/cutover cần thiết kế/test riêng, không vô hiệu hóa bảo vệ.

## 4. Đo hiệu năng thật

Đo trên desktop hoặc thiết bị được duyệt: ít nhất 3 lượt cold (profile mới, không SW/cache), 3 lượt warm (cùng origin đã sẵn sàng), 3 lượt offline (sau SW ready và server dừng) nếu khả dụng. Với launcher, mỗi cold run dùng profile tạm riêng và origin mới; warm/offline trong cùng lượt. Ghi thời gian navigation tới nội dung chính hiển thị/có thể tương tác bằng cùng phương pháp (DevTools Performance hoặc stopwatch), ghi cụ thể phương pháp và từng lần đo; phân biệt synthetic throttling với mạng thật. Báo median và min/max từ số đo thực, không tự ước tính. Server no-store khác CDN/production và không chứng minh latency production. Không dùng bytes artifact hoặc thời lượng CI làm thời gian tải.

Mẫu báo cáo giữ cục bộ (điền sau khi làm thật):
```text
Candidate SHA / revision:
Device / OS / browser / version:
Viewport / native zoom / reader:
Origin type / cache state / network / date:
D01-D09: NOT RUN (đổi từng dòng sau khi kiểm thực tế)
Cold ms: NOT RUN
Warm ms: NOT RUN
Offline ms: NOT RUN
Phương pháp đo:
Lỗi, bước tái hiện, evidence tổng hợp không chứa dữ liệu riêng:
Owner review: PENDING
```

## 5. Trạng thái và giới hạn

- Dev.20.9 SHA 83a9fa9c56d1244979b8ba6d55abaa2488fd19712c0e77f577b356e5cec25fbd: [push #80](https://github.com/phavathag/phanvanthang/actions/runs/47061052815) và [PR #81](https://github.com/phavathag/phanvanthang/actions/runs/47061061197) completed/success đúng head_sha, 4/4 jobs, 8/8 artifact readbacks. Test logs 144096352637/144096381086: exact SHA, 14/14 (9 preflight + 5 checkpoint validation) trực tiếp TS, 32 artifact + 7 checkout + 6 HSK tests, Node 20/54/15, Vitest 16/16. Browser logs 144096352387/144096381468: mỗi job hai PASS strict checkpoint rejects unknown fields before read/write and inside CAS; RAM retained, strict backup, 6 migration rehearsals, Chromium/WebKit 320px, FSRS, offline, two-version waiting update, Hanzi 45 glyphs/83140 bytes. Audit logs 0 vulnerabilities; không thấy warning Node20. Cùng revision từng artifact: PWA 2ced311fdb36909d24b3c262ebb9ccb5385cfcde67a79ce45f71c263ff31c1e3 (71 inventory files/1002680 bytes, +915 bytes ~0.091% so Dev.20.8), V3 45e25876402b3c17bbdf590f5100de9430d9001a72734ecab699632f3351bcef, architecture 291426913ffbda1a9a69974d7a79f3c97c5cbec7375805eabe769e0787eb6f8b, coverage df673158f656739dd9aaaad3a0a0742fedea0f3ae8bcf1a4aa678ec5920e40b0.
- External verification Dev.20.9: thực sự tải hai PWA ZIP 15696944066/15697454094, 330456 bytes mỗi ZIP. SHA-256 tính lại khớp API: push 76243d82b930681cb7ea2be3ca3fe4415d6ee2ac35b84792fd2c6a3384885377, PR dd291f1b47cb27b78ef9ab0ccdaebd763c6d7cc922358d3f43dc827fed293550. Chạy CLI pwa-release.py verify-pair với exact SHA/revision/digests; PASS cả hai digest, CRC, canonical inventory và hash từng file; 71 files/1002680 bytes. Verifier local Git SHA-256 blob 03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5 đúng source. Không kiểm lại 6 ZIP non-PWA ngoài runner ở Dev.20.9; evidence Dev.20.4 riêng.
- Dev.20.10 — desktop manual QA kit: thêm scripts/serve-verified-pwa.py, tái sử dụng verifier để kiểm và phục vụ đúng cùng byte sequence ZIP có SHA/revision/digest lấy từ CI. Chỉ 69 web files (loại 2 lockfiles + release manifest) trong bản Dev.20.9 được phục vụ từ RAM, không extract hoặc đọc thư mục repo qua HTTP, không đổi ZIP. Bind 127.0.0.1 với port OS chọn, GET/HEAD exact asset path, Host chính xác, no-store/nosniff, MIME rõ, không LAN, không log URL/query, không upload. Không tự mở browser, không tạo/xóa browser DB, không đổi app, PWA guard hoặc activation. Không phải production server. Thêm 5 synthetic tests và CI test step; không thêm dependency. docs/DEVICE_QA.md hướng dẫn chạy trên Windows/Python, checklist keyboard/native zoom/screen reader/checkpoint/offline và đo timing thực tế, mẫu ghi evidence chưa điền. 
- Local evidence Python 3.13.5: py_compile và 5/5 tests PASS (0.015s); actual ZIP push Dev.20.9 load_verified PASS và HTTP loopback bằng http.client đọc 69/69 asset byte-identical, GET alias/SW query/HEAD, invalid host/manifest 400/404 đúng, ZIP gốc không đổi. Git blobs của launcher e4ac48a007344816ef5af98c5abbe5200830873d0633098e92db609652574710 và tests 3ea5abaacf797242655b92f578d82c692e63171b25fc6938d480138a7eab7642 khớp local. Đây là HTTP asset delivery test, không chạy trình duyệt hoặc thiết bị vật lý, không đo performance. CI HEAD mới chưa nghiệm thu. Tool mới dùng port ngẫu nhiên mỗi lần, không phải phương án test update hai version cùng origin. Không mở LAN/HTTPS tunnel; iPhone/Android PWA/checkpoint vẫn blocked do localhost guards, chỉ kiểm UI/RAM trên staging riêng khi owner duyệt. Desktop dùng browser profile tạm, synthetic data, không thử trên profile cá nhân. Không claim WCAG.
- PR1 pinned source QA #1 đã PASS; native PR1 status/approval riêng. Dev.20.10 QA-only, app/build ID vẫn Dev.20.9. Sau CI mới xanh, ưu tiên owner chạy desktop/thiết bị thật theo DEVICE_QA.md, phản biện giáo trình riêng và phê duyệt staging/cutover/rollback; không tạo thêm gate tương đương chỉ để lặp trạng thái. MASTER BLUEPRINT, catalog 6/36/36/45, schema/legacy stores, năm lockfile, root Alpha/standalone V3, production Alpha 0.1.0 giữ nguyên. Không tự merge/deploy/migrate hoặc phát sinh dịch vụ trả phí.
