## Pinyin UI-190 (ứng viên phát hành) · 16/12/2026

- Hoàn thành kiểm thử màu sáng/tối, trạng thái hover/focus/selected/disabled, phản hồi quiz, in A4, cache và bố cục 844×390. Chủ dự án quyết định merge/deploy sau khi CI đạt. Tiếp tục nghiệm thu điện thoại thật.

## Pinyin UI-189 (ứng viên phát hành) · 16/12/2026

- Hoàn tất kiểm thử bản đồng bộ shell UI-189: regression và cross-browser 30/30, gồm màn hình ngang 844×390 sau chọn âm và phát thanh điệu. Giữ audio cache và khả năng phục hồi tiến độ.
- Sau khi CI đạt, trình chủ dự án duyệt merge/deploy. Chỉ xác nhận phát hành sau khi GitHub Pages hoàn tất và kiểm tra website thực tế; tiếp tục nghiệm thu thiết bị thật.

## Pinyin UI-188 (release candidate)

- Consolidated light/dark surface and interaction palette aliases and shared selectors.
- Cross-browser checks cover resolved colors, centered tone labels, stable tile geometry and speaker animation across five viewport sizes and both themes.
- Regression #294 and cross-browser #69 passed before shell release synchronization. Release CI and live deployment remain pending. Quiz visibility after playback in short landscape remains a separate follow-up.

# Kế hoạch triển khai theo mốc

## Pinyin UI-187 (ứng viên phát hành) · 16/12/2026

Hoàn tất kiểm thử PR UI-187, hợp nhất khi đạt và xác minh triển khai. Tiếp tục rà soát CSS và kiểm thử thiết bị thật.

## Pinyin UI-186 (ứng viên phát hành) · 16/12/2026

Hoàn tất kiểm thử UI-186, duyệt PR và xác minh triển khai. Tiếp tục rà soát CSS dư thừa và giao diện trên thiết bị thật.

## Pinyin UI-185 (ứng viên phát hành) · 16/12/2026

Hoàn tất cross-browser trên commit phát hành, duyệt PR, kiểm tra website và cache sau hợp nhất. Tiếp tục loại bỏ CSS dư thừa bằng kiểm thử bảo toàn cascade; chưa tuyên bố tương đồng tuyệt đối với ChatGPT.

## Pinyin UI-184 · 16/12/2026

Đối chiếu màu nút Kiểm tra và trạng thái chưa chọn đáp án trên điện thoại thật.

## Pinyin UI-181 (ứng viên kiểm thử) · 16/12/2026

- Thiết kế lại hộp thoại kiểm tra thanh điệu: nền graphite, lớp phủ tối, nút đóng X có nhãn truy cập, ô đáp án tối và phản hồi xanh lá/đỏ, focus xanh dương, nút tiếp theo sáng. Giữ logic kiểm tra, dữ liệu, âm thanh, sao lưu và bản in; đồng bộ shell UI-181. Logic/cache cục bộ đạt 10.492 kiểm tra; bổ sung smoke Chromium cho modal, focus và năm kích thước màn hình. Chưa có kết quả Chromium/thiết bị thật hoặc triển khai.

## Pinyin UI-180 (ứng viên phát hành) · 16/12/2026

- Tăng độ rõ viền focus 2px; kiểm thử khôi phục focus khi đóng Cài đặt và quiz bằng nút hoặc Escape. Bổ sung CSS dự phòng cho dvh và :has(); giải phóng bộ đếm khoảng nghỉ khi hủy phát. PR #12–15 đã hợp nhất; Actions #203, #206, #209 và #213 đạt. Đồng bộ sáu tệp shell UI-180; kiểm thử bản phát hành còn chờ. Chưa nghiệm thu Safari, Firefox, thiết bị thật hoặc website triển khai.

## Pinyin UI-179 (đã hợp nhất) · 16/12/2026

- Rà soát tìm kiếm, lưu tiến độ, chuyển tab, âm thanh và cache. Tránh ghi lặp tùy chọn khoảng nghỉ; chuẩn hóa MIME và bổ sung kiểm thử chữ hoa/thường. Actions #187 và #190 đạt; PR #10 đã hợp nhất. PR #11 đã hợp nhất; Actions #200 đạt. Chưa nghiệm thu Safari, thiết bị thật hoặc website triển khai.

## Pinyin UI-178 (đã hợp nhất) · 16/12/2026

- Bổ sung kích thước chữ dự phòng khi không hỗ trợ cqi; gộp quy tắc thanh điệu, loa và feature query. Rà soát JavaScript sơ bộ, không xóa logic. [Actions #178](https://github.com/phavathag/phanvanthang/actions/runs/49724139283) đạt trước khi đồng bộ phiên bản shell UI-178. UI-177 đã hợp nhất main và Actions #174 đạt. UI-178 đã hợp nhất; Actions #186 đạt. Chưa xác minh Safari/thiết bị thật hoặc triển khai.


## Pinyin UI-177 (ứng viên kiểm thử)

- Đã nghiệm thu Chromium trên nhánh sửa lỗi tại [Actions #172](https://github.com/phavathag/phanvanthang/actions/runs/49722692067), đủ 15 viewport Pinyin; kiểm tra nhãn dài, loa, kích thước ổn định, danh sách, audio, sao lưu, in A4, ngoại tuyến. Chỉ hợp nhất/phát hành khi kiểm tra đạt và chủ dự án chấp thuận.

- Pinyin UI-146 · Màu Google Dark cho ô nhập, lựa chọn và nút chức năng. Giữ bố cục, bảng học và màu phản hồi.

## Pinyin UI-145 · 16/12/2026

- Nền xám than xanh nhẹ, bốn màu nhấn dịu, vùng tìm kiếm và luyện nghe chung một bề mặt, tiêu đề ngắn và trường chọn trung tính. Giữ nguyên logic, âm thanh, dữ liệu học và in A4. Đồng bộ phiên bản shell; kiểm thử triển khai cần xác nhận từ Actions.

| Mốc | Sản phẩm | Điều kiện hoàn thành |
|---|---|---|
| 0.1 Alpha | Bài chào hỏi, logo, lưu tiến độ, quiz | Deploy thật và nghiệm thu trình duyệt |
| 0.2 | Core React/TS/Vite, dữ liệu ổn định, FSRS | Test logic + regression backup |
| 0.3 | Nhập môn Pinyin, thanh điệu, chữ Hán, giao tiếp | Nguồn và audio phù hợp; từng bài được rà soát |
| 0.5 | HSK 1 theo đề cương đã xác minh | Ma trận độ bao phủ, nội dung theo lô, nhiều dạng bài |
| 0.9 | PWA ổn định, mock exam và backup | Kiểm thử iPhone/Android/desktop, đề thi đúng phiên bản |
| 1.0 | Bản ổn định kỹ thuật HSK 1 | Không lỗi nghiêm trọng đã biết; minh bạch AI và giới hạn |

Mốc 0.1 chưa hoàn thành điều kiện deploy/kiểm thử trình duyệt. Không mở rộng cấp độ nếu nền tảng chưa ổn định.

- Pinyin (mốc 0.3): bảng 411 âm tiết, hai giọng đọc, tìm kiếm mobile, bản in A4 ngang đủ 411 âm tiết và cache theo nhu cầu. Cần nghiệm thu trên thiết bị thật; bốn mẫu yo vẫn dùng giọng máy dự phòng; pou/kei hiện có bản thu người thật nhưng chưa có giọng máy. Chưa thẩm định từng bản thu.
- Giao diện Pinyin: chân trang đã rút gọn, giữ liên kết ghi công âm thanh; không thay đổi phạm vi nghiệm thu.
- Giao diện Pinyin: tối ưu màn hình dọc và ngang, tăng diện tích bảng, kiểm tra bố cục mô phỏng 8 kích thước; tiếp tục nghiệm thu thiết bị thật, âm thanh và bản in.
- UI-22: tùy chọn mobile thu gọn, nhảy nhóm và cuộn tới kết quả trong danh sách. Tiếp tục kiểm tra tích hợp và thiết bị thật.
- UI-23: chuyển âm tiết trước/sau theo phạm vi tìm kiếm, chỉ số vị trí và trạng thái phiên nghe; đã kiểm tra logic điều hướng, cần nghiệm thu trình duyệt tích hợp.
- UI-24: sửa xử lý thanh khi chạm kết quả, giữ vị trí luyện, ổn định chạm nhanh và cache shell; kiểm tra logic và playback mô phỏng; còn nghiệm thu trình duyệt/thiết bị thật.
- UI-25: thống nhất thanh 1 mặc định khi chọn âm tiết, kiểm tra hồi quy các đường chọn âm; còn nghiệm thu thiết bị thật.
- UI-26: biểu tượng loa/tạm dừng nhỏ thay dấu chấm trạng thái; cần nghiệm thu hiển thị thiết bị thật.
- UI-27: hiệu ứng sóng loa khi phát, hỗ trợ giảm chuyển động; cần nghiệm thu hiển thị thực tế.
- UI-28: tài nguyên ảnh và icon tự chứa trong mã nguồn; cần kiểm tra cache/offline thực tế trên thiết bị.
- UI-29: dọn kho âm thanh có bản lưu trữ, giảm cập nhật DOM và bộ nhớ nhóm giải mã; cần nghiệm thu trình duyệt/offline.
- UI-30: luyện nghe liên tục theo nhóm/kết quả, lưu tùy chọn cục bộ; kiểm tra hồi quy logic, tiếp tục nghiệm thu trình duyệt và thiết bị thật.
- UI-31: đánh dấu/ôn âm khó, lọc kết hợp và bảo vệ tìm kiếm khỏi lựa chọn ngoài phạm vi; cần nghiệm thu trình duyệt/mobile.
- UI-32: sao lưu/phục hồi JSON cục bộ, đồng bộ phạm vi trình phát và trạng thái loa, tiến độ luyện; cần nghiệm thu trình duyệt và thao tác tệp trên iOS/Android.
- UI-33: tách màu ngôi sao, bộ lọc và trạng thái chọn thanh; kiểm tra hồi quy đánh dấu/lọc, cần nghiệm thu trực quan.
- UI-34: sửa khóa Âm khó theo thanh, di chuyển dữ liệu cũ và kiểm tra hồi quy phát trong bộ lọc; cần nghiệm thu trình duyệt thật.
- UI-35: danh sách/điều hướng/đếm Âm khó theo từng thanh, đồng bộ trạng thái và lọc; cần nghiệm thu trình duyệt/mobile.
- UI-36: Âm khó luôn mở danh sách từng thanh riêng trên cả desktop/mobile; tạm khóa dạng Bảng khi ôn và trả lại kiểu xem trước đó khi thoát. Đồng bộ thay đổi danh sách giữa các tab cùng trình duyệt bằng storage/pageshow, đọc dữ liệu mới trước thao tác đánh dấu và lưu tùy chọn để hạn chế ghi đè dữ liệu cũ. Giữ schema v2, không đồng bộ giữa thiết bị. Chưa kiểm tra trình duyệt thật hoặc website đã triển khai.
- UI-37: giữ các thay đổi Âm khó chưa ghi được vào localStorage và gộp chúng khi đọc dữ liệu từ tab khác; xóa hàng đợi sau khi lưu thành công. Thêm Hoàn tác cho lần bỏ đánh dấu gần nhất trong phiên; sao lưu đọc danh sách mới nhất; cập nhật kiểu xem khi xoay màn hình trong chế độ Âm khó. Giữ schema v2, âm thanh và CSS in. Kiểm tra cú pháp và mô phỏng lỗi lưu; chưa kiểm tra trình duyệt thật.
- UI-38: trộn lượt luyện, hỗ trợ nhập riêng số thanh, tăng độ bền đồng bộ âm khó; cần nghiệm thu trình duyệt/thiết bị thật.
- UI-39: kiểm tra nhận biết thanh, thêm âm sai theo yêu cầu, bộ kiểm thử hồi quy Node; còn nghiệm thu trình duyệt/âm thanh và tích hợp CI.
- UI-40: đơn giản hóa trình phát và tùy chọn, xóa điều khiển trùng, kiểm thử hồi quy phát và kiểm tra nghe; cần nghiệm thu trực quan trên thiết bị thật.
- UI-41: một hộp chọn nội dung, giảm điều khiển dư, đồng bộ phạm vi phát và tìm chính xác, bảo vệ shell khi cập nhật; còn nghiệm thu trình duyệt.
- UI-42: ẩn trình phát tới khi chọn âm, không chọn mặc định, bảo toàn dữ liệu học; cần nghiệm thu trực quan.
- UI-43: bỏ bộ đếm vị trí, giữ điều hướng; cần nghiệm thu trực quan.
- UI-44: bỏ điều hướng nhóm trong Âm khó; giữ Danh sách thường.
- UI-45: bỏ nút Dừng, tinh gọn trình phát; giữ chuyển phạm vi sau tạm dừng.
- UI-46: ổn định vòng đời âm thanh và xử lý lỗi hàng đợi; cần nghiệm thu trình duyệt/âm thanh thật.
- UI-47: gia cố đồng bộ và hàng đợi Âm khó, thêm kiểm thử hồi quy; cần nghiệm thu trực tiếp.
- UI-48: kiểm tra đồng nhất shell, giữ bản trước và tái sử dụng danh sách; cần nghiệm thu trình duyệt thực tế.
- UI-49: giới hạn bộ nhớ đệm PCM, xử lý giải mã/Range, thêm CI logic và smoke trình duyệt; xác nhận kết quả Actions khi có.
- UI-50: bỏ Hoàn tác, sửa ý định ngôi sao khi dữ liệu thay đổi giữa tab; chỉnh checkout CI và giữ kiểm tra commit chính xác.
- UI-51: tìm kiếm tương đương, bảo vệ tiếp tục phát Âm khó và sửa checkout SHA-256; xác nhận Actions trước nghiệm thu.
- UI-52: đồng bộ theme điều khiển, thêm kiểm tra computed style; kiểm tra trực quan thiết bị thật.
- UI-53: khôi phục UI-51 và chỉ đồng bộ nút chức năng với nút Nghe; kiểm tra hồi quy trực quan.
- UI-54: bỏ khung/nền ngôi sao, thêm hiệu ứng icon và kiểm tra riêng; giữ UI-53 còn lại.
- UI-55: tăng hiệu ứng sao và lọc danh sách theo thanh mẫu, giữ đầy đủ nhóm để đổi lọc; nghiệm thu trình duyệt.
- UI-56: giảm cập nhật điều khiển dư, tối ưu kiểm tra hàng đợi, sửa điều hướng và animation sao; kiểm tra Chromium.
- UI-57: giảm phân tích/lượt đọc storage, giới hạn chờ giọng máy và thêm kiểm tra browser cả hai nguồn âm.
- UI-58: bảo vệ phiên bản shell, xử lý If-Range và kiểm thử ngắt mạng thực tế trên Chromium.
- UI-59: cache-first shell, giới hạn revalidation khi có cache, gộp tải audio đồng thời và kiểm thử byte-range thực tế.
- UI-60: sao lưu có thời điểm, xem trước và gộp an toàn, kiểm thử nhập/tải tệp trong Chromium.

- UI-62: sao lưu đầy đủ v4, phục hồi thay thế chính xác, kiểm thử dữ liệu rỗng, tương thích tệp cũ và lỗi lưu.

- UI-63: v5 kiểm tra toàn vẹn, lưu trạng thái phục hồi qua tải lại, dự phòng/hoàn tác cục bộ và kiểm thử.

- UI-64: sao lưu/phục hồi trực tiếp, giữ bản chụp cục bộ riêng và nhập/xuất JSON tùy chọn.

- UI-65: lưu cài đặt trước cả lần phục hồi đầu tiên, màn hình Cài đặt riêng và kiểm thử F5.

- UI-89: tối ưu diện tích luyện Pinyin sau khi bỏ các thành phần không cần thiết; kiểm tra toolbar, trình phát và bảng trên 10 viewport trong CI; còn nghiệm thu trình duyệt/thiết bị thực tế.

- UI-90: thống nhất hệ điều khiển, font/icon responsive, focus và vùng chạm của trang học/Pinyin; kiểm tra 10 viewport và cần nghiệm thu thiết bị thật.

- UI-91: màu select theo chức năng, bố cục theo chiều rộng thực, kiểm tra nhãn dài và focus trên 10 viewport; nghiệm thu CI và thiết bị thật.

- UI-92: Modern Study Workspace; đồng bộ thiết kế trang học và Pinyin, kiểm tra focus và responsive trên 10 viewport, nghiệm thu CI và thiết bị thật.

- UI-93: bố cục Workspace ba vùng, tab trực tiếp, kiểm tra responsive và đồng bộ tab/âm khó trong CI; nghiệm thu thiết bị thật trước merge.

UI-94: sửa màu viền select theo vai trò (đã hợp nhất cùng UI-93) và rút gọn nhãn nhóm thành dạng “Không thanh mẫu (12)”, giữ số âm tiết, cỡ chữ và vùng chạm. UI-93 Actions 49573404996: 10.233 kiểm tra logic/cache đạt, Chromium báo nhãn nhóm rộng 270px nhưng chỉ có 244px ở 320×568. Sửa nhãn thực tế và cập nhật fixture kiểm tra độ vừa; tăng phiên bản cache đồng bộ. Chưa xác nhận CI UI-94.

- UI-95: căn ba vùng desktop, gọn thẻ học mobile, kiểm thử thao tác tab và hình học chi tiết; nghiệm thu CI và thiết bị thật.

- UI-96: phối màu Warm Jade Study, ổn định chuyển quiz/Cài đặt, kiểm tra tương phản chữ và hình học; nghiệm thu CI và thiết bị thật.

- UI-97: ba họ màu Google-inspired, kiểm tra tương phản và màu phản hồi; nghiệm thu CI và thiết bị thật.

- UI-98: hoàn thiện bốn họ màu, sao vàng và cài đặt vàng nhạt; xác nhận CI và triển khai.

- UI-99: ổn định Danh sách/lọc thanh mẫu và số kết quả tìm kiếm; xác nhận hồi quy UI và thiết bị thật.

- UI-100: bộ lọc theo trạng thái và chiều rộng chart; kiểm tra phiên bản cache chính xác và hồi quy trình duyệt.

- UI-101: gộp Danh sách/lọc thanh mẫu trong một tab native, nghiệm thu responsive và chọn nhóm từ mọi chế độ.

- UI-102: sửa vùng chạm picker 320px, giữ option native, render một lần và dọn CSS cũ; xác nhận CI và kiểm thử iOS thực tế.

- UI-103: sửa góc vùng chạm, responsive theo chiều rộng chart, gộp landscape và mở rộng smoke lên 15 viewport; xác nhận CI và iOS thực tế.

- UI-104: thanh header/footer độc lập, không che khu học, sửa nhãn nghe landscape; nghiệm thu CI và iPhone.

- UI-105: footer bản quyền tự cập nhật năm, nguồn trong Cài đặt, kiểm tra bố cục có thanh cuộn; nghiệm thu CI.

- UI-106: phân cách Header/Footer với viền và bóng hướng vào khu học; xác nhận CI.

- UI-107: thống nhất phản hồi chạm và hiệu ứng bề mặt, giảm chuyển động, kiểm thử hồi quy 15 viewport.

- UI-108: chuẩn hóa thông báo inline bốn màu, kiểm tra trạng thái và responsive.

- UI-109: sửa ưu tiên CSS, vòng đời thông báo an toàn, phân loại và live region; nghiệm thu CI.

- **UI-141** đã kiểm tra khôi phục vị trí học sau F5, khi mở bài kiểm tra và khi đồng bộ giữa nhiều tab sau phục hồi QR trên Chromium. Bước tiếp theo là kiểm tra thao tác chuyển ứng dụng, nhập liệu và tải lại trên Safari iOS và Chrome Android bằng thiết bị thật.

- **UI-142** đồng bộ màu nền trang học chính và Pinyin, kiểm tra tương phản, trạng thái tương tác, bố cục responsive và bản in. Cần tiếp tục nghiệm thu màu sắc trên màn hình thiết bị thật.

- **UI-143** chuyển cả website sang nền đen than và bốn màu nhấn, duy trì kiểm tra tương phản, tương tác, responsive và bản in. Tiếp tục nghiệm thu màu và menu gốc trên Safari, Android và màn hình thiết bị thật.
