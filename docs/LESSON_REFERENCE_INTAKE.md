# Tiếp nhận giáo trình tham khảo — không nhập catalog
2026-12-03 · Rà soát sơ bộ do AI. NOT IMPORTED / NOT APPROVED. Không phải nguồn chính thức, thẩm định độc lập, hoặc chứng nhận chuyên gia.

## 1. Nguồn và phạm vi
Nguồn private trong Project HSK, không commit file/định nghĩa hàng loạt/ví dụ vào repo public:
- hsk3_all.json: metadata khai 10920 mục, có ID/Hanzi/Pinyin/level/POS/nghĩa; nguồn tự khai Flexi Classes. Không thay thế đề cương chính thức.
- hsk3_hsk1_complete_15_lessons.json: metadata v1.0.0 tự khai 15 bài, 300 từ, ID 1–300, 30 hội thoại, 39 điểm ngữ pháp, 75 bài tập (dòng hiển thị 2–17). Có dạng total_vocabulary. Đã đối chiếu toàn bộ text hiển thị (9094 dòng) với 300 mục cấp 1 của nguồn; xem mục 6. Chưa chạy Python trên bytes, chưa review ngữ nghĩa/official scope/rights.
- hsk3_hsk6_complete_36_lessons.json: metadata v1.0.0 tự khai 36 bài, 1800 từ mới, lũy kế 5400, ID 3601–5400, 36 hội thoại, 36 ngữ pháp, 108 bài tập (dòng 2–18). Có dạng total_new_vocabulary. Mỗi bài mục tiêu 50 từ. Chỉ đọc trích đoạn đầu Bài 1–3 và mẫu tìm kiếm Bài 7; chưa chạy parser trên bytes đầy đủ, chưa xác minh số đếm/độ bao phủ, chưa xác minh quyền sử dụng hoặc phạm vi chính thức. Không tuyên bố đã rà soát toàn bộ 36 bài.
- Nguồn chính thức vẫn là 新版HSK考试大纲1219.pdf, HSK3.0考试能力描述.pdf, HSK3.0.zip; từ điển CC-CEDICT theo license. Chưa kiểm các nguồn chính thức ở milestone này; không tự gắn nhãn cấp.

## 2. Vấn đề phát hiện trong mẫu HSK6
Dòng dưới đây là vị trí hiển thị JSON, không phải trang đề cương. Chỉ ghi ID/mục và phân tích, không sao chép nguyên văn tài liệu.

| Mục/ID | Dòng nguồn | Phát hiện và hướng xử lý |
|---|---:|---|
| Bài 1, title_pinyin; H6-L1-D1 lượt 1 | 22–26, 894–897 | Pinyin thiếu hai âm tiết tương ứng thành phần cuối tiêu đề Hán; cùng sai khác xuất hiện ở lượt mở đầu. Đồng bộ toàn văn, review âm tiết/tone trước dùng. |
| Bài 3, title_pinyin | 1964–1968 | Thiếu hai âm tiết tương ứng một danh từ trong tiêu đề. Review cả title/đoạn dùng lại tiêu đề. |
| Bài 1, word_id 4124, 4549, 4793, 5074, 3607 và các ví dụ kế tiếp | 38–120 | Ít nhất 5 ví dụ dùng cùng khuôn câu bình luận về bản thân mục từ, không minh họa cách dùng nghĩa từ trong ngữ cảnh thực tế. Cần câu gốc có ngữ cảnh/role/collocation, kiểm nghĩa/Pinyin từng câu. Không suy ra toàn bộ 1800 ví dụ đều như vậy. |
| Bài 1, H6-L1-D1 và real_world_reading | 888–916 | Chủ đề nhân sinh nhưng lượt trả lời/ngữ liệu chuyển sang quyết định mở rộng doanh nghiệp, thiếu liên kết lập luận. Soạn hội thoại/đọc theo chủ đề và năng lực, không chỉ lồng câu ngữ pháp vào khuôn. |
| H6-L1-E3 | 982–987 | Yêu cầu ít nhất 3 trong 5 từ gợi ý, nhưng mẫu chữ Hán không chứa bất kỳ từ nào trong 5 từ đó dưới dạng chuỗi nguyên vẹn. Review rubric và viết lại mẫu gốc đáp ứng yêu cầu; không coi sample là đáp án duy nhất. |
| H6-L1-E1 / H6-L2-E1 | 964–971, 1936–1943 | Hai mẫu nghe đều khóa true và tái sử dụng câu ngữ pháp ngay trong bài. Chưa đủ để kết luận cả bộ đồng nhất. Cần phân bố khóa và kiểm câu nghe ngoài mẫu ghi nhớ. |

Không sửa file nguồn hoặc dữ liệu học hiện hành. Các findings cần phản biện độc lập theo CONTENT_RULES, không coi tool hoặc sự đồng thuận AI là kiểm duyệt.

## 3. Công cụ offline
Sau khi CI đúng SHA tooling mới PASS, lấy exact checkout, đặt nguồn private ngoài repo, chạy:

```powershell
py -3 scripts/audit-hsk-lessons.py --lessons "C:\HSK-private\hsk3_hsk1_complete_15_lessons.json" --reference "C:\HSK-private\hsk3_all.json"
py -3 scripts/audit-hsk-lessons.py --lessons "C:\HSK-private\hsk3_hsk6_complete_36_lessons.json" --reference "C:\HSK-private\hsk3_all.json"
```

macOS/Linux dùng python3 và đường dẫn phù hợp. Không cần npm, backend, API hoặc upload. Không redirect báo cáo vào repo public.
- Kiểm cấu trúc complete-level 1–6 và 7–9 gộp theo schema quan sát; chưa hỗ trợ Foundation. Với 7–9, kiểm metadata modules (3 module theo thứ tự, khoảng bài liên tục, không trùng), count/words_per_lesson, sub_level của bài và từ, ID trùng xuyên module và số unique mỗi module. Partition là editorial của nguồn, không phải phân cấp chính thức. Báo cáo 7–9 thêm module_partition_scope và modules ordinal 1–3. Chấp nhận total_vocabulary hoặc total_new_vocabulary; nếu có cả hai phải giống nhau. Scope phải khớp tập ID của level trong từ vựng tham khảo, không hardcode số từ chuẩn HSK. Coverage chỉ là hiện diện ID; Hanzi mismatch có finding blocking riêng; Pinyin/nghĩa/POS difference là review. Không tự chọn hay thay nội dung. Lặp ID được cảnh báo, có thể là ôn có chủ đích; số unique và missing/unexpected được báo riêng.
- Kiểm metadata/đếm, thứ tự/slug, duplicate IDs trong nhóm dialogue/grammar/exercise, kiểu boolean. Nhận diện cùng khuôn example từ 5 mục khi thay mục từ nguyên vẹn; không đánh giá ngữ pháp, không kiểm biến thể/đồng nghĩa. Target không liên tục có thể hợp lệ; cảnh báo không phải lỗi chắc chắn. Uniform listening true_false từ 5 đáp án giống nhau là review. Không tự kiểm tất cả loại đáp án hoặc nội dung audio, không chấm nói/viết.
- 16 MiB mỗi file, tối đa 20.000 rows mỗi nhóm, 200 lessons, 500 rows/lesson/group; unsupported input fail closed. Output hash thực tế, đếm, ordinal 1-based và mã finding, không có văn bản/ID nguồn/answer/template/path. Exit 0 không blocking (review vẫn cần), 1 blocking, 2 invalid/unsupported. Không phải importer hay chứng nhận official.
- 11 test methods synthetic (3 mới), CI step tests/hsk-lesson-intake-test.py. Lesson-intake source `f8005251be4df2496be81c56e9718b5f27f0953f4e3eb6afa083cf6a6d8bdc8e`: [push #126](https://github.com/phavathag/phanvanthang/actions/runs/47115743288) / [PR #127](https://github.com/phavathag/phanvanthang/actions/runs/47115760887), test jobs 144286131813/144286191665 completed/success, log Ran 8 tests / OK mỗi job. Cả push #126 và PR #127 completed/success, 4/4 jobs (144286131813/144286130915/144286191665/144286192287). Chưa chạy private JSON. Local ClientError; 3 test mới chưa chạy, chưa kiểm file HSK1/6/7–9 bằng script. Test fixture không chứa nội dung từ tài liệu riêng.

## 4. Gate trước khi biên soạn
1. Nghiệm thu runtime/device Dev.20.19 và review Foundation 05/06 vẫn ưu tiên.
2. Khi tooling CI xanh, chạy HSK1 trước, đối chiếu source evidence chính thức, review lô 10–20 mục trong phiên riêng và xác định rights.
3. HSK6 chỉ là định hướng, không chuyển ngay 36 bài sang catalog. Review mục từ, độ tự nhiên, liên kết chủ đề, Pinyin, mẫu đáp án, rubric, scope và giới hạn phiên học 5–10 từ mới theo Blueprint; thiết kế bài gốc theo Learning Engine, không thay ID/schema đã phát hành.
4. Không import/merge/deploy/migrate. Chi phí bổ sung 0đ.

## 5. Giáo trình gộp HSK 7–9 — chỉ tham khảo, chưa nhập (2026-12-03)
Nguồn private hsk3_hsk7_9_complete_60_lessons.json v1.0.0. Metadata (dòng 2–36) tự khai 60 bài/92 từ mỗi bài/5520 từ mới, lũy kế 10920, ID 5401–10920, 60 hội thoại, 60 ngữ pháp, 180 bài tập. Ba module do người biên soạn chia 1–20/21–40/41–60, mỗi module 1840 từ; dữ liệu vocabulary vẫn level "7-9". Không coi module/sub_level là phân loại cấp chính thức. Chỉ đọc metadata, đoạn đầu và cuối bài 1, tiêu đề bài 2; chưa kiểm toàn bộ 106283 dòng hay bytes, độ phủ, quyền sử dụng, đề cương chính thức.

| Mục | Dòng hiển thị | Finding sơ bộ |
|---|---:|---|
| Bài 1 title_pinyin; Bài 2 title_pinyin | 40–45, 1808–1813 | Thiếu âm tiết cuối so với title_zh, cần đối chiếu toàn câu. |
| Bài 1 word_id 5629/6814/7345/9253/9823 | 57–145 | Ít nhất năm ví dụ cùng khuôn nói về từ, không minh họa cách dùng tự nhiên; review lô nhỏ, ví dụ gốc. |
| H79-L1-D1 / real_world_reading / H79-L1-G1 | 1706–1748 | Lượt đáp và ngữ liệu dùng cùng câu mẫu chung, không làm rõ biện pháp cụ thể trong chủ đề học thuật; attribution báo cáo chưa có chứng cứ. Review liên kết, viết ngữ liệu gốc, không tuyên bố nguồn thực tế. |
| H79-L1-E1/E2 | 1783–1800 | Hai bài dùng lại câu mẫu ngữ pháp, cần kiểm khả năng ghi nhớ chủ động thay vì nhắc lại. E2 dịch là câu mở, không chấm bằng so khớp mẫu. |
| H79-L1-E3 | 1801–1806 | Yêu cầu ít nhất 4 trong 6 từ gợi ý nhưng mẫu chữ Hán không có từ nào nguyên vẹn trong nhóm. Review rubric, độ dài và viết mẫu gốc đáp ứng mục tiêu. |

Lệnh sau khi CI mới xanh, từ exact checkout, nguồn ngoài repo:

```powershell
py -3 scripts/audit-hsk-lessons.py --lessons "C:\HSK-private\hsk3_hsk7_9_complete_60_lessons.json" --reference "C:\HSK-private\hsk3_all.json"
```

Không thay dữ liệu học, không nhập/publish; không dùng 92 từ cho một buổi học mặc định. Foundation và HSK1 vẫn ưu tiên. Gate review/rights/official evidence không đổi.

### Evidence grouped-lesson/fractional-mock
Grouped lesson / fractional mock source `37baa92f5677572feb754de46a139da15d05647da1fb78f880309b957b796d89`: [push #128](https://github.com/phavathag/phanvanthang/actions/runs/47116902038) / [PR #129](https://github.com/phavathag/phanvanthang/actions/runs/47116914421), test jobs 144290198396/144290238537 completed/success; log xác nhận mock 9/9 và lesson 11/11 mỗi job. Cả push #128 và PR #129 completed/success, 4/4 jobs (144290198396/144290198150/144290238537/144290237885). Private lesson JSON vẫn chưa chạy script; không coi synthetic tests là thẩm định giáo trình.

## 6. HSK1 — đối chiếu toàn bộ text hiển thị và kiểm chất lượng bài tập (2026-12-03)

Nguồn private hsk3_hsk1_complete_15_lessons.json v1.0.0. Đọc đủ dòng 1–9094 (16 ranges liên tục), JSON parse text hiển thị; đọc hsk3_all.json dòng 1–306, gồm metadata và 303 mục đầu; chọn đúng 300 ID level "1". Đây là kiểm bằng JS riêng trên nội dung hiển thị, không phải chạy scripts/audit-hsk-lessons.py trên bytes, không có digest bytes mới, không xác minh lại toàn bộ 10920 mục. Không dùng kết quả để gắn nhãn official hoặc nhập/publish.

| Hạng mục | Kết quả |
|---|---|
| Bài / từ / hội thoại / grammar / exercises | 15 / 300 / 30 / 39 / 75 |
| Unique IDs / thiếu / trùng / ngoài cấp | 300 / 0 / 0 / 0 |
| Khác Hanzi, Pinyin, nghĩa VI, POS, level | 0 mỗi trường (Pinyin NFC, whitespace, apostrophe; Hanzi/meaning NFC/trim; POS sort) |
| Duplicate content ID trong từng nhóm | 0 |
| Example không chứa target nguyên vẹn | 0 (không chứng minh tự nhiên hay đúng nghĩa) |
| Từ/bài | 21,24,32,28,24,14,23,17,12,15,14,13,22,25,16; trung bình 20, min 12 max 32 |
| Listening / reading / speaking exercises | 15 / 45 / 15 |
| MCQ / true_false / fill_in / roleplay | 38 / 7 / 15 / 15 |
| MCQ key không thuộc options / option text trùng | 0 / 0 (NFC/trim) |
| Roleplay sample zh + pinyin / fixed answer | 15/15 / 0 |

### Findings và hướng xử lý
- Listening true_false: 7/7 cùng một khóa; ID L1-E1/L3-E1/L5-E1/L7-E1/L9-E1/L11-E1/L15-E1. MCQ 38 chỉ dùng hai vị trí; listening 8 câu, reading 30 câu, cả hai nhóm có vị trí được cung cấp ít nhất 5 lần nhưng không bao giờ dùng làm khóa. Review distractors và cân bằng khóa khi soạn câu gốc; không tự đảo khóa hoặc công bố đáp án nguồn. Không suy luận chất lượng câu từ phân bố đơn thuần.
- 15 fill_in dùng convention word bank và underscore; kiểm token/arity/membership, vẫn review tính duy nhất theo ngữ cảnh và biến thể đúng. 15 roleplay (L1-E5…L15-E5) là bài mở, sample chỉ hướng dẫn, không làm khóa chấm; cần rubric năng lực và self-review, không ghi điểm nói giả.
- Tất cả 15 bài tham khảo có trên 10 từ mới, nên chia thành các phiên 5–10 từ theo Blueprint, giữ ID và ưu tiên due-first. Đây là kế hoạch biên soạn, không tạo curriculum mới hoặc import bài nguồn.
- Cần review riêng Foundation 05/06 trước, sau đó HSK1 theo lô 10–20 mục, đối chiếu syllabus/CC-CEDICT thực tế, quyền sử dụng, Pinyin từ điển vs biến điệu, nghĩa, câu tự nhiên, distractors và ngữ pháp. Trùng trường nguồn không phải chứng nhận correctness. NOT IMPORTED / NOT APPROVED.

### Tooling HSK1 exercise intake
Mở rộng audit-hsk-lessons.py với scope riêng level 1, không thay checks cấp khác. MCQ options 2–6 nhãn A–F không rỗng, duplicate option NFC/trim, key tồn tại; per-skill chỉ đếm MCQ có key hợp lệ, cảnh báo >=5 khóa đồng nhất hoặc vị trí được đưa ra >=5 lần nhưng chưa dùng. Chỉ in số vị trí chưa dùng, không in nhãn. fill_in: luôn manual-review; chỉ parse convention tiếng Việt đã quan sát, slash-separated word bank/answer và underscore blanks; malformed key/count/ngoài bank blocking; convention khác review, không đoán. roleplay: manual-review, skill speaking, sample fields không rỗng, không fixed answer. Type chưa hỗ trợ review; skill lạ với non-boolean blocking. Bool shared check giữ nguyên. Không kiểm tự nhiên, Pinyin, audio, tính duy nhất, rubric hay chấm điểm. Report fixed codes, ordinals, counts; không source text/key. 5 synthetic tests mới (16 lesson tests, 14 mock tests), giữ bước CI hiện hành. Local container thử lại ClientError, chưa chạy Python trên private bytes hoặc test mới. Sau exact SHA CI xanh, chạy lệnh mục 3 với private source ngoài repo; báo evidence thật, không upload báo cáo riêng. Không nhập nội dung, không sửa runtime/Blueprint.

Grouped mock source `b871f1cafb774d6aeb21a7d5f5476f4b1a72e023016bc9ccc8682bd0789d3604`: [push #130](https://github.com/phavathag/phanvanthang/actions/runs/47118020142) / [PR #131](https://github.com/phavathag/phanvanthang/actions/runs/47118028706), test jobs 144294203423/144294231276 completed/success; log mock 14/14 và lesson 11/11 mỗi job. Cả push #130 và PR #131 completed/success, 4/4 jobs (144294203423/144294203058/144294231276/144294229541).

### Evidence HSK1 exercise tooling và lô draft 01
HSK1 exercise tooling source `37bb86d4a425a2ed4d9890488ffda44acb62b149f2513820a145ae9bc1559f5d`: [push #132](https://github.com/phavathag/phanvanthang/actions/runs/47119277314) / [PR #133](https://github.com/phavathag/phanvanthang/actions/runs/47119295586) completed/success, 4/4 jobs (test 144298612494/144298675809, browser 144298613903/144298676378); log xác nhận mock 14/14 + lesson 16/16 mỗi test job. Private Python audit vẫn NOT RUN. [HSK1_DRAFT_BATCH_01](HSK1_DRAFT_BATCH_01.md) gồm hai phiên sáu mục gốc, ngoài catalog, không sao chép bài nguồn; 12 mục không trùng 36 Foundation. Pinyin 学生 giữa hai nguồn chưa thống nhất, chưa nhập. [HSK_REFERENCE_AUDIT](HSK_REFERENCE_AUDIT.md) ghi review cùng phiên Foundation 05/06. Không thay thế phản biện độc lập, official scope/rights hoặc nghiệm thu thiết bị.

### Evidence exact syllabus cho lô draft 01
新版HSK考试大纲1219.pdf — HSK 考试大纲, 中外语言交流合作中心, 2025-11 发布 / 2026-07 实施 (406 trang PDF; trang in + 3 = số trang PDF), đọc 2026-12-03. [HSK1_DRAFT_BATCH_01](HSK1_DRAFT_BATCH_01.md) §5: 12 mục có entry/page và Pinyin official, học sinh 学生 dùng xuéshēng theo mục 248 trang in 83, giữ note CC-CEDICT. [HSK_REFERENCE_AUDIT](HSK_REFERENCE_AUDIT.md) bổ sung 12 mục Foundation 05/06 và phân biệt số mục official/ID private. Không kết luận đã kiểm hết 300 mục theo official. Chưa nhập, chưa phản biện độc lập, rights/audio/device chưa xác minh. Checkpoint draft source `34a942f2776ae520540be67370c0b8a3dcbc76fc0be4b56d1ae3889b0683f2f2`: [push #134](https://github.com/phavathag/phanvanthang/actions/runs/47120666497) / [PR #135](https://github.com/phavathag/phanvanthang/actions/runs/47120680836), Cả push #134 và PR #135 completed/success, 4/4 jobs (test 144303494659/144303542406, browser 144303495067/144303543441).

### Gate hồ sơ review batch 01 (2026-12-03)
[HSK1_REVIEW_GATE](HSK1_REVIEW_GATE.md) và ledger 26 records + 4 gates pending, revision-bound; tool read-only, kiểm exact bytes và catalog isolation, không nhập/duyệt. Syllabus evidence source `ba6d402c3670cc48dc72c85a6d66713d44eeb6d802b80f0eb51f924a64f1862a`: [push #136](https://github.com/phavathag/phanvanthang/actions/runs/47122442664) / [PR #137](https://github.com/phavathag/phanvanthang/actions/runs/47122461045) completed/success, 4/4 jobs (test 144309734235/144309799365, browser 144309734953/144309800019). 10 test methods mới, CI pending, container ClientError; private Python audit vẫn NOT RUN. Draft/catalog không đổi. Phản biện riêng và quyền/audio/device vẫn cần chứng cứ thật.

## Dev.20.19 — kiểm từ bắt buộc trong bài viết mẫu nâng cao (2026-12-04; intake-only)
Checker chronology source `da5c841255e7cbb2c592b92e1747b38dfdde102d83311e625c4ae58d2edf7ce6`: push #144 (47136438663) và PR #145 (47136454365) completed/success, 4/4 jobs, 8/8 artifact readbacks; 10/10 device QA và 16/16 lesson intake mỗi test job. Phiên trước đối chiếu text hiển thị nguồn riêng HSK6 Bài 1/2 (dòng 982–987, 1953–1959), HSK7–9 Bài 1/2 (1801–1806, 3575–3581): 0/3, 0/3, 0/4, 0/4 chuỗi bắt buộc. Thêm check_advanced_writing vào audit-hsk-lessons.py cho summary_or_essay cấp 6 và academic_commentary cấp 7–9, nhận dạng quy ước prompt đã quan sát; bank distinct tối đa 30, minimum hợp lệ, đếm mỗi chuỗi nguyên vẹn tối đa một lần. Shortfall/unsupported/manual review là review; thiếu prompt/sample hoặc sai skill là blocking. Không tách từ, đánh giá ngữ nghĩa/biến thể, chấm viết hoặc xác nhận format chính thức. Report mã, ordinal và count, không chứa private text. Hai regression synthetic mới, tổng 18, chưa chạy; chờ CI đúng HEAD. Local audit bytes chưa thực hiện (ClientError ở phiên trước). Không đổi runtime/candidate, catalog/draft/ledger, Blueprint, schema/IDs, learner data, FSRS, storage, dependencies, main/production; không merge/deploy/migrate; 0đ. Tiếp theo kiểm CI, owner desktop QA, audit private bytes khi môi trường khả dụng và review độc lập trước import.

## Dev.20.19 — chặn skill không hợp lệ trong câu đúng/sai HSK1 (2026-12-04; intake-only)
Sửa audit-hsk-lessons.py: kiểm skill thuộc tập hỗ trợ trước nhánh true_false; trước đây true_false return sớm nên skill lạ có thể lọt kiểm tra. Vẫn kiểm boolean key nghiêm ngặt ở shared path, không thay grading/runtime. Regression synthetic mới xác nhận skill lạ blocking, không rò text private, skill listening hợp lệ và key số 1 bị từ chối. Tổng 19 test methods, chưa chạy CI commit mới. Baseline `0e017a03cf947a4095900d6b0c7f4c324f89e20e1944f648aba9cc756b45427d` test logs 144715482250/144715422674 xác nhận 18/18 lesson tests ở push #147 (47236091213) và PR #146 (47236073556); browser chưa được xác nhận ở lần kiểm trước. Không nhập giáo trình, không thay catalog/IDs/schema/FSRS/runtime/candidate/Blueprint/main/production; không merge/deploy/migrate, 0đ. Kiểm exact HEAD CI tiếp theo; physical QA, external verify-pair, audit private bytes và review độc lập vẫn pending.

## Dev.20.19 — cảnh báo thiếu độ phủ Pinyin (2026-12-04; intake-only)
Thêm heuristic bảo thủ vào audit-hsk-lessons.py cho tiêu đề và câu ví dụ: với chữ Hán thuần BMP, bỏ dấu câu/khoảng trắng và không tính 儿 vào cận dưới để tránh báo nhầm erhua; Pinyin chữ Latin bỏ dấu tổ hợp, đếm nguyên âm làm cận trên số âm tiết thông thường. Chỉ cảnh báo review khi cận trên thấp hơn cận dưới; bỏ qua chuỗi hỗn hợp, token không nguyên âm và format ngoài phạm vi. Không phải bộ tách âm tiết, không xác minh thanh điệu/đa âm/ngữ nghĩa; có thể bỏ sót thiếu âm, âm tiết phụ âm nối liền và trường hợp hiếm cần review người. Không sửa nguồn; report chỉ ordinal/field/count, không in text private. Thêm 1 regression synthetic, tổng 20 methods, chưa chạy. Baseline 29900d0707eaab859e369d581e713b7723c8f0802a6bcc0642e0eec91445b328 push #148 (47236844399), PR #149 (47236853929) in_progress tại lần kiểm; chưa xác nhận 19/19. Không đổi catalog/runtime/candidate/Blueprint/IDs/schema/learner data/FSRS/dependencies/main/production; không merge/deploy/migrate; 0đ. Tiếp theo kiểm CI đúng SHA và audit bytes private khi môi trường khả dụng; physical/audio và independent review vẫn pending.

## Dev.20.19 — mở rộng kiểm độ phủ Pinyin cho hội thoại và bài nghe (2026-12-04; intake-only)
Đối chiếu cấu trúc text hiển thị nguồn riêng HSK1 (dòng 397–417, 596–601), HSK2 (270–285), HSK6 (888–917, 964–973), HSK7–9 (1706–1735, 1783–1792): dialogues[].lines[].hanzi/pinyin và listening audio_script_zh/audio_script_pinyin. Mở rộng heuristic bảo thủ hiện có cho các cặp này; lines hiện diện phải là list không rỗng tối đa 500, từng line phải là object và đủ hai chuỗi không rỗng tối đa 10000 ký tự; listening có một trong hai trường script phải đủ cặp. Sai shape là blocking; nghi thiếu độ phủ là review. Report chỉ mã, ordinal, field và count, không in text private. Nếu cả nhóm lines hoặc cả hai trường script vắng thì không kiểm cấu trúc thay thế; không xác nhận toàn bộ schema, Pinyin, thanh điệu, audio thật hoặc năng lực nghe/nói. Hai regression synthetic mới kiểm shortfall, ordinal, privacy, shape, optional formats; tổng 22 methods, chưa chạy. Baseline `ea68a0bcff56915e231d8fe767075e4e4a8347f76ac0f6464cf0e265aec31935`: push #150 (47237603707), PR #151 (47237604034) in_progress khi kiểm, chưa xác nhận 20/20. Không đổi catalog/runtime/candidate/Blueprint/IDs/schema learner/FSRS/dependencies/main/production; không merge/deploy/migrate; 0đ. Kiểm CI đúng SHA tiếp theo; audit private bytes, external verify-pair, physical/audio và independent review vẫn pending.

## Dev.20.19 — kiểm ví dụ ngữ pháp (2026-12-04; intake-only)
Đọc lại cấu trúc grammar_points[].examples từ nguồn riêng HSK1 (474–494), HSK2 (335–355), HSK6 (919–939), HSK7–9 (1739–1759). Thêm check_grammar_examples: nếu examples hiện diện, list không rỗng tối đa 500, từng object có Hanzi/Pinyin/meaning_vi hợp lệ; shape sai blocking. Dùng heuristic độ phủ Pinyin hiện hữu; câu Hán trùng chính xác sau NFC/trim trong cùng điểm ngữ pháp cảnh báo review; không coi lặp giữa các điểm là lỗi. Report chỉ mã, ordinal, field, count, không in nội dung nguồn. Không xác nhận đúng ngữ pháp/dịch/âm tiết/thanh điệu, không kiểm format thay thế khi examples vắng. Hai regression synthetic mới (shortfall, trùng trong cùng mục, không đánh dấu lặp xuyên mục, privacy, shape, optional format), tổng 24 methods, chưa chạy. Baseline `6e35f8107a5ee943c1c87d4f04b527465cd7c80883e789dcc368ae6a9a95d239` chưa thấy workflow đúng SHA khi kiểm; không tuyên bố 22/22. Không đổi runtime/candidate/catalog/Blueprint/IDs/schema learner/FSRS/dependencies/main/production; không merge/deploy/migrate; 0đ. Kiểm CI đúng HEAD và baseline tiếp theo; physical/audio/external verify-pair, audit private bytes và independent review còn pending.

## Dev.20.19 — kiểm bài đọc và câu trả lời mở (2026-12-04; intake-only)
Đối chiếu cấu trúc real_world_reading trong text nguồn riêng HSK1 (459–479), HSK2 (320–340), HSK6 (908–924), HSK7–9 (1728–1744). Thêm check_reading_passage: khi trường hiện diện, kiểm object/type/title/content_zh và questions list không rỗng tối đa 500, question/answer chuỗi không rỗng tối đa 10000 ký tự; shape sai blocking. Câu hỏi lặp sau NFC/trim và câu trả lời khác trong cùng bài đọc là review, không coi nhiều câu trả lời hợp lệ là lỗi chắc chắn. Không ép câu trả lời mở khớp chuỗi mẫu, không xác nhận nghĩa, độ khó hoặc nguồn gốc ngữ liệu. Report chỉ mã, ordinal, field; không in private text. Khi trường vắng không kiểm format thay thế. Hai regression synthetic mới kiểm shape, trùng, open answer, privacy, optional format; tổng 26 methods, chưa chạy. Baseline `3dafdf72f8f267b87da085acbe5d93ed01e8efc0c51e4ecd402175901e60ebf0` chưa thấy workflow đúng SHA tại lần kiểm; không tuyên bố 24/24. Không đổi runtime/candidate/catalog/Blueprint/IDs/schema learner/FSRS/dependencies/main/production; không merge/deploy/migrate; 0đ. Kiểm CI exact HEAD và các baseline chưa xác minh; physical/audio/external verify-pair, audit private bytes và independent review vẫn pending.
