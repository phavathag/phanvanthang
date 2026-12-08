# HSK1 — bài luyện ngữ pháp có hướng dẫn, lô 01

2026-12-07 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## Phạm vi và cách sử dụng

[JSON bản nháp](HSK1_GUIDED_GRAMMAR_01.json) gồm 10 câu điền từ, mỗi câu có ba lựa chọn, mục đích diễn đạt bằng tiếng Việt, đáp án đề xuất (vị trí từ 1), câu hoàn chỉnh, Pinyin, nghĩa và giải thích. Đây là hoạt động củng cố sau khi học, không phải đề thi HSK chính thức. Hướng dẫn tiếng Việt giới hạn nghĩa cần diễn đạt; một số lựa chọn khác có thể chấp nhận được trong ngữ cảnh khác, ví dụ 吧 so với 吗. Không dùng khóa đề xuất để chấm điểm hoặc kết luận tất cả phương án khác sai trong mọi ngữ cảnh.

| ID bản nháp | Trọng tâm | Trang PDF vật lý |
|---|---|---:|
| G01 | Câu dùng 是, biểu thị thân phận | 387 |
| G02 | Câu dùng 有, sở hữu | 387 |
| G03 | Trợ từ hỏi 吗 | 386 |
| G04 | Đại từ nghi vấn 什么 | 386 |
| G05 | Phó từ phạm vi 都 | 386 |
| G06 | Giới từ 在 dẫn địa điểm | 386 |
| G07 | Phó từ 正在 | 386 |
| G08 | Trợ từ kết cấu 的 | 386 |
| G09 | Lượng từ 本 | 386 |
| G10 | Phó từ phủ định 不 | 386 |

ID G01–G10 là ID cục bộ bản nháp, không phải ID người học hay ID câu chính thức. Các số trong stemIds/optionIds chỉ tham chiếu hàng từ vựng trong PDF đã ghim. Không thay thế 16 câu nguồn bị cách ly hoặc 6 bản sửa trước đó.

**Lưu ý biên tập 2026-12-07:** đối chiếu GB/T 16159-2012 phát hiện câu G08 trùng ví dụ minh họa của tiêu chuẩn; không suy diễn sao chép nhưng không khẳng định độc nhất. Xem [ghi chú chính tả và đề xuất sửa chưa áp dụng](HSK1_GUIDED_GRAMMAR_01_DICTIONARY_EVIDENCE.md#8-chính-tả-pinyin-theo-gbt-16159-2012--2026-12-07). Bản JSON và gói phản biện đã ghim giữ nguyên.

## Nguồn và kết quả đối chiếu

- PDF Project 新版HSK考试大纲1219.pdf, SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad, 406 trang; trực quan trang vật lý 386–387 (trang in 383–384), 36 dải hàng từ vựng trên trang vật lý 80–87. Đếm trang từ 1.
- CC-CEDICT Project, SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c. Dòng từ điển đếm từ 1, gồm header. Chọn một mục đọc phù hợp để đối chiếu, không sao chép định nghĩa.
- Đối chiếu thêm từ điển Trung–Trung MOE Taiwan (truy cập 2026-12-07): [都](https://dict.concised.moe.edu.tw/dictView.jsp?ID=7780), [正在](https://dict.concised.moe.edu.tw/dictView.jsp?ID=30396), [本](https://dict.revised.moe.edu.tw/dictView.jsp?ID=269). Đây là nguồn hỗ trợ nghĩa và chức năng, không xác định cấp HSK. Không sao chép ví dụ của nguồn.

| Chỉ số | Kết quả |
|---|---:|
| Câu mới / phương án | 10 / 30 |
| Lượt token trong thân câu và tất cả phương án | 61 |
| Từ bề mặt khác nhau | 36 |
| Mục có cấp cơ bản 1 | 36 |
| Ứng viên cách đọc CC-CEDICT trùng ít nhất một cách đọc đề cương | 35 |
| Khác biệt cách đọc | 1 |
| Phân bố vị trí đáp án đề xuất 1/2/3 | 3/4/3 |

Phân đoạn thủ công; kiểm tra ghép chữ Hán và Pinyin bỏ dấu phân cách của câu hoàn chỉnh theo cách ghi từ vựng PDF. 学生 mục 248, PDF86 ghi xuéshēng; dòng CC-CEDICT 31837 ghi xuésheng. Giữ nguyên cách ghi PDF cho G01/G05, không kết luận cách nào sai tuyệt đối. G10 ghi bù, lưu ý biến điệu bú trước qù. Pinyin không phải phiên âm âm thanh; chưa kiểm tra toàn bộ hiện thực phát âm, tách từ theo chính tả, ngữ điệu, giọng tổng hợp hay bộ gõ. 对 có cấp cơ bản 1 nhưng một số chức năng khác ở cấp 4; không suy rộng cấp từ bề mặt sang mọi nghĩa. Kết quả này không thay thế thẩm định từng chức năng/ngữ cảnh và chưa xác minh đủ cấu trúc đề thi, độ bao phủ toàn cấp, khả năng phân loại hay chất lượng nhiễu.

## Kiểm thử và bàn giao

Chạy `python3 -I -B -S tests/hsk1-guided-grammar01-test.py` từ checkout tin cậy. Đã chạy cục bộ 6/6 unittest PASS, gồm kiểm tra pin, ID, trường trạng thái không phê duyệt, đáp án và liên kết lựa chọn, tái tạo thân câu, locator và khác biệt đọc; 17 đột biến dữ liệu bị từ chối. Không có thao tác nhập/chấm/phê duyệt. CI chỉ đọc bản nháp công khai, không truy cập nguồn Project. Bản nháp 8494 bytes, SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd; Git SHA-256 blob 77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919. Bộ test 5296 bytes, Git blob 1826e0a34d48e0a3fc078abd821257a569d781e64f70d956d3f894045b073114. Blob khớp bản thực sự kiểm tra.

Đề nghị phản biện riêng từng lựa chọn theo mục tiêu diễn đạt, ngữ pháp, tự nhiên, Pinyin và nghĩa tiếng Việt trước khi đề xuất chỉnh sửa. Nếu chuẩn bị gói mù, không gửi đáp án, giải thích, locator, nhận xét hay dữ liệu dự thảo trước cho người phản biện; ghi nhận thật nguồn truy cập và prior exposure. Chưa nhận phản hồi độc lập, chưa xác nhận quyền sử dụng nguồn hoặc phê duyệt phát hành. Không commit nguồn PDF/từ điển, ảnh dải hàng hoặc các tài liệu khóa học tham chiếu. Không thay đổi catalog hay runtime; không chạy toàn bộ app/browser/PWA cục bộ trong đợt nội dung này.

HSK1 guided grammar batch 01 — authored 10 new meaning-guided formative cloze items with 30 choices, Vietnamese instructions/translations/explanations, lexical-tone Pinyin, candidate keys and manual token-ID locators. Not an official exam or scored content. Exact mounted syllabus SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad and CC-CEDICT SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c verified. Visually inspected grammar PDF physical pages 386–387 and 36 selected vocabulary rows on pages 80–87. All 36 have base level 1 (one multi-level entry); 61 stem/option token occurrences, 35/36 selected CEDICT reading candidates match a syllabus reading, one difference 学生 (xuéshēng vs xuésheng), retained and flagged; not proof of sense-level or linguistic accuracy. Selected target uses 都, 正在 and 本 cross-checked with Taiwan MOE Chinese-Chinese dictionaries; no copied definitions or example sentences. Candidate key position counts 3/4/3, not an ambiguity test. Actual local Python six structural unittest methods PASS including 17 negative mutations, draft raw 8494 bytes SHA-256 df7af821135d51d50217a2e868cbd84ccd537a6f86fda1c5b2ce8f6fb4c24acd, exact Git blob 77613ac5465ab0b97c13577f03cafdf09383e4aa10a43acf42aa47ace200e919 and test 5296 bytes 1826e0a34d48e0a3fc078abd821257a569d781e64f70d956d3f894045b073114 verified. Added only structure test to CI; no private sources, rendered pages or raw dictionary definitions committed. See [batch report](HSK1_GUIDED_GRAMMAR_01.md). Exact parent c06d5717332ac4dcf87577b1e89d1c0619fa1b11f760a169b59d3de094a72e43 [#748](https://github.com/phavathag/phanvanthang/actions/runs/47786281581)/[#749](https://github.com/phavathag/phanvanthang/actions/runs/47786295402): test jobs 146517192259/146517236866 completed/success, actual logs each 294/294 core and 19/19 FSRS, zero Vitest audit vulnerabilities; #748 browser completed/success with PWA readback, #749 accessibility/learning steps success, PWA readback pending at observation. Prior Dev.20.90 #746/#747 all 4/4 jobs success. New exact CI pending, no cross-SHA PASS. Runtime Dev.20.91, MASTER BLUEPRINT, owner-pinned Dev.20.19 device candidate, other private drafts, catalog/learner IDs, FSRS, schema, dependencies, main and production unchanged; no approval/import/migrate/merge/deploy, 0 VND additional. Next verify exact CI and have a separate reviewer assess each option, intended meaning, grammar, naturalness, Pinyin and spoken realization; verify rights and retain physical device/audio/IME/native accessibility gates. [Prior exact HANDOFF](https://github.com/phavathag/phanvanthang/blob/c06d5717332ac4dcf87577b1e89d1c0619fa1b11f760a169b59d3de094a72e43/docs/HANDOFF.md).

## Bổ sung đối chiếu từ điển — 2026-12-07

Xem [ghi chú tác giả về bảy chức năng bổ sung](HSK1_GUIDED_GRAMMAR_01_DICTIONARY_EVIDENCE.md). Kiểm 36/36 locator CC-CEDICT trên đúng file Project và nguồn MOE hỗ trợ; không thay bản nháp, chưa có phản biện độc lập, không chuyển ghi chú sang phiên phản biện trước khi lưu phản hồi.
