# HSK 3.0 — snapshot cấu trúc thi và đối chiếu nguồn tham khảo
2026-12-04 · DRAFT / NOT APPROVED · Chỉ công cụ biên tập, không phải runtime specification.

## 1. Phạm vi chứng cứ và phiên bản
Baseline `4c9cbc0ef742c22a2dacc8bfaba9a08d0d0fca19ed5be934c16cb191e92959a7`: [push #278](https://github.com/phavathag/phanvanthang/actions/runs/47346062945) / [PR #279](https://github.com/phavathag/phanvanthang/actions/runs/47346071175) test jobs completed/success (14 mock intake +8 HSK1 regression tests), browser đang chạy lúc kiểm; #276/#277 test/browser PASS.
- Đọc lại extracted text của 新版HSK考试大纲1219.pdf (PDF 406 trang; trang PDF 1–6: bìa, mục lục và đầu nhiệm vụ HSK1) và HSK3.0考试能力描述.pdf (trang PDF 1/1) trong Project. Bìa ghi phát hành 2025-11, thực hiện 2026-07. Đề cương tổ chức theo nhiệm vụ, chủ đề, từ vựng, chữ Hán, ngữ pháp; bản năng lực mô tả khả năng giao tiếp từng cấp. Không suy số câu/điểm từ các mô tả này. Files render không có page images, container ClientError; chưa kiểm lại visual/raw hash của PDF hoặc nội dung ZIP HSK3.0.zip trong lượt này.
- [Thông báo CTI khai thi](https://admin.chinesetest.cn/gonewcontent.do?id=51336724) và [bản tiếng Anh](https://old.chinesetest.cn/gonewcontent.do?flag=kdnew&id=51336883): ngày khai thi toàn cầu được công bố là 2026-12-13. Đây là ngày sự kiện triển khai; không thay ngày phiên bản in trên bìa. Tại ngày kiểm 2026-12-04, ngày khai thi còn ở tương lai.
- Bảng **Test Structure** trên website chính thức được đọc qua kết quả index truy xuất ngày 2026-12-04 (7 HSK pages +4 HSKK pages). Direct open không tải được; không coi đã tải raw HTML hay xác minh bản mẫu chính thức. Các tài liệu HSK đời cũ trả về trong tìm kiếm không dùng để điền snapshot. Đây là observation có ngày/URL, cần đối chiếu lại trước duyệt, không phải khẳng định format áp dụng cho mọi hình thức/đợt thi.
- Đọc lại toàn bộ dòng hiển thị 7 JSON đề tham khảo trong Project bằng Files, parse JSON ghép các range liên tiếp và đếm questions trong parts hoặc section. Tổng 21 đề/813 câu, 3 đề mỗi cấp có cùng số câu từng kỹ năng, duration và max theo nguồn. Số dòng lần đọc: HSK1 1672, HSK2 1928, HSK3 1976, HSK4 2018, HSK5 2011, HSK6 1967, HSK7–9 1554. Không tính lại raw hash (đã audit byte ở milestone trước), không upload nguồn/câu hỏi/đáp án.

## 2. Bảng cấu trúc quan sát trên website
Số câu là theo bảng main exam (HSK1–6 không gồm phần nói riêng); HSK7–9 là nhóm tích hợp. Thời lượng ghi đúng scope website, không tự cộng thời gian khai thông tin, chuẩn bị hoặc nghỉ giữa phiên. Điểm là tối đa website nêu cho main; không phải trọng số từng câu hay quy tắc quy đổi điểm.

| Cấp | Nghe | Đọc | Viết | Dịch | Nói tích hợp | Tổng main | Phút main | Điểm tối đa main | Nguồn |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 20 | 20 | — | — | — | 40 | 35 | 200 | [HSK1](https://www.chinesetest.cn/HSK/1) |
| 2 | 25 | 25 | 10 | — | — | 60 | 55 | 300 | [HSK2](https://www.chinesetest.cn/HSK/2) |
| 3 | 30 | 30 | 10 | — | — | 70 | 78 | 300 | [HSK3](https://www.chinesetest.cn/HSK/3) |
| 4 | 32 | 32 | 6 | — | — | 70 | 80 | 300 | [HSK4](https://www.chinesetest.cn/HSK/4?lang=en) |
| 5 | 35 | 35 | 2 | — | — | 72 | 105 | 300 | [HSK5](https://www.chinesetest.cn/HSK/5) |
| 6 | 40 | 40 | 2 | — | — | 82 | 120 | 300 | [HSK6](https://www.chinesetest.cn/HSK/6) |
| 7–9 | 40 | 40 | 2 | 4 | 5 | 91 | ~200 | Không ghim tổng | [HSK7–9](https://www.chinesetest.cn/HSK/7-9) |

Website HSK7–9 mô tả IRT và điểm từng kỹ năng 0–100; không cộng thành thang phân loại hay suy ngưỡng HSK7/8/9. Không sử dụng ngưỡng trong nguồn đề tham khảo. HSK1/2 không có phần nói trong main quan sát; không khẳng định không có hoạt động đánh giá nói trong mọi bối cảnh. Phần nói HSK3–6 được website trình bày riêng:

| Cấp | Số câu nói | Phút (gồm chuẩn bị) | Tối đa | Nguồn |
|---|---:|---:|---:|---|
| 3 | 15 | 15 | 100 | [HSKK/1](https://www.chinesetest.cn/HSKK/1) |
| 4 | 5 | 20 | 100 | [HSKK/2](https://www.chinesetest.cn/HSKK/2) |
| 5 | 5 | 23 | 100 | [HSKK/3](https://www.chinesetest.cn/HSKK/3?lang=en) |
| 6 | 5 | 23 | 100 | [HSKK/4](https://www.chinesetest.cn/HSKK/4) |

Không dùng thông số của HSKK cũ hoặc quy đổi phần nói thành điểm trong bài main. Thông báo [thử nghiệm đợt hai 20/09/2026](https://admin.chinesetest.cn/newhsk/gonewcontent.do?id=51236758) sử dụng scope thời lượng tổ chức khác (ví dụ HSK3 khoảng 83 phút phần viết); cần kiểm instructions và overhead trước triển khai timer. Không tự quyết định format giấy/máy hay thời lượng chính xác cho từng phần.

## 3. Đối chiếu 21 đề nguồn
Counts bên dưới tính trên từng đề (3 đề/cấp), không phải tổng cả cấp. Cột main tham khảo chỉ gồm các kỹ năng xuất hiện trong main website; phần nói tham khảo của 1–6 tách khỏi số main.

| Cấp | Nghe/đọc/viết/dịch/nói nguồn (— không có) | Tổng nguồn | Main nguồn | Main website | Lệch main (nguồn−website) | Nói riêng website / nguồn |
|---|---|---:|---:|---:|---:|---|
| 1 | 15/15/—/—/5 | 35 | 30 | 40 | -10 | Không nêu / 5 luyện tập |
| 2 | 15/15/5/—/5 | 40 | 35 | 60 | -25 | Không nêu / 5 luyện tập |
| 3 | 15/15/6/—/5 | 41 | 36 | 70 | -34 | 15 / 5 |
| 4 | 15/15/7/—/5 | 42 | 37 | 70 | -33 | 5 / 5 |
| 5 | 15/15/7/—/5 | 42 | 37 | 72 | -35 | 5 / 5 |
| 6 | 15/15/6/—/5 | 41 | 36 | 82 | -46 | 5 / 5 |
| 7–9 | 10/9/3/3/5 | 30 | 30 | 91 | -61 | Tích hợp, không cộng lại |

21/21 đề lệch số câu main. Ngay cả 4–6 có số câu nói khớp, không chứng minh khớp dạng bài, session, rubric hoặc kỹ năng. HSK7–9 lệch nghe -30, đọc -31, viết +1, dịch -1, nói 0; không dùng đề 30 câu để phân loại. Nguồn thời lượng 40/50/60/70/80/90/120 phút (gộp các kỹ năng) và max 100 mỗi đề; không so trực tiếp với thời gian main/điểm main 1–6, cũng không áp tỷ lệ 100→200/300. Với 7–9 chỉ so tổng nominal 120 vs khoảng 200 phút, chưa xác minh overhead. Không quy đổi bất cứ điểm nguồn thành điểm HSK.

## 4. Kiểm định máy và quyết định tích hợp
[Snapshot JSON](HSK3_EXAM_FORMAT_SNAPSHOT.json) là dữ liệu biên tập có ngày, nguồn, scope; blob `91944886f6e90781a3f3e4160fd86899385dcba14e83715b9fa7e8c27bf66774`. [Checker](../scripts/check-hsk3-exam-format.mjs) ghim Git blob SHA-256, kiểm exact schema, level order, website/nguồn, count/skill/score basis, main vs separate oral, IRT boundary, source date and approval boundary. Report chỉ xuất số đếm và scope; không tính điểm, không nhập hoặc sửa nội dung. Kể cả counts khớp vẫn COUNTS_MATCH_ONLY / NOT IMPORTED / NOT APPROVED. Không dùng profile này để hardcode runtime, không coi checksum là xác minh nguồn công khai. Nếu nguồn thay đổi phải tạo bản có ngày mới và review lại, không sửa pin chỉ để vượt checker.

17/17 core JS checks thực chạy trực tiếp với snapshot vừa dựng từ số liệu website/indexed + parsed reference và synthetic mutations, gồm 21/813/21 mismatch, totals, oral separation, grouped IRT, no approval, bad revisions/fields/counts; chưa chạy Node loader/CLI hoặc browser local. Thêm 17 Node tests và CLI vào CI. Không gọi kiểm thử mới PASS CI trước khi chạy.

```sh
node --test tests/hsk3-exam-format-test.mjs
node scripts/check-hsk3-exam-format.mjs
```

Trạng thái sampleVerified=false, scoreConversionAllowed=false, rights pending, migration BLOCKED. Giữ 5 ordering blockers +176 review flags ở [audit trước](MOCK_EXAM_INTAKE.md); không đóng các mục HSK1. Bước tiếp: mở đúng ZIP chính thức, kiểm cover/instructions/sections từng cấp và phiên bản điểm, kiểm audio và quyền; biên soạn đề độc lập, review từng lô. Không nhập lại nguồn tham khảo như đề chuẩn. Không thay candidate Dev.20.19, runtime/catalog/schema/learner data/deps/Blueprint/main/production, không merge/deploy/import; chi phí 0đ.

## Cập nhật 2026-12-04 — minh họa HSK1 và scope thời lượng
Đã xem ảnh PDF2–7 của bản minh họa HSK1 2025-12 (mirror), 20 nghe +20 đọc, 4×5 mỗi kỹ năng. Khoảng 40 phút gồm thông tin/phiếu đáp án, trong khi website main 35 phút (12 nghe +3 phiếu +20 đọc). Cover full sample mirror qua index cũng nêu 5 phút thông tin. Chưa xem cover full sample trực tiếp hoặc ZIP private, không đổi snapshot, không chốt timer hay score. [Lô gốc R2/R4](HSK1_READING_PILOT_01.md) 10 câu đọc +1 demo đã soạn và kiểm cấu trúc; NOT IMPORTED / NOT APPROVED. Không thay nguồn, 21/21 reference count mismatch, 5 blockers/176 flags giữ nguyên.
