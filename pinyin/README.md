# Bảng Pinyin tương tác

Công cụ luyện phát âm tiếng Phổ thông miễn phí bằng tiếng Việt, không cần đăng ký hay cài đặt.

**[Mở bảng Pinyin](https://phavathag.github.io/phanvanthang/pinyin/)** · [Trang học](https://phavathag.github.io/phanvanthang/) · [Báo lỗi](https://github.com/phavathag/phanvanthang/issues)

## Sử dụng

- Chạm ô âm tiết để nghe thanh 1 mặc định (trừ khi tìm kiếm có dấu/số thanh), hoặc chạm một trong bốn thanh để nghe thanh tương ứng; **Nghe toàn bộ** phát lần lượt bốn thanh, **Nghe lại** phát thanh đang chọn. Cả hai nút hỗ trợ tạm dừng và tiếp tục. Biểu tượng loa nhỏ với sóng âm chuyển động trên thanh đang chọn báo phiên nghe đang phát; biểu tượng tạm dừng báo phiên nghe đang tạm dừng.
- Dùng hai mũi tên cạnh âm đang luyện để phát âm tiết trước/sau (mặc định thanh 1, trừ khi tìm kiếm chỉ định thanh), theo thứ tự nhóm thanh mẫu và kết quả tìm kiếm. Chỉ số vị trí cho biết âm đang chọn nằm ở đâu trong danh sách; nút tự khóa ở biên.
- Chọn giọng Người thật/Máy, tốc độ 1×/0,8×/0,65×. Trên điện thoại, mở **Tùy chọn** để đổi giọng, tốc độ hoặc in bảng; bấm **Thu gọn** để dành thêm diện tích luyện âm.
- Tìm kiếm bằng Pinyin không dấu, có dấu hoặc số thanh (ví dụ `ni`, `nǐ`, `ni3`, `lv4`). Chạm kết quả, mũi tên trước/sau hoặc Enter phát đúng thanh đã nhập, mặc định thanh 1 nếu không chỉ định; Enter ưu tiên âm khớp chính xác, nếu không có thì phát khi chỉ còn một kết quả. Thanh nhẹ 0/5 có thông báo riêng; v/u: thay cho ü. Đổi Bảng/Danh sách hoặc xóa tìm kiếm giữ vị trí âm đang luyện nếu có thể.
- Chuyển Bảng/Danh sách trên máy tính hoặc điện thoại. Cả hai dạng tự cuộn tới kết quả ưu tiên; danh sách có tiêu đề nhóm cố định và mục **Đến nhóm thanh mẫu** để nhảy nhanh, chỉ gồm các nhóm có kết quả. Số kết quả hiển thị khi tìm kiếm. Khi xoay ngang điện thoại, trình phát nằm cạnh bảng để dễ thao tác.
- **Luyện nhóm** nghe liên tục bốn thanh của từng âm tiết thuộc nhóm đang chọn. Khi có tìm kiếm, nút đổi thành **Luyện kết quả** và chỉ luyện các kết quả; nếu nhập dấu/số thanh thì chỉ nghe thanh đó. Có tạm dừng, tiếp tục, dừng và tiến độ lượt phát. Đổi tìm kiếm hoặc chọn âm khác sẽ dừng lượt hiện tại.
- Giọng đọc, tốc độ và âm tiết gần nhất được lưu trên thiết bị nếu trình duyệt cho phép. Khi mở lại không tự phát, mặc định thanh 1; không lưu lên máy chủ.
- Chọn đúng thanh điệu rồi bấm ngôi sao cạnh vị trí âm tiết để đánh dấu riêng thanh đó (ví dụ mǎ không đánh dấu mā, má hoặc mà). Chỉ ngôi sao đổi màu; bấm lại để bỏ đúng thanh. Chọn **Âm khó** để lọc; trong chế độ này chỉ những thanh đã lưu mới bấm nghe được, **Nghe âm khó** phát các thanh đã lưu của âm tiết hiện tại, **Ôn âm khó** luyện tất cả tổ hợp đã lưu phù hợp tìm kiếm. Danh sách lưu trên thiết bị, không đồng bộ máy chủ; xóa dữ liệu trình duyệt có thể làm mất danh sách. Khi mở **Âm khó**, tìm kiếm cũ được xóa để hiện toàn bộ danh sách. Dạng Danh sách có một ô riêng cho từng thanh đã đánh dấu; bấm ô phát đúng thanh và mũi tên di chuyển từng âm khó, kể cả hai thanh của cùng một âm tiết. Dạng Bảng ghi các thanh đã lưu trong cùng ô âm tiết; chọn thanh cụ thể ở trình phát. Tìm kiếm trong Âm khó hiển thị số kết quả/tổng đã lưu. Tắt bộ lọc để trở về bảng đầy đủ (có thể vẫn còn truy vấn mới).
- Trong phần **Tùy chọn**, chọn **Sao lưu** để tạo tệp JSON gồm giọng đọc, tốc độ, vị trí học và âm khó. Chọn **Phục hồi** để đọc tệp sao lưu Pinyin; danh sách âm khó được gộp với danh sách hiện tại, tùy chọn được phục hồi sau khi xác nhận. Không tải tệp lên máy chủ. Tệp phải đúng định dạng và không quá 64 KB. Bản sao lưu mới dùng phiên bản 2 (lưu từng thanh); bản phiên bản 1 và dữ liệu cục bộ cũ không có thông tin thanh, nên mỗi âm tiết cũ được chuyển về thanh 1. Khóa lưu cục bộ v1 được giữ nguyên.
- Khi thay đổi tìm kiếm, trình phát dừng và chọn âm hợp lệ nếu cần, không tự phát. Nếu không còn kết quả, các nút phát bị khóa. Thanh tiến độ luyện liên tục đếm lượt phát đã hoàn thành; loa động chỉ báo lúc phát, không phải lúc đang tải.
- **In bảng**: toàn bộ 411 âm tiết, A4 ngang, lề 8 mm, không phụ thuộc tìm kiếm hoặc kiểu xem. Nếu máy in tự đổi khổ, chọn A4 ngang, tắt đầu/chân trang trình duyệt và giữ tỉ lệ 100% hoặc vừa trang.

## Dữ liệu âm thanh

| Hạng mục | Số lượng |
| --- | ---: |
| Âm tiết trong bảng | 411 |
| Tổ hợp luyện bốn thanh | 1.644 |
| Bản thu người thật tương ứng | 1.640 |
| Mẫu giọng máy tương ứng | 1.636 |

Kho chính chứa 1.640 MP3 người thật phục vụ bảng, cùng 24 nhóm audio eSpeak. 68 MP3 ngoài phạm vi được lưu nguyên tại [nhánh lưu trữ UI-28](https://github.com/phavathag/phanvanthang/tree/archive/pinyin-full-audio-ui28/pinyin/human-audio). `yo` chưa có bản thu người thật được xác minh; `pou` và `kei` chưa có mẫu máy. Ứng dụng thông báo khi chuyển sang nguồn thay thế. Giọng máy là âm tổng hợp, không phải giọng bản ngữ.

Âm thanh lưu cùng website, tải theo nhu cầu và tự lưu vào cache nếu trình duyệt hỗ trợ. Cần Internet cho lần tải đầu tiên của từng tệp; không bảo đảm toàn bộ kho âm thanh dùng được offline. Có thể [tải ZIP](https://github.com/phavathag/phanvanthang/archive/refs/heads/main.zip), giải nén và mở `pinyin/index.html` bằng Chrome/Edge, giữ nguyên cấu trúc.

## Phạm vi luyện âm

- Bảng sử dụng 21 thanh mẫu phụ âm và cột ∅ (không thanh mẫu); y/w là quy tắc chính tả khi viết âm tiết không thanh mẫu. `-i` biểu thị i đặc biệt trong zi, ci, si, zhi, chi, shi, ri.
- Bốn thanh dùng để luyện âm, không phải danh sách từ có thật ở mọi thanh. Chưa hỗ trợ đầy đủ thanh nhẹ (0/5), âm cảm thán và mọi biến thể hiếm.
- Đối chiếu trước đây (15/12/2026): [Yoyo Chinese – bảng tương tác](https://yoyochinese.com/chinese-learning-tools/Mandarin-Chinese-pronunciation-lesson/pinyin-chart-table) công bố 409 âm tiết. Khi đếm bản [PDF của Yoyo](https://cdn.yoyochinese.com/download/Yoyo%20Chinese%20Pinyin%20Chart.pdf), ghi nhận 402 âm tiết và bảng này chứa đủ 402, cộng chín mục: den, nou, nun, lo, kei, chua, chuai, rua, yo. Chưa xác minh trực tiếp tất cả ô của bản tương tác; không suy ra hai bảng trực tuyến giống nhau tuyệt đối.
- Tham khảo thêm [CLI Pinyin Chart](https://studycli.org/pinyin-chart/), [Hán ngữ Pinyin phương án](https://zh.wikisource.org/zh-hans/汉语拼音方案), [quy tắc đặt dấu thanh](https://pinyin.info/rules/where.html).
- Đã kiểm tra tính nhất quán dữ liệu, chính tả và logic mô phỏng; chưa thẩm định từng bản thu bằng tai hoặc được chuyên gia duyệt.

## Cấu trúc

| Tệp / thư mục | Vai trò |
| --- | --- |
| `index.html` | Giao diện |
| `style.css` | Responsive, nút bấm và bản in |
| `data.js` | Nguồn dữ liệu duy nhất cho bảng, danh sách và bản in |
| `app.js` | Hiển thị, tìm kiếm, phát âm |
| `sw.js` | Cache shell theo phiên bản và MP3 theo nhu cầu |
| `audio/` | Chỉ mục và các nhóm âm tổng hợp eSpeak |
| `human-audio/` | Bản thu gốc, nguồn và giấy phép |

Không có dependency bên ngoài hoặc backend. Khi sửa shell, cập nhật đồng bộ phiên bản tài nguyên trong `index.html` và `sw.js`; giữ cache audio. Kiểm tra số lượng/ô duy nhất, chính tả, tệp âm thanh, tìm kiếm, phát/tạm dừng, bản in và cache trước khi phát hành.

## Nguồn và giấy phép

Bản thu người thật: [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (2015), Chen Wang, Hugo Pierre Lopez; bổ sung jù (具): Yue Tan, Nicolas Vion, Hugo Pierre Lopez. [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). MP3 gốc giữ nguyên byte; chi tiết nguồn, phiên bản và mã kiểm tra tại [ATTRIBUTION.md](human-audio/ATTRIBUTION.md), [manifest.json](human-audio/manifest.json) và [supplemental-manifest.json](human-audio/supplemental-manifest.json).

Yoyo Chinese chỉ dùng làm nguồn đối chiếu; không tích hợp mã nguồn, bản thu, hình ảnh hoặc video của Yoyo. Giấy phép của Audio-CMN không mặc nhiên áp dụng cho mã ứng dụng.

## Ảnh và icon ngoại tuyến

Favicon PNG được nhúng trực tiếp trong `index.html`, dùng cùng ảnh gốc với trang học. Icon điều hướng, tìm kiếm, danh sách, bảng, phát/tạm dừng, nghe lại và loa động là SVG nội bộ trong HTML, JS hoặc CSS. Không dùng icon font/CDN, không tải ảnh từ URL ngoài; các tài nguyên giao diện của Pinyin nằm trong shell cache sau khi cài đặt thành công.

UI-36: Âm khó luôn mở danh sách từng thanh riêng trên cả desktop/mobile; tạm khóa dạng Bảng khi ôn và trả lại kiểu xem trước đó khi thoát. Đồng bộ thay đổi danh sách giữa các tab cùng trình duyệt bằng storage/pageshow, đọc dữ liệu mới trước thao tác đánh dấu và lưu tùy chọn để hạn chế ghi đè dữ liệu cũ. Giữ schema v2, không đồng bộ giữa thiết bị. Chưa kiểm tra trình duyệt thật hoặc website đã triển khai.

UI-37: giữ các thay đổi Âm khó chưa ghi được vào localStorage và gộp chúng khi đọc dữ liệu từ tab khác; xóa hàng đợi sau khi lưu thành công. Thêm Hoàn tác cho lần bỏ đánh dấu gần nhất trong phiên; sao lưu đọc danh sách mới nhất; cập nhật kiểu xem khi xoay màn hình trong chế độ Âm khó. Giữ schema v2, âm thanh và CSS in. Kiểm tra cú pháp và mô phỏng lỗi lưu; chưa kiểm tra trình duyệt thật.

UI-38: thêm nút Trộn cho luyện nghe liên tục theo nhóm, kết quả hoặc Âm khó. Xáo trộn bản sao của hàng đợi, không lặp tổ hợp trong một lượt, không đổi danh sách hiển thị; khóa nút khi đang phát/tạm dừng và giữ hàng đợi khi tiếp tục. Nhập riêng số thanh 1–4 áp dụng cho âm đang chọn/nhóm khi luyện; không thay thanh nhẹ bằng thanh khác. Đọc và gộp thay đổi từ tab khác trước mỗi lần ghi tùy chọn, giữ thao tác chưa lưu và thử ghi lại khi trở về trang; tránh thêm lại âm khó đã bị tab khác bỏ trong danh sách cũ. Giữ localStorage/JSON v2, âm thanh, icon offline và CSS in.

## Kiểm tra thanh điệu

UI-39: thêm Kiểm tra thanh điệu với tối đa 10 tổ hợp không trùng từ âm tiết đang hiển thị, thử cả bốn thanh bằng bản thu người thật có sẵn (không giới hạn thanh đã lưu, loại bốn mẫu yo chưa có). Chỉ chấm sau khi nghe thành công, không tự phát, không đổi âm đang luyện; kết quả trong phiên, có thể chủ động thêm đúng tổ hợp trả lời sai vào Âm khó. Hủy âm kiểm tra khi đóng hoặc ẩn trang. Sửa luyện chỉ theo số thanh 1–4 để dùng toàn bộ phạm vi đang hiển thị; khi bỏ số/dấu thanh trong truy vấn thường, trở về thanh 1. Thêm pinyin/tests/regression.cjs kiểm tra mã thật và controller mô phỏng, chạy bằng Node không cài thư viện. Giữ kho âm thanh, localStorage/JSON v2, icon offline và bản in.

Chạy `node pinyin/tests/regression.cjs` để kiểm tra hồi quy. Đây là kiểm tra logic/controller mô phỏng, không thay thế nghiệm thu trình duyệt và nghe bản thu thật.
