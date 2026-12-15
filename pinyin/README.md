# Bảng Pinyin tương tác

409 âm tiết, 1.636 mẫu phát âm theo bốn thanh điệu.

## Học offline trên trình duyệt

1. Mở https://phavathag.github.io/phanvanthang/pinyin/ khi đang có Internet.
2. Bấm **Tải toàn bộ âm thanh offline**.
3. Khi tiến độ đạt 100%, 24 tệp âm thanh và 6 tệp giao diện đã được lưu trong Cache Storage. Trang tự chọn **Giọng máy offline**.
4. Mở lại cùng địa chỉ trên cùng trình duyệt khi mất mạng. Nếu tải bị gián đoạn, bấm **Tải tiếp âm thanh offline** để giữ phần đã tải.

Service Worker chỉ hoạt động trên HTTPS hoặc localhost. Bộ nhớ offline có thể bị xóa khi dọn dữ liệu trình duyệt, dùng chế độ riêng tư, hoặc khi hệ thống cần giải phóng dung lượng. Giữ thêm bản ZIP để sao lưu lâu dài.

## Tải toàn bộ mã nguồn và âm thanh về máy

[Tải bản ZIP từ GitHub](https://github.com/phavathag/phanvanthang/archive/refs/heads/main.zip). Giải nén toàn bộ thư mục, mở `pinyin/index.html` trong Chrome hoặc Edge, chọn **Giọng máy offline**. Không đổi cấu trúc thư mục.

## Cấu trúc

- `index.html`: giao diện.
- `style.css`: định dạng.
- `data.js`: 409 âm tiết và 1.636 chỉ mục mẫu phát âm.
- `app.js`: bảng, tìm kiếm, trình phát và tải dữ liệu theo nhu cầu.
- `audio/`: 24 tệp chứa dữ liệu MP3 mã hóa Base64, lưu trực tiếp trong GitHub.
- `sw.js`: Service Worker phạm vi riêng cho trang Pinyin.
- `offline.js`: tải tất cả tệp, hiển thị tiến độ, tải tiếp khi gián đoạn.

Bản thu trực tuyến dùng Audio-CMN (CC BY-SA 4.0), cần Internet. Giọng máy offline được tổng hợp bằng eSpeak, không phải bản thu giọng người bản ngữ. Thông tin tác giả và giấy phép giữ nguyên trong trang.
