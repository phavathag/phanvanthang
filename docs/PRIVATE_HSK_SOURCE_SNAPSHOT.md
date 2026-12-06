# Private Project HSK snapshot — identity check only
2026-12-06 · DEVELOPMENT ONLY / NOT IMPORTED / NOT APPROVED

## Phạm vi
[verify-private-hsk-sources.py](../scripts/verify-private-hsk-sources.py) ghi 21 mã nguồn, tên tệp, kích thước byte và raw SHA-256 quan sát ngày 2026-12-06. Tổng 29,004,967 bytes: 2 PDF (syllabus/ability), 1 CC-CEDICT, 1 vocabulary, 1 Foundation, 2 grammar, 7 lesson và 7 mock. Đây là snapshot thực tế của Project, không phải nguồn chính thức đã xác nhận mới nhất. SHA-256 của PDF syllabus khớp pin lịch sử d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad; không giải quyết [mâu thuẫn nguồn](HSK_SOURCE_REVISION_CONFLICT.md). Không có HSK3.0.zip trong bộ đã kiểm; archiveVerified:false. Không tự thay pin khi file thay đổi.

## Cách sử dụng sau khi CI đúng SHA đạt
Đặt bản sao nguồn riêng trong một thư mục ngoài checkout, giữ tên tệp như pin. Từ checkout exact revision trên Windows:

```powershell
py -3 -I -B -S scripts/verify-private-hsk-sources.py "C:\HSK-private"
```

macOS/Linux:

```sh
python3 -I -B -S scripts/verify-private-hsk-sources.py /path/to/private-hsk
```

Exit 0: mọi file ghim MATCH; 1: BLOCKED (MISSING/MISMATCH/UNSAFE/UNREADABLE); 2: thư mục/tham số không hợp lệ. Chỉ kiểm file trực tiếp đã ghim, bỏ qua file khác; không duyệt thư mục con, không theo symlink file hoặc đọc file khác loại regular, chặn thư mục trong repo. Kiểm kích thước, hash đọc có giới hạn, fingerprint stat trước/sau. Dùng thư mục nguồn tin cậy, không chỉnh file đồng thời; không phải sandbox chống filesystem đối kháng. Output chỉ mã nguồn/trạng thái/đếm, không đường dẫn, văn bản, hash thực tế hoặc lỗi parser. Không network, không write, không import, không tự approve. Không commit source/backup/report cá nhân. Khi BLOCKED, lấy lại exact bản riêng hoặc review nguồn thay đổi và cập nhật pin có chứng cứ; không sửa file để khớp pin.

## Bằng chứng
Python 3.13.5: chạy thực 8/8 synthetic unittest (không skip) và CLI trên 21 tệp private đang mount, 21/21 MATCH. Exact Git SHA-256 blobs được đối chiếu local/remote: script 0cb9cecabdd2841fa25757d4a50eba462f8f7648f14a307b460327ea474cd4d2 (5538 bytes), tests 0b41b0a599053916403604ec74af6b9559bf510a13d59c7af7834fb54f682d45 (4294 bytes). Git ls-remote thất bại DNS; không full checkout. CI mới chỉ chạy fixture tổng hợp, không có nguồn private. Không parse, rà nội dung, xác nhận quyền sử dụng, public PDF mới nhất, archive, native device hoặc phản biện độc lập. Không mở gate phát hành.
