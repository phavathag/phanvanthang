# HSK1 — đối chiếu 43 mục đại từ và danh lượng từ chuyên dụng
2026-12-04 · AI AUDIT / NOT IMPORTED / NOT APPROVED.

## Phạm vi
Đọc trực tiếp ảnh render 150 dpi và text PDF386/trang in383 của `新版HSK考试大纲1219.pdf` (raw SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad), grammar private G03/G06/G07/G08/G12/G40–47/G65 (raw SHA-256 909a72c19944b6d3bffa1b756d550eddace32e6d0a768b2c8a834afefc5e90b5). Bốn nhóm có 11/12/12/8 mục = 43; không gộp 杯 hoặc thời lượng từ vào 专用名量词. Đọc đủ 300 từ level1 từ bytes `hsk3_all.json`; projection SHA-256 7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466 tính lại khớp; 43 ID/Hanzi/Pinyin đối chiếu nguồn và tra 43 headword CC-CEDICT local. Chỉ lưu ID nguồn, không coi là officialNumber. Không sao chép bài giảng nguồn lên repo.

Baseline 967d1e0f245d4d6002116264247fbb2ff50d4ac0541237d97a628be3abd6ff73: push #236 và PR #237 completed/success, cả hai test job đã qua 27 supplement, 17 review và hai CLI. Pin 12 Git blob SHA-256 từ exact HEAD: audit v1, 7 partial, predicate overlay, 2 gap, production. Không đổi các hồ sơ đã ghim.

## Cách đọc
P/V/G/S là số ID ví dụ chứa **token Hanzi bằng đúng mục từ** trong 109 partial / 4 predicate / 18 gap / 18 production samples. Không đếm chữ con (ví dụ 个 trong 这个) hoặc coi có token là đã dạy đúng chức năng. Cột grammar tham khảo là đánh giá biên tập đối với G được nêu: example = có ví dụ cho chức năng đang xét, explained = có công thức/liệt kê/giải thích nhưng chưa có mẫu đích riêng trong các G đó, not-explicit = không dạy riêng chức năng đang xét trong các G đó. Không suy đây là toàn bộ grammar reference hoặc catalog, không dùng làm chứng nhận coverage. JSON lưu toàn bộ ID bằng chứng, bảng chỉ hiển thị số.

Kiểm ngữ pháp bổ trợ ngày 2026-12-04: [GB/T 16159-2012 (bản văn trường ĐH)](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm) cho ví dụ 这人 và phân cách Pinyin đại từ/ lượng từ; [汉典 口](https://zdic.net/hans/%E5%8F%A3), [块](https://zdic.net/hans/%E5%A1%8A), [家](https://zdic.net/hans/%E5%AE%B6) phân biệt chức năng lượng từ. Không dùng chuẩn/cấp độ cũ thay PDF chính thức. Cảnh báo G03/06/07/08/12/40–47/65 không phải phán quyết mọi nghĩa/đọc; giữ raw. Chú ý 那里 nàlǐ nguồn và CC-CEDICT na4 li5, 个 gè và biến thể thanh nhẹ, 谁 shéi/shuí, G44 学生 xuésheng so với nguồn xuéshēng; không tự sửa nguồn hoặc nghiệm thu audio. Mẫu học mới sẽ ưu tiên ngữ cảnh tự nhiên, không quy tắc tuyệt đối.

## Bảng 43 mục
| Nhóm | Từ / ID tham chiếu | Đích unit | Grammar tham khảo | Ví dụ P/V/G/S | Khuyến nghị |
|---|---|---|---|---|---|
| 疑问代词 | 多 / 46 | chưa | HSK1-G47 (example) | 0/0/0/0 | Hỏi mức độ/tuổi; phân loại theo đề cương là đại từ nghi vấn, không sao chép nhãn phó từ của G47; tránh giới hạn cứng ở tính từ mang nghĩa tích cực. |
| 疑问代词 | 多少 / 47 | chưa | HSK1-G44 (example) | 0/0/0/0 | Hỏi số lượng hoặc giá; không quy định chỉ dùng cho số lớn. |
| 疑问代词 | 几 / 85 | chưa | HSK1-G44 (example) | 0/0/0/0 | Hỏi số lượng; thường kỳ vọng số nhỏ, không giới hạn tuyệt đối dưới 10. |
| 疑问代词 | 哪 / 131 | chưa | HSK1-G42 (example) | 0/0/0/0 | Hỏi chọn đối tượng; phân biệt 哪 và 那, không biến mẫu có lượng từ thành quy tắc mọi ngữ cảnh. |
| 疑问代词 | 哪儿 / 134 | chưa | HSK1-G43 (example) | 0/0/0/1 | Hỏi nơi chốn, không áp đặt duy nhất một vị trí trạng ngữ. |
| 疑问代词 | 哪里 / 133 | chưa | HSK1-G43 (explained) | 0/0/0/0 | Có công thức và giải thích chung với 哪儿; cần mẫu riêng cho 哪里. |
| 疑问代词 | 哪些 / 135 | có | HSK1-G42 (not-explicit) | 2/0/0/0 | G42 là bài liên quan, không dạy riêng 哪些; unit02 có hai ví dụ đích. |
| 疑问代词 | 什么 / 182 | chưa | HSK1-G41 (example) | 0/0/0/0 | Hỏi sự vật/nội dung; xét chức năng độc lập và định ngữ. |
| 疑问代词 | 谁 / 181 | chưa | HSK1-G40 (example) | 0/0/0/0 | Hỏi người hoặc sở hữu; nguồn ghi shéi/shuí, CC-CEDICT có cả hai, không gọi shuí là đọc cổ duy nhất. |
| 疑问代词 | 怎么 / 276 | chưa | HSK1-G45 (example) | 0/0/0/0 | Phân biệt cách thức và nguyên nhân theo ngữ cảnh; không khẳng định luôn đứng ngay trước động từ. |
| 疑问代词 | 怎么样 / 277 | chưa | HSK1-G46 (example) | 0/1/0/0 | Hỏi tình trạng/đánh giá; overlay vị ngữ có mẫu đích; không khẳng định luôn ở cuối câu. |
| 人称代词 | 我 / 221 | chưa | HSK1-G06 (explained) | 27/1/8/7 | Đại từ ngôi một số ít; G06 liệt kê và nêu chức năng, chưa có ví dụ đích riêng trong G06. |
| 人称代词 | 你 / 146 | chưa | HSK1-G06 (explained) | 7/0/1/1 | Ngôi hai số ít; phân biệt sắc thái 您; không suy mọi trường hợp đều suồng sã. |
| 人称代词 | 您 / 150 | chưa | HSK1-G06 (example) | 0/0/1/0 | Xưng hô lịch sự; ví dụ nguồn có cả 贵姓, cần kiểm cấp từ và xây mẫu riêng. |
| 人称代词 | 他 / 200 | chưa | HSK1-G06 (explained) | 9/0/0/1 | Ngôi ba; có mẫu khác làm tân ngữ, cần giữ phân biệt vai và phạm vi tham chiếu. |
| 人称代词 | 她 / 202 | chưa | HSK1-G06 (explained) | 7/0/3/1 | Ngôi ba nữ; âm tā không đủ để xác định chữ. |
| 人称代词 | 我们 / 222 | chưa | HSK1-G03, HSK1-G06 (explained) | 5/0/0/0 | Ngôi một số nhiều; không suy luôn bao gồm người nghe. |
| 人称代词 | 你们 / 148 | chưa | HSK1-G03, HSK1-G06 (explained) | 1/1/0/0 | Ngôi hai số nhiều; mẫu chủ ngữ ở unit21 và sở hữu trong overlay. |
| 人称代词 | 他们 / 203 | chưa | HSK1-G03, HSK1-G06 (explained) | 3/0/0/0 | Ngôi ba số nhiều; không chỉ nhóm toàn nam trong mọi ngữ cảnh. |
| 人称代词 | 她们 / 205 | có | HSK1-G03, HSK1-G06 (not-explicit) | 1/0/0/0 | Unit03 dạy 她们; phân biệt chữ/ngữ cảnh, không dùng câu nghe đồng âm để ép chọn. |
| 人称代词 | 它 / 201 | có | HSK1-G03, HSK1-G06 (not-explicit) | 1/0/0/0 | Unit03 dạy 它; G03 không bao quát đại từ sự vật/động vật. |
| 人称代词 | 它们 / 204 | có | HSK1-G03, HSK1-G06 (not-explicit) | 1/0/0/0 | Unit03 dạy 它们; lưu ý 们 có trong đại từ này, không sao chép quy tắc chỉ dùng cho người. |
| 人称代词 | 大家 / 26 | có | HSK1-G06 (not-explicit) | 1/0/0/0 | Unit03 dạy 大家 trong nghĩa mọi người; không gộp nghĩa danh từ chuyên gia. |
| 指示代词 | 这 / 279 | chưa | HSK1-G07 (example) | 8/0/1/0 | Chỉ gần/đối tượng đã xác định; phân biệt dùng độc lập với bổ nghĩa; không buộc mọi mẫu 这+N có lượng từ. |
| 指示代词 | 那 / 136 | chưa | HSK1-G07 (example) | 1/0/0/0 | Chỉ xa/đã xác định; phân biệt 那 với 哪; phạm vi không chỉ khoảng cách vật lý. |
| 指示代词 | 这儿 / 283 | chưa | HSK1-G08 (example) | 0/0/0/0 | Chỉ nơi chốn gần, có âm cuốn lưỡi; không bắt buộc mọi vị trí dùng như nhau. |
| 指示代词 | 那儿 / 140 | chưa | HSK1-G08 (example) | 0/0/0/0 | Chỉ nơi chốn xa; G08 có mẫu nơi ở/chỗ người khác. |
| 指示代词 | 这里 / 282 | chưa | HSK1-G08 (explained) | 0/0/0/0 | G08 có công thức chung; cần mẫu riêng 这里. |
| 指示代词 | 那里 / 139 | chưa | HSK1-G08 (explained) | 0/0/0/0 | G08 có công thức chung; cần mẫu riêng 那里; nguồn nàlǐ, CC-CEDICT na4 li5, để mở về biến thể/đọc. |
| 指示代词 | 这些 / 284 | chưa | HSK1-G12 (example) | 0/0/0/0 | Có mẫu chỉ tập hợp gần; giữ token 这些 riêng, không tách thành 这 + 些 nếu đối chiếu ID. |
| 指示代词 | 那些 / 141 | chưa | HSK1-G12 (explained) | 0/0/0/0 | Có giải thích 些 và liệt kê 那些; cần ví dụ đích, không đồng nhất 些 với 个. |
| 指示代词 | 有的 / 264 | có | HSK1-G07, HSK1-G08, HSK1-G12 (not-explicit) | 1/0/0/0 | Unit04 đã dạy một phần tập hợp; không suy phân nhóm loại trừ/bao trọn. |
| 指示代词 | 这个 / 281 | có | HSK1-G07 (not-explicit) | 3/0/0/0 | G07 dạy 这 + lượng từ nhưng không dạy 这个 như mục đích riêng; unit04 có mẫu định ngữ. |
| 指示代词 | 那个 / 138 | có | HSK1-G07 (not-explicit) | 2/0/0/0 | G07 dạy 那 + lượng từ nhưng không dạy 那个 như mục đích riêng; unit04 có mẫu định ngữ. |
| 指示代词 | 有些 / 266 | có | HSK1-G07, HSK1-G08, HSK1-G12 (not-explicit) | 1/0/0/0 | Unit04 dạy nghĩa chỉ một số; chưa đồng nhất với phó từ mức độ. |
| 专用名量词 | 本 / 10 | chưa | HSK1-G07, HSK1-G12, HSK1-G42 (example) | 5/0/0/0 | G07/G42 có 本 dùng với sách; G12 giải thích lượng từ. Unit19 có cụm số lượng. |
| 专用名量词 | 个 / 60 | chưa | HSK1-G12 (explained) | 2/0/0/0 | G12 giải thích lượng từ chung; source gè, có thể đọc nhẹ trong lời nói; không dùng thay mọi lượng từ. |
| 专用名量词 | 家 / 86 | có | HSK1-G12, HSK1-G65 (not-explicit) | 3/0/2/0 | G12 có 家 trong 我家 là danh từ, không phải mẫu lượng từ; unit05 dạy cơ sở kinh doanh. |
| 专用名量词 | 口 / 104 | chưa | HSK1-G12, HSK1-G44 (example) | 0/0/0/0 | Có mẫu đếm thành viên gia đình; không suy 口 dùng cho mọi người trong mọi ngữ cảnh. |
| 专用名量词 | 块 / 105 | chưa | HSK1-G12, HSK1-G65 (example) | 2/0/0/0 | G65 có mẫu đơn vị tiền; chưa có mẫu đếm miếng/khối trong các G này; tách hai nghĩa trước bổ sung. |
| 专用名量词 | 件 / 89 | có | HSK1-G12, HSK1-G65 (not-explicit) | 4/0/1/0 | Unit05 có mẫu đếm quần áo; không suy 只/家 thay được 件. |
| 专用名量词 | 只 / 287 | có | HSK1-G12, HSK1-G65 (not-explicit) | 4/0/0/0 | Unit05 có mẫu đếm mèo; phân biệt zhī với zhǐ. |
| 专用名量词 | 元 / 268 | chưa | HSK1-G65 (explained) | 2/0/0/0 | G65 có công thức tiền 元 nhưng ví dụ dùng 块; unit34 có mẫu giá 元; tránh cấm tuyệt đối 元钱. |

## Kết quả và kế hoạch
12/43 là đích riêng trong bốn unit; 31 chưa là đích trong unit, không đồng nghĩa thiếu toàn giáo trình. Trong phạm vi corpus đã pin, 28/43 có token; 15 chưa có token: 多、多少、几、哪、哪里、什么、谁、怎么、这儿、那儿、这里、那里、这些、那些、口. Grammar tham khảo có 18 mục với ví dụ, 13 mục mới giải thích/liệt kê, 12 mục chưa dạy riêng trong các G đối chiếu. Đây là inventory định hướng, không đổi 30/35/9 hoặc 5 focus-gap của audit v1, 288 pending v1 và 14 pending overlay. Không xác nhận HSK1 hoàn tất.

Ưu tiên tiếp: nhóm nghi vấn thiếu mẫu đích đã pin, phân biệt 几/多少, 哪儿/哪里, 哪/哪些, 多/怎么样; sau đó 您 và đại từ nơi chốn/số nhiều, lượng từ 口 và 块 (miếng/khối khác tiền). Kiểm các ID hiện có trước khi thêm, không import. Các chỉ số nghĩa 再/还/的/吧/呢 còn pending. Phản biện độc lập, quyền, provenance public/private, audio/device/owner chưa nghiệm thu.

Checker đối chiếu exact 43 rows và ID token, 12 file pins, source projection tùy chọn, Markdown mirror. AI editorial notes không tự động chứng minh ngữ nghĩa. Core JS với evidence đã tính từ các snapshot GitHub và 300 mục Project chạy PASS; Node CLI/CI mới chưa nghiệm thu. Container hoạt động trở lại, render/hash nguồn PASS, nhưng GitHub DNS trong container thất bại; không upload nguồn private. Không merge/deploy/import, 0đ, runtime Dev.20.19 giữ nguyên.
