# HSK1 — nghe hiểu L4 và kiểm định đủ 40 vị trí dự thảo
2026-12-04 · AI biên soạn gốc · SCRIPT ONLY · NOT IMPORTED / NOT APPROVED.

## Baseline
Exact DEV HEAD `f724700e5d250dec94a40ccfd4b5d3be550eb9346f3b68ae0dbf6be1d490ebf3`, PR #2 draft. [Push #300](https://github.com/phavathag/phanvanthang/actions/runs/47371770507)/[PR #301](https://github.com/phavathag/phanvanthang/actions/runs/47371783222): exact head_sha, completed/success, 4/4 jobs. L3 Node test + CLI steps success. [L3 review](HSK1_LISTENING_L3_REVIEW.md) phản biện riêng 36 cặp hội thoại/hình, 6/6 metadata/ASCII bytes và 5/5 +demo phù hợp, giữ pins. Không gán baseline CI cho commit mới.

## Căn cứ cấu trúc
Mở [bản minh họa HSK1](https://indopanda.co.id/wp-content/uploads/2026/01/HSK-3.0-HSK-1-Model-Test.pdf), PDF4 (trang in 3), screenshot: L4 slots 16–20, đoạn nói ngắn, câu hỏi đọc riêng, 3 lựa chọn A/B/C hiển thị chữ Hán/Pinyin; một demo. Chỉ áp dụng cấu trúc quan sát, không sao chép đoạn nói, câu hỏi hay lựa chọn của ví dụ nguồn. Chưa xác minh full sample, số lần nghe, timing, giọng thực, scoring hoặc quyền. Chọn monologue và câu hỏi về người nói cho toàn lô L4 là quyết định biên soạn, không suy tất cả câu chính thức bắt buộc monologue. Không tạo audio.

## Dữ liệu và rà soát
[JSON draft](HSK1_LISTENING_PILOT_04.json), exact Git blob `1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333`: 5 scored draft items +1 demo, 6 passage +6 question +18 option fields =30 fields. 53 từ unique, 135 lượt token. Audio null; question tách passage để sau này kiểm tra trình tự đọc, không giả định giọng hay khoảng ngắt. Ví dụ không điểm.

| Mục | A | B | C | Giải thích |
|---|---|---|---|---|
| Demo | ✓ bác sĩ | giáo viên | học sinh | Hỏi nghề chị gái, không hỏi anh trai. |
| 16 | 7 giờ | ✓ 8 giờ | 9 giờ | Phân biệt giờ thức dậy và giờ đi học. |
| 17 | sữa bò | nước | ✓ trà | Hỏi sở thích của mẹ, không hỏi bố. |
| 18 | ✓ 30 tệ | 50 tệ | 60 tệ | Phân biệt 这件 với 那件, giá của món người nói muốn mua. |
| 19 | đi hiệu sách | ✓ xem phim | lên lớp | Phân biệt thứ Bảy và Chủ nhật. |
| 20 | 3 quả | 4 quả | ✓ 2 quả | Hỏi số táo của em gái, không phải của người nói. |

AI review cùng phiên: 5/5 scored keys +demo hợp lý. Các distractor cùng loại thông tin, ít nhất một phương án nhiễu của mỗi mục xuất hiện trong đoạn nói nhưng thuộc người/đối tượng/thời điểm khác; không khẳng định độ phân hóa khi chưa thử người học. Dãy khóa scored B,C,A,B,C lặp mẫu dễ nhận ra: phải phản biện lại vị trí lựa chọn, cân nhắc hoán vị có kiểm soát trong revision tương lai, không coi dãy khóa là tiêu chuẩn chính thức. Không sửa pin sau checker nếu chưa có revision và regression. CC-CEDICT Project (CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict)): 起床 dòng 104748, 上学 1668, 件 6608, 块 26303, 星期天 53332, 医生 110875, 说话 101718. 块 dùng trong ngữ cảnh giá tiền; 说话人 được token hóa 说话 + 人; không gán ID từ ghép mới. Lexical Pinyin không phải kiểm nghiệm sandhi/phát âm/word spacing chuẩn hóa. Chưa expert review; cần phản biện riêng.

## Kiểm nguồn và trùng ngữ liệu
Đọc 300 rows HSK1 của hsk3_all.json và extracted PDF80–87 của 新版HSK考试大纲1219.pdf. 53/53 từ có đúng một page locator tìm thấy trong dải trang; ID nguồn không phải official ordinal. 30/30 Hanzi/Pinyin fields match nguồn theo lexical core. So 6 passage +6 question +6 joined passage/question với 1028 string values của 3 reference mock exams và 97 prior fields: 0 exact normalized full-string matches; 4 lựa chọn ngắn 牛奶、水、茶、三十块 trùng trong tập kết hợp, giữ vì là từ/cụm thông dụng, không khẳng định mọi chuỗi là mới hoàn toàn. Không dò substring hoặc chứng minh quyền/tính độc lập. Không upload nguồn. Không chạy lại SHA projection bằng local Node/Python ở lượt này; lexical core chạy trên 300 records đọc từ Project, chưa thực chạy Node --reference hay raw-byte identity.

## Kiểm định tổng hợp toàn bộ 7 JSON dự thảo
[scripts/check-hsk1-listening-l4.mjs](../scripts/check-hsk1-listening-l4.mjs), blob `9df89c57d3ae876f613fe5d831edbb814e35c6ca1ce840b3d88090ed1afcb134`: loadL3 + validateL3 và loadR1 + validateR1 theo pin, validateL4 và validateCoverage trên đủ 7 JSON/8 parts; chính xác slots1–20 nghe và 21–40 đọc, 5 slots/part, 7 demos không slot, 47 unique item IDs toàn đề, không thiếu slot. Kiểm passage/question riêng, 3 options không echo/trùng trong item, Hanzi/ID, gates, audio null và không remote fallback/voice-ready/repetition/timing/scoring. Preview projection QA chỉ ID/example/options zh+pinyin, không passage/question/key/feedback/IDs nguồn/audio; không phải bảo mật đề thi và chưa tích hợp runtime. JSON biên tập công khai.

Actual source lexical QA chạy trên từng kỹ năng (không vượt giới hạn 100 fields của checker):
| Kỹ năng | Fields | Token occurrences | Unique reference IDs |
|---|---:|---:|---:|
| Đọc R1–R4 | 55/55 MATCH | 201 | 92 |
| Nghe L1–L4 | 72/72 MATCH | 282 | 94 |
| Tổng | 127/127 MATCH | 483 | 120 union |

Hai alternate-reading fields, 6 blanks ở phần đọc; không cộng số unique theo từng kỹ năng. 40/40 scored draft slots +7 demos, 0 audio files, 0 listening items accepted, integration BLOCKED, scoringAllowed=false. Đây là coverage số lượng bản thảo, không phải đủ điều kiện phát hành đề hoặc hoàn thành website.

Chạy core JS trên exact drafts/snapshot: lần đầu 17/18 PASS, lỗi phép test tìm substring passage trong tên kind spoken-passage-draft-preview, không phải transcript leak. Sửa thành recursive exact forbidden JSON property check + kiểm chuỗi nội dung, siết aggregate audio booleans; chạy lại 18/18 PASS. [tests](../tests/hsk1-listening-l4-test.mjs), blob `32d4c980a144823794ba73f69e9da640cee7449a7e89e0946f2451a91eff7943`: thêm 19 Node tests (18 core +1 pinned loader/coverage) và CLI vào workflow. Container.exec ClientError, chưa chạy Node runner/filesystem/hash loader/CLI mới; CI mới pending. Optional --reference ghim source projection và kiểm lexical theo 2 batches, default NOT_RUN.

```sh
node --test tests/hsk1-listening-l4-test.mjs
node scripts/check-hsk1-listening-l4.mjs
node scripts/check-hsk1-listening-l4.mjs --reference /private/hsk3_all.json
```

## Gate và bước kế tiếp
Full sample ZIP blocker giữ theo quan sát milestone trước (mounted 213532672 bytes vs expected 395322335, invalid ZIP; không đo lại lượt này). Không thay source pin; cần bản đầy đủ private, verify bytes/hash, kiểm cấu trúc/audio thật và rights. 7 L4 gates + prior gates pending. Dev.20.19 candidate/runtime/catalog/schema/learner data/Blueprint/deps/main/production và ledger A/B/C/21 mismatch/5 blockers+176 flags giữ nguyên; migration BLOCKED; physical/audio/timing/owner/PR1 native pending; 0đ; không merge/deploy/import.
Tiếp theo exact CI L4 + aggregate; nếu xanh phản biện riêng L4 và toàn đề (semantic/sense/ambiguity/key pattern), chuẩn hóa evidence manifest/QA matrix và lập kế hoạch voice offline hợp lệ; không tự đặt số lần nghe/timing/score, chưa nghiệm thu audio/AT/physical/rights/full sample. Tiếp tục các ledger theo evidence, không phát hành.

### Phản biện và candidate revision sau CI
#302/#303 exact SHA completed/success, 4/4 jobs; xem [HSK1 aggregate draft review](HSK1_DRAFT_REVIEW.md). L4 đã phản biện text/alt, choice-order candidate L4-17/19 giữ nguyên draft blob và source keys. Không áp dụng runtime; tất cả gate pending.
