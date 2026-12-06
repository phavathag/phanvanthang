# HSK reference level 3 — pinned Project syllabus reading evidence

2026-12-06 · REFERENCE REVIEW ONLY / NOT IMPORTED / NOT APPROVED

## Phạm vi và bằng chứng

Tiếp nối [19 khác biệt CC-CEDICT](HSK3_REFERENCE_READING_AUDIT.md), không mở rộng thành crosswalk toàn cấp. Kiểm trực tiếp 3 nguồn private trong Project, không đưa bytes nguồn hoặc ảnh lên GitHub:

- `新版HSK考试大纲1219.pdf`: 4,943,759 bytes, 406 pages, SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad` khớp pin lịch sử. Chỉ bản Project, không xác nhận public PDF/latest/authority.
- `hsk3_all.json`: 1,510,941 bytes, SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`.
- `cedict_1_0_ts_utf-8_mdbg.txt`: 9,884,470 bytes, SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Header CC-CEDICT/MDBG CC BY-SA 4.0 theo audit đã lưu; đối chiếu lại đúng simplified headword và dòng candidate. Không sao chép định nghĩa.

Thực chạy Python 3.13.5/PyMuPDF: tìm exact Hanzi trong vùng vocab PDF pages 92–104 (1-based); lấy số mục, cấp, Pinyin và POS theo tọa độ cùng hàng, yêu cầu duy nhất một hàng cho mỗi ID; kiểm Pinyin NFC equality với reference, cấp cơ bản 3. Render 19 dải hàng ở scale 2.4 và xem đủ hai ảnh tổng hợp trên 8 trang 93,94,96,98,101,102,103,104. 19/19 exact Hanzi và Pinyin sau NFC, 19/19 cấp cơ bản 3; 11 số mục giống và 8 khác. 19/19 ID và số mục trong tập nhỏ là unique. Đây là cùng phiên AI, không phải thẩm định độc lập.

## Ánh xạ chỉ 19 mục

Số PDF 1-based; số trang in trong ngoặc. Chỉ dùng với đúng digest Project PDF. ID tham khảo ≠ số mục trong PDF ≠ learner ID. Không suy ra thứ tự của các ID còn lại; không dùng ánh xạ một phần làm importer hoặc inverse lookup toàn cấp.

| Reference ID | Project PDF số mục | PDF page (in) | Nhóm khác biệt CEDICT | Pinyin reference ↔ Project |
|---:|---:|---|---|---|
| 532 | 532 | 93 (90) | Thanh nhẹ/đầy đủ | MATCH |
| 538 | 538 | 93 (90) | Cách ghi thanh 一/不 | MATCH |
| 539 | 539 | 93 (90) | Cách ghi thanh 一/不 | MATCH |
| 540 | 543 | 93 (90) | Cách ghi thanh 一/不 | MATCH |
| 570 | 570 | 94 (91) | Thanh nhẹ/đầy đủ | MATCH |
| 643 | 643 | 96 (93) | Thanh nhẹ/đầy đủ | MATCH |
| 654 | 654 | 96 (93) | Thanh nhẹ/đầy đủ | MATCH |
| 670 | 670 | 96 (93) | Dấu nối | MATCH |
| 730 | 730 | 98 (95) | Thanh nhẹ/đầy đủ | MATCH |
| 849 | 849 | 101 (98) | Thanh nhẹ/đầy đủ | MATCH |
| 902 | 902 | 102 (99) | Thanh nhẹ/đầy đủ | MATCH |
| 922 | 924 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 923 | 925 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 924 | 926 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 925 | 927 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 932 | 922 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 933 | 923 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 934 | 928 | 103 (100) | Cách ghi thanh 一/不 | MATCH |
| 971 | 971 | 104 (101) | Thanh nhẹ/đầy đủ | MATCH |

## Hướng xử lý

- 10 trường hợp 一/不: cách ghi thanh trên Project PDF trùng nguồn tham khảo; CC-CEDICT ghi thanh từ điển. Giữ riêng cách ghi theo đề cương và giải thích biến điệu theo ngữ cảnh, không quy đổi tự động.
- 8 trường hợp thanh nhẹ/đầy đủ: Project PDF trùng nguồn tham khảo ở âm tiết đang xét; CC-CEDICT ghi thanh nhẹ. Giữ cách ghi của Project khi biên soạn theo pin này, nhưng không kết luận cách đọc khác sai; cần đối chiếu sense/từ điển bổ sung và audio thực tế. ID 654 có 2 dòng CEDICT cùng normalized reading, Project ghi 3（4）, danh từ ở cấp 3, động từ trong ngoặc cấp 4; không gán chung tất cả nghĩa vào cấp 3.
- 1 trường hợp dấu nối: Project PDF giữ dấu nối như reference; đây là khác biệt chính tả hiển thị trong phép so, không phải lỗi thanh điệu. Không tự xóa dấu.
- Kết luận giới hạn: không có đề xuất thay Pinyin chỉ để khớp bản Project PDF cho 19 mục. Vẫn 19/19 cần review nghĩa/phát âm/quyền sử dụng và thẩm quyền nguồn trước phát hành, 37 multiple-reading matches chưa rà soát theo sense trong đợt này. 0 approval, 0 catalog changes, 0 import.
- 8 số mục khác là đối chiếu reference ↔ pinned Project PDF, chưa so public revision. **Không cộng vào 50 disputed HSK1/2 public-versus-Project rows** trong [HSK_SOURCE_REVISION_CONFLICT](HSK_SOURCE_REVISION_CONFLICT.md). Không đổi pin hoặc ID, không gắn official scope cho toàn bộ 500 mục.

Không thêm dependency/runtime, không chạy browser/device/native/audio/IME mới trong milestone docs-only. Git ls-remote thực tế fail DNS; dùng GitHub connector để đọc và commit tài liệu. Kiểm tra CI theo SHA riêng; synthetic tests từ milestone trước không thay thế visual review này.

## Separate follow-up — multi-reading matches (2026-12-06)
[Batch 01](HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md) reviews 15 of the distinct 37 multi-reading matches, proposes four unimplemented meaning clarifications, leaves 22 pending. It does not resolve the meaning/audio/rights/authority gates of these 19 differences or change their recorded numbers.
