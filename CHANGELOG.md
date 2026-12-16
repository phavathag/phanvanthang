## Pinyin UI-190 (ứng viên phát hành) · 16/12/2026

- Bảng màu GitHub/Primer-inspired cho toàn bộ giao diện Pinyin: sáng trắng/xám xanh, tối xanh đen, điểm nhấn xanh dương, nút chính xanh lá và phản hồi ngữ nghĩa. Cập nhật màu theme-color, các biểu tượng select tự chứa và kỳ vọng kiểm thử; giữ logic, bố cục, QR, bản in, tài nguyên âm thanh. Đồng bộ sáu tệp shell UI-190; CI và triển khai chưa xác nhận.

- UI-189: PR #25 đã hợp nhất; Regression #310 và Cross-browser #85 đạt, Pages #260 triển khai thành công và kiểm tra website trực tiếp.

## Pinyin UI-189 (ứng viên phát hành) · 16/12/2026

- Đồng bộ font, tiêu đề và bề mặt trung tính ở Bảng, Danh sách, Cài đặt và Kiểm tra; giữ phản hồi học tập, focus và hai theme.
- Sửa nút Kiểm tra bị che trong bố cục ngang thấp sau khi chọn âm; gộp khối media liền kề. Regression #307 và cross-browser #82 (30/30) đạt trước khi đồng bộ sáu tệp shell UI-189. CI của bản đồng bộ và triển khai chưa xác nhận.

## Pinyin UI-188 (release candidate)

- Consolidated light/dark surface and interaction palette aliases and shared selectors.
- Cross-browser checks cover resolved colors, centered tone labels, stable tile geometry and speaker animation across five viewport sizes and both themes.
- Regression #294 and cross-browser #69 passed before shell release synchronization. Release CI and live deployment remain pending. Quiz visibility after playback in short landscape remains a separate follow-up.

# Changelog

## Pinyin UI-187 (ứng viên phát hành) · 16/12/2026

Tập trung biến font, icon, bo góc, vùng tương tác 44px, khoảng cách 8px và padding. Chuẩn hóa 69 khai báo kích thước/khoảng cách/padding, giữ nguyên giá trị. Đồng bộ sáu tệp shell UI-187.

## Pinyin UI-186 (ứng viên phát hành) · 16/12/2026

Gộp các khối media liền kề, tập trung biến focus và màu chữ, tái sử dụng biến nền/viền và gộp quy tắc font 16px. Đồng bộ sáu tệp shell UI-186.

## Pinyin UI-185 (ứng viên phát hành) · 16/12/2026

Thống nhất bảng màu trung tính sáng/tối, font hệ thống, kích thước điều khiển, nút chính bo tròn và focus 2px. Giữ màu phản hồi học tập và bản in. Gộp một số khối CSS liền kề; đồng bộ sáu tệp shell UI-185.

## Pinyin UI-184 · 16/12/2026

Sửa màu nút, chữ gợi ý và nút tiếp theo khi bị vô hiệu hóa. Bổ sung kiểm thử tương phản và cập nhật cache.

## Pinyin UI-181 (ứng viên kiểm thử) · 16/12/2026

- Thiết kế lại hộp thoại kiểm tra thanh điệu: nền graphite, lớp phủ tối, nút đóng X có nhãn truy cập, ô đáp án tối và phản hồi xanh lá/đỏ, focus xanh dương, nút tiếp theo sáng. Giữ logic kiểm tra, dữ liệu, âm thanh, sao lưu và bản in; đồng bộ shell UI-181. Logic/cache cục bộ đạt 10.492 kiểm tra; bổ sung smoke Chromium cho modal, focus và năm kích thước màn hình. Chưa có kết quả Chromium/thiết bị thật hoặc triển khai.

## Pinyin UI-180 (ứng viên phát hành) · 16/12/2026

- Tăng độ rõ viền focus 2px; kiểm thử khôi phục focus khi đóng Cài đặt và quiz bằng nút hoặc Escape. Bổ sung CSS dự phòng cho dvh và :has(); giải phóng bộ đếm khoảng nghỉ khi hủy phát. PR #12–15 đã hợp nhất; Actions #203, #206, #209 và #213 đạt. Đồng bộ sáu tệp shell UI-180; kiểm thử bản phát hành còn chờ. Chưa nghiệm thu Safari, Firefox, thiết bị thật hoặc website triển khai.

## Pinyin UI-179 (đã hợp nhất) · 16/12/2026

- Rà soát tìm kiếm, lưu tiến độ, chuyển tab, âm thanh và cache. Tránh ghi lặp tùy chọn khoảng nghỉ; chuẩn hóa MIME và bổ sung kiểm thử chữ hoa/thường. Actions #187 và #190 đạt; PR #10 đã hợp nhất. PR #11 đã hợp nhất; Actions #200 đạt. Chưa nghiệm thu Safari, thiết bị thật hoặc website triển khai.

## Pinyin UI-178 (đã hợp nhất) · 16/12/2026

- Bổ sung kích thước chữ dự phòng khi không hỗ trợ cqi; gộp quy tắc thanh điệu, loa và feature query. Rà soát JavaScript sơ bộ, không xóa logic. [Actions #178](https://github.com/phavathag/phanvanthang/actions/runs/49724139283) đạt trước khi đồng bộ phiên bản shell UI-178. UI-177 đã hợp nhất main và Actions #174 đạt. UI-178 đã hợp nhất; Actions #186 đạt. Chưa xác minh Safari/thiết bị thật hoặc triển khai.


## Pinyin UI-177 (ứng viên kiểm thử) · 16/12/2026

- Khớp lại kiểm thử palette cảnh báo, danh sách, thanh điệu và ma trận với Comfort Dark. Thống nhất nền ô và nút ma trận đang chọn. Đặt loa tránh chữ, giữ kích thước thanh điệu bất biến và kiểm tra hoạt ảnh 900 ms khi phát. Tự co nhãn âm dài; xếp lại thanh chọn phạm vi nghe ở desktop và vùng học trên tablet. Đồng bộ shell; không sửa kho âm thanh, cấu trúc sao lưu hoặc bản in. [Actions #172](https://github.com/phavathag/phanvanthang/actions/runs/49722692067) đạt 10.487 kiểm tra logic/cache và Chromium smoke đầy đủ. Chưa kiểm tra Safari hoặc thiết bị thật, chưa hợp nhất main.

- Pinyin UI-146 · Màu Google Dark cho ô nhập, lựa chọn và nút chức năng. Giữ bố cục, bảng học và màu phản hồi.

## Pinyin UI-145 · 16/12/2026

- Nền xám than xanh nhẹ, bốn màu nhấn dịu, vùng tìm kiếm và luyện nghe chung một bề mặt, tiêu đề ngắn và trường chọn trung tính. Giữ nguyên logic, âm thanh, dữ liệu học và in A4. Đồng bộ phiên bản shell; kiểm thử triển khai cần xác nhận từ Actions.

## UI-143 · Giao diện đen than và bốn màu nhấn

- Đồng bộ trang học chính, Pinyin, bảng âm tiết, danh sách, thanh điệu, menu, kiểm tra, cài đặt và thông báo trên nền đen than; chữ xám sáng.
- Xanh dương cho điều hướng, nghe và chọn âm; xanh lá cho học tập, kết quả đúng và chuyển dữ liệu; vàng cho cài đặt, cảnh báo và âm khó; đỏ cho lỗi và thao tác xóa.
- Chuẩn hóa biến màu theo vai trò và bật giao diện tối cho điều khiển gốc trình duyệt. QR giữ nền trắng và bản in Pinyin giữ bố cục A4 sáng. Không đổi logic, dữ liệu học, âm thanh hoặc schema sao lưu.

- [Kiểm thử trên nhánh giao diện tối](https://github.com/phavathag/phanvanthang/actions/runs/49687350155) đã đạt 10.487 kiểm tra logic/bộ nhớ đệm và Chromium smoke trên 10 kích thước trang học chính và 15 kích thước Pinyin, gồm tương phản, tìm kiếm, âm thanh, F5, kiểm tra, chuyển QR/mã, in một trang A4 và ngoại tuyến. Chưa nghiệm thu trên Safari và điện thoại thật.

## UI-142 · Phối lại màu nền toàn website

- Đồng bộ Pinyin và trang học chính bằng nền xanh xám, thanh điều hướng xanh dương nhạt, bề mặt xanh lá và khu vực tiện ích vàng kem. Giữ đỏ cho lỗi.
- Bảng Pinyin chia sắc độ theo hàng, ô trống xanh xám, ô tìm kiếm và âm đang chọn xanh dương. Đồng bộ màu danh sách, thanh điệu, trình nghe, Cài đặt và Kiểm tra.
- Dùng biến màu tập trung trong CSS màn hình. Giữ nguyên bố cục, hình ảnh, logic học, dữ liệu, âm thanh, QR trắng và bản in A4.

- [Kiểm thử nhánh sửa màu](https://github.com/phavathag/phanvanthang/actions/runs/49685750402) đã đạt 10.487 kiểm tra logic và bộ nhớ đệm cùng kiểm thử Chromium, gồm 10 kích thước trang học và 15 kích thước Pinyin. Chưa kiểm tra màu trên màn hình thiết bị thật.

## UI-141 · Giữ vị trí học Pinyin khi đổi tab và làm bài kiểm tra

- Sửa lỗi tab cũ ghi đè âm, thanh và vị trí cuộn sau khi phục hồi bằng mã hoặc QR. Giữ bản dự phòng và cài đặt khi đồng bộ Âm khó.
- Lưu vị trí ngay trước khi mở Kiểm tra. Khi F5 giữa bài, trang trở về bảng học và không tự phát âm.
- Dùng chung logic khôi phục, bỏ thao tác lưu từ các lần bấm không liên quan và chỉ ghi nhận tìm kiếm đã nhập xong.
- Bổ sung kiểm thử nhiều tab, thử lại khi ghi thất bại và xác minh tài liệu mới sau F5. [Kết quả kiểm thử trên Chromium](https://github.com/phavathag/phanvanthang/actions/runs/49684442880).

## UI-109 - Vòng đời thông báo và sửa màu trạng thái
- UI-109: sửa cascade UI-108: selector :is chứa ID khiến token mặc định có specificity cao hơn .status.success/.status.error; dùng :where cho mặc định. UI-108 Pages 49591967867 thành công, 10.238 kiểm tra logic/cache đạt, Chromium 49591968495 lỗi palette success. Vòng đời thông báo chính: xác nhận thành công 5 giây, thông tin 8 giây; cảnh báo/lỗi giữ đến thao tác đổi phạm vi hoặc thông báo mới. Một timer có thế hệ chống callback cũ xóa thông báo mới, không viết lại live region nếu nội dung/trạng thái trùng. Playback thường vẫn ẩn, không ghi đè thông báo đang hiện; lượt phát mới xóa thông báo cũ. Thanh nhẹ chưa hỗ trợ và dữ liệu vừa phục hồi từ tab khác có cảnh báo vàng. Cài đặt/QR/phục hồi/quiz giữ thông báo inline không tự ẩn. Kết quả rỗng có role=status, aria-atomic và chỉ cập nhật khi thay đổi nội dung. Không toast đè bảng, không đổi logic học/backup/audio, dữ liệu, schema, bản in, trang chủ. Hồi quy timer giả lập, callback cũ, thông báo trùng, phân loại và quiet. CI UI-109 chưa xác nhận lúc commit.

## UI-108 - CSS thông báo theo trạng thái
- UI-108: CSS thông báo Pinyin thống nhất bằng nền nhạt, chữ đậm dễ đọc, viền 1px/viền đầu 3px, bo 9px. Xanh dương thông tin, xanh lá thao tác thành công đã xác nhận (lưu cài đặt, đánh dấu, phát mẫu quiz, QR/chép mã/phục hồi), vàng kết quả tìm kiếm rỗng, đỏ lỗi/đáp án sai; quiz đúng/sai dựa trên trạng thái đáp án sẵn có. Cập nhật class success tường minh, luôn xóa khi thông báo mới không thành công hoặc lỗi, không suy đoán từ câu chữ. Giữ live region, không tạo toast/timer, không khôi phục hàng trạng thái phát thường, không che khu học; thông báo rỗng không vẽ khung, nội dung dài tự ngắt dòng, màn hẹp giảm padding và forced-colors có viền rõ. UI-107 regression 49590389077 và Pages 49590387135 thành công. Thêm hồi quy màu, ngắt dòng, thông báo ẩn/rỗng và lỗi→thành công→lỗi khi chuyển dữ liệu. Giữ ID, bản in, dữ liệu, audio, schema sao lưu, UI chính và trang chủ. UI-108 CI chưa xác nhận lúc commit.

## UI-107 - Hiệu ứng tương tác thống nhất
- UI-107: tối ưu hiệu ứng toàn trang Pinyin theo hệ bốn màu hiện có. Nút Bảng/Danh sách/Âm khó và bộ lọc native dùng chung pulse viền trong 190ms với nút chức năng (một hiệu ứng tại một thời điểm, không scale/đổi layout); tăng nhẹ độ rõ pulse âm tiết/thanh điệu 220ms, giữ sao vàng bounce 320ms không khung. Hover/ấn cho Trang học, xóa tìm kiếm, tab; nhóm chuyển dữ liệu mở có viền xanh lá và fade 180ms, Cài đặt/quiz/kết quả fade 180ms, đáp án đúng/sai nhấn viền theo màu 240ms. Chỉ hiệu ứng bề mặt ngắn; không animate 411 ô khi render, không trì hoãn mở/đóng modal, không thêm thư viện/timer. Dùng một MediaQueryList chung, hủy pulse/sao khi bật giảm chuyển động, in, tab ẩn/pagehide; CSS reveal/quiz chỉ chạy khi cho phép chuyển động và không forced-colors. UI-106 regression 49588612804 và Pages 49588610749 thành công. Bổ sung smoke cho native filter/tab pulse, hủy nhanh, sao, reveal modal/transfer và màu quiz, bảo toàn hình học. Giữ dữ liệu/audio/schema QR/sao lưu, bản in, header/footer, màu chức năng và trang chủ. UI-107 CI chưa xác nhận lúc commit.

## UI-106 - Tăng phân cách Header/Footer
- UI-106: tăng phân cách Header/Footer bằng viền xám 1px và bóng đổ nhẹ đối xứng hướng vào nội dung (header 0 4px 12px -3px, footer 0 -4px 12px -3px, #20212426). Chỉ CSS màn hình; không đổi chiều cao/vị trí, vùng chạm, màu chức năng, dòng bản quyền tự cập nhật năm, nguồn giấy phép, responsive hay logic học. Bỏ bóng cũ yếu của header, giữ viền CanvasText trong forced-colors, không thêm animation/JS. Giữ nguyên bản in. UI-105 regression 49587673978 và Pages 49587671078 đều thành công. Bổ sung hồi quy viền và hướng bóng ở 15 viewport, kiểm tra header sạch khi in. UI-106 CI chưa xác nhận lúc commit.

## UI-105 - Footer bản quyền tự cập nhật năm
- UI-105: footer chỉ hiển thị © [năm hiện tại] Phan Văn Thắng, năm lấy từ Date.getFullYear() theo thiết bị khi mở trang, quay lại trang lưu cache hoặc focus; không cần mạng/timer, fallback HTML 2026. Thu gọn thanh footer còn tối thiểu 36px, bỏ style/link tương tác cũ. Chuyển nguồn âm thanh sang Cài đặt → Thông tin và giấy phép; giữ link ATTRIBUTION, tác giả Audio-CMN và CC BY-SA 4.0, nêu rõ bản quyền website không thay thế giấy phép bên thứ ba. UI-104 Pages 49585901643 thành công, logic/cache 10.238 kiểm tra đạt; Chromium 49585904475 lỗi assertion chiều rộng 1024×600 vì thanh cuộn 15px (header/footer 1009px đúng chiều rộng khả dụng, không chồng lấp). Đo theo documentElement.clientWidth và vẫn kiểm tra không tràn ngang, không chồng, footer ở đáy; thêm kiểm tra năm giả lập 2031, quay lại pageshow, link nguồn đúng vị trí. Giữ màu, header, bộ lọc gộp, logic học, audio, QR/sao lưu, trang chủ và bản in. UI-105 CI chưa xác nhận lúc commit.

## UI-104 - Thanh header và footer độc lập
- UI-104: theo yêu cầu bố trí header/footer riêng trên trang Pinyin. Header giữ Trang học, tiêu đề, Cài đặt; footer chuyển ra ngoài main thành thanh trắng toàn chiều rộng, đường phân cách mảnh, chỉ giữ liên kết nguồn âm thanh/giấy phép sẵn có, không thêm link Pinyin hoặc nút dư. Cả hai theo luồng bố cục (không fixed đè nội dung), đồng bộ chiều rộng tối đa và safe-area; footer ở đáy khi đủ chỗ, trang cuộn khi quá thấp. Main dùng min-height:min-content, chart giữ tối thiểu 180px và size containment để tránh danh sách dài làm phình trang; landscape hai cột một hàng, không nhốt footer trong cột phải. UI-103 Actions 49584085036: 10.238 kiểm tra logic/cache đạt; lỗi tiếp theo là nhãn phạm vi nghe ở 640×360 thiếu 2.14px, tăng tỷ lệ select/nghe lên 2:1 và giảm padding select trên landscape. UI-103 Pages 49584080611 thành công. Kiểm tra mô hình bố cục Chromium cục bộ 10 viewport: header/footer không chồng chart, footer ở đáy, cuộn khi thiếu chỗ; không phải smoke toàn app. Thêm hồi quy hình học header/footer trong 15 viewport. Giữ ID, 4 màu, bộ lọc gộp, dữ liệu/audio/QR/sao lưu, trang chủ và CSS in. CI UI-104 chưa xác nhận lúc commit.

## UI-103 - Ổn định responsive và vùng chạm
- UI-103: rà soát responsive, UI-102 regression 49582574725 đạt 10.238 kiểm tra logic/cache nhưng Chromium lỗi hit-test tab Danh sách tại desktop 1280×800 (hình học khớp). Tái hiện lỗi bằng Chromium cục bộ với fixture thanh tab: select trong suốt kế thừa bo góc, khiến điểm bấm sát góc bị lọt; bỏ bo góc riêng lớp select, giữ nguyên bo góc bề mặt, vùng 44px và bàn phím native. Tinh chỉnh cột tab theo container ≤360px, giữ bộ lọc gộp, nhãn nhóm/count và 4 màu. Gộp ba media query landscape cũ; màn ngang dưới 640px xếp dọc cho phép cuộn, 640–1000px mới chia hai vùng khi cao ≤500px, giảm min-height landscape và giữ safe-area. Fixture Chromium cục bộ đạt 15 viewport × 4 trạng thái caption, stress số âm khó 1644 và 5 điểm hit-test; đây không phải smoke toàn ứng dụng. Bổ sung CI kiểm tra 15 viewport, 5 điểm bấm thực trong mỗi trạng thái và tọa độ phần tử nhận chạm, xác minh ngưỡng chia cột. UI-102 Pages 49582572493 thành công. Không đổi logic học, dữ liệu, audio, QR/sao lưu, trang chủ hoặc CSS in. CI UI-103 chưa xác nhận lúc commit.

## UI-102 - Ổn định và tối ưu nút Danh sách gộp
- UI-102: ổn định nút Danh sách/lọc gộp, không thêm bộ lọc riêng. UI-101 Pages 49580877595 thành công, 10.236 kiểm tra logic/cache đạt; Chromium 49580880321 dừng ở vùng picker 320×568. Tách select native trong tab khỏi CSS field/chevron cũ, phủ chính xác cả viền 1px bằng inset, giữ 44px và font 16px, chỉnh icon nhỏ gọn, focus trên tab; xóa quy tắc toolbar nhiều cột và hàng lọc cũ. Giữ các option native khi chuyển Bảng/Danh sách/Âm khó, chỉ đổi placeholder và text count; tái sử dụng nhóm kết quả khi không bị thu hẹp. Chuyển nhóm trực tiếp từ chế độ khác bằng một lượt render, giữ truy vấn, hủy audio khi đổi phạm vi, không chọn âm ngoài nhóm. Bổ sung hồi quy số lần render, bảo toàn option, đo vùng bấm và hit-test tại 10 viewport, chẩn đoán tọa độ nếu lỗi. Giữ hệ bốn màu, ID, dữ liệu/audio/schema QR/sao lưu, bản in và trang học chính. CI UI-102 chưa xác nhận lúc commit.

## UI-101 - Gộp Danh sách và lọc thanh mẫu
- UI-101: gộp Danh sách và bộ lọc vào đúng một ô tab, bỏ hàng select riêng trên mọi kích thước. Dùng select native trong toàn vùng tab (không menu tự dựng); nhãn Danh sách và mũi tên luôn hiện, khi lọc hiển thị nhóm/số kết quả gọn bên dưới trong cùng tab. Chọn Tất cả hoặc thanh mẫu từ Bảng/Âm khó đi thẳng vào Danh sách tương ứng; giữ truy vấn, không tự phát âm, nhóm rỗng, khóa chế độ khi resize, màu xanh dương tab đang dùng. Giữ ID groupJump/workspaceListTab, chỉ thêm workspaceListGroup; không đổi bảng màu, dữ liệu, audio, schema sao lưu/QR, bản in và trang chủ. UI-100 regression 49579223609 và Pages 49579221452 thành công. Bổ sung hồi quy native picker luôn truy cập được, nhóm trực tiếp từ Bảng, caption, hình học tab trên 10 viewport. CI UI-101 chưa xác nhận lúc commit.

## UI-100 - Bộ lọc Danh sách gọn và rõ trạng thái
- UI-100: tối ưu riêng bộ lọc Danh sách, giữ bảng màu bốn họ UI-98. Tất cả nhóm dùng nền trắng/chữ xám/viền trung tính; nhóm được chọn dùng xanh dương nhạt, chữ xanh đậm, viền xanh, tiêu đề nhóm đồng bộ. Focus rõ, chiều cao 44px, không thêm hàng nút hoặc khung. Toolbar căn theo chiều rộng thực của chart qua container query: chart từ 800px có bộ lọc sát tab, Kiểm tra bên phải; chart hẹp dùng bộ lọc một hàng dưới tab. Giữ count, khóa Danh sách khi resize, truy vấn và schema. UI-99 Pages 49578169396 thành công; regression 49578174418 phát hiện worker dùng kiểm tra chuỗi con khiến ui-99 khớp ui-999, Chromium chưa chạy. UI-100 so khớp chính xác giá trị thuộc tính href/src của bốn tài nguyên; thêm hồi quy phiên bản dài hơn có cùng tiền tố và một tài nguyên lệch phiên bản. Bổ sung kiểm tra màu bộ lọc đã chọn/xóa, vùng chạm và nhãn dài. Giữ dữ liệu/audio/QR/bản in/trang chủ. CI UI-100 chưa xác nhận lúc commit.

## UI-99 - Tối ưu bộ lọc Danh sách Pinyin
- UI-99: chỉnh nhẹ Pinyin, giữ nguyên bốn màu UI-98 (Actions 49576929291 và Pages 49576925370 đều thành công). Bộ lọc nhóm chuyển từ khu Khám phá sang toolbar Danh sách, nằm cạnh tab trên desktop và dưới tab trên màn hình hẹp. Lựa chọn nhóm chủ động khóa chế độ Danh sách khi xoay/đổi kích thước, tránh mất lọc do tự chuyển sang Bảng. Khi tìm kiếm, nhãn nhóm hiển thị số kết quả phù hợp, kể cả 0; vẫn chọn được mọi nhóm, giữ nguyên từ khóa và lựa chọn, xóa tìm kiếm trả lại tổng số. Cập nhật text option tại chỗ, không dựng lại picker khi đổi số. Bổ sung hồi quy cho resize, nhóm rỗng/khớp, đếm kết quả, xóa tìm kiếm và không tự phát âm. Giữ ID, bảng màu, dữ liệu 411 âm tiết, sao, audio, sao lưu/QR, bản in và trang chủ; CI UI-99 chưa xác nhận lúc commit.

## UI-98 - Bốn màu tối giản
- UI-98: hoàn thiện bốn họ màu lấy cảm hứng từ Google. Giữ xanh dương cho hành động/lựa chọn, xanh lá cho luyện tập/kết quả đúng, đỏ cho lỗi/sai. Thêm vàng #FBBC04 cho sao Âm khó, nét vàng đậm #946200 để dễ nhìn trên nền trắng; không thêm khung/nền bên ngoài, giữ hiệu ứng. Cài đặt/In và select cài đặt dùng vàng nhạt #FEF7E0 với chữ #7A4F00. Nền trắng/xám trung tính; không đổi bố cục, logic, âm thanh, dữ liệu, QR/sao lưu, trang học hoặc bản in. UI-97 regression 49576321163 và Pages 49576320065 đã thành công; bổ sung kiểm thử màu vàng, độ tương phản, nét sao; UI-98 CI chưa xác nhận lúc commit.

## UI-97 - Giao diện ba màu tối giản
- UI-97 · Three-color study: theo yêu cầu chỉ dùng ba họ màu nhấn lấy cảm hứng từ Google: xanh dương (#1967D2) cho hành động chính, lựa chọn và sao; xanh lá (#137333) cho luyện tập/kiểm tra đúng; đỏ (#B3261E) cho lỗi/sai. Nền trắng và xám trung tính, giảm các sắc nền thẻ; bỏ vàng/nâu/tím/kem trong giao diện màn hình, đồng bộ icon select SVG và theme-color. Giữ cấu trúc, trạng thái sao không khung, hiệu ứng, dữ liệu, audio, schema sao lưu/QR, trang học chính và bản in A4 nguyên màu cũ. UI-96 Actions 49575433089 và Pages 49575429626 thành công. Cập nhật kiểm thử palette, độ tương phản và màu đúng/sai; UI-97 CI chưa xác nhận lúc commit.

## UI-96 - Warm Jade Study và ổn định hộp thoại
- UI-96 · Warm Jade Study: phối lại màu riêng Pinyin, nền kem #F7F5F0, chữ xanh than #263B35, Nghe xanh ngọc #266653, Cài đặt kem đào #FBEAD9, Kiểm tra tím lavender #EEE7FA, chuyển thiết bị mint #E1F1EA; phạm vi nghe mint, nhóm sage, tab đang chọn xanh lam. Thẻ desktop có sắc nền rất nhẹ theo chức năng, mobile giữ thẻ gộp; giữ màu đầu bảng, hàng, ô đang chọn, sao vàng, phản hồi đúng/sai và CSS in. UI-95 Actions 49574523469: 10.233 kiểm tra logic/cache đạt, 10 viewport vượt bước hình học, lỗi tiếp theo ở chuyển từ quiz sang settings desktop; Pages 49574521411 thành công. UI-96 xử lý kết thúc quiz đồng bộ khi đóng, bảo vệ sự kiện close đến muộn, settings không bị chặn bởi state quiz cũ; kích thước dialog bám viewport, kiểm thử chuyển trong cùng tác vụ và chẩn đoán hình học/độ tương phản chữ. Không đổi dữ liệu, audio, schema QR/sao lưu, trang học chính. CI UI-96 chưa xác nhận lúc commit.

## UI-95 - Ổn định và tinh gọn Pinyin Workspace
- UI-95: khắc phục bố cục UI-94 ở desktop 1440×900 (Actions 49573669749: 10.233 kiểm tra logic/cache đạt, Chromium dừng ở kiểm tra ba vùng). Loại căn giữa theo trục dọc của grid trình phát cũ; các vùng desktop giãn cùng chiều cao, nội dung vẫn căn giữa. Mobile/màn hình xoay thấp dùng chung thẻ học-nghe, bỏ khung lặp ở khu tìm kiếm và khung con để tiết kiệm chiều cao. Dọn quy tắc toolbar theo bộ lọc cũ đã chuyển sang Khám phá. Giữ vùng chạm, màu, hiệu ứng, 411 âm tiết, audio, sao lưu/QR, CSS in và trang chủ. Kiểm thử tab Âm khó/Danh sách bằng thao tác thật và bổ sung số đo/chẩn đoán căn mép trên-dưới ở 10 viewport; CI UI-95 chưa xác nhận lúc commit. UI-94 Pages 49573665926 đã triển khai thành công.

## UI-94 - Nhãn lọc nhóm gọn trên màn hình nhỏ
- UI-94: sửa màu viền select theo vai trò (đã hợp nhất cùng UI-93) và rút gọn nhãn nhóm thành dạng “Không thanh mẫu (12)”, giữ số âm tiết, cỡ chữ và vùng chạm. UI-93 Actions 49573404996: 10.233 kiểm tra logic/cache đạt, Chromium báo nhãn nhóm rộng 270px nhưng chỉ có 244px ở 320×568. Sửa nhãn thực tế và cập nhật fixture kiểm tra độ vừa; tăng phiên bản cache đồng bộ. Chưa xác nhận CI UI-94.

## UI-93 - Pinyin Learning Workspace
- UI-93 · Pinyin Learning Workspace: thay đổi cấu trúc riêng trang Pinyin trên nền UI-92. Desktop rộng có ba vùng Khám phá (tìm và lọc nhóm), Âm tiết đang học (âm lớn, sao và bốn thanh), Luyện nghe (phạm vi, Nghe/Tạm dừng, tiến độ). Tablet chia hai cột học/điều khiển; mobile xếp dọc, Cài đặt chuyển lên header, landscape giữ bảng bên cạnh khi đủ rộng. Ba nút Bảng/Danh sách/Âm khó thay select hiển thị; dùng lại state và handler cũ, đồng bộ số âm khó và aria-pressed. Kiểm tra luôn truy cập được từ toolbar kể cả chưa chọn âm. Không thêm lại mũi tên, dòng trạng thái phát âm thường lệ hoặc nút Dừng. Giữ dữ liệu, màu bảng, audio, logic học, schema sao lưu/QR và bản in A4; chỉ thay điều hướng hiển thị, CSS và đồng bộ version shell. Bổ sung kiểm thử tab và hình học ba vùng trên 10 viewport; CI/trình duyệt thiết bị thật chưa xác nhận tại thời điểm commit.

## UI-92 - Modern Study Workspace
- UI-92 · Modern Study Workspace: thiết kế lại bề mặt toàn trang học và Pinyin với nền xám xanh #F3F6FA, thẻ trắng, chữ slate, điểm nhấn teal #17675F, xanh lam/tím theo chức năng. Làm mới điều hướng desktop/mobile, hero, thống kê, thẻ học, quiz, hồ sơ, trình nghe, bảng/danh sách, select, modal và màn hình cài đặt hai cột ở desktop. Nút Nghe nổi bật teal, giữ các màu nhận diện bảng, ngôi sao không nền, hiệu ứng loa và kích thước chạm. Mở rộng phạm vi nghe trên màn hình hẹp; giữ SVG nội bộ, không tải font/CDN. UI-91 CI 49569329567: 10233 kiểm tra logic/cache đạt, browser smoke chưa đạt focus select 320×568 dù activeElement đúng và kích thước ổn định. UI-92 thêm trạng thái focus bằng sự kiện focusin/out chỉ phục vụ hiển thị và mô phỏng focus trong CDP; cập nhật kiểm thử màu và giữ kiểm tra hình học. Chưa xác nhận browser CI UI-92. Không sửa dữ liệu, schema sao lưu, audio, nội dung giáo trình, bản in hoặc điều hướng chức năng.

## UI-91 - Phối màu select và cải thiện responsive
- phối màu select theo vai trò: Kiểu hiển thị xanh lam pastel, Thanh mẫu xanh sage, Phạm vi nghe xanh lá, Cài đặt và mục tiêu học màu kem. Viền, chữ, mũi tên SVG nội bộ và vòng focus đồng bộ theo từng vai trò; ô tìm kiếm giữ nền trắng, danh sách option vẫn dùng native. Tăng chiều rộng tương đối của phạm vi nghe, nới cột trình phát desktop/landscape, bộ lọc xuống hàng khi vùng bảng ≤650px, cài đặt tự chia cột. Thêm kiểm thử màu select và nhãn dài ở 10 viewport. UI-90 Actions 49568177569: 10233 kiểm tra logic/cache đạt; Chromium không đạt focus mục tiêu ở 320×568. UI-91 bổ sung chờ ổn định style, đo sai số subpixel và xuất chẩn đoán focus; không bỏ kiểm tra. Chưa xác nhận nguyên nhân gốc hoặc kết quả CI UI-91 tại thời điểm commit. Giữ nguyên dữ liệu, logic, sao lưu, âm thanh, CSS in và màu bảng.

## UI-90 - Đồng bộ input, font và icon responsive
- đồng bộ hệ font và icon co giãn trên trang học chính và Pinyin, giữ cỡ chữ nhập tối thiểu 16px, vùng chạm 44px; loa, sao và icon nút tăng trong giới hạn theo chiều rộng. Thêm phản hồi hover/focus không dịch chuyển, vòng focus dịu, mũi tên select SVG nhúng, trạng thái readonly/disabled, căn icon tìm kiếm/xóa và chữ nút; hỗ trợ giảm chuyển động và forced colors. Bộ lọc tự xuống hàng theo chiều rộng thực của bảng. Giữ nguyên bảng màu chức năng, thanh mẫu/vận mẫu, logic, dữ liệu, sao lưu, âm thanh và CSS in. Bổ sung kiểm thử focus, icon và vùng chạm trên 10 viewport; chưa chạy trình duyệt hoặc nghiệm thu thiết bị thật tại thời điểm commit. UI-89 Actions 49566452830 thành công.

## UI-89 - Bố trí lại giao diện luyện Pinyin
- tối ưu bố cục sau khi bỏ điều hướng trước/sau và thông báo phát âm thường lệ. Giảm khoảng đệm trên màn hình rộng; dành chiều ngang cho bốn thanh, gom âm tiết/ngôi sao ở cột trái và thanh điệu/phạm vi nghe ở cột phải trên màn hình trung bình đủ cao. Thanh công cụ màn hình rộng gom bộ lọc bên trái và Kiểm tra bên phải. Màn hình dọc thấp để bảng tự giãn theo phần chiều cao còn lại (tối thiểu 180px). Giữ nguyên màu thanh mẫu/vận mẫu, hiệu ứng, âm thanh, dữ liệu, sao lưu/QR, bản in và giao diện trang học. Bổ sung kiểm tra hình học toolbar/bảng trên 10 viewport trong CI; chưa chạy Chromium/thiết bị thật ở lần chỉnh này.

## UI-88 - ẩn dòng thông báo phát âm
- Bỏ dòng thông báo hiển thị khi chuẩn bị, phát, tạm dừng và hoàn thành âm thanh thường lệ, không để khoảng trống bên dưới. Giữ lỗi, cảnh báo, kiểm tra, loa và tiến độ. Thêm kiểm thử xác nhận dòng thông báo ẩn sau phát audio online/offline. UI-87 Actions 49564699489 đạt.

## UI-87 - tối ưu bố cục sau khi bỏ mũi tên
- Đặt ngôi sao cùng hàng với âm tiết, căn giữa cụm, bỏ hàng và wrapper riêng; vùng bấm 44 px và hiệu ứng sao không đổi. Tăng không gian thanh điệu trên desktop/tablet, giảm chiều cao player mobile, cân bằng nút Nghe và phạm vi. Giữ màu, loa, dữ liệu và A4. Bổ sung kiểm tra hình học 10 viewport. UI-86 Actions 49563958034 đạt.

## UI-86 - bỏ nút trước/sau âm tiết
- Gỡ hai mũi tên điều hướng âm tiết, dọn mã không dùng, căn giữa phần âm tiết/ngôi sao. Giữ nghe liên tục, nút chuyển QR và câu kiểm tra, các chức năng còn lại. Cập nhật kiểm thử 20 nút chức năng. UI-85 Actions 49563399811 thành công.

## UI-85 - căn giữa chữ khi chưa phát và tiết chế bảng màu
- Chữ đứng chính giữa khi không có loa; ô phát/tạm dừng mở hàng loa trên chữ, căn giữa cả cụm, giữ chiều cao và chuyển tiếp 130 ms. Phối xanh dương xám, lá dịu, lavender, kem, ngọc và trung tính ít bão hòa; đồng bộ trang học. Sửa viền CSS chung ghi đè màu nút chức năng của UI-84. Bổ sung kiểm thử căn giữa ở mọi trạng thái, giữ các kiểm thử 10 viewport, A4, dữ liệu, âm thanh và QR.

## UI-84 - loa trên chữ và tinh chỉnh responsive
- Loa/tạm dừng nằm hàng riêng phía trên chữ, 20/19 px, tất cả thanh điệu căn cùng hàng, không xô chữ khi thay đổi phát. Tinh chỉnh viền màu, độ tương phản, chữ phụ và line-height, nhấn phản sáng bên trong 190/220 ms; trang học đồng bộ nút nghe xanh lá. Kiểm thử 10 viewport, nhãn Pinyin dài, tọa độ loa/chữ, 6 route; giữ màu đầu bảng, nền trắng, chức năng, dữ liệu và A4. UI-83 Actions 49561351306 đã đạt.

## UI-83 - phối màu theo vai trò, hiệu ứng và font responsive
- Cả trang học và Pinyin: font hệ thống chung, thang chữ rem/clamp theo màn hình, tối ưu vùng hẹp và bố cục. Xanh dương cho học/ôn, xanh lá cho nghe/học mới, tím nhạt cho kiểm tra, kem ấm cho cài đặt/in, xanh ngọc cho chuyển dữ liệu, trung tính cho điều hướng. Hiệu ứng mới nhấn/viền chân mờ 200–240 ms, không nảy hay vòng sáng ngoài, hỗ trợ giảm chuyển động. Giữ bảng trắng, màu tiêu đề, biểu tượng, dữ liệu và A4. Kiểm thử thêm 7 viewport và 6 route trang học; UI-82 Actions 49559506264 thành công.

## Pinyin - cân loa và đồng nhất ô học
- UI-82: dành chỗ loa 19/18 px bên phải chữ, căn giữa cả cụm, giữ vị trí chữ qua idle/playing/paused; tự điều chỉnh chữ dài theo độ rộng ô. Ô học xanh dương pastel, nút chức năng vẫn xanh lá. Bảng nền trắng, Danh sách/Âm khó có nền xanh dương khi chọn; chung hover, nhấn, focus và pulse viền 340 ms. Đọc màu animation trực tiếp từ CSS, giữ ngôi sao, màu đầu bảng và dữ liệu. Thêm browser smoke cho vị trí ổn định và pulse list/review. UI-81 Actions 49558224869 đã đạt.

## Pinyin - căn loa ngang chữ thanh điệu
- UI-81: loa/tạm dừng 19 px desktop, 18 px mobile, nằm cùng hàng bên phải chữ, căn giữa dọc với khoảng cách 4 px; bỏ định vị góc trên. Giữ sóng âm, trạng thái phát, ngôi sao 26 px, màu sắc, bố cục bảng và dữ liệu. Bổ sung kiểm tra kích thước/căn hàng. UI-80 Actions 49557658624 đã đạt.

## Pinyin - tăng kích thước biểu tượng và đồng bộ màu ôn tập
- UI-80: loa/tạm dừng 16 px desktop, 15 px mobile; sao 26 px, giữ vùng bấm 44 px không khung. Danh sách và Âm khó dùng nền xanh lá cho ô đang chọn như thanh điệu, hover đồng bộ; bỏ màu đào cũ trong Pinyin. Giữ nền bảng trắng, màu vận mẫu/thanh mẫu, hiệu ứng và dữ liệu. Thêm kiểm tra kích thước biểu tượng và màu ôn tập. UI-79 Actions 49557062405 đã đạt.

## Pinyin - thiết kế lại hiệu ứng nút bấm
- UI-79: bỏ bounce co giãn và ripple ngoài ở nút chức năng; hover nâng 0,5 px, nhấn lún 1,5 px, nhả mượt 110 ms và phản sáng bên trong 210 ms. Không thay kích thước, màu nhận diện hoặc màu kết quả quiz; giữ hiệu ứng riêng của âm tiết, thanh điệu và sao. Hover chỉ dùng với con trỏ tinh, tôn trọng giảm chuyển động. Kiểm thử replay xác nhận không có scale/transform trong animation nhả. UI-78 Actions 49556205957 đã đạt.

## Pinyin - hoàn thiện hiệu ứng hover và click
- UI-78: tách hover/active tránh xung đột khi nhấn chuột, giữ màu phản hồi quiz, thêm vòng sáng xanh lan 5 px và mờ dần cùng bounce 280 ms; điều chỉnh kiểm thử đo kích thước bố cục không tính transform. Không đổi chức năng hoặc dữ liệu.

## Pinyin - hiệu ứng nút chức năng
- UI-77: nút chức năng hover nổi 1 px, nhấn lún 2 px/co 97%, thả tay nảy 1,035× trong 280 ms; tăng bóng và màu hover/active, giữ màu đúng/sai của quiz, không ảnh hưởng bố cục. Một animation dùng chung, không chồng khi nhấp liên tiếp; bỏ qua nút vô hiệu và giảm chuyển động. Giữ hiệu ứng ô học, sao, bản in và dữ liệu. UI-76 Actions 49553874526 thành công; bổ sung browser smoke.

## Pinyin - tăng hiệu ứng tương tác ô học
- UI-76: viền lan nhẹ trong ô bảng và vòng sáng + nảy chữ 1,14× ở nút thanh điệu sau nhấp, 340 ms; tăng phản hồi hover, nhấn chữ 91%. Hủy animation cũ khi nhấp tiếp hoặc đổi lựa chọn, tránh chồng hiệu ứng; không tô nền bảng, không đổi kích thước, không chạy khi tự luyện hoặc giảm chuyển động. Bổ sung browser smoke cho lặp nhấp và hủy animation. UI-75 Actions 49552734900 thành công.

## Pinyin - tinh chỉnh trạng thái âm tiết và thanh điệu
- UI-75: nền ô bảng vẫn trắng, viền và chữ chọn xanh lá; nút thanh điệu chọn nền xanh pastel. Hover và nhấn phản hồi bằng viền, màu và chuyển tiếp 130–160 ms; chữ thanh điệu thu 94% khi nhấn, không đổi kích thước ô. Tôn trọng giảm chuyển động, giữ màu tiêu đề bảng, Danh sách/Âm khó, ngôi sao, loa, bản in và dữ liệu. UI-74 Actions 49552101148 đã đạt. Bổ sung kiểm tra màu và giảm chuyển động.

## Pinyin - giữ màu thanh mẫu và vận mẫu
- UI-74: khôi phục hàng thanh mẫu xanh trời và cột vận mẫu xanh lá nhạt theo UI-72; các ô âm tiết, ô trống và ô đang chọn vẫn trắng theo UI-73. Đồng bộ bản in, cập nhật kiểm thử màu và phiên bản bộ nhớ đệm. Không thay đổi chức năng hoặc dữ liệu.

## Pinyin - nền trắng toàn bộ bảng (2026-12-15)
- UI-73: bỏ nền màu tiêu đề, ô trống, hàng xen kẽ, kết quả tìm kiếm và ô đang chọn trong bảng. Chỉ dùng nền trắng, giữ lưới, chữ và viền lựa chọn/tìm kiếm. Bản in nền trắng. Không đổi các màu ngoài bảng, favicon, chức năng hoặc dữ liệu. Bổ sung kiểm tra computed style các trạng thái và bản in. UI-72 Actions run 49550277612 đã thành công.

## Nhận diện trang học và Pinyin (2026-12-15)
- UI-72: dùng ảnh cặp đôi do chủ dự án cung cấp làm favicon WebP 64×64 cho cả hai trang; phối màu theo ảnh (kem ấm, xanh lá, xanh trời, đào, nâu; sao hổ phách). Đổi màu, không đổi bố cục/chức năng. Giữ bản in A4 và QR tương phản đen trắng. Sửa kiểm thử QR bị khóa cứng UI-70; cập nhật kiểm tra màu và khả năng giải mã favicon.

## Pinyin - tinh gọn bản in A4 (2026-12-15)
- UI-71: bỏ dòng tác giả trong bản in, chỉ giữ tiêu đề và bảng 411 âm tiết; lề 10 mm, tăng khoảng cách tiêu đề và cân chiều cao hàng, không in bộ điều khiển. Thêm hướng dẫn tắt header/footer trình duyệt. Kiểm thử Chromium in PDF một trang và giữ nguyên trạng thái học. Không đổi sao lưu tự động, QR/mã, dữ liệu hoặc giao diện học ngoài dấu phiên bản.

## Pinyin - sửa lỗi tồn đọng và tối ưu luồng lưu/chuyển dữ liệu (2026-12-15)
- UI-70: sửa lỗi focus/pageshow gọi hàm sao lưu đã xóa; sửa kiểm thử CSS phân biệt nút bật/tắt. Dùng chung một vùng thông báo chuyển thiết bị và hàm xác thực snapshot; giảm cấp phát CRC-32, dùng lại lịch sử đã kiểm tra, bỏ metadata mốc không còn dùng, tách debounce ghi workspace 250 ms khỏi sao lưu 1,2 s (flush cả hai khi rời trang). Ngăn thay thế khi tab khác ghi trong lúc xác nhận, dừng lượt phát cũ sau lần phục hồi từ tab khác. Không cho nhập mã còn thiếu QR, xóa mã gửi cũ khi tạo thất bại hoặc đóng Cài đặt, dừng camera khi rời trang. Không khôi phục nút sao lưu/JSON; giữ dữ liệu cũ, 10 mốc tự động, QR/mã, giao diện và cache audio.

## Pinyin - tinh gọn Cài đặt, giữ sao lưu nền (2026-12-15)
- UI-69: bỏ toàn bộ khu vực Sao lưu/Phục hồi, mốc riêng, Hoàn tác và Nhập/Xuất JSON khỏi Cài đặt; xóa mã giao diện và trình xử lý tệp không dùng. Sao lưu tự động vẫn chạy ngầm, giữ tối đa 10 mốc v5, không xóa dữ liệu hoặc bản sao lưu cũ. Bản dự phòng trước khi nhận dữ liệu tiếp tục được giữ nội bộ. Chuyển dữ liệu qua QR/mã vẫn đầy đủ, kiểm tra và xác nhận trước khi thay thế. Không có giao diện chọn lại mốc cục bộ trong phiên bản này.

## Pinyin - chuyển dữ liệu QR và mã sao lưu không cần máy chủ (2026-12-15)
- UI-68: thêm Chuyển dữ liệu giữa thiết bị trong Cài đặt. Mã PVT1 chứa bản chụp v5 đầy đủ (không gồm lịch sử sao lưu, mã nguồn hoặc audio), nén gzip bằng API trình duyệt khi hỗ trợ; chế độ tương thích không nén. QR được tạo và quét cục bộ bằng thư viện MIT/Apache-2.0 đi kèm (QR-LICENSES.txt), không dùng CDN hay máy chủ lưu trữ. Chia QR thành các phần tối đa 650 ký tự, nhận không cần đúng thứ tự, loại phần trùng, không trộn bản chụp khác nhau, kiểm tra CRC và giới hạn giải nén 64 KB. Camera chỉ mở khi người dùng yêu cầu, dừng khi rời Cài đặt/ẩn trang; dùng mã sao chép nếu không có camera. Xác nhận trước khi thay thế dữ liệu; giữ bản dự phòng và lịch sử cục bộ. Không phải đồng bộ liên tục, mã không mã hóa; chỉ chia sẻ giữa thiết bị tin cậy. Service worker lưu thư viện QR để hoạt động ngoại tuyến sau lần tải đầy đủ.

## Pinyin - sao lưu tự động và lịch sử phục hồi (2026-12-15)
- UI-67: bật sao lưu tự động cục bộ mặc định, lưu sau 1,2 giây không có thay đổi hoặc khi rời trang; giữ tối đa 10 mốc v5 khác nhau (không trùng nội dung), kiểm tra CRC/kích thước từng mốc, chọn phục hồi chính xác không gộp. F5 không tự tạo mốc mặc định đè lịch sử có sẵn; lỗi lưu giữ lịch sử trước đó, mốc hỏng bị loại khỏi lựa chọn. Giữ mốc thủ công cũ riêng, Hoàn tác và Nhập/Xuất JSON trong mục tùy chọn. Dữ liệu tự động chỉ nằm trên trình duyệt; chưa bật đồng bộ cloud. Đề xuất đồng bộ qua đăng nhập và backend riêng, phiên bản hóa snapshot, kiểm tra xung đột, quyền truy cập theo người dùng và lưu offline. Không đưa khóa bí mật vào GitHub Pages.

## Pinyin - khắc phục lỗi đồng bộ và phục hồi (2026-12-15)
- UI-66: đồng bộ giọng/tốc độ/thứ tự/phạm vi giữa các tab theo trường chỉnh sửa thực sự; giữ thao tác chưa lưu khi lỗi bộ nhớ, bỏ khi có lần phục hồi mới. Ngăn click sao và kết quả quiz cũ ghi đè snapshot đã phục hồi; đóng quiz cũ khi tab khác phục hồi. Giữ vị trí cuộn Âm khó khi đồng bộ không đổi lựa chọn. Khóa Quay lại/In/các điều khiển cài đặt trong lúc đọc tệp; kiểm tra kích thước bản dự phòng và cache kết quả kiểm tra JSON cục bộ theo nội dung. Giữ giao diện và schema sao lưu hiện có.

## Pinyin - lưu cài đặt qua F5 và màn hình Cài đặt riêng (2026-12-15)
- UI-65: đổi Tùy chọn thành Cài đặt toàn màn hình, tách khỏi bố cục học, modal native nền đục và chặn tương tác nền, Quay lại/Esc, nhóm Phát âm và luyện nghe / Sao lưu và phục hồi / In bảng. Lưu giọng, tốc độ, thứ tự luyện và phạm vi nghe ngay cả khi chưa từng phục hồi; đọc bản cũ và workspace v4/v5. Giữ màn hình Cài đặt và mục JSON đang mở qua F5 trong cùng tab bằng sessionStorage (không đưa trạng thái điều hướng vào tệp sao lưu). Không tự phát; khi vào Cài đặt dừng lượt nghe; in đóng Cài đặt để in bảng như cũ. Giữ màu, dữ liệu, schema sao lưu, phục hồi thay thế, bản dự phòng và kho âm thanh. Bổ sung kiểm thử F5 trước/sau phục hồi, modal trên mobile/desktop và cài đặt lưu độc lập.

## Pinyin - sao lưu và phục hồi không cần tệp (2026-12-15)
- UI-64: Sao lưu/Phục hồi trực tiếp trên cùng trình duyệt, không cần tệp. Lưu một bản chụp v5 riêng khỏi dữ liệu học hiện tại, kiểm tra CRC-32/kích thước; hiển thị thời điểm và số Âm khó, khóa phục hồi nếu không có bản hợp lệ. Xác nhận khi thay thế bản sao lưu hoặc phục hồi; lỗi ghi không làm mất bản cũ. Phục hồi đúng toàn bộ dữ liệu, giữ bản sao lưu thủ công và bản dự phòng hoàn tác độc lập. Nhập/Xuất JSON vẫn có trong mục tùy chọn để chuyển thiết bị; không gửi dữ liệu lên máy chủ. Xóa bộ nhớ trình duyệt, chế độ riêng tư hoặc đổi trình duyệt/thiết bị có thể làm mất hoặc không truy cập được bản cục bộ. Giữ tông màu và chức năng khác.

## Pinyin - sao lưu an toàn và giữ trạng thái sau tải lại (2026-12-15)
- UI-63: sao lưu v5 toàn bộ dữ liệu học, thời điểm tạo và CRC-32 phát hiện lỗi ngẫu nhiên; nhập được v1–v5. Sau phục hồi, trạng thái học được lưu cùng dữ liệu và duy trì qua tải lại; người chưa phục hồi vẫn khởi động như cũ. Một bản dự phòng cục bộ trước ghi đè được lưu nguyên tử cùng bản mới, nút Hoàn tác phục hồi chỉ hiện khi có bản hợp lệ, có thể đổi qua lại hai trạng thái; nhập lại cùng dữ liệu không làm mất bản dự phòng hữu ích. Nhận diện lần phục hồi mới giữa các tab để bỏ thao tác Âm khó chờ ghi cũ. Không xuất lịch sử dự phòng, mã nguồn, audio, cache hoặc phiên phát/quiz đang chạy; không tự phát. CRC-32 không phải xác thực hay mã hóa. Vị trí cuộn phụ thuộc kích thước màn hình.

## Pinyin - sao lưu đầy đủ, phục hồi chính xác (2026-12-15)
- UI-62: sao lưu v4 toàn bộ dữ liệu người dùng (Âm khó, giọng, tốc độ, vị trí học, âm/thanh đang chọn, chế độ hiển thị, bộ lọc, tìm kiếm, phạm vi/thứ tự luyện và vị trí cuộn). Phục hồi thay thế chính xác danh sách và cài đặt, không gộp, kể cả tệp rỗng; xác nhận số mục bị bỏ, kiểm tra trước khi ghi, không thay đổi dữ liệu nếu ghi thất bại. Đọc v1/v2/v3 theo những trường thực sự có trong tệp. Không sao lưu mã nguồn, kho audio, bộ nhớ đệm hay phiên âm thanh đang chạy; không tự phát. Cài đặt lưu lâu dài vẫn theo cơ chế hiện có; trạng thái hiển thị được khôi phục khi nhập tệp. Giữ giao diện và cache audio.

## Pinyin - sao lưu chỉ dữ liệu Âm khó (2026-12-15)
- UI-61: xuất JSON v3 rút gọn chỉ gồm danh sách cặp âm tiết–thanh điệu đã đánh dấu cùng mã định dạng và phiên bản; không chứa cài đặt, thời điểm tạo trong nội dung, mã nguồn hoặc âm thanh. Tên tệp vẫn có ngày giờ UTC. Nhập v1/v2/v3 chỉ gộp Âm khó, không đổi cài đặt hoặc vị trí học. Bổ sung kiểm thử, giữ giao diện và cache âm thanh.

## Pinyin - cải tiến sao lưu và phục hồi (2026-12-15)
- UI-60: Sao lưu/Phục hồi giữ định dạng v2 tương thích v1/v2 cũ. Thêm createdAt tùy chọn và tên tệp theo thời điểm UTC đến mili giây. Kiểm tra tệp trống/quá lớn/lỗi đọc/JSON sai, chấp nhận BOM, không tự sửa dữ liệu sai; xem trước giọng, tốc độ, vị trí học, số âm khó duy nhất, số mới/trùng và tổng dự kiến, giải thích v1 khi cần. Gộp đúng từng thanh, giữ âm khó hiện tại, nhập lại không trùng; khóa hai nút khi đọc, không phục hồi khi quiz mở, hủy không nhập dữ liệu. Thông báo riêng dưới nút sao lưu (ẩn mặc định), không bị âm thanh ghi đè; báo rõ nếu chỉ lưu được trong phiên. Không thêm nút hoặc đổi bố cục chính; không tự phát âm sau phục hồi. Kiểm thử roundtrip 1644 cặp, lỗi tệp, quota, thao tác đồng thời; bổ sung smoke Chromium nhập và tải JSON. UI-59 Actions run 49512628816 thành công. Sao lưu không chứa audio/lịch sử quiz.
- 10173 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - tải trang và audio hiệu quả hơn (2026-12-15)
- UI-59: điều hướng thông thường dùng HTML shell đã xác minh ngay từ cache; tải lại yêu cầu revalidation vẫn kiểm tra phiên bản và hủy chờ mạng sau 3 giây nếu có shell đã lưu. Service Worker tự kiểm tra bản cập nhật theo vòng đời trình duyệt; có thể cần thêm lượt tải trang sau khi worker mới kích hoạt. Gộp các yêu cầu tải audio toàn phần tương đương đang chạy (bỏ Range/If-Range khi lấy bản đầy đủ, khóa theo URL, headers và chế độ fetch), mỗi người nhận clone độc lập; lưu cache một lần, dọn pending khi thành công/lỗi, vẫn phát nếu ghi cache thất bại. Tôn trọng yêu cầu no-store, reload/no-cache; không trộn request khác header. Kiểm thử byte-range, lỗi quota/mạng, retry, deadline và Chromium tải đồng thời cùng MP3. UI-58 Actions run 49507235257 đã thành công, gồm reload mất mạng và hai nguồn âm thanh đã cache. Không đổi giao diện, logic ứng dụng, dữ liệu và bản in ngoài dấu phiên bản; không tải trước toàn bộ kho.
- 10143 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - củng cố cache ngoại tuyến (2026-12-15)
- UI-58: bảo vệ tab cũ khi cache shell bị dọn: chỉ nhận tệp CSS/JS từ mạng nếu marker đúng phiên bản yêu cầu, trả 503 nếu sai thay vì trộn bản; fallback mạng đã kiểm tra vẫn hoạt động nếu không liệt kê được cache. Các tệp cũ không có marker và không còn cache cần tải lại trang. Xử lý If-Range theo ETag mạnh hoặc ngày Last-Modified khớp, trả bản đầy đủ khi không khớp. Giữ cache audio cũ và toàn bộ logic ứng dụng, giao diện, dữ liệu, bản in ngoài dấu phiên bản. Bổ sung kiểm thử logic fallback phiên bản/If-Range và Chromium: đợi worker kiểm soát, kiểm tra Cache Storage, kiểm tra byte-range, ngắt máy chủ, tải lại trang và phát hai nguồn đã cache. UI-57 Actions run 49505852994 đã thành công. Không tuyên bố âm chưa tải sẽ phát offline.
- 10126 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - tối ưu đồng bộ lưu và chống treo giọng máy (2026-12-15)
- UI-57: tối ưu đồng bộ Âm khó bằng cache bản chụp JSON đã phân tích, vẫn so sánh với trạng thái thực và gộp thao tác chưa lưu; lưu dùng một lần đọc storage, không phân tích lại nếu không đổi, không xóa dữ liệu khi storage lỗi. Giữ giới hạn không giao dịch nguyên tử giữa tab. AudioContext chỉ chủ động resume từ lượt nhấn phát, không resume thừa khi lấy context/giải mã; cho phép tạo lại context đã đóng. Giọng máy có watchdog lúc resume (4,5s) và khi đã phát (thời lượng còn lại theo tốc độ + 5s), tính lại khi đổi tốc độ, hủy khi pause/cancel/kết thúc; từ chối metadata sai hoặc nằm ngoài buffer. Nếu không nhận onended, báo lỗi thay vì treo/đếm thành công. Thêm kiểm thử storage, timer, lỗi metadata, context và kiểm thử Chromium phát cả bản thu người thật lẫn giọng máy. UI-56 Actions run 49505060170 đã thành công. Không đổi HTML/CSS/dữ liệu/cache audio ngoài dấu phiên bản.
- 10120 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - tối ưu điều khiển và hàng đợi (2026-12-15)
- UI-56: giữ nguyên giao diện UI-55 và phạm vi lọc. Sửa điều hướng trước/sau khi chưa chọn âm hoặc âm không còn trong danh sách (vô hiệu hóa cả hai mũi tên). Tách cập nhật danh sách, chi tiết và trạng thái phát, loại bỏ các lần gọi cập nhật điều khiển trùng lặp; biến practiceItems chỉ dùng cục bộ; chỉ ghi trạng thái ô bảng/progress/nút phát khi thay đổi. Kiểm tra hàng đợi bằng Set và Map, mỗi âm tra cứu thanh hợp lệ một lần (tối đa 411 lần cho 1644 tổ hợp). Quản lý đúng animation ngôi sao theo cặp âm/thanh, hủy khi đổi âm/thanh hoặc ẩn trình phát, không hủy nhầm animation khác; giữ 320ms/1,38×. Không thay đổi CSS, bố cục, dữ liệu, cache audio, bản in hoặc tính năng đã chốt, ngoài dấu phiên bản. UI-55 Actions run 49504092888 đã thành công (logic và Chromium). Thêm kiểm thử điều hướng, hàng đợi, vòng đời animation và browser smoke.
- 10103 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - lọc thanh mẫu và tăng hiệu ứng sao (2026-12-15)
- UI-55: tăng hiệu ứng ngôi sao từ 1,24×/240ms lên 1,38×/320ms (nhấn 0,84×, hover 1,12×), không khung, không nền, hỗ trợ giảm chuyển động. Chuyển groupJump từ cuộn tới nhóm sang lọc theo đúng thanh mẫu trong Danh sách; luôn có Tất cả thanh mẫu và đầy đủ 22 nhóm, gồm Không thanh mẫu, kể cả khi kết quả tìm kiếm rỗng. Tìm kiếm kết hợp lọc, phạm vi trước/sau, phát và kiểm tra dùng foundRows đã lọc. Đổi nhóm hủy lượt phát, bỏ lựa chọn âm ngoài nhóm và không tự phát; chuyển Bảng/Âm khó hoặc phục hồi sao lưu đặt lại nhóm; giữ bản in đủ 411 âm tiết. Không thêm nút hoặc đổi bảng màu. UI-54 Actions run 49502677896 thành công. Thêm kiểm thử từng nhóm và smoke Chromium cho lọc, đổi nhóm, xóa tìm kiếm và khôi phục Tất cả.
- 10093 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - ngôi sao không khung và hiệu ứng nhấn (2026-12-15)
- UI-54: ngôi sao là ngoại lệ của bộ nút Nghe. Xóa class function-button khỏi favoriteToggle; nền trong suốt, không viền, không bóng; giữ vùng chạm 44×44px, icon 22px, vàng khi đã lưu. Hiệu ứng co khi chạm và nảy 240ms khi nhấp, chỉ trên icon, không dịch chuyển bố cục; hủy animation trước khi bấm lại, bỏ hiệu ứng nếu đổi âm/ẩn nút hoặc bật giảm chuyển động; vẫn có focus bàn phím. 16 nút chức năng còn lại giữ đúng kiểu UI-53; không đổi dữ liệu, logic đánh dấu, màu ô học, kho âm thanh và bản in. UI-53 Actions run 49501682419 đã đạt logic nhưng Chromium thất bại khi lấy nút Nghe đang disabled làm mẫu bóng; sửa bài kiểm thử dùng nút Tùy chọn đang bật làm mẫu, đối chiếu Nghe sau khi chọn âm và kiểm tra ngôi sao riêng.
- 10037 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - khôi phục giao diện cũ, đồng bộ nút chức năng (2026-12-15)
- UI-53 (Mức 1, theo xác nhận chủ dự án): khôi phục giao diện UI-51, hủy theme xanh sage UI-52. Chỉ 17 nút chức năng tĩnh có class function-button dùng chung kiểu nút Nghe cũ (#E3E9F5 nền, #344675 chữ, #B7C3D7 viền 1px, bo 9px, bóng/hiệu ứng nhấn nhẹ): Nghe, Tùy chọn, In bảng, Sao lưu, Phục hồi, trước/sau, ngôi sao, Kiểm tra và các nút trong bài kiểm tra. Giữ nguyên giao diện bảng/danh sách, bốn thanh điệu (màu vàng chọn cũ #F5E6C6), hộp chọn, ô tìm kiếm và nút xóa tìm kiếm bên trong, liên kết Trang học, nền, kích thước/vị trí điều khiển. Sao được đánh dấu vẫn có icon vàng; đáp án đúng/sai vẫn màu phản hồi riêng. Giữ nguyên toàn bộ logic, dữ liệu, cache audio và bản in. Thêm kiểm thử phạm vi class và computed style. UI-52 Actions run 49499581896 đã thành công, nhưng theme bị thay thế theo yêu cầu thiết kế.
- 10037 kiểm tra logic/mô phỏng đạt.

## Pinyin - thống nhất giao diện nút bấm (2026-12-15)
- UI-52: đồng bộ nút bấm và hộp chọn trên trang Pinyin bằng một bộ biến CSS dùng chung: nền xanh sage rất nhạt #F7F9F3, chữ #354A39, viền 1px #A4B39B, bo góc 8px; trạng thái chọn #E6EEDC, chữ #2F5038, viền #738C68. Bỏ hiệu ứng đổ bóng/viền kép riêng của từng nút; dùng một trạng thái hover, active, focus, disabled thống nhất. Áp dụng cho bốn thanh, âm tiết bảng/danh sách, nút nghe, mũi tên, sao, tùy chọn, in, sao lưu/phục hồi, kiểm tra và hộp chọn; ô bảng giữ viền lưới để không bị viền đôi. Đáp án đúng/sai vẫn dùng màu riêng theo ý nghĩa. Giữ kích thước vùng chạm, biểu tượng, bố cục, toàn bộ logic, dữ liệu 411 âm tiết, cache audio và CSS in. Thêm kiểm tra computed style trong smoke Chromium.
- 10021 kiểm tra logic/mô phỏng đạt; smoke UI-52 chưa xác nhận chạy.

## Pinyin - cải thiện tìm kiếm và kiểm tra đúng định dạng Git (2026-12-15)
- UI-51: chuẩn hóa tìm kiếm Unicode NFKC, chấp nhận khoảng trắng trước số thanh, chữ/số toàn chiều rộng; khi cách viết thay đổi nhưng âm và thanh tương đương thì không dựng lại hay ngắt phát. Xóa thông báo cũ khi truy vấn thực sự đổi. Kiểm tra đồng bộ Âm khó cho cả nút Nghe và bấm từng thanh; nếu lượt cũ hoặc lựa chọn đã thay đổi, không tự phát âm khác. GitHub Actions UI-50 run 49497100795 thất bại tại checkout do client SHA-1/server SHA-256; thay checkout bằng git init --object-format theo độ dài GITHUB_SHA, fetch ref và xác minh commit chính xác trước khi test. Không đổi giao diện, dữ liệu, cache audio, sao lưu v2 và CSS in.
- 10021 kiểm tra hồi quy mô phỏng đạt.

## Pinyin - bỏ Hoàn tác và sửa đồng bộ đánh dấu (2026-12-15)
- UI-50: bỏ nút Hoàn tác, trạng thái và hàm phục hồi riêng, gộp dòng thông báo thành một phần tử. Ngôi sao ghi nhận ý định thêm/bỏ theo trạng thái người dùng đang thấy trước khi đồng bộ tab khác, không đảo ngược thao tác nếu tab khác đã thực hiện cùng thay đổi; giữ cảnh báo lưu thất bại. Bỏ âm khó cuối cùng cập nhật danh sách và ẩn trình phát; đánh dấu lại từ Bảng/Danh sách thường. Thêm kiểm thử hồi quy thao tác ngôi sao và smoke Chromium cho bỏ âm cuối. UI-49 Actions run 49496325711 thất bại ở checkout vì remote không tìm thấy commit, chưa chạy test; UI-50 checkout ref của sự kiện, kiểm tra HEAD đúng GITHUB_SHA trước khi chạy để không báo đạt nhầm phiên bản. Giữ dữ liệu, cache âm thanh, 411 âm tiết, sao lưu v2, bản in, không thêm nút.
- 10005 kiểm tra hồi quy logic/mô phỏng đạt.

## Pinyin - quản lý bộ nhớ âm thanh và kiểm thử tự động (2026-12-15)
- UI-49: tách nhóm giọng máy đang giải mã khỏi LRU đã giải mã, giữ tối đa bốn nhóm/32 MiB bộ đệm PCM đã giải mã; giải phóng bản Base64 trước giải mã, giới hạn chờ giải mã 12 giây và bỏ kết quả quá hạn, cho phép thử lại. Service worker chỉ cache bản âm thanh đầy đủ đúng loại MIME (MP3/JS hoặc octet-stream), từ chối range không hợp lệ; giữ cache audio cũ, không tải toàn bộ kho tự động. Thêm pinyin/tests/browser-smoke.cjs (Node 22 + Chrome/Chromium có sẵn, không npm) và workflow .github/workflows/pinyin-check.yml kiểm tra logic và browser khi push/PR. Không đổi giao diện, dữ liệu 411 âm tiết, schema sao lưu hoặc CSS in.
- 9999 kiểm tra hồi quy mô phỏng đạt; browser smoke/Actions chưa xác nhận chạy.

## Pinyin - ổn định cập nhật offline và tối ưu danh sách (2026-12-15)
- UI-48: service worker kiểm tra đủ bốn tệp giao diện/dữ liệu theo phiên bản trước khi kích hoạt, từ chối cache lẫn bản khi triển khai, giữ HTML đã xác minh khi máy chủ trả bản khác; giữ một cache shell liền trước cho tab đang mở, không xóa cache âm thanh hoặc cache khác. Thêm dấu phiên bản vào data.js, giữ nguyên nội dung 411 âm tiết. Tái sử dụng DOM danh sách khi các khóa hiển thị không đổi, giữ cuộn khi không có truy vấn, xóa dấu tìm kiếm cũ, dùng khóa Pinyin chuẩn hóa đã tính sẵn. Không thêm nút hoặc đổi bố cục.
- 9975 kiểm tra hồi quy đạt trong mô phỏng.

## Pinyin - đồng bộ âm khó và hàng đợi an toàn hơn (2026-12-15)
- UI-47: sửa đồng bộ Âm khó khi tab khác ghi dữ liệu rồi trở về đúng giá trị trước đó; không bỏ qua lần đọc chỉ vì trùng lần ghi cũ. Giữ thao tác chưa lưu và gộp khi ghi lại. Lượt ôn đang phát không tự hủy khi thêm âm khó không liên quan; kiểm tra các tổ hợp chưa xử lý, hủy lượt nếu thanh đang phát hoặc thanh sắp phát bị bỏ khỏi phạm vi. Kiểm tra lại storage trước khi bắt đầu/phát từng âm khó và khi tiếp tục. Giảm cập nhật nhãn đếm dư thừa. Không thay đổi bố cục, nút điều khiển, schema v2, kho âm thanh, cache audio và bản in.
- 9960 kiểm tra logic/controller mô phỏng đạt.

## Pinyin - tăng độ ổn định trình phát (2026-12-15)
- UI-46: tăng độ ổn định trình phát mà không thêm nút. Giải phóng nguồn bản thu người thật sau khi phát xong hoặc hủy/lỗi. Giới hạn chờ AudioContext.resume() 4,5 giây; hủy bộ đếm khi tạm dừng/hủy và bỏ qua resume đến muộn. Luyện nhiều lượt bỏ qua mẫu không phát được, đếm riêng lượt thành công/lỗi, dừng nếu 3 lỗi liên tiếp và thông báo số lượt thực sự nghe; phát riêng giữ thông báo lỗi. Giảm ghi DOM thanh tiến độ, bỏ trường query không còn dùng. Giữ trình phát UI-45, dữ liệu, cache audio, 411 âm tiết, bản in và sao lưu v2.
- 9945 kiểm tra logic/controller mô phỏng đạt.

## Pinyin - bỏ nút dừng và tinh gọn trình phát (2026-12-15)
- UI-45: bỏ nút Dừng, mã HTML/CSS/JS đi kèm và cột điều khiển thừa. Giữ một nút Nghe/Tạm dừng/Tiếp tục. Khi tạm dừng có thể đổi phạm vi để kết thúc lượt cũ mà không tự phát lượt mới; giữ hủy nội bộ khi chọn âm khác, đổi bộ lọc hoặc đóng bài kiểm tra. Chỉ cập nhật nội dung lựa chọn phạm vi khi giá trị thay đổi, giảm ghi DOM dư. Giữ kho âm thanh, dữ liệu, cache audio và bản in. 9934 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

## Pinyin - bỏ nhảy nhóm trong Âm khó (2026-12-15)
- UI-44: bỏ mục Đến nhóm thanh mẫu trong Âm khó, ẩn và khóa điều khiển, không tạo danh sách nhóm cho mục này; giữ nguyên điều hướng nhóm trong Danh sách thường khi có ít nhất hai nhóm. Không thay đổi dữ liệu, trình phát hoặc bản in. 9929 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

## Pinyin - bỏ bộ đếm vị trí (2026-12-15)
- UI-43: bỏ bộ đếm vị trí dạng 54 / 411 khỏi trình phát, xóa HTML/JS/CSS tương ứng. Giữ ngôi sao Âm khó, nút trước/sau, bộ đếm tiến độ phiên luyện và bài kiểm tra, dữ liệu 411 âm tiết. 9924 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

## Pinyin - ẩn trình phát trước khi chọn âm (2026-12-15)
- UI-42: khi tải trang không tự chọn âm mặc định hoặc âm đã học gần nhất; ẩn toàn bộ trình phát và trạng thái ban đầu trong HTML và JS. Tìm kiếm, đổi kiểu xem/Âm khó trước lần chọn đầu không tự mở trình phát; chọn âm hoặc Enter phát kết quả mới mở. Không tô âm/thanh khi chưa chọn. Khi không có kết quả, bỏ lựa chọn và ẩn trình phát; xóa tìm kiếm không tự chọn lại. Lưu riêng vị trí học gần nhất trong schema v2 để bảo toàn sao lưu; phục hồi không tự chọn âm. Dành thêm diện tích danh sách trên màn hình thấp và ngang lúc chưa chọn. Giữ kho âm thanh, âm khó, bài kiểm tra, Tùy chọn, icon offline và CSS in.
- Đồng bộ shell ui-42; 9921 kiểm tra logic/controller mô phỏng đạt.

## Pinyin - tinh gọn lựa chọn nội dung và ổn định shell (2026-12-15)
- UI-41: gộp Bảng/Danh sách/Âm khó vào một hộp chọn luôn thấy được; tổng âm khó trên mục chọn, số vị trí/kết quả tại trình phát. Bỏ nút lọc và bộ đếm trùng, chuyển Hoàn tác sang dòng thông báo (ẩn khi không còn thao tác cần phục hồi). Giữ nhảy nhóm và Kiểm tra. Khi đổi phạm vi thường/Âm khó dừng phiên cũ, vào Âm khó xóa truy vấn cũ, chọn lại đúng mục không xóa truy vấn. Tìm kiếm ưu tiên âm khớp chính xác khi đổi truy vấn; không hiển thị nhãn thanh cũ khi rỗng. Bộ chọn phát hiển thị đúng phạm vi đang phát, khôi phục lựa chọn khi dừng. Thêm nhãn phiên bản trong Tùy chọn và kiểm tra dấu phiên bản app.js/CSS trong service worker để hạn chế cache lệch khi triển khai; giữ cache audio. Giữ schema v2, sao lưu v1/v2, 411 âm tiết, kho âm thanh, icon nội bộ và bản in.
- Đồng bộ shell ui-41; 9909 kiểm tra logic/controller mô phỏng đạt.

## Pinyin - đơn giản hóa giao diện và trình phát (2026-12-15)
- UI-40: gộp Nghe lại/Nghe toàn bộ/Luyện liên tục thành một trình phát: chọn phạm vi, Nghe/Tạm dừng/Tiếp tục và Dừng. Chạm lại thanh đang phát riêng để tạm dừng/tiếp tục, chạm thanh khác phát riêng. Tùy chọn đóng mặc định trên mọi màn hình, chứa giọng, tốc độ, thứ tự luyện, in, sao lưu/phục hồi; bỏ nút Trộn riêng. Gộp Bảng/Danh sách thành một lựa chọn, ẩn khi ôn Âm khó. Bỏ logic và CSS điều khiển cũ, bỏ nhãn gom thanh trong Bảng vốn không dùng sau UI-36. Sửa kiểm tra nghe: phát lại lỗi trước khi trả lời phải nghe thành công lại; cập nhật âm khó từ tab khác không hủy bản thu kiểm tra đang phát. Giữ dữ liệu âm khó v2, sao lưu v1/v2, audio cache, 411 âm tiết, icon nội bộ và bản in.
- Đồng bộ shell ui-40; 9897 kiểm tra logic/controller mô phỏng đạt, chưa nghiệm thu trình duyệt thật.

## Pinyin - kiểm tra nhận biết thanh điệu (2026-12-15)
- UI-39: thêm Kiểm tra thanh điệu với tối đa 10 tổ hợp không trùng từ âm tiết đang hiển thị, thử cả bốn thanh bằng bản thu người thật có sẵn (không giới hạn thanh đã lưu, loại bốn mẫu yo chưa có). Chỉ chấm sau khi nghe thành công, không tự phát, không đổi âm đang luyện; kết quả trong phiên, có thể chủ động thêm đúng tổ hợp trả lời sai vào Âm khó. Hủy âm kiểm tra khi đóng hoặc ẩn trang. Sửa luyện chỉ theo số thanh 1–4 để dùng toàn bộ phạm vi đang hiển thị; khi bỏ số/dấu thanh trong truy vấn thường, trở về thanh 1. Thêm pinyin/tests/regression.cjs kiểm tra mã thật và controller mô phỏng, chạy bằng Node không cài thư viện. Giữ kho âm thanh, localStorage/JSON v2, icon offline và bản in.
- Đồng bộ shell ui-39; 4544 assertion đạt trong môi trường JavaScript, chưa nghiệm thu trực quan hoặc nghe thật.

## Pinyin - luyện ngẫu nhiên và đồng bộ an toàn hơn (2026-12-15)
- UI-38: thêm nút Trộn cho luyện nghe liên tục theo nhóm, kết quả hoặc Âm khó. Xáo trộn bản sao của hàng đợi, không lặp tổ hợp trong một lượt, không đổi danh sách hiển thị; khóa nút khi đang phát/tạm dừng và giữ hàng đợi khi tiếp tục. Nhập riêng số thanh 1–4 áp dụng cho âm đang chọn/nhóm khi luyện; không thay thanh nhẹ bằng thanh khác. Đọc và gộp thay đổi từ tab khác trước mỗi lần ghi tùy chọn, giữ thao tác chưa lưu và thử ghi lại khi trở về trang; tránh thêm lại âm khó đã bị tab khác bỏ trong danh sách cũ. Giữ localStorage/JSON v2, âm thanh, icon offline và CSS in.
- Đồng bộ shell ui-38; 7825 assertion đạt trên dữ liệu và mô phỏng, chưa nghiệm thu trình duyệt thật.

## Pinyin UI-37 (2026-12-15)
- UI-37: giữ các thay đổi Âm khó chưa ghi được vào localStorage và gộp chúng khi đọc dữ liệu từ tab khác; xóa hàng đợi sau khi lưu thành công. Thêm Hoàn tác cho lần bỏ đánh dấu gần nhất trong phiên; sao lưu đọc danh sách mới nhất; cập nhật kiểu xem khi xoay màn hình trong chế độ Âm khó. Giữ schema v2, âm thanh và CSS in. Kiểm tra cú pháp và mô phỏng lỗi lưu; chưa kiểm tra trình duyệt thật.

## Pinyin UI-36 (2026-12-15)
- UI-36: Âm khó luôn mở danh sách từng thanh riêng trên cả desktop/mobile; tạm khóa dạng Bảng khi ôn và trả lại kiểu xem trước đó khi thoát. Đồng bộ thay đổi danh sách giữa các tab cùng trình duyệt bằng storage/pageshow, đọc dữ liệu mới trước thao tác đánh dấu và lưu tùy chọn để hạn chế ghi đè dữ liệu cũ. Giữ schema v2, không đồng bộ giữa thiết bị. Chưa kiểm tra trình duyệt thật hoặc website đã triển khai.

## Pinyin - đồng bộ danh sách âm khó (2026-12-15)
- UI-35: đồng bộ danh sách Âm khó theo từng tổ hợp âm tiết/thanh. Mỗi thanh đã lưu có một ô có dấu và khóa riêng, số thứ tự/nút trước-sau, trạng thái chọn và lượt ôn sử dụng cùng thứ tự. Bảng gom các thanh đã lưu vào ô âm tiết (bấm nghe thanh đang chọn nếu phù hợp hoặc thanh lưu đầu tiên); bản in vẫn dùng âm tiết gốc. Khi mở Âm khó, xóa truy vấn cũ để hiện toàn bộ danh sách; tìm kiếm trong bộ lọc hiển thị số phù hợp/tổng. Bỏ đánh dấu cập nhật ngay danh sách, số đếm và lựa chọn. Giữ khóa lưu v2, JSON v2 và dữ liệu đã lưu; không sửa âm thanh, bản in hoặc tài nguyên offline.
- Đồng bộ shell ui-35; 41121 assertion đạt trên dữ liệu và mô phỏng DOM, chưa nghiệm thu thiết bị thật.

## Pinyin - sửa đánh dấu âm khó theo từng thanh (2026-12-15)
- UI-34: sửa nguyên nhân gốc của việc mọi thanh cùng được đánh dấu: lưu Âm khó bằng khóa âm tiết + số thanh (ma:1…ma:4), không còn lưu chung âm tiết. Ngôi sao chỉ đổi màu với thanh đang luyện. Bộ lọc, nút nghe lại/nghe các thanh đã lưu và ôn âm khó chỉ phát tổ hợp đã đánh dấu; tìm kiếm có số/dấu thanh lọc đúng tổ hợp. Tùy chọn dùng khóa localStorage v2, giữ nguyên khóa v1; dữ liệu v1 không có số thanh nên chuyển từng âm cũ về thanh 1, không đánh dấu cả bốn. Sao lưu JSON v2, đọc được cả v1 (chuyển về thanh 1), gộp theo từng thanh. Giữ nguyên CSS, nguồn âm thanh, icon offline và bản in.
- Đồng bộ shell ui-34; 16467 assertion đạt trên dữ liệu và DOM mô phỏng, chưa nghiệm thu trực quan.

## Pinyin - sửa màu đánh dấu âm khó (2026-12-15)
- UI-33: tách màu đánh dấu Âm khó khỏi trạng thái chọn thanh. Chỉ tô vàng SVG ngôi sao, không đổi nền nút; bộ lọc Âm khó không tô sáng toàn bộ các ô đã lưu (vẫn làm mờ ô ngoài phạm vi ở dạng bảng). Màu thanh và loa chỉ áp dụng cho nút thanh điệu có aria-pressed=true; đánh dấu/bỏ đánh dấu giữ nguyên thanh đang chọn khi âm tiết vẫn nằm trong phạm vi. Khi bỏ âm cuối hoặc loại âm khỏi bộ lọc, đồng bộ lựa chọn theo phạm vi hiện tại.
- Đồng bộ shell ui-33; 4943 assertion đạt trên DOM mô phỏng và dữ liệu thật, chưa kiểm tra trực quan.

## Pinyin - ổn định trình phát và sao lưu cục bộ (2026-12-15)
- UI-32: đồng bộ âm đang chọn với tìm kiếm/Âm khó mà không tự phát; dừng phiên khi đổi truy vấn hoặc âm đang phát bị loại, vô hiệu hóa trình phát khi không có kết quả. Tách trạng thái phiên khỏi sự kiện phát âm thực tế: loa động chỉ khi phát, ẩn khi đang tải/chờ hoặc nghỉ giữa âm; tạm dừng vẫn có biểu tượng riêng. Thêm thanh tiến độ lượt đã phát trong luyện liên tục. Sao lưu JSON phiên bản 1, kiểm tra định dạng và kích thước, xác nhận trước khi phục hồi và gộp âm khó thay vì ghi đè; toàn bộ cục bộ, không tải lên máy chủ.
- Đồng bộ shell ui-32; 4551 assertion đạt trên dữ liệu và mô phỏng, chưa nghiệm thu trình duyệt thật.

## Pinyin - đánh dấu và ôn âm khó (2026-12-15)
- UI-31: thêm ngôi sao đánh dấu âm khó, bộ lọc Âm khó và Ôn âm khó liên tục; kết hợp tìm kiếm và thanh điệu, lưu danh sách cục bộ (tương thích tùy chọn UI-30). Sửa chọn kết quả ưu tiên/Enter để bỏ qua âm tiết bị lọc; cập nhật trạng thái rỗng, dừng phiên luyện khi đổi bộ lọc hoặc thay đổi danh sách đang ôn. SVG nội bộ, không gửi dữ liệu ra ngoài. Không sửa kho âm thanh, dữ liệu hoặc CSS in.
- Đồng bộ shell ui-31; 7416 assertion đạt trên dữ liệu và mô phỏng, chưa nghiệm thu trực quan.

## Pinyin - luyện nghe liên tục và ghi nhớ tùy chọn (2026-12-15)
- UI-30: thêm Luyện nhóm/Luyện kết quả, phát tuần tự bốn thanh trong nhóm đang chọn hoặc kết quả tìm kiếm, chỉ phát thanh được chỉ định nếu có dấu/số; hiển thị tiến độ từng lượt phát, tạm dừng/tiếp tục/dừng, tự cuộn khi đổi âm tiết. Hủy lượt khi đổi tìm kiếm hoặc chọn âm khác. Lưu giọng đọc, tốc độ và âm tiết gần nhất trong localStorage, kiểm tra giá trị khi khôi phục; không tự phát khi tải lại, thanh mặc định là 1; không gửi dữ liệu ra ngoài.
- Đồng bộ shell ui-30; 4543 assertion trên dữ liệu và mô phỏng, chưa nghiệm thu trình duyệt thật.

## Pinyin - tối ưu cấu trúc và tài nguyên (2026-12-15)
- UI-29: kiểm kê kho âm thanh, chuyển 68 MP3 ngoài phạm vi (884.056 byte) ra khỏi main, giữ bản gốc và manifest đầy đủ trên archive/pinyin-full-audio-ui28. Main giữ 1.640 MP3, 24 nhóm máy và 411 âm tiết. Gộp nhóm dữ liệu điều hướng/hiển thị, dùng Map cho nút danh sách, cập nhật chỉ hai nút khi đổi lựa chọn, giải phóng Base64 nhóm máy sau giải mã, bỏ fallback D.index và route offline.js không còn tệp, dọn CSS bị ghi đè. Giữ reset thanh, loa động, icon offline và CSS in.
- Kiểm tra tĩnh và logic; chưa nghiệm thu trình duyệt thật.

## Tài nguyên ảnh và icon ngoại tuyến (2026-12-15)
- UI-28: rà soát ảnh/icon trên trang học và Pinyin. Giữ nguyên logo WebP và favicon PNG Base64 gốc; nhúng cùng favicon vào Pinyin. Chuyển các icon điều hướng, tác vụ, khóa, loa và kiểu xem dạng ký tự sang SVG nội bộ, không dùng CDN hoặc icon font từ xa. Bổ sung quy tắc tài nguyên ngoại tuyến trong AGENTS.md. Không sửa logic phát âm, dữ liệu, âm thanh hoặc CSS in.
- Đồng bộ shell ui-28; kiểm tra tĩnh, chưa nghiệm thu trình duyệt offline.

## Pinyin - loa động (2026-12-15)
- UI-27: biểu tượng loa nhỏ có hiệu ứng sóng âm lần lượt xuất hiện rồi thu lại (chu kỳ 900 ms) trong trạng thái phát, không di chuyển thân loa hoặc thay đổi kích thước nút. Tạm dừng giữ biểu tượng tĩnh, kết thúc ẩn; hỗ trợ prefers-reduced-motion. Đây là hiệu ứng trạng thái, không đo biên độ âm thanh.
- Đồng bộ shell ui-27; kiểm tra mã nguồn, chưa nghiệm thu trực quan.

## Pinyin - biểu tượng trạng thái phát âm (2026-12-15)
- UI-26: thay dấu chấm trên nút thanh điệu bằng biểu tượng loa SVG nhỏ khi phiên nghe đang phát, biểu tượng tạm dừng khi tạm dừng; ẩn khi kết thúc. Dùng màu chữ của thanh đang chọn, không thay kích thước nút, không tải tài nguyên ngoài. Giữ nguyên logic phát âm, dữ liệu và bản in.
- Đồng bộ shell ui-26; kiểm tra phạm vi thay đổi, chưa nghiệm thu trực quan.

## Pinyin - sửa lỗi kế thừa thanh điệu (2026-12-15)
- UI-25: sửa lỗi âm tiết mới kế thừa thanh điệu cũ. Chạm ô Bảng/Danh sách, Enter hoặc mũi tên trước/sau đều dùng thanh 1 mặc định; tìm kiếm có dấu/số thanh ghi đè. Thanh nhẹ 0/5 không tự phát thanh khác. Nghe lại giữ thanh hiện tại, Nghe toàn bộ phát bốn thanh; nhãn trợ năng nêu số thanh.
- Đồng bộ shell ui-25; 10699 assertion đạt với mô phỏng DOM/phát âm, chưa nghiệm thu trình duyệt thật.

## Pinyin - khắc phục tìm kiếm và trạng thái mobile (2026-12-15)
- UI-24: khi chạm kết quả tìm kiếm có dấu/số thanh, phát đúng thanh đã nhập; không tự thay thanh nhẹ bằng thanh khác. Enter phát kết quả duy nhất khi không có âm tiết khớp chính xác. Giữ vị trí âm đang luyện khi đổi kiểu xem hoặc xóa tìm kiếm; cập nhật lựa chọn ngay lúc bấm để hạn chế trạng thái cũ khi chạm nhanh. Bắt đầu lần phát đầu trong thao tác người dùng trước điểm chờ bất đồng bộ (khi có thể), xử lý nhập liệu IME và màn hình thấp. Worker kiểm tra phiên bản HTML trước khi kích hoạt cache shell.
- Đồng bộ shell ui-24, giữ cache audio. Kiểm tra 4127 assertion JS; chưa nghiệm thu giao diện tích hợp và phát âm thực tế.

## Pinyin - điều hướng luyện âm (2026-12-15)
- UI-23: thêm nút chuyển âm tiết trước/sau cạnh âm đang luyện và chỉ số vị trí; đi theo nhóm thanh mẫu và phạm vi tìm kiếm, không vòng lặp ở đầu/cuối. Khi chuyển, giữ thanh điệu, phát âm mới và cuộn bảng tới ô tương ứng. Bổ sung dấu trạng thái phiên nghe trên thanh đang chọn và dành hai dòng cho thông báo mobile.
- Đồng bộ shell ui-23, giữ cache âm thanh. Kiểm tra cú pháp và logic trên dữ liệu thật; chưa nghiệm thu trình duyệt tích hợp.

## Pinyin - điều hướng nhanh trên mobile (2026-12-15)
- Giao diện UI-22: thu gọn tùy chọn giọng đọc, tốc độ và in trên mobile (mặc định đóng, desktop vẫn hiện); thêm chọn nhanh nhóm thanh mẫu trong danh sách, chỉ hiện nhóm có kết quả; danh sách tự cuộn tới kết quả tìm kiếm ưu tiên và Enter chuyển focus tới kết quả. Không sửa dữ liệu, logic phát âm, màu chủ đạo hoặc CSS bản in.
- Đồng bộ shell ui-22, giữ cache audio. Kiểm tra mô phỏng Chromium 8 kích thước; chưa nghiệm thu bản triển khai.

## Pinyin - tối ưu mobile (2026-12-15)
- Tối ưu giao diện mobile: tiêu đề một hàng trên điện thoại nhỏ, vùng chạm chính từ 44 px, nút nghe cân đối, nhóm âm tiết bám đầu vùng cuộn và hiển thị số kết quả; chế độ xoay ngang chia hai cột trình phát/bảng. Giữ tông màu, dữ liệu, logic âm thanh và bản in.
- Tăng phiên bản shell ui-21, giữ cache âm thanh. Kiểm tra bố cục mô phỏng Chromium ở 8 kích thước; chưa kiểm tra trên thiết bị thật.

## Pinyin - rút gọn chân trang (2026-12-15)
- Rút gọn chân trang Pinyin: bỏ liên kết Lưu ý Pinyin và phần tên giấy phép trong ngoặc; giữ liên kết nguồn âm thanh và giấy phép, tài liệu ghi công và ghi chú bản in.

## Pinyin - đồng bộ bản in và README (2026-12-15)
- Bản in dùng văn bản tĩnh từ cùng bảng dữ liệu 411 âm tiết; không in các nút bị vô hiệu hóa bởi tìm kiếm. Thu gọn hàng và giữ nguyên ghi chú cuối trang.
- Rút gọn README Pinyin, bổ sung README ở gốc, ghi rõ phạm vi đối chiếu Yoyo và giấy phép âm thanh.

## Pinyin - rà soát nội dung và tối ưu mã (2026-12-15)
- Bổ sung pou, kei từ bộ bản thu có sẵn; bảng 411 âm tiết, 1.640 mẫu người thật trong 1.644 tổ hợp, 1.636 mẫu máy. Ghi rõ ngoại lệ nguồn âm và phạm vi luyện âm.
- Enter nhận đúng dấu thanh hoặc số thanh, không ngầm phát thanh khác khi nhập 0/5. Cập nhật tốc độ ngay trong lúc phát.
- Giảm dựng lại nút thanh điệu, cache DOM/ô và giữ focus; giới hạn thời gian tải script âm thanh.
- Dọn cache giao diện cũ mà giữ nguyên audio, không lưu HTML khác phiên bản vào shell cũ.

## Pinyin - bố cục in A4 (2026-12-15)
- In toàn bộ 409 âm tiết trên một trang A4 ngang, lề 8 mm, cỡ chữ 9 pt; giữ hàng/cột thẳng và tránh tách hàng.
- Bỏ hiệu ứng chọn, tìm kiếm, nút điều khiển trong bản in; hỗ trợ cả chế độ bảng và danh sách.
- Kiểm tra bản dựng cục bộ từ dữ liệu đầy đủ bằng Chromium: 1 trang, đủ 409 âm tiết ở viewport desktop và mobile.

## Pinyin - điều hướng kết quả tìm kiếm (2026-12-15)
- Dạng bảng tự cuộn ngang/dọc tới âm tiết khớp chính xác, hoặc kết quả bắt đầu bằng/có chứa từ khóa đầu tiên.
- Giữ con trỏ trong ô tìm kiếm khi gõ; Enter chuyển focus tới kết quả và giữ chức năng phát âm khớp chính xác.
- Tính khoảng trống cho hàng/cột tiêu đề cố định; tô viền ô đích, không đổi màu ô đang phát.

## Pinyin - phát/tạm dừng/tiếp tục (2026-12-15)
- Bỏ nút Dừng riêng; hai nút nghe đổi biểu tượng và nhãn theo trạng thái.
- Tiếp tục đúng vị trí của MP3 người thật và clip giọng máy; giữ chuỗi bốn thanh đang nghe.

## Pinyin - bảng màu chàm dịu (2026-12-15)
- Phối nền trắng ngà, xanh chàm, xám xanh; thay hàng tiêu đề tối bằng nền chàm nhạt và chữ đậm.
- Phân biệt ô trống, hàng xen kẽ, kết quả tìm kiếm và ô đang chọn; kiểm tra tỷ lệ tương phản các trạng thái chữ.
- Giữ nguyên bố cục thích ứng, chức năng phát âm và dữ liệu.

## Pinyin - giao diện tương phản cao (2026-12-15)
- Màu trung tính, chữ đậm, xanh dương cho lựa chọn; hàng đầu bảng navy, cột vận mẫu xám sáng.
- Thu gọn tiêu đề và trình phát; vùng cuộn bảng thích ứng chiều cao màn hình.
- Kiểm tra bố cục cục bộ tại 320, 390, 1024 và 1440 px với dữ liệu mẫu; giữ nguyên logic và dữ liệu âm thanh.

## Pinyin - giao diện thích ứng (2026-12-15)
- Bỏ nhãn mô tả dưới bốn nút thanh điệu.
- Thêm hai kiểu xem bảng/danh sách, mặc định danh sách trên mobile, nút xóa tìm kiếm.
- Làm mới màu sắc và bố cục, vùng chạm, trạng thái chọn và in bảng.

## Pinyin - dọn cấu trúc (2026-12-15)
- Bỏ mã lọc theo ngày, bộ đếm ẩn, CSS cũ và script offline riêng.
- Dựng bảng một lần; tách chỉ mục giọng máy để tải theo nhu cầu, giới hạn bộ nhớ PCM.
- Cache app shell theo phiên bản, hỗ trợ Range MP3; giữ nguyên các bản thu và giấy phép.

## 0.1.0-alpha
- Áp dụng tên và bộ màu pastel mới.
- Thêm starter thuần web không dependency và bài chào hỏi 6 mẫu từ.
- Thêm SRS đơn giản, lưu cục bộ, sao lưu, manifest, SW, CI Pages, tài liệu.
- 6 unit test đạt; chưa xác minh chạy trình duyệt/deploy; chưa tích hợp React/TS/Vite/FSRS.