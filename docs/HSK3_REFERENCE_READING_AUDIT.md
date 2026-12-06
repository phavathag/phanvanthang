# HSK reference level 3 — CC-CEDICT reading comparison
2026-12-06 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

## Phạm vi và nguồn
- hsk3_all.json: 1510941 bytes, raw SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`. Metadata tự khai Flexi Classes; lọc level="3", 500 reference IDs, 499 dạng simplified headword khác nhau. Reference ID không phải official number hoặc learner ID.
- cedict_1_0_ts_utf-8_mdbg.txt: 9884470 bytes, raw SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. CC-CEDICT/MDBG, CC BY-SA 4.0 theo header, nguồn https://www.mdbg.net/chinese/dictionary?page=cc-cedict. Đọc file private thực ngày 2026-12-06; không sao chép định nghĩa, không tải/đưa file nguồn lên repo. Pin khớp [private snapshot](PRIVATE_HSK_SOURCE_SNAPSHOT.md).
- Chỉ đối chiếu chữ giản thể nguyên vẹn với cột simplified của legacy CC-CEDICT. Đổi numbered Pinyin 1–5 sang dấu thanh, u:/v thành ü; giữ khác biệt thanh nhẹ/thanh đầy đủ và dấu nối, NFC, bỏ whitespace/dấu nháy thẳng/cong và không phân biệt hoa thường. Đây là so chuỗi cách đọc hiển thị, không phải parser âm tiết đầy đủ, không kiểm đúng phân âm tiết/chính tả, nghĩa/POS, âm thanh, biến điệu thực tế hay cấp HSK chính thức. Cách đọc trùng nhiều sense không chứng minh sense cần dạy. Không tự quy đổi khác biệt thanh.

## Kết quả thực nghiệm trên snapshot
| Status | Số mục |
|---|---:|
| MATCH_SINGLE_READING | 444 |
| MATCH_MULTIPLE_OR_UNSUPPORTED | 37 |
| READING_DIFFERENCE | 19 |
| NO_HEADWORD / UNCOMPARABLE_CANDIDATE | 0 / 0 |
| Tổng | 500 |

Đọc 125498 dòng mục từ, 614 lượt candidate-line theo reference ID, 0 candidate syntax không hỗ trợ ở phạm vi chọn; 37 trường hợp match-multiple thực sự có >1 normalized reading. 481/500 (96,2%) có ít nhất một normalized reading khớp. 499/499 headwords tìm thấy; 500 IDs không đồng nghĩa 500 headwords. Không coi 96,2% là tỷ lệ đúng học thuật. Hai lần chạy CLI tạo cùng bytes report (raw SHA-256 `cd18addd7dd7053ab0459ea9d3c38882c41989ec68ff04b6e33eb08511300877`, stdout JSON bao gồm newline). Báo cáo đầy đủ chỉ giữ ngoài repo.

## Hàng đợi phản biện 19 khác biệt
Chỉ ghi reference ID và số dòng trong đúng pin CC-CEDICT (1-based, kể cả header); không sao chép mục từ/định nghĩa. Phân nhóm là nhận xét AI cùng phiên sau xem chuỗi gốc, không phải nhãn của script hay phán quyết chọn một đọc. Cần đối chiếu đề cương, sense, từ điển bổ sung, thanh gốc so với biến điệu, phát âm theo ngữ cảnh và review riêng trước khi chỉnh. Không đổi ID hay nguồn.

| Nhóm | Reference ID → dòng CC-CEDICT |
|---|---|
| 一/不: cách ghi thanh (10) | 538→2176; 539→2855; 540→2695; 922→558; 923→432; 924→511; 925→718; 932→871; 933→969; 934→784 |
| Thanh nhẹ/đầy đủ (8) | 532→14003; 570→89772; 643→14666; 654→114390,114457; 730→78415; 849→29211; 902→41108; 971→70661 |
| Dấu nối (1) | 670→84921 |

37 multiple-reading rows cũng cần xác minh sense trước khi soạn; chưa tạo bản sửa, không tăng số mục source-checked, không nhập runtime. 0 phê duyệt độc lập ở milestone này. Mâu thuẫn nguồn public/Project trong [HSK_SOURCE_REVISION_CONFLICT](HSK_SOURCE_REVISION_CONFLICT.md), quyền sử dụng và HSK3.0.zip vẫn riêng.

## Chạy lại (sau CI đúng SHA)
Từ exact checkout, giữ hai file nguồn trong thư mục private ngoài repo:
```powershell
py -3 -I -B -S scripts/audit-hsk3-reading.py "C:\HSK-private"
```
Linux/macOS dùng python3 và đường dẫn phù hợp. Chạy [private snapshot verifier](PRIVATE_HSK_SOURCE_SNAPSHOT.md) khi chuyển bộ nguồn. Script chỉ đọc file regular trực tiếp theo size và raw SHA-256 đã ghim; không theo symlink file; chặn thư mục trong checkout. Exit 0: hoàn thành audit (kể cả có khác biệt); 2: input/snapshot không hợp lệ. Output chỉ status/count/reference ID/dictionary line/count normalized readings; không có chữ Hán, Pinyin, nghĩa hoặc đường dẫn riêng. Không dùng exit 0 làm approval gate. Dùng thư mục tin cậy, không chỉnh file đồng thời; không phải sandbox chống filesystem đối kháng. Không redirect output vào repo public.

Local Python 3.13.5: 6/6 synthetic unittest PASS, không skip, CLI chạy 2 lần trên 2 nguồn ghim, đối chiếu report identical; kiểm 19 khác biệt và 614 candidate-line thật. Exact Git SHA-256 blobs: script `c69d2ef2c108f14cae28a3c905423026c06d82fa1c0ce1d2851d74de852da86e` (5835 bytes), tests `e7d16e47811d8b7ed9009f8dd8a19f479f6a75ef6bf06dfcc1e4cee2b0801a15` (4754 bytes); local hashes khớp blob đã tạo. Git ls-remote DNS fail, không full checkout. CI mới chỉ synthetic, không đưa file private vào runner, chưa xác minh full CI mới. Không nghiệm thu native/device/Windows/rights/official scope.

## Follow-up — Project syllabus evidence (2026-12-06)
Xem [HSK3_READING_SOURCE_RECONCILIATION](HSK3_READING_SOURCE_RECONCILIATION.md): 19/19 NFC Pinyin matches with exact pinned Project PDF, verified rendered rows across 8 pages. 8 reference-to-Project number differences, not public-versus-Project conflicts. Không thay kết quả audit CC-CEDICT hoặc coi 19 mục đã duyệt; 37 multiple readings vẫn cần sense review.

## Follow-up — multiple-reading batch 01 (2026-12-06)
[HSK3_MULTIPLE_READING_REVIEW_BATCH_01](HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md): first 15 of 37 multiple matches, 15/15 pinned Project reading/number/POS/base level match, four draft scope/meaning clarifications, eleven retain in narrow reviewed scope, 22 remaining. No additional IDs counted toward the 500 and no approval/import. The separate 19 differences retain their prior reconciliation and open review requirements.

## Follow-up — multiple-reading batch 02 (2026-12-06)
[HSK3_MULTIPLE_READING_REVIEW_BATCH_02](HSK3_MULTIPLE_READING_REVIEW_BATCH_02.md) records next 11 IDs, all match pinned Project reading/POS, 3 number differences and 3 draft clarifications. Cumulative 26/37 in narrow reviewed scope, 7 proposals unapplied, 11 pending. No approval or import, no change to separate 19 differences.

## Follow-up — multiple-reading batch 03 / first-pass closure (2026-12-06)
[HSK3_MULTIPLE_READING_REVIEW_BATCH_03](HSK3_MULTIPLE_READING_REVIEW_BATCH_03.md): final 11/37 reviewed; 4 new draft clarifications; aggregate 37/37 first-pass, 11 unapplied proposals and 26 limited retain, 5 reference-to-Project number differences across these 37. Actual exact audit rerun identical, six existing synthetic tests PASS, disjoint coverage assertions. No approval, no import, no semantic claim for 444 single matches; separate 19 differences still open.
