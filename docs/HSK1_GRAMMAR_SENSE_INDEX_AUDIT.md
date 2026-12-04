# HSK1 — audit chỉ số nghĩa và chức năng ngữ pháp
2026-12-04 · AI AUDIT / NOT IMPORTED / NOT APPROVED.

## Căn cứ và biên giới
Baseline 64cdc710c5f0183cddaf52268918956d01dabb3d7ca5281e39451e6744dec7d9; push #244/PR #245 cả hai test jobs (25 classifier tests + CLI) success, browser còn chạy tại lần kiểm. Render và đọc trực tiếp PDF386–389/trang in383–386 (130dpi), raw PDF SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad khớp; grammar private G26/G36/G38/G39/G61 SHA-256 909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5 khớp. Đọc trang bìa/mục lục, text phần ngữ pháp PDF386–406, tra CC-CEDICT local năm mục. Không tìm được bảng định nghĩa nối từng chỉ số với từng nghĩa trong các nguồn đã kiểm; không khẳng định bảng đó không tồn tại ở tài liệu khác. Không lấy thứ tự nghĩa từ điển thay số chỉ mục official.

PDF386 cho 再1 thuộc 频率副词, 还1 thuộc 关联副词, 的1 thuộc 结构助词; 吧1, 呢1/2/3 cùng thuộc 语气助词. PDF389 phân biệt 再2 thuộc 关联副词, 还2 thuộc 时间副词, 呢4/吧2/的2 thuộc 语气助词 và liệt kê 的字短语 ở HSK2. PDF387 có định ngữ và câu cầu khiến; PDF388 có câu ghép với 还 và ba cấu trúc tiến hành (hai cấu trúc có 呢). Những hàng này xác định nhóm/cấu trúc chứ không định nghĩa riêng thứ tự ba nghĩa 呢. Chỉ số trong JSON ghi ASCII như ID cũ; trên PDF là số mũ.

Nguồn bổ trợ ngày 2026-12-04: [汉典 再](https://zdic.net/hans/%E5%86%8D), [還](https://zdic.net/hans/%E9%82%84), [呢](https://zdic.net/hans/%E5%91%A2) phân biệt lặp lại/trình tự, bổ sung/trạng thái tiếp tục, hỏi/nhấn/tiếp diễn. Trang 吧/的 không truy cập được; dùng CC-CEDICT và G36/G39 để đối chiếu chức năng, không suy số nghĩa. G26/G36/G38/G39/G61 là tham khảo, không thay đề cương. Không chép ví dụ của nguồn private/website lên repo.

## Đối chiếu 5 nhóm
| Ký hiệu | Nhóm chính thức | Mức căn cứ | Mẫu chính | Liên kết | Token trong corpus | Ghi chú |
|---|---|---|---:|---:|---:|---|
| 再1 | 频率副词 | category-aligned | 2 | 0 | 2 | Hai mẫu có ngữ cảnh lặp lại; không đánh đồng với trình tự rồi mới làm. G26 nêu tương lai quá tuyệt đối; không nhập 常/常常 hoặc 又 vào mục này. |
| 还1 | 关联副词 | category-aligned | 2 | 3 | 5 | Hai mẫu bổ sung ý phù hợp nhóm liên kết và cấu trúc song song PDF388. G26 gộp vẫn/còn với thêm; không lấy nghĩa vẫn đang thay chức năng này. |
| 的1 | 结构助词 | category-aligned | 3 | 4 | 16 | Danh từ trung tâm hiện diện; có đại từ làm định ngữ ở unit15/17 và cụm tính từ ở unit24. G36 gộp cụm chữ 的 tỉnh lược; PDF389 liệt kê 的字短语 ở HSK2. Không gán mọi 的 cho sở hữu. |
| 吧1 | 语气助词 | candidate-only | 2 | 1 | 3 | Lời rủ/đề nghị có căn cứ ngữ pháp; PDF387 liệt kê câu cầu khiến nhưng không định nghĩa riêng 吧1. G39 gộp phỏng đoán với đề nghị, tỷ lệ 70–80% không có căn cứ trong nguồn đã kiểm. Không dùng tỷ lệ này hoặc tự gán 吧2. |
| 呢1, 呢2, 呢3 | 语气助词 | group-unmapped | 3 | 6 | 9 | Hỏi tiếp, hỏi vị trí theo ngữ cảnh và nhấn tiếp diễn là ba chức năng mẫu, không phải ba định nghĩa đánh số. PDF388 xác nhận cấu trúc tiến hành có 呢 nhưng không chỉ rõ số nào. Không gán một-một; G38/G61 không phải bảng nghĩa chính thức. Không suy mọi 呢 chỉ tiếp diễn. |

## Giới hạn và kế hoạch
category-aligned = ba ký hiệu có nhóm phân loại khớp chức năng mẫu, không chứng minh toàn bộ định nghĩa; candidate-only = lời đề nghị với 吧 là ứng viên, chưa xác minh ranh giới 吧1/吧2; group-unmapped = giữ ba chỉ số 呢 tách khỏi ba nhãn chức năng mẫu, không gán một-một. 7 ký hiệu, 0 định nghĩa chỉ số xác minh; 12 ví dụ/12 MCQ chính đã có, liên kết 14 mẫu liên quan và ID token trong 183 ví dụ/mẫu (109 partial +4 predicate +18 gap +18 production +12 interrogative +16 pronoun +6 classifier). Token chỉ là chữ đúng mục từ, không chứng minh chức năng. Không thêm câu trùng hoặc sửa bản nháp đã ghim. Lượt này ưu tiên audit và cổng chống gán số nghĩa sai thay vì thêm ví dụ thiếu căn cứ.

15 Git blob pins kiểm từ bytes thật khi chạy CLI. Core JS positive trên exact snapshots, 14/14 mutation rejects +2 prior/evidence rejects; 18 Node tests dự kiến + CLI, bao gồm Markdown mirror; Node CLI repo local chưa chạy (git ls-remote lỗi DNS), CI mới chưa nghiệm thu. Raw PDF/grammar hash khớp local, chưa xác minh public/private identity, không đưa nguồn private lên repo. Giữ audit v1/overlay cũ, reverse 30/35/9, 5 focus-gap/5 sense-index/25 sample-only, 288 pending v1 +14 predicate +30 interrogative +38 pronoun +18 classifier riêng; không đóng coverage hoặc gộp inventory.

Tiếp theo kiểm CI exact HEAD; tìm tài liệu giải nghĩa cùng hệ chỉ số từ nhà phát hành đề cương, nếu chưa có giữ pending; lập bảng phản biện riêng cho 38 câu bổ sung (4+12+16+6) và MCQ, ưu tiên ngữ cảnh/đáp án, Pinyin và provenance. Không nhập/merge/deploy/migrate. Candidate Dev.20.19, Blueprint, catalog/schema/learner data/deps/main/production giữ nguyên. Independent review, provenance, rights, audio, device, owner pending.
