# Trạng thái dự án

Cập nhật 2026-12-15: phần Pinyin có 411 âm tiết, 1.644 tổ hợp luyện bốn thanh, 1.640 bản thu người thật tương ứng và 1.636 mẫu máy. Bản thu gốc không đổi; yo chỉ có máy, pou và kei chỉ có người thật. Tham chiếu và giới hạn tại pinyin/README.md. Chưa được chuyên gia thẩm định từng clip. Mốc kiểm tra trình duyệt/thiết bị thực tế vẫn cần nghiệm thu. Phần bài học trang chủ không sửa trong đợt này.

Bản in Pinyin hiển thị nội dung văn bản của đủ 411 ô âm tiết từ dữ liệu chung, không phụ thuộc trạng thái tìm kiếm. README ở gốc và phần Pinyin đã được chuẩn hóa; thông tin đối chiếu Yoyo có giới hạn xác minh được ghi rõ.

Rút gọn chân trang Pinyin: bỏ liên kết Lưu ý Pinyin và phần tên giấy phép trong ngoặc; giữ liên kết nguồn âm thanh và giấy phép, tài liệu ghi công và ghi chú bản in.

Tối ưu giao diện mobile: tiêu đề một hàng trên điện thoại nhỏ, vùng chạm chính từ 44 px, nút nghe cân đối, nhóm âm tiết bám đầu vùng cuộn và hiển thị số kết quả; chế độ xoay ngang chia hai cột trình phát/bảng. Giữ tông màu, dữ liệu, logic âm thanh và bản in. Đã kiểm tra bố cục mô phỏng bằng Chromium ở 8 kích thước màn hình, không có tràn ngang trang; chưa nghiệm thu bản triển khai trên iPhone/Android thật hoặc toàn bộ chức năng.

Giao diện UI-22: thu gọn tùy chọn giọng đọc, tốc độ và in trên mobile (mặc định đóng, desktop vẫn hiện); thêm chọn nhanh nhóm thanh mẫu trong danh sách, chỉ hiện nhóm có kết quả; danh sách tự cuộn tới kết quả tìm kiếm ưu tiên và Enter chuyển focus tới kết quả. Không sửa dữ liệu, logic phát âm, màu chủ đạo hoặc CSS bản in. Kiểm tra thao tác tùy chọn và nhảy nhóm bằng Chromium trên mẫu mô phỏng ở 8 kích thước; chưa nghiệm thu toàn bộ ứng dụng đã triển khai hay iPhone/Android thật.

UI-23: thêm nút chuyển âm tiết trước/sau cạnh âm đang luyện và chỉ số vị trí; đi theo nhóm thanh mẫu và phạm vi tìm kiếm, không vòng lặp ở đầu/cuối. Khi chuyển, giữ thanh điệu, phát âm mới và cuộn bảng tới ô tương ứng. Bổ sung dấu trạng thái phiên nghe trên thanh đang chọn và dành hai dòng cho thông báo mobile. Kiểm tra cú pháp JS, logic điều hướng trên đủ 411 âm tiết và các trường hợp lọc/rỗng/biên; giữ nguyên CSS in và dữ liệu. Chưa kiểm tra trình duyệt tích hợp UI-23 hoặc thiết bị thật.

UI-24: khi chạm kết quả tìm kiếm có dấu/số thanh, phát đúng thanh đã nhập; không tự thay thanh nhẹ bằng thanh khác. Enter phát kết quả duy nhất khi không có âm tiết khớp chính xác. Giữ vị trí âm đang luyện khi đổi kiểu xem hoặc xóa tìm kiếm; cập nhật lựa chọn ngay lúc bấm để hạn chế trạng thái cũ khi chạm nhanh. Bắt đầu lần phát đầu trong thao tác người dùng trước điểm chờ bất đồng bộ (khi có thể), xử lý nhập liệu IME và màn hình thấp. Worker kiểm tra phiên bản HTML trước khi kích hoạt cache shell. Kiểm tra 4127 assertion bằng JS trên dữ liệu thật và mô phỏng playback; CSS in giữ nguyên. Chưa kiểm tra trình duyệt tích hợp, iPhone/Android thật hoặc nghe MP3 trong bản này.

UI-25: sửa lỗi âm tiết mới kế thừa thanh điệu cũ. Chạm ô Bảng/Danh sách, Enter hoặc mũi tên trước/sau đều dùng thanh 1 mặc định; tìm kiếm có dấu/số thanh ghi đè. Thanh nhẹ 0/5 không tự phát thanh khác. Nghe lại giữ thanh hiện tại, Nghe toàn bộ phát bốn thanh; nhãn trợ năng nêu số thanh. Kiểm tra 10699 assertion trên dữ liệu thật và handler mô phỏng DOM/phát âm; chưa nghiệm thu trình duyệt, thiết bị hoặc MP3 thật. CSS, dữ liệu và cache audio giữ nguyên.

UI-26: thay dấu chấm trên nút thanh điệu bằng biểu tượng loa SVG nhỏ khi phiên nghe đang phát, biểu tượng tạm dừng khi tạm dừng; ẩn khi kết thúc. Dùng màu chữ của thanh đang chọn, không thay kích thước nút, không tải tài nguyên ngoài. Giữ nguyên logic phát âm, dữ liệu và bản in. Kiểm tra thay đổi mã CSS, SVG nhúng, phiên bản shell và CSS in; chưa kiểm tra hiển thị trên trình duyệt/thiết bị thật.
