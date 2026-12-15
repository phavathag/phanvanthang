# Trạng thái dự án

Cập nhật 2026-12-15: phần Pinyin có 411 âm tiết, 1.644 tổ hợp luyện bốn thanh, 1.640 bản thu người thật tương ứng và 1.636 mẫu máy. Bản thu gốc không đổi; yo chỉ có máy, pou và kei chỉ có người thật. Tham chiếu và giới hạn tại pinyin/README.md. Chưa được chuyên gia thẩm định từng clip. Mốc kiểm tra trình duyệt/thiết bị thực tế vẫn cần nghiệm thu. Phần bài học trang chủ không sửa trong đợt này.

Bản in Pinyin hiển thị nội dung văn bản của đủ 411 ô âm tiết từ dữ liệu chung, không phụ thuộc trạng thái tìm kiếm. README ở gốc và phần Pinyin đã được chuẩn hóa; thông tin đối chiếu Yoyo có giới hạn xác minh được ghi rõ.

Rút gọn chân trang Pinyin: bỏ liên kết Lưu ý Pinyin và phần tên giấy phép trong ngoặc; giữ liên kết nguồn âm thanh và giấy phép, tài liệu ghi công và ghi chú bản in.

Tối ưu giao diện mobile: tiêu đề một hàng trên điện thoại nhỏ, vùng chạm chính từ 44 px, nút nghe cân đối, nhóm âm tiết bám đầu vùng cuộn và hiển thị số kết quả; chế độ xoay ngang chia hai cột trình phát/bảng. Giữ tông màu, dữ liệu, logic âm thanh và bản in. Đã kiểm tra bố cục mô phỏng bằng Chromium ở 8 kích thước màn hình, không có tràn ngang trang; chưa nghiệm thu bản triển khai trên iPhone/Android thật hoặc toàn bộ chức năng.

Giao diện UI-22: thu gọn tùy chọn giọng đọc, tốc độ và in trên mobile (mặc định đóng, desktop vẫn hiện); thêm chọn nhanh nhóm thanh mẫu trong danh sách, chỉ hiện nhóm có kết quả; danh sách tự cuộn tới kết quả tìm kiếm ưu tiên và Enter chuyển focus tới kết quả. Không sửa dữ liệu, logic phát âm, màu chủ đạo hoặc CSS bản in. Kiểm tra thao tác tùy chọn và nhảy nhóm bằng Chromium trên mẫu mô phỏng ở 8 kích thước; chưa nghiệm thu toàn bộ ứng dụng đã triển khai hay iPhone/Android thật.
