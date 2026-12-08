# HSK1 — Rà soát chiều sâu sau CT16

2026-12-08 · AUTHOR-SIDE EDITORIAL AUDIT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Căn cứ, phạm vi và kiểm tra

- Exact parent `5710b7c448c7106741b6411e5814240c79ba49f72d7a2438495b31af5aab6cd1`, PR #2 Draft, branch feature/core-learning-020. Runtime Dev.20.97. [Push #872](https://github.com/phavathag/phanvanthang/actions/runs/47978813618) và [PR #873](https://github.com/phavathag/phanvanthang/actions/runs/47978819362): REST run metadata head_sha khớp, attempt 1, completed/success. 4/4 whole jobs (test 147182826940/147182845283, browser 147182827418/147182845632); mỗi test 286 bước, mỗi browser 67 bước, không bước non-success trong danh sách trả về. Kiểm tên/kết luận bước checkout, shared coverage-chain, CT16 Node, exporter, exact ZIP/packet, retired-file guard, Chromium/WebKit, PWA normal/update và sealed readback. Không tải log/artifact hoặc chạy lại browser local lượt này. CI chỉ thuộc parent; commit audit mới chưa có kết quả.
- Đối chiếu trực tiếp văn bản PDF Project 新版HSK考试大纲1219.pdf, trang vật lý 5–8 / in 2–5; mô tả năng lực HSK3.0考试能力描述.pdf trang 1. Dùng phần text hiển thị trong Project, chưa rehash/render lại PDF lượt này; pin lịch sử, ảnh đối chiếu và locator ở [baseline](HSK1_COMMUNICATIVE_COVERAGE.md). Không thay thế nguồn bằng web, không xác nhận bản public mới nhất, không công bố PDF hoặc ảnh.
- Đọc exact 7 JSON tại parent: baseline và CT08–11, CT12, CT13, CT14, CT15, CT16 overlays. Replay 26 chuyển S/G→P, kiểm from/to, tổng từng mốc, 59 ID duy nhất, thứ tự và số gạch theo 15 nhóm. Kiểm 59 dòng biên tập mới, mode và priority hợp lệ, khớp ID/nhóm. Đây là kiểm V8 trực tiếp trên dữ liệu connector, không phải chạy lại Node CLI hoặc test ngữ nghĩa.
- Đọc bản đồ [baseline](HSK1_COMMUNICATIVE_COVERAGE.md), [entry](HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md), [pilot](HSK1_PILOT_TASK_MAP.md), [CT16](HSK1_TASK_BRIDGE_14.md), [readiness](HSK1_READINESS_AUDIT.md), [review gate](HSK1_REVIEW_GATE.md) và quy tắc dự án. Phạm vi audit là 59 mục theo hồ sơ hiện có, không đọc lại toàn bộ mẫu/slot hoặc kiểm riêng mỗi token, audio/hình/learner. Evidence codes dưới đây là registry và overlay đã có, không xác nhận mọi mã đều là thao tác đích. Khoảng trống là chưa đủ bằng chứng **trong corpus giới hạn**, không khẳng định không tồn tại trong cả repo. Không coi ví dụ đề cương là danh sách mọi biến thể bắt buộc, không nâng sang cấp cao hơn.

- [HSK1_COMMUNICATIVE_COVERAGE.json](HSK1_COMMUNICATIVE_COVERAGE.json): Git blob `2f34d676689ddfe92685170fde843ba23d6a625900010182e3919b5bafc412e6`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT08_11.json): Git blob `f079e2a2c5028c5560d12a63d242350eeddddb0df3f614c0d5c425b568880abd`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT12.json): Git blob `d9a9fedeeca143390fab91b65790d7075208a8a0a07b7dd213e26607324140b2`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT13.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT13.json): Git blob `8ec2477734ccaa6526ad0d9c01c593af07bfc58322ee8cb5fedf4b4fb0bdb205`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT14.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT14.json): Git blob `24e52ce2d90a55ae6a0189666513a56fd68764b31e770f246326c00d64d2a843`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT15.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT15.json): Git blob `2e72075ba00630cb16f26814dd7cbc982052120feed47da237844c2c56f749ce`.
- [HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT16.json](HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT16.json): Git blob `1eeefdc3148031b6f77711431de69b4d7cfe0435c75ad8689dfb0a3ddc49bf7f`.

## 2. Quy ước

P/S/G giữ nguyên 59P/0S/0G (partial design only). Không tạo overlay/chấm điểm mới. Mode biên tập: L nghe; Q hỏi/đáp hoặc xác nhận; I giới thiệu/nêu mô tả; R đọc/nhận diện; O nói thông báo/thăm hỏi; M mục kết hợp nghe–nói hoặc hỏi/giới thiệu (T15.2). Các mode gắn theo thao tác chính, không chia thành điểm hoặc phần thi. Tổng L 14, Q 13, I 12, R 14, O 2, M 4 = 59.

A = ưu tiên rà hành vi đích cụ thể còn thiếu/yếu, không phải lỗi bắt buộc của bản đã ghim; B = đã có một phần trực tiếp nhưng thiếu phạm vi, biến thể hoặc khả năng chuyển giao. Cả hai đều chưa nghiệm thu. 11 A / 48 B là phân loại công việc của tác giả, có thể phản biện; không là tỷ lệ đạt HSK. Không lấy số biến thể thẻ, số trường hoặc bản xem trước làm mẫu người học.

## 3. 59 dòng rà soát

| ID | Mode / ưu tiên | Evidence codes (không đếm thêm) | Khoảng trống | Hướng xử lý, chưa triển khai |
|---|---|---|---|---|
| T01.1 | L/B | CT01, D01 | Nghe tên/vai chưa đủ tuổi, quốc tịch, giới tính, thói quen, sở thích, gia đình/bạn và kỹ năng. | Mở rộng dữ kiện kín của CT01 theo cụm; nghe câu hỏi/giới thiệu chưa thấy chữ. |
| T01.2 | Q/B | CT01, D01, D03 | Tên/vai/số người chưa đại diện các trường cá nhân. | Đổi vai và trường hỏi; ghi câu hỏi tự tạo trước mở mẫu. |
| T01.3 | I/B | F02, D01, D03, CT01 | Giới thiệu có hướng dẫn, thiếu phối hợp thông tin. | Dùng nhân vật hư cấu nhiều trường, không cho khung câu ở lượt chuyển giao. |
| T01.4 | R/B | CT01, S26 | Thẻ tên/vai và ghép câu chưa đủ đọc thẻ nhiều trường. | Tạo thẻ học sinh/danh thiếp giả lập khác bố cục; ghi đúng từng trường. |
| T02.1 | L/B | CT03, S03 | Ngày/thứ chưa đủ thời điểm, địa điểm, phương vị, người tham gia và số điện thoại. | Tái dùng dữ kiện CT13, thay đổi từng trường; nghe số giả lập không phải số thật. |
| T02.2 | Q/B | CT03, D04 | Hỏi ngày/thứ, thiếu các trường sự kiện còn lại. | Dùng hai vai của CT03/CT13; hỏi thông tin chưa biết, không đọc lại câu mẫu. |
| T02.3 | I/B | D04, CT03, GP03, CT13 | CT13 có lượt giới thiệu nhưng tháng cố định, buổi/giờ phụ thuộc; thiếu người, phương vị, liên lạc. | Thay dữ kiện trong cùng mô hình, không đếm mỗi tổ hợp là câu mới. |
| T02.4 | R/B | S40, S25, CT03, CT13 | CT13 có thông báo giả lập nhưng ngày/bố cục và chữ số có thể gợi đáp. | Thay dạng thông báo và nơi công cộng, tách đọc số và ngữ cảnh, ghi trường trước đối chiếu. |
| T03.1 | L/B | S10, S11, S02, CT02 | Tên/sở hữu/số lượng chưa đủ lớn nhỏ, tốt xấu, mới cũ. | Nghe mô tả đồ học tập/đồ dùng khác nhau, tránh để hình tự tiết lộ đáp án. |
| T03.2 | Q/B | CT02, D02, D03 | CT02 hỏi vật gần/xa; thiếu hỏi đặc điểm và lượng từ phù hợp. | Đổi vật, số lượng và thuộc tính trong tình huống cùng loại. |
| T03.3 | I/B | CT02, D02, GG08, GG09 | Nêu tên/sở hữu có hướng dẫn chưa phối hợp mô tả vật. | Cho dữ kiện hoặc vật giả lập; nêu tên rồi mô tả hai thuộc tính thay đổi. |
| T03.4 | R/B | S22, S33, GG08, GG09 | Số/vị trí/sở hữu chưa đủ tên vật và kích thước trên văn bản. | Dùng nhãn/miêu tả đồ khác, ghi từng thuộc tính; không chỉ nhận diện từ đơn. |
| T04.1 | L/B | S15, CT09 | Nóng/lạnh/mưa đã có kịch bản; thiếu tốt/xấu, tuyết và ngữ cảnh nơi. | Tái dùng CT09 với đối lập đánh giá/thời tiết khác, không đưa chữ cho người nghe. |
| T04.2 | Q/B | S15, GP02, CT09 | Có hỏi đáp nhiệt độ/mưa, thiếu nhận xét tốt/xấu và tuyết. | Đổi nơi và dữ kiện, tách hỏi nhiệt độ khỏi hỏi đánh giá. |
| T04.3 | I/A | GP02, CT09 | Overlay ghi chưa có lượt giới thiệu riêng; câu đáp sở thích theo thẻ chưa chứng minh hành vi giới thiệu. | Bổ sung lượt giới thiệu thời tiết + thích/không thích trên dữ kiện khác CT09, không tự đổi P. |
| T04.4 | R/B | S32, S38, CT09 | Đọc lại bản tin nghe trước, thiếu tuyết; chưa đọc bản tin mới. | Chọn bản tin chưa xuất hiện ở lượt nghe, ghi dữ kiện trước phản hồi. |
| T05.1 | L/B | CT04 | CT04 mới vị trí/kích thước giả định; câu hỏi chung về nơi và đánh giá còn hẹp. | Tái dùng vị trí CT12, thay mô tả và nơi quen thuộc. |
| T05.2 | Q/B | CT04 | Hỏi đáp vị trí/kích thước chưa có sở thích hoặc đánh giá rõ. | Thêm lượt hỏi thích/không thích, không suy từ vị trí hay kích thước. |
| T05.3 | I/B | CT04, GP08, CT12 | CT12 giới thiệu tên/vị trí/kích thước nhưng chưa sở thích. | Thay thẻ và thêm một trường sở thích biến thiên, không buộc theo kích thước. |
| T05.4 | R/B | CT12 | Biển giả lập ít mẫu; tên và vị trí có thể đoán từ bố cục. | Đổi biển và cách bố trí, dùng mốc/đích chưa lộ; không đòi lộ trình nhiều bước. |
| T06.1 | M/B | F01, CT01, GP05, CT08 | Lời chào/cảm ơn/xin lỗi có mẫu; thiếu chuyển cảnh chào gặp, chia tay và gặp người mới. | Tổ chức lượt nghe–đáp phù hợp ngữ cảnh, ghi riêng hiểu và đáp. |
| T06.2 | M/A | CT01, GP05, CT08 | Yêu cầu đồ vật và giới thiệu có hỗ trợ; lựa chọn, nhờ giúp và gọi/nhận điện thoại chưa đủ. | Tách tình huống và hành vi; thử tương tác hai chiều với lựa chọn chưa biết trước. |
| T06.3 | M/A | GP01, CT05, CT07, CT08 | Nhu cầu theo phiếu không bao quát biểu đạt tâm trạng và hiểu tâm trạng người khác. | Thêm nhận biết/biểu đạt vui hay không vui trong vai hư cấu, tách nhu cầu và cảm xúc. |
| T06.4 | R/B | CT08 | Hai tin nhắn, vị trí lời lịch sự/số lượng cố định; thiếu các dạng ý nguyện và email/mạng xã hội. | Đổi ý nguyện và bố cục tin ngắn, không dùng nhãn mách đáp. |
| T07.1 | L/B | S17, CT06 | Sở thích món/uống chưa đủ muốn ăn, ai ăn, ba bữa, đánh giá, giờ/nơi. | Tái dùng CT15 như nguồn dữ kiện nhưng tạo lượt nghe riêng; hỏi thông tin biến đổi. |
| T07.2 | Q/B | CT06, GP01, S30 | Gọi đồ và hỏi sở thích chưa đủ hỏi–đáp về bữa và nấu ăn. | Tái dùng CT15 ở hai vai, không biến khả năng nấu thành tần suất. |
| T07.3 | I/B | CT06, GP01, GP09, CT15 | CT15 có giới thiệu ba bữa, sở thích, khả năng nấu; trưa/tối phụ thuộc và nhãn mạnh. | Đổi bữa độc lập, bổ sung thông tin nấu phù hợp cấp; lượt mới giảm nhãn. |
| T07.4 | R/B | CT06, S37 | Thực đơn ít mục, chưa nhãn siêu thị khác. | Dùng tên thực phẩm mới trong phạm vi từ đã học, tách chữ khỏi hình gợi đáp. |
| T08.1 | L/B | S06, S09, S14, S16, CT07, CT11 | CT11 có đích/phương tiện/giờ, ngày và buổi cố định. | Thay các trường độc lập khi có thể, thêm ngữ cảnh đi học/làm/ra ngoài. |
| T08.2 | Q/B | CT07, CT11 | Ba câu hỏi cung cấp sẵn, dữ kiện giới hạn. | Đổi vai và thứ tự, giấu câu hỏi ở lượt chuyển giao. |
| T08.3 | I/B | S09, S16, CT07, GP03, CT11 | CT11 giới thiệu ngôi mình, thiếu người nhà/bạn. | Dùng dữ kiện ngôi thứ ba hư cấu, không suy từ ngôi thứ nhất. |
| T08.4 | Q/B | CT04, GP05, GP08, CT12 | CT12 hỏi/kiểm vị trí bốn cấu hình, đích/mốc lộ. | Đổi đích và mốc, ghi phản hồi khi dự đoán sai; không nâng yêu cầu thành chỉ đường nhiều bước. |
| T08.5 | R/B | CT11 | Phiếu tàu/máy bay ít dòng, chưa đa dạng thông tin cơ bản. | Đổi phiếu, thời điểm và thông tin đích, tách đọc số Hán/Ả Rập khi phù hợp. |
| T09.1 | L/A | S08, S18, CT10 | Người bán báo giá/có hàng nhưng chưa hỏi ý định mua. | Thêm lời hỏi của người bán với khách có dữ kiện kín, kiểm hiểu ý định và giá riêng. |
| T09.2 | Q/B | S28, S08, CT10 | Hỏi giá/có hàng với tên mẫu cho sẵn. | Đổi mặt hàng và dữ kiện, không suy lượng tồn hay có giao dịch. |
| T09.3 | I/A | S18, S34, CT07, CT10 | CT10 chỉ nói ý định trước mua; giới thiệu hàng đã mua là hành vi khác còn thiếu. | Tạo lượt sau giao dịch giả lập, ghi tên/giá món đã chọn, phân biệt muốn mua và đã mua. |
| T09.4 | R/B | CT10 | Nhãn tên/giá/ngày có bố cục, tháng và kiểu ngày cố định. | Thay bố cục và trường ngày, nêu rõ loại ngày; không đoán bằng vị trí. |
| T10.1 | L/A | CT05 | CT05 báo bệnh/định khám/quan tâm; còn lời dặn ăn, ngủ, nghỉ. | Thêm kịch bản ngôn ngữ hư cấu về lời dặn thông thường; không dùng làm tư vấn y tế. |
| T10.2 | O/B | CT05 | Câu báo bệnh và muốn khám cố định, có thẻ. | Đổi dữ kiện giả định và người nhận, ghi thông báo/ý định thực tế. |
| T10.3 | O/B | CT05 | Câu thăm hỏi và quan tâm mẫu, cần biến thiên. | Đổi vai, phân biệt muốn đến thăm với lời an ủi; không suy lịch hay điều trị. |
| T11.1 | L/B | S19, S13, CT07 | Dự định cuối tuần chưa đủ sở thích hát/xem TV và các hoạt động quen thuộc. | Nghe sở thích và kế hoạch như hai trường khác nhau. |
| T11.2 | Q/B | CT07 | CT07 hỏi dự định xem phim/mua sách; thích và muốn dễ bị gộp. | Đổi vai, hỏi sở thích rồi dự định, chấp nhận hai đáp khác nhau. |
| T11.3 | I/A | GP03 | GP03 luyện muốn làm cùng ai chưa đủ giới thiệu sở thích và lịch riêng. | Tạo lượt giới thiệu từ thẻ mới có hoạt động thích và thời điểm/dự định khác. |
| T11.4 | R/B | S38, CT07 | Đọc nơi và thẻ dự định chưa đa dạng thông tin giải trí. | Dùng thông báo hoạt động giả lập có giờ/nơi thay đổi; không lộ qua mẫu. |
| T12.1 | L/B | CT03B, CT03 | CT03B nghe giờ/môn nhưng môn cố định, chưa hỏi trường. | Đổi trường và môn/giờ, kiểm nhận diện câu hỏi trước khi trả lời. |
| T12.2 | Q/B | CT03B, D04 | Hỏi giờ hai ngày, môn biết trước; thiếu trường/môn thay đổi. | Dùng thời khóa biểu nhiều lựa chọn và hai vai giữ thông tin riêng. |
| T12.3 | I/B | D02, D04 | D02/D04 giới thiệu học tiếng Trung và ngày, chưa phối hợp trường/môn/giờ. | Tái dùng dữ kiện thời khóa biểu cho lượt giới thiệu không khung câu. |
| T12.4 | R/B | CT03B | Thời khóa biểu hai dòng một môn. | Thay môn và thời điểm, hỏi theo trường thay vì ghép vị trí dòng. |
| T13.1 | L/A | CT07 | CT07 nghe dự định sau giờ; CT16 mới là thiết kế giới thiệu, không tự thành bài nghe. | Tái dùng bảng CT16 cho kịch bản nghe hỏi/giới thiệu trường, giáo viên, bạn học; ghi nghe/suy ra. |
| T13.2 | Q/A | CT07 | CT07 hỏi hoạt động/giờ; chưa hỏi trường/giáo viên/bạn học. | Dùng dữ kiện CT16 vào lượt hỏi–đáp riêng; không nhân bản 16 thẻ nếu đủ. |
| T13.3 | I/B | CT07, D02, GP03, CT16 | CT16 có lượt riêng nhưng nhãn mạnh, hoạt động sau giờ/người cùng đi cố định; thông tin trường/người hẹp. | Giảm nhãn ở lượt mới, thay đổi thông tin người/trường/hoạt động phù hợp cấp. |
| T13.4 | R/B | CT03B, CT07 | CT03B/CT07 lịch một/hai dòng; thiếu bảng học sinh. | Dùng bảng hư cấu và thời khóa biểu khác nhau, không dữ liệu cá nhân thật. |
| T14.1 | L/B | DEMO-L4, S27, S29, CT14 | CT14 có lời hỏi/giới thiệu, nghề–nơi phụ thuộc, sáng cố định. | Tạo lượt nghe chưa thấy mẫu, thay giờ và quan hệ nghề/nơi khi hợp ngữ nghĩa. |
| T14.2 | Q/B | S27, S29, D01, CT14 | Bốn câu hỏi và hai cặp nghề–nơi; câu hỏi cho sẵn. | Đổi vai và trường hỏi, giảm nhãn; không biến lương/lý do thành yêu cầu HSK1. |
| T14.3 | I/B | D01, DEMO-L4, GP09, CT14 | CT14 giới thiệu từ thẻ ngôi mình, nội dung công việc/người thân bạn còn hẹp. | Thay ngôi và dữ kiện nghề/nội dung trong phạm vi từ đã đối chiếu. |
| T14.4 | R/B | S27, S29 | S27/S29 ghép giờ/nơi; chưa đoạn nhiều trường. | Tái dùng dữ kiện CT14 tạo đoạn đọc mới có nghề, giờ, nơi; không suy từ hình. |
| T15.1 | L/A | CT06 | CT06 sở thích món không đồng nghĩa nghe giới thiệu tập quán ăn uống Trung Quốc. | Thiết kế giới thiệu/hỏi ngắn về ví dụ tập quán đã kiểm nguồn, không khái quát mọi người. |
| T15.2 | M/A | CT06 | CT06 hỏi sở thích cá nhân chưa đủ hỏi/giới thiệu tập quán hoặc sở thích người nhà. | Tách nói về tập quán có nguồn với sở thích vai giả định; có lượt hỏi hoặc giới thiệu phù hợp. |
| T15.3 | R/B | CT06 | Nhận diện tên món, ít biến thể thực đơn. | Dùng thực đơn khác có tên món/trà đã học; không buộc giá hoặc dữ kiện ngoài mục. |

## 4. Hỗ trợ không phải thực hành độc lập

| Cơ chế hiện có | Có thể ghi nhận khi chạy thực | Không được suy ra | Cách kiểm chuyển giao đề xuất |
|---|---|---|---|
| Đọc/nhắc mẫu có chữ hoặc Pinyin | Lời đọc/nhắc; phát hiện lỗi văn bản nếu có | Tự tạo câu, nghe hiểu, phát âm đúng | Ghi âm/quan sát thật với đồng ý; không gửi dữ liệu riêng lên repo; mẫu mở sau lượt đầu |
| Thẻ dữ kiện kín nhưng có nhãn/từ/cấu trúc (CT15/16) | Người nói diễn đạt từ dữ kiện; người nghe ghi từng trường | Nói tự phát; trường cố định đã được nghe; hiệu quả học | Lượt mới với dữ kiện đổi và không có khung câu; ghi nguồn tạo lời và nguồn nhận thông tin |
| Đối thoại câu hỏi cho sẵn | Hỏi–đáp có hỗ trợ | Tự đặt câu hỏi hoặc tương tác tự nhiên | Đổi vai; giấu câu hỏi, thay thông tin cần hỏi; cho quyền hỏi lại/dừng |
| Kịch bản nghe, hình, lựa chọn hoặc bản đọc lộ trước | Thiết kế nhận diện/đối chiếu | Nghe thực, phân biệt âm/thanh điệu, tốc độ hoặc phát âm | Voice thật/TTS local được ghi loại và thiết bị; người nghe không thấy chữ; ghi nghe/suy ra/chưa rõ, lần nghe và gợi ý |
| MCQ/ghép câu/nhận diện từ và tài liệu đã đọc | Nhận diện trong cấu hình đã thử | Đọc văn bản mới, nói/viết, nhớ dài hạn | Văn bản mới có dạng/giá trị thay đổi; ghi trường nghĩa trước đáp án, tách hỗ trợ hình/chữ |
| Viết/gõ phục vụ học (GP, Hanzi) | Lượt viết/gõ quan sát được | Điểm viết HSK1 hoặc nói/nghe | Tách chép, nhớ lại, tự tạo, IME và viết tay; đối chiếu danh mục Hán tự/chức năng |

Quy ước ghi nhận đề xuất: ID mục + revision, vai/tình huống giả lập, loại đầu vào, đã tiếp xúc hay chưa, lời/đáp thực, nguồn đọc mẫu/nhớ mẫu/tạo từ dữ kiện/hỗ trợ/chưa rõ; từng trường nghe/đọc/suy ra/chưa rõ; gợi ý, nghe lại, bỏ qua hoặc dừng; voice/thiết bị nếu thực sự có. Chấp nhận cách diễn đạt tương đương theo ngữ nghĩa, không exact-match hay điểm tổng. Không tạo receipt mẫu mới nếu hồ sơ đang có đủ; lưu riêng ngoài repo. Lượt chưa chạy không có kết quả. Không ép đủ thẻ, không tuyên bố độc lập thống kê.

## 5. Ưu tiên tiếp theo và khóa

1. Khóa nguồn phạm vi và đọc lại danh mục từ vựng/nhận đọc/viết/ngữ pháp theo PDF chính thức Project; đối chiếu crosswalk hiện có, các xung đột ID/phiên bản, phân biệt từ tiên quyết, nghĩa/chức năng và từ vượt cấp; không lấy lịch sử số đếm làm danh sách đã xác nhận. Kiểm thứ tự Foundation→HSK1 và ma trận 5–10 từ/buổi, ôn trước học. Không tạo CT17 mặc định.
2. Dùng lại CT09 (T04.3), CT10 (T09.1/3), CT05 (T10.1), CT08/CT01 (T06.2/3), GP03/CT07 (T11.3), CT16 (T13.1/2), CT06 (T15.1/2) theo hàng A; ưu tiên chuyển hành vi rõ ràng thay vì tăng roster. Nếu cần nội dung mới, chỉ mở lô nhỏ sau khi kiểm từ/ngữ pháp và nhận phản biện thật; đối chiếu các mục B theo tiến độ bài học. Đề xuất chưa phải câu mẫu, không nâng P.
3. Thu thực tế independent review, audio/phát âm, learner/device/IME/native accessibility/timing, rights và owner gates. [Readiness](HSK1_READINESS_AUDIT.md): 0 accepted listening theo hồ sơ, không có quan sát người học mới; không kiểm được thiết bị hoặc audio trong lượt này. Không lấy P hay CI làm phê duyệt. Không cung cấp tài liệu audit tác giả cho reviewer blind trước khi khóa phản hồi.
4. Sau đối chiếu phạm vi và thứ tự, thiết kế riêng nghe/nói/đọc/viết/chữ Hán/phát âm theo từng mục tiêu, không suy đề thi có phần viết hoặc scoring từ nhiệm vụ. Giữ Dev.20.97, desktop candidate Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, mọi pins/ID/schema/FSRS/learner data, 0đ. Không import/approve/score/migrate/merge/deploy.

Không thêm checker riêng, không đổi baseline hay overlay, runtime hoặc CI config. Chỉ tài liệu editorial và checkpoint; CI mới pending tại lúc tạo commit.
