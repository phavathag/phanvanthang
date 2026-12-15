# Bảng Pinyin tương tác

409 âm tiết, 1.636 mẫu phát âm theo bốn thanh điệu.

## Sử dụng trực tiếp

Mở https://phavathag.github.io/phanvanthang/pinyin/ và bấm vào âm tiết hoặc thanh điệu để nghe. Không cần bấm tải âm thanh hay cài đặt.

- **Giọng người thật** (mặc định): 1.708 MP3 64 kbps (1.707 bản thu âm tiết và 1 bản thu chữ 具) từ Audio-CMN, lưu trực tiếp trong `pinyin/human-audio/`. Có 1.632/1.636 mẫu tương ứng trong bảng hiện tại.
- **Giọng máy**: 24 tệp MP3 mã hóa Base64 trong `pinyin/audio/`, chứa đủ 1.636 mẫu eSpeak.
- 4 mẫu chưa có bản thu người thật được xác minh: yo1, yo2, yo3, yo4. Trình phát dùng giọng máy cho các mẫu này hoặc khi không thể phát bản thu.

Cả hai nguồn dùng đường dẫn tương đối trên cùng website, không gọi máy chủ âm thanh bên ngoài. Lần đầu truy cập website hoặc khi phát tệp chưa lưu trong bộ nhớ đệm vẫn cần Internet. Service Worker tự lưu giao diện và các tệp âm thanh phù hợp khi trình duyệt hỗ trợ; không bảo đảm mọi bản thu đều có sẵn khi mất mạng.

## Sao lưu và sử dụng từ máy tính

[Tải bản ZIP của repository](https://github.com/phavathag/phanvanthang/archive/refs/heads/main.zip). Giải nén toàn bộ thư mục, mở `pinyin/index.html` trong Chrome hoặc Edge. Giữ nguyên cấu trúc thư mục.

## Dữ liệu và giấy phép

[Audio-CMN](https://github.com/hugolpz/audio-cmn/) (2015), Chen Wang, Hugo Pierre Lopez — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Nguồn: `64k/syllabs` tại commit `3b48e380c5eb5d23c1d3d815d52c182a812c81c8`. Bản thu bổ sung jù (具): Yue Tan, Nicolas Vion, Hugo Pierre Lopez, Audio-CMN (2015), CC BY-SA 4.0, `64k/hsk/cmn-具.mp3` tại cùng commit. Bản thu MP3 giữ nguyên từng byte; xem `human-audio/ATTRIBUTION.md` và `human-audio/manifest.json` để biết nguồn và mã kiểm tra. Giọng máy được tổng hợp bằng eSpeak, không phải giọng bản ngữ.

Các tệp chính: `index.html`, `style.css`, `data.js`, `app.js`, `sw.js`, `offline.js`, `audio/` và `human-audio/`.
