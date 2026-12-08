# HSK1 — đối chiếu ngân hàng nghe/đọc với 15 nhóm nhiệm vụ

2026-12-07 · AUTHOR-SIDE EDITORIAL MAP / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Nguồn và ranh giới

Đọc lại trực tiếp PDF Project **新版HSK考试大纲1219.pdf**, SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`, trích xuất văn bản và xem ảnh render cả bốn trang vật lý 5–8 (trang in 2–5). Các nhóm/trang/số gạch lấy theo đề cương và đối chiếu [bản đồ 10 bài đầu](HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md). Không tuyên bố đã xác nhận bản công khai mới nhất, số câu thi, trọng số hoặc tiêu chuẩn chấm. Không công bố PDF/ảnh nguồn.

Đọc actual 7 JSON pilot qua GitHub connector tại exact parent `bd65e9753fa97a99d549b9d92198b91349614c8562736245d677e64c730bfc36`, kiểm metadata Git blob 7/7 trùng [manifest đã ghim](HSK1_DRAFT_REVIEW_MANIFEST.json) `f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d`. Đọc kịch bản/câu hỏi, lựa chọn (altVi nếu hình), đáp án và feedback để xác định **thông tin thực sự cần nhận diện**, không chỉ đếm từ xuất hiện. Không render lại hình hoặc nghe audio trong lượt này. 20 slot nghe (kịch bản, audio null) + 20 slot đọc, 7 demo tách riêng, 47 ID, 8 phần. Không đếm bản composed/overlay/preview là câu mới. Đọc source pin đúng không phải kiểm nghĩa từng mục độc lập hoặc phê duyệt.

Bản đồ tác giả chứa phân tích nội dung/khóa gián tiếp; **không gửi cho reviewer blind trước khi khóa phản hồi**, không sửa Q/S hay L3 packets.

## 2. Quy ước và kết quả

Mỗi slot có đúng một nhóm đích gần nhất để tránh đếm trùng. `focus` = thao tác hiểu thông tin trong câu/câu hỏi có liên quan rõ với một phần nhiệm vụ; `support` = nhận diện từ/hình, mẫu ngữ pháp, quan hệ gần với nhiệm vụ hoặc nội dung chỉ hỗ trợ. Các trường hợp giao thoa được ghi trong lý do; không cộng nhóm phụ. Đây là phân loại biên tập có thể được phản biện, **không phải ước lượng năng lực, độ khó, tỷ lệ đề cương hoàn thành hoặc độ bao phủ đề thi**. Một câu focus có thể dễ đoán; các lỗi nhiễu/visual/keyword ở hồ sơ trước vẫn mở.

Cột F/D/S/N giữ nguyên hiện trạng 10 bài đầu ở bản đồ trước; không gộp dự thảo nghe/đọc vào runtime. Hai cột nghe/đọc lần lượt là số slot focus / support; demo không tính vào hai cột đó.

| Nhóm | 10 bài đầu | Nghe (F / S) | Đọc (F / S) | Demo riêng |
|---|---|---:|---:|---:|
| 1. Thông tin cá nhân | F | 0 / 0 | 1 / 0 | 0 |
| 2. Thông tin sự kiện | D | 0 / 1 | 1 / 2 | 1 |
| 3. Thông tin đồ vật | D | 1 / 6 | 1 / 5 | 3 |
| 4. Thời tiết | N | 1 / 0 | 0 / 1 | 0 |
| 5. Thông tin môi trường/nơi chốn | S | 0 / 0 | 0 / 0 | 0 |
| 6. Giao tiếp lời nói hằng ngày | F | 0 / 1 | 0 / 0 | 0 |
| 7. Sở thích ăn uống | N | 1 / 1 | 1 / 1 | 2 |
| 8. Thông tin đi lại | N | 4 / 0 | 1 / 0 | 0 |
| 9. Thông tin hàng hóa | N | 2 / 0 | 1 / 2 | 0 |
| 10. Báo bị bệnh/thăm bệnh | N | 0 / 0 | 0 / 0 | 0 |
| 11. Hoạt động giải trí | N | 1 / 1 | 1 / 0 | 0 |
| 12. Tình hình học tập | D | 0 / 0 | 0 / 0 | 0 |
| 13. Trường học/hoạt động sau giờ học | S | 0 / 0 | 0 / 0 | 0 |
| 14. Thông tin công việc | S | 0 / 0 | 2 / 0 | 1 |
| 15. Ẩm thực truyền thống Trung Quốc | N | 0 / 0 | 0 / 0 | 0 |

Tổng 40 slot: 19 focus, 21 support; 9 nhóm có ít nhất một slot focus, 1 nhóm chỉ có slot support, 5 nhóm chưa có slot chính trong bank được kiểm. Không diễn giải là đã đạt 9/15 nhiệm vụ. Cả 20 slot nghe vẫn chỉ là kịch bản, 0 audio/accepted listening. 7 demo riêng. 

## 3. Đối chiếu từng slot

ID đầy đủ và lý do nằm trong [JSON map](HSK1_PILOT_TASK_MAP.json); số slot là định danh draft, không phải learner ID hay số câu chính thức.

| Slot / phần | Nhóm / mức | Lý do và giới hạn |
|---|---|---|
| 1 / L1 | 3 / support | Nhận diện tên một đồ vật, chưa có tình huống mô tả hay hỏi đáp. |
| 2 / L1 | 3 / support | Nhận diện số lượng trong cụm danh từ; chủ đề thực phẩm không đồng nghĩa hỏi đáp ăn uống. |
| 3 / L1 | 2 / support | Nhận diện giờ trên đồng hồ, không có sự kiện hoặc thông báo. |
| 4 / L1 | 3 / support | Vị trí cốc đối với bàn; không phải mô tả môi trường chung hoặc hỏi đường. |
| 5 / L1 | 7 / support | Nhận diện tên thực phẩm riêng lẻ, chưa có tình huống ăn uống. |
| 6 / L2 | 8 / focus | Hiểu câu hỏi về cách đến một nơi; bệnh viện chỉ là đích đến, không có bệnh/đi khám. |
| 7 / L2 | 6 / support | Chọn lời đáp quen hay không quen một người; không kiểm lời chào, yêu cầu hoặc giới thiệu đầy đủ. |
| 8 / L2 | 9 / focus | Hiểu ý định mua và số lượng sách cần mua; không hỏi giá. |
| 9 / L2 | 8 / focus | Hiểu thời điểm về nhà của người thân; không đo khả năng tự hỏi hoặc giới thiệu. |
| 10 / L2 | 3 / focus | Hiểu câu hỏi về người sở hữu quần áo. |
| 11 / L3 | 3 / support | Hội thoại hỏi sở hữu nhưng hình chỉ cho nhận diện điện thoại, không xác nhận chủ sở hữu. |
| 12 / L3 | 3 / support | Ghép hình số lượng vật nuôi, chỉ là mẫu lượng từ tương tự nhóm đồ vật. |
| 13 / L3 | 11 / support | Hội thoại về muốn đọc sách nhưng hình sách mở không kiểm toàn bộ ý định hoặc hoạt động. |
| 14 / L3 | 8 / focus | Hiểu phương tiện đi lại; không có địa điểm đến hoặc hỏi đường. |
| 15 / L3 | 4 / focus | Hiểu thông tin trời mưa; hình không biểu thị cường độ hay thời lượng. |
| 16 / L4 | 8 / focus | Hiểu thời điểm đi học; không hỏi giờ tiết học hay tình hình học tập. |
| 17 / L4 | 7 / focus | Phân biệt sở thích đồ uống của các thành viên gia đình. |
| 18 / L4 | 9 / focus | Phân biệt giá hàng và vật người nói muốn mua. |
| 19 / L4 | 11 / focus | Hiểu hoạt động giải trí vào ngày cụ thể. |
| 20 / L4 | 3 / support | Phân biệt số lượng táo thuộc hai người; không kiểm sở thích ăn uống. |
| 21 / R1 | 3 / support | Đọc quan hệ vị trí của mèo và ghế; không mô tả địa điểm công cộng. |
| 22 / R1 | 3 / focus | Đọc mô tả số lượng sách và vị trí đặt sách trong tình huống đơn giản. |
| 23 / R1 | 3 / support | Đọc cụm số lượng táo, không có tình huống bữa ăn hoặc mua bán. |
| 24 / R1 | 3 / support | Đọc quan hệ vị trí của mèo và ghế, chỉ kiểm nhận diện. |
| 25 / R1 | 2 / support | Đọc giờ hiện tại, không có dữ kiện sự kiện ngoài giờ. |
| 26 / R2 | 1 / focus | Hiểu câu hỏi và câu đáp về thân phận; chưa kiểm khả năng tự giới thiệu. |
| 27 / R2 | 14 / focus | Đọc và ghép thông tin giờ tan làm. |
| 28 / R2 | 9 / focus | Đọc câu hỏi và câu đáp về giá sách. |
| 29 / R2 | 14 / focus | Đọc và ghép địa điểm làm việc của người thân; bệnh viện không tự tạo nhiệm vụ khám bệnh. |
| 30 / R2 | 7 / focus | Đọc câu hỏi và câu đáp về món ăn yêu thích; chưa có ngữ cảnh ẩm thực truyền thống. |
| 31 / R3 | 9 / support | Điền từ đánh giá giá hàng, không phải một lượt hỏi đáp hoặc đọc nhãn. |
| 32 / R3 | 4 / support | Điền từ chỉ lạnh dựa vào ngữ cảnh quần áo; không phải đọc bản tin thời tiết. |
| 33 / R3 | 3 / support | Điền lượng từ cho sách, không đo hỏi đáp thông tin đồ vật. |
| 34 / R3 | 9 / support | Điền động từ mua trong ngữ cảnh hiệu sách, không kiểm giao dịch hai chiều. |
| 35 / R3 | 2 / support | Điền đơn vị giờ; đi học chỉ là bối cảnh. |
| 36 / R4 | 8 / focus | Đọc hiểu đích đến trong lịch đi lại trong ngày. |
| 37 / R4 | 7 / support | Tìm đồ uống trong câu kể, không hỏi sở thích hay bữa ăn cụ thể. |
| 38 / R4 | 11 / focus | Đọc hiểu nơi diễn ra hoạt động đọc sách; trời mưa chỉ là bối cảnh. |
| 39 / R4 | 3 / support | Đọc số lượng vật nuôi; không đo toàn bộ nhiệm vụ thông tin cá nhân hoặc đồ vật. |
| 40 / R4 | 2 / focus | Đọc thời điểm nghỉ trong lịch ngày mai; có tiết học chỉ là ngữ cảnh, không đọc thời khóa biểu. |

### Demo — không cộng vào 40 slot

| Phần | Nhóm / mức | Lý do |
|---|---|---|
| L1 | 3 / support | Nhận diện cụm số lượng cốc. |
| L2 | 2 / focus | Hiểu câu hỏi thứ trong tuần. |
| L3 | 7 / support | Hội thoại muốn ăn cơm; hình chỉ nhận diện món. |
| L4 | 14 / focus | Hiểu nghề của người thân. |
| R1 | 3 / focus | Đọc số lượng sách trên bàn. |
| R2 | 3 / focus | Đọc câu hỏi và đáp về sở hữu điện thoại. |
| R3 | 7 / support | Điền động từ uống nước; lời mời chỉ là ngữ cảnh giao tiếp. |

## 4. Quyết định biên tập: lấp đúng khoảng trống, không tăng số lượng tùy tiện

- **V (môi trường/nơi chốn):** vị trí vật với bàn/ghế không phải mô tả đặc điểm một nơi; từ 学校 trong ngữ cảnh học/đi lại không chứng minh đọc biển chỉ dẫn. Đề xuất tiếp theo là cặp thẻ thông tin địa điểm giả lập và một nhiệm vụ hỏi/đáp vị trí/đặc điểm, sau đối chiếu từ và cấu trúc theo nguồn.
- **X (bệnh/thăm bệnh):** các câu có 医院 hiện tại hỏi cách đi hoặc nơi làm việc; không đo khả năng nói mình bị bệnh, muốn đi khám hoặc hiểu lời an ủi. Thiết kế sau cần bối cảnh giả lập, không chẩn đoán hay hướng dẫn điều trị.
- **XII/XIII (học tập/trường và sau giờ học):** slot 16 hỏi giờ đi học, slot 35 đi trường và slot 40 hỏi giờ nghỉ; không có slot chính đọc thời khóa biểu hoặc thẻ thông tin học sinh. CT03 của lộ trình trước là cầu nối đọc ngày/thứ, nên mở rộng chính hoạt động ấy thành thẻ lịch môn học khi đã có vốn từ/nguồn, không tạo lại một loạt câu hỏi giờ.
- **XV (ẩm thực truyền thống):** món sủi cảo/trà xuất hiện trong bank nhưng không có mục đích giao tiếp hoặc ngữ cảnh thực đơn truyền thống rõ. Dùng mẫu thực đơn giả lập và sở thích cá nhân, không khẳng định mọi người Trung Quốc có cùng thói quen.
- **VI (giao tiếp hằng ngày):** slot 7 chỉ nhận diện câu đáp quen hay không quen; CT01 và Foundation-01 đã có nền chào hỏi, nên ưu tiên một tình huống có yêu cầu/ý định và đọc tin nhắn ngắn thay vì thêm MCQ hỏi nghĩa 你好.

Ưu tiên trước: hoàn tất phản biện riêng và các gate hiện có, sau đó **mở rộng CT03 sang thẻ lịch học, một nhóm mới V**, kiểm từ vựng/grammar từng ngữ cảnh trước khi soạn. Chưa tạo câu hỏi mới, chưa gán bài nghe là được chấp nhận. Không dùng phân loại này để đổi tỷ lệ đề, chấm điểm hoặc nhập kho bài học.

## 5. Kiểm thử khả năng tái lập

[Checker](../scripts/check-hsk1-pilot-task-map.mjs) chỉ đọc các tệp công khai đã ghim và JSON map; trên checkout tin cậy, giữ UTF-8/line endings:

```sh
node scripts/check-hsk1-pilot-task-map.mjs --self-test
node scripts/check-hsk1-pilot-task-map.mjs --report
```

Actual JavaScript core validator chạy trên 7 nội dung connector + manifest và map trong bộ nhớ, 47/47 ID/part/slot khớp, 40+7 partition, 15 nhóm/59 gạch, 12/12 mutation controls bị từ chối (approval, score, thiếu/trùng ID, sai ID/part/slot/group/relation, group metadata, stale pin, extra field), deterministic report. Exact cùng hàm được đưa vào Node CLI; byte-level loader và CI step mới chưa chạy cục bộ, không gán PASS. Node CLI khi chạy kiểm Git SHA-256 trên bytes của manifest, bảy pilot và bản đồ entry đã ghim trước khi đọc. Không chứng minh đúng nhãn ngữ nghĩa, không kiểm ảnh/audio, không cần private PDF/CC-CEDICT trong CI. Sửa pin phải rà lại map, không tự repin. 

Dev.20.96 runtime, nội dung gốc, ID, khóa, draft/packet, source pin, MASTER BLUEPRINT, FSRS, schema và candidate giữ nguyên. Không nhập/chấm/duyệt. Actual independent review, rights, audio, physical device/IME/native accessibility, official archive/format gates vẫn pending.
