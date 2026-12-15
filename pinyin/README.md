# Bảng Pinyin tương tác

411 âm tiết trong phạm vi bảng luyện tập, 1.644 tổ hợp với bốn thanh điệu.

## Sử dụng trực tiếp

Mở https://phavathag.github.io/phanvanthang/pinyin/ và bấm vào âm tiết hoặc thanh điệu để nghe. Không cần bấm tải âm thanh hay cài đặt.

- **Giọng người thật** (mặc định): 1.708 MP3 64 kbps (1.707 bản thu âm tiết và 1 bản thu chữ 具) từ Audio-CMN, lưu trực tiếp trong `pinyin/human-audio/`. Có 1.640/1.644 mẫu tương ứng trong bảng hiện tại.
- **Giọng máy**: 24 tệp MP3 mã hóa Base64 trong `pinyin/audio/`, chứa 1.636 mẫu eSpeak. `pou` và `kei` hiện chỉ có bản thu người thật; nếu chọn Máy, trình phát sẽ báo rõ việc dùng bản thu thay thế.
- 4 mẫu chưa có bản thu người thật được xác minh: yo1, yo2, yo3, yo4. Trình phát dùng giọng máy cho các mẫu này hoặc khi không thể phát bản thu.

Cả hai nguồn dùng đường dẫn tương đối trên cùng website, không gọi máy chủ âm thanh bên ngoài. Lần đầu truy cập website hoặc khi phát tệp chưa lưu trong bộ nhớ đệm vẫn cần Internet. Service Worker tự lưu giao diện và các tệp âm thanh phù hợp khi trình duyệt hỗ trợ; không bảo đảm mọi bản thu đều có sẵn khi mất mạng.

## Phạm vi luyện âm

- Đối chiếu danh sách âm tiết với [Chinese Language Institute](https://studycli.org/pinyin-chart/) ngày 15/12/2026; bổ sung `pou` và `kei`, giữ các mục hiếm đã có (`den`, `dia`, `nun`, `lo`, `yo`). Ví dụ `pou`: 剖 trong [CC-CEDICT/MDBG](https://www.mdbg.net/chinese/dictionary?cdqchc=%E5%89%96).
- Quy tắc viết theo [Hán ngữ Pinyin phương án (1958)](https://zh.wikisource.org/zh-hans/汉语拼音方案) và [vị trí dấu thanh](https://pinyin.info/rules/where.html). ∅ nghĩa là không thanh mẫu; y/w được dùng khi viết âm tiết không thanh mẫu. i đặc biệt ở zi, ci, si, zhi, chi, shi, ri khác i thông thường.
- Bốn nút thanh dùng luyện cách phát âm, không phải danh mục từ: không phải âm tiết nào cũng có từ thực tế ở cả bốn thanh. Thanh nhẹ không đánh dấu; bảng chưa có đủ mẫu thanh nhẹ và không bao phủ mọi âm cảm thán hay biến thể hiếm.
- Enter nhận số thanh 1–4 hoặc dấu thanh (ví dụ ni3, nǐ, lǜ); v/u: thay cho ü. Số 0/5 được giải thích là thanh nhẹ chưa hỗ trợ đầy đủ. Giọng máy là âm tổng hợp, không dùng thay cho kiểm chứng bản ngữ.
- Đã kiểm tra quy tắc chính tả, danh sách tham chiếu, tính nhất quán tệp và logic mô phỏng; chưa nghe thẩm định từng bản thu hoặc được chuyên gia duyệt.

## Sao lưu và sử dụng từ máy tính

[Tải bản ZIP của repository](https://github.com/phavathag/phanvanthang/archive/refs/heads/main.zip). Giải nén toàn bộ thư mục, mở `pinyin/index.html` trong Chrome hoặc Edge. Giữ nguyên cấu trúc thư mục.

## Dữ liệu và giấy phép

[Audio-CMN](https://github.com/hugolpz/audio-cmn/) (2015), Chen Wang, Hugo Pierre Lopez — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Nguồn: `64k/syllabs` tại commit `3b48e380c5eb5d23c1d3d815d52c182a812c81c8`. Bản thu bổ sung jù (具): Yue Tan, Nicolas Vion, Hugo Pierre Lopez, Audio-CMN (2015), CC BY-SA 4.0, `64k/hsk/cmn-具.mp3` tại cùng commit. Bản thu MP3 giữ nguyên từng byte; xem `human-audio/ATTRIBUTION.md` và `human-audio/manifest.json` để biết nguồn và mã kiểm tra. Giọng máy được tổng hợp bằng eSpeak, không phải giọng bản ngữ.

## Cấu trúc

- `index.html`: giao diện.
- `style.css`: desktop, mobile và in bảng; quy tắc responsive chính.
- `data.js`: 411 âm tiết và metadata độ bao phủ âm thanh, tải khi mở trang.
- `app.js`: bảng chỉ dựng một lần; cache tham chiếu DOM, tìm kiếm và cập nhật chọn theo ô; trình phát và đăng ký service worker. Tải chỉ mục giọng máy khi cần, giữ tối đa bốn nhóm PCM đã giải mã.
- `sw.js`: cache app shell theo phiên bản, giữ cache âm thanh trước đó, hỗ trợ Range của MP3; dọn cache shell cũ, không xóa cache audio.
- `audio/index.js`: chỉ mục 1.636 mẫu và 24 nhóm giọng máy; các tệp nhóm giữ nguyên.
- `human-audio/`: 1.708 MP3 và tài liệu giấy phép/kiểm tra nguồn.

Khi cập nhật giao diện hoặc mã, tăng phiên bản query trong `index.html` và hằng shell trong `sw.js` đồng bộ. Không xóa dữ liệu âm thanh đã lưu của người học.


Giao diện: mặc định dạng bảng trên máy tính, danh sách theo thanh mẫu trên màn hình nhỏ; có thể đổi kiểu hiển thị ở thanh công cụ. Bốn nút thanh điệu chỉ hiện Pinyin có dấu. Tìm kiếm và chọn âm tiết hoạt động ở cả hai kiểu. Không có tài nguyên UI từ bên ngoài.
