# Bảng Pinyin tương tác

409 âm tiết, 1.636 mẫu phát âm theo bốn thanh điệu.

## Sử dụng trực tiếp

Mở https://phavathag.github.io/phanvanthang/pinyin/ và bấm vào âm tiết hoặc thanh điệu để nghe.

Nguồn mặc định là **Âm thanh có sẵn (GitHub)**: 24 tệp MP3 mã hóa Base64 đã được lưu trực tiếp trong thư mục `pinyin/audio/` của repository. Trình phát tự truy xuất nhóm âm thanh cần dùng từ chính website, không gọi máy chủ âm thanh bên ngoài và không yêu cầu bấm nút tải trước. Người học có thể chọn bản thu trực tuyến nếu muốn.

Service Worker tự lưu giao diện và các nhóm âm thanh đã nghe nếu trình duyệt hỗ trợ. Lần đầu truy cập, hoặc khi nghe nhóm chưa được lưu, vẫn cần Internet để truy cập GitHub Pages. Không tải bắt buộc toàn bộ kho âm thanh xuống thiết bị. Bộ nhớ trình duyệt có thể bị xóa khi dọn dữ liệu hoặc thiếu dung lượng.

## Sao lưu của quản trị viên

[Tải bản ZIP của repository](https://github.com/phavathag/phanvanthang/archive/refs/heads/main.zip). Giải nén toàn bộ thư mục, mở `pinyin/index.html` trong Chrome hoặc Edge để nghe bộ âm thanh có sẵn không cần mạng. Giữ nguyên cấu trúc thư mục.

## Cấu trúc

- `index.html`: giao diện.
- `style.css`: định dạng.
- `data.js`: 409 âm tiết và 1.636 chỉ mục mẫu phát âm.
- `app.js`: bảng, tìm kiếm và phát âm tự động từ nhóm cần dùng.
- `audio/`: 24 tệp dữ liệu MP3 mã hóa Base64 được lưu trực tiếp trong GitHub.
- `sw.js`, `offline.js`: tự lưu bộ nhớ đệm khi được hỗ trợ; không cần thao tác từ người học.

Bản thu trực tuyến dùng Audio-CMN (CC BY-SA 4.0), cần Internet. Bộ âm thanh có sẵn là giọng máy eSpeak, không phải bản thu giọng người bản ngữ. Thông tin tác giả và giấy phép giữ nguyên trong trang.
