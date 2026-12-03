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
- Kiểm cấu trúc complete-level 1–6, chưa hỗ trợ Foundation hoặc gộp 7–9. Chấp nhận total_vocabulary hoặc total_new_vocabulary; nếu có cả hai phải giống nhau. Scope phải khớp tập ID của level trong từ vựng tham khảo, không hardcode số từ chuẩn HSK. Coverage chỉ là hiện diện ID; Hanzi mismatch có finding blocking riêng; Pinyin/nghĩa/POS difference là review. Không tự chọn hay thay nội dung. Lặp ID được cảnh báo, có thể là ôn có chủ đích; số unique và missing/unexpected được báo riêng.
- Kiểm metadata/đếm, thứ tự/slug, duplicate IDs trong nhóm dialogue/grammar/exercise, kiểu boolean. Nhận diện cùng khuôn example từ 5 mục khi thay mục từ nguyên vẹn; không đánh giá ngữ pháp, không kiểm biến thể/đồng nghĩa. Target không liên tục có thể hợp lệ; cảnh báo không phải lỗi chắc chắn. Uniform listening true_false từ 5 đáp án giống nhau là review. Không tự kiểm tất cả loại đáp án hoặc nội dung audio, không chấm nói/viết.
- 16 MiB mỗi file, tối đa 20.000 rows mỗi nhóm, 200 lessons, 500 rows/lesson/group; unsupported input fail closed. Output hash thực tế, đếm, ordinal 1-based và mã finding, không có văn bản/ID nguồn/answer/template/path. Exit 0 không blocking (review vẫn cần), 1 blocking, 2 invalid/unsupported. Không phải importer hay chứng nhận official.
- 8 test methods synthetic, CI step tests/hsk-lesson-intake-test.py. Local ClientError; chưa chạy mới, chưa kiểm file HSK1/6 bằng script. Test fixture không chứa nội dung từ tài liệu riêng.

## 4. Gate trước khi biên soạn
1. Nghiệm thu runtime/device Dev.20.19 và review Foundation 05/06 vẫn ưu tiên.
2. Khi tooling CI xanh, chạy HSK1 trước, đối chiếu source evidence chính thức, review lô 10–20 mục trong phiên riêng và xác định rights.
3. HSK6 chỉ là định hướng, không chuyển ngay 36 bài sang catalog. Review mục từ, độ tự nhiên, liên kết chủ đề, Pinyin, mẫu đáp án, rubric, scope và giới hạn phiên học 5–10 từ mới theo Blueprint; thiết kế bài gốc theo Learning Engine, không thay ID/schema đã phát hành.
4. Không import/merge/deploy/migrate. Chi phí bổ sung 0đ.
