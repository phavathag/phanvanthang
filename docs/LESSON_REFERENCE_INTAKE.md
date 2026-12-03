# Tiếp nhận giáo trình tham khảo — không nhập catalog
2026-12-03 · Rà soát sơ bộ do AI. NOT IMPORTED / NOT APPROVED. Không phải nguồn chính thức, thẩm định độc lập, hoặc chứng nhận chuyên gia.

## 1. Nguồn và phạm vi
Nguồn private trong Project HSK, không commit file/định nghĩa hàng loạt/ví dụ vào repo public:
- hsk3_all.json: metadata khai 10920 mục, có ID/Hanzi/Pinyin/level/POS/nghĩa; nguồn tự khai Flexi Classes. Không thay thế đề cương chính thức.
- hsk3_hsk1_complete_15_lessons.json: metadata v1.0.0 tự khai 15 bài, 300 từ, ID 1–300, 30 hội thoại, 39 điểm ngữ pháp, 75 bài tập (dòng hiển thị 2–17). Có dạng total_vocabulary. Mới đọc metadata/đoạn bài 1 và 7, chưa đối chiếu toàn bộ file.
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
