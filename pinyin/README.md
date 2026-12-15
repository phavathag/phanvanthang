# Bảng Pinyin tương tác

Công cụ luyện phát âm tiếng Phổ thông miễn phí bằng tiếng Việt, không cần đăng ký hay cài đặt.

**[Mở bảng Pinyin](https://phavathag.github.io/phanvanthang/pinyin/)** · [Trang học](https://phavathag.github.io/phanvanthang/) · [Báo lỗi](https://github.com/phavathag/phanvanthang/issues)

## Sử dụng

- Chạm âm tiết để nghe thanh 1 mặc định, trừ khi tìm kiếm có dấu/số thanh. Chạm một thanh để nghe; chạm lại thanh đang phát riêng để tạm dừng/tiếp tục.
- Trình phát có một bộ điều khiển: chọn **Thanh hiện tại**, **Bốn thanh** hoặc **Luyện nhóm** rồi bấm **Nghe**. Khi đang phát, cùng nút dùng để tạm dừng/tiếp tục. Muốn đổi phạm vi, hãy tạm dừng rồi chọn phạm vi khác; lượt cũ kết thúc và không tự phát lượt mới. Chọn âm khác cũng thay thế lượt đang nghe. Với tìm kiếm hoặc Âm khó, phạm vi luyện liên tục đổi thành Luyện kết quả/Ôn âm khó. Loa động chỉ báo lúc thực sự phát.
- Dùng mũi tên trước/sau để chuyển âm theo danh sách hiện tại. Tìm kiếm không dấu, có dấu hoặc số thanh (ni, nǐ, ni3, ni 3, lv4); hỗ trợ chữ/số toàn chiều rộng và khoảng trắng trước số thanh; cách viết tương đương không ngắt lượt phát; số 1–4 riêng lọc thanh khi luyện liên tục. Enter ưu tiên âm khớp chính xác, hoặc kết quả duy nhất. Thanh nhẹ 0/5 chưa có đầy đủ mẫu.
- Một hộp chọn nội dung ở thanh công cụ chứa **Bảng**, **Danh sách**, **Âm khó (số đã lưu)**. Bộ lọc **Tất cả thanh mẫu** trong Danh sách thường chỉ hiển thị nhóm thanh mẫu được chọn (bao gồm Không thanh mẫu); chọn Tất cả thanh mẫu để hiện đủ 411 âm tiết khi không tìm kiếm. Tìm kiếm, trước/sau, luyện nhóm và bài kiểm tra theo phạm vi đang hiển thị. Xóa tìm kiếm vẫn giữ nhóm; đổi sang Bảng hoặc Âm khó đặt lại bộ lọc. Không có bộ lọc trong Âm khó. Chọn Âm khó để mở các thanh đã lưu dưới dạng danh sách riêng; chọn Bảng hoặc Danh sách để thoát. Không tự đánh dấu các thanh khác. Ngôi sao đánh dấu/bỏ đánh dấu đúng thanh hiện tại. Muốn đánh dấu lại âm đã bỏ, chọn âm và thanh tương ứng trong Bảng hoặc Danh sách thường rồi bấm ngôi sao. Trong Âm khó, phạm vi Thanh đã lưu chỉ phát các thanh được lưu của âm hiện tại.
- Mở **Tùy chọn** trên mọi thiết bị để đổi giọng, tốc độ, thứ tự luyện liên tục (theo thứ tự/ngẫu nhiên), in bảng hoặc sao lưu/phục hồi JSON. Giọng, tốc độ, âm tiết gần nhất và âm khó lưu trên thiết bị; không tự phát khi mở lại. Thứ tự luyện chỉ áp dụng trong phiên. Sao lưu v2 lưu từng thanh, đọc được v1 (chuyển âm cũ về thanh 1); phục hồi gộp âm khó sau xác nhận. Tệp tối đa 64 KB. Không gửi dữ liệu lên máy chủ; giữ bản sao lưu trước khi xóa dữ liệu trình duyệt.
- **Kiểm tra**: tối đa 10 câu dùng bản thu người thật từ các âm tiết đang hiển thị, thử cả bốn thanh, kể cả trong Âm khó; nghe thành công trước khi trả lời. Có thể thêm các tổ hợp sai vào Âm khó sau khi hoàn thành.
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

UI-40: gộp Nghe lại/Nghe toàn bộ/Luyện liên tục thành một trình phát: chọn phạm vi, Nghe/Tạm dừng/Tiếp tục và Dừng. Chạm lại thanh đang phát riêng để tạm dừng/tiếp tục, chạm thanh khác phát riêng. Tùy chọn đóng mặc định trên mọi màn hình, chứa giọng, tốc độ, thứ tự luyện, in, sao lưu/phục hồi; bỏ nút Trộn riêng. Gộp Bảng/Danh sách thành một lựa chọn, ẩn khi ôn Âm khó. Bỏ logic và CSS điều khiển cũ, bỏ nhãn gom thanh trong Bảng vốn không dùng sau UI-36. Sửa kiểm tra nghe: phát lại lỗi trước khi trả lời phải nghe thành công lại; cập nhật âm khó từ tab khác không hủy bản thu kiểm tra đang phát. Giữ dữ liệu âm khó v2, sao lưu v1/v2, audio cache, 411 âm tiết, icon nội bộ và bản in.

UI-41: gộp Bảng/Danh sách/Âm khó vào một hộp chọn luôn thấy được; tổng âm khó trên mục chọn, số vị trí/kết quả tại trình phát. Bỏ nút lọc và bộ đếm trùng, chuyển Hoàn tác sang dòng thông báo (ẩn khi không còn thao tác cần phục hồi). Giữ nhảy nhóm và Kiểm tra. Khi đổi phạm vi thường/Âm khó dừng phiên cũ, vào Âm khó xóa truy vấn cũ, chọn lại đúng mục không xóa truy vấn. Tìm kiếm ưu tiên âm khớp chính xác khi đổi truy vấn; không hiển thị nhãn thanh cũ khi rỗng. Bộ chọn phát hiển thị đúng phạm vi đang phát, khôi phục lựa chọn khi dừng. Thêm nhãn phiên bản trong Tùy chọn và kiểm tra dấu phiên bản app.js/CSS trong service worker để hạn chế cache lệch khi triển khai; giữ cache audio. Giữ schema v2, sao lưu v1/v2, 411 âm tiết, kho âm thanh, icon nội bộ và bản in.

UI-42: khi tải trang không tự chọn âm mặc định hoặc âm đã học gần nhất; ẩn toàn bộ trình phát và trạng thái ban đầu trong HTML và JS. Tìm kiếm, đổi kiểu xem/Âm khó trước lần chọn đầu không tự mở trình phát; chọn âm hoặc Enter phát kết quả mới mở. Không tô âm/thanh khi chưa chọn. Khi không có kết quả, bỏ lựa chọn và ẩn trình phát; xóa tìm kiếm không tự chọn lại. Lưu riêng vị trí học gần nhất trong schema v2 để bảo toàn sao lưu; phục hồi không tự chọn âm. Dành thêm diện tích danh sách trên màn hình thấp và ngang lúc chưa chọn. Giữ kho âm thanh, âm khó, bài kiểm tra, Tùy chọn, icon offline và CSS in.

UI-43: bỏ bộ đếm vị trí dạng 54 / 411 khỏi trình phát, xóa HTML/JS/CSS tương ứng. Giữ ngôi sao Âm khó, nút trước/sau, bộ đếm tiến độ phiên luyện và bài kiểm tra, dữ liệu 411 âm tiết. 9924 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

UI-44: bỏ mục Đến nhóm thanh mẫu trong Âm khó, ẩn và khóa điều khiển, không tạo danh sách nhóm cho mục này; giữ nguyên điều hướng nhóm trong Danh sách thường khi có ít nhất hai nhóm. Không thay đổi dữ liệu, trình phát hoặc bản in. 9929 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

UI-45: bỏ nút Dừng, mã HTML/CSS/JS đi kèm và cột điều khiển thừa. Giữ một nút Nghe/Tạm dừng/Tiếp tục. Khi tạm dừng có thể đổi phạm vi để kết thúc lượt cũ mà không tự phát lượt mới; giữ hủy nội bộ khi chọn âm khác, đổi bộ lọc hoặc đóng bài kiểm tra. Chỉ cập nhật nội dung lựa chọn phạm vi khi giá trị thay đổi, giảm ghi DOM dư. Giữ kho âm thanh, dữ liệu, cache audio và bản in. 9934 kiểm tra hồi quy logic/mô phỏng đạt; chưa nghiệm thu trực quan trên thiết bị thật.

UI-46: tăng độ ổn định trình phát mà không thêm nút. Giải phóng nguồn bản thu người thật sau khi phát xong hoặc hủy/lỗi. Giới hạn chờ AudioContext.resume() 4,5 giây; hủy bộ đếm khi tạm dừng/hủy và bỏ qua resume đến muộn. Luyện nhiều lượt bỏ qua mẫu không phát được, đếm riêng lượt thành công/lỗi, dừng nếu 3 lỗi liên tiếp và thông báo số lượt thực sự nghe; phát riêng giữ thông báo lỗi. Giảm ghi DOM thanh tiến độ, bỏ trường query không còn dùng. Giữ trình phát UI-45, dữ liệu, cache audio, 411 âm tiết, bản in và sao lưu v2.

UI-47: sửa đồng bộ Âm khó khi tab khác ghi dữ liệu rồi trở về đúng giá trị trước đó; không bỏ qua lần đọc chỉ vì trùng lần ghi cũ. Giữ thao tác chưa lưu và gộp khi ghi lại. Lượt ôn đang phát không tự hủy khi thêm âm khó không liên quan; kiểm tra các tổ hợp chưa xử lý, hủy lượt nếu thanh đang phát hoặc thanh sắp phát bị bỏ khỏi phạm vi. Kiểm tra lại storage trước khi bắt đầu/phát từng âm khó và khi tiếp tục. Giảm cập nhật nhãn đếm dư thừa. Không thay đổi bố cục, nút điều khiển, schema v2, kho âm thanh, cache audio và bản in.

UI-48: service worker kiểm tra đủ bốn tệp giao diện/dữ liệu theo phiên bản trước khi kích hoạt, từ chối cache lẫn bản khi triển khai, giữ HTML đã xác minh khi máy chủ trả bản khác; giữ một cache shell liền trước cho tab đang mở, không xóa cache âm thanh hoặc cache khác. Thêm dấu phiên bản vào data.js, giữ nguyên nội dung 411 âm tiết. Tái sử dụng DOM danh sách khi các khóa hiển thị không đổi, giữ cuộn khi không có truy vấn, xóa dấu tìm kiếm cũ, dùng khóa Pinyin chuẩn hóa đã tính sẵn. Không thêm nút hoặc đổi bố cục.

UI-49: tách nhóm giọng máy đang giải mã khỏi LRU đã giải mã, giữ tối đa bốn nhóm/32 MiB bộ đệm PCM đã giải mã; giải phóng bản Base64 trước giải mã, giới hạn chờ giải mã 12 giây và bỏ kết quả quá hạn, cho phép thử lại. Service worker chỉ cache bản âm thanh đầy đủ đúng loại MIME (MP3/JS hoặc octet-stream), từ chối range không hợp lệ; giữ cache audio cũ, không tải toàn bộ kho tự động. Thêm pinyin/tests/browser-smoke.cjs (Node 22 + Chrome/Chromium có sẵn, không npm) và workflow .github/workflows/pinyin-check.yml kiểm tra logic và browser khi push/PR. Không đổi giao diện, dữ liệu 411 âm tiết, schema sao lưu hoặc CSS in.

Kiểm tra trình duyệt: `node pinyin/tests/browser-smoke.cjs` trên máy có Node 22 và Chrome/Chromium; workflow Pinyin regression chạy logic và browser trên runner. Kiểm tra browser chưa chạy thành công trong phiên tạo bản này vì không truy cập được GitHub Raw/Pages để checkout.

UI-50: bỏ nút Hoàn tác, trạng thái và hàm phục hồi riêng, gộp dòng thông báo thành một phần tử. Ngôi sao ghi nhận ý định thêm/bỏ theo trạng thái người dùng đang thấy trước khi đồng bộ tab khác, không đảo ngược thao tác nếu tab khác đã thực hiện cùng thay đổi; giữ cảnh báo lưu thất bại. Bỏ âm khó cuối cùng cập nhật danh sách và ẩn trình phát; đánh dấu lại từ Bảng/Danh sách thường. Thêm kiểm thử hồi quy thao tác ngôi sao và smoke Chromium cho bỏ âm cuối. UI-49 Actions run 49496325711 thất bại ở checkout vì remote không tìm thấy commit, chưa chạy test; UI-50 checkout ref của sự kiện, kiểm tra HEAD đúng GITHUB_SHA trước khi chạy để không báo đạt nhầm phiên bản. Giữ dữ liệu, cache âm thanh, 411 âm tiết, sao lưu v2, bản in, không thêm nút.

UI-51: chuẩn hóa tìm kiếm Unicode NFKC, chấp nhận khoảng trắng trước số thanh, chữ/số toàn chiều rộng; khi cách viết thay đổi nhưng âm và thanh tương đương thì không dựng lại hay ngắt phát. Xóa thông báo cũ khi truy vấn thực sự đổi. Kiểm tra đồng bộ Âm khó cho cả nút Nghe và bấm từng thanh; nếu lượt cũ hoặc lựa chọn đã thay đổi, không tự phát âm khác. GitHub Actions UI-50 run 49497100795 thất bại tại checkout do client SHA-1/server SHA-256; thay checkout bằng git init --object-format theo độ dài GITHUB_SHA, fetch ref và xác minh commit chính xác trước khi test. Không đổi giao diện, dữ liệu, cache audio, sao lưu v2 và CSS in.

UI-52: đồng bộ nút bấm và hộp chọn trên trang Pinyin bằng một bộ biến CSS dùng chung: nền xanh sage rất nhạt #F7F9F3, chữ #354A39, viền 1px #A4B39B, bo góc 8px; trạng thái chọn #E6EEDC, chữ #2F5038, viền #738C68. Bỏ hiệu ứng đổ bóng/viền kép riêng của từng nút; dùng một trạng thái hover, active, focus, disabled thống nhất. Áp dụng cho bốn thanh, âm tiết bảng/danh sách, nút nghe, mũi tên, sao, tùy chọn, in, sao lưu/phục hồi, kiểm tra và hộp chọn; ô bảng giữ viền lưới để không bị viền đôi. Đáp án đúng/sai vẫn dùng màu riêng theo ý nghĩa. Giữ kích thước vùng chạm, biểu tượng, bố cục, toàn bộ logic, dữ liệu 411 âm tiết, cache audio và CSS in. Thêm kiểm tra computed style trong smoke Chromium.

UI-53 (Mức 1, theo xác nhận chủ dự án): khôi phục giao diện UI-51, hủy theme xanh sage UI-52. Chỉ 17 nút chức năng tĩnh có class function-button dùng chung kiểu nút Nghe cũ (#E3E9F5 nền, #344675 chữ, #B7C3D7 viền 1px, bo 9px, bóng/hiệu ứng nhấn nhẹ): Nghe, Tùy chọn, In bảng, Sao lưu, Phục hồi, trước/sau, ngôi sao, Kiểm tra và các nút trong bài kiểm tra. Giữ nguyên giao diện bảng/danh sách, bốn thanh điệu (màu vàng chọn cũ #F5E6C6), hộp chọn, ô tìm kiếm và nút xóa tìm kiếm bên trong, liên kết Trang học, nền, kích thước/vị trí điều khiển. Sao được đánh dấu vẫn có icon vàng; đáp án đúng/sai vẫn màu phản hồi riêng. Giữ nguyên toàn bộ logic, dữ liệu, cache audio và bản in. Thêm kiểm thử phạm vi class và computed style. UI-52 Actions run 49499581896 đã thành công, nhưng theme bị thay thế theo yêu cầu thiết kế.

UI-54: ngôi sao là ngoại lệ của bộ nút Nghe. Xóa class function-button khỏi favoriteToggle; nền trong suốt, không viền, không bóng; giữ vùng chạm 44×44px, icon 22px, vàng khi đã lưu. Hiệu ứng co khi chạm và nảy 240ms khi nhấp, chỉ trên icon, không dịch chuyển bố cục; hủy animation trước khi bấm lại, bỏ hiệu ứng nếu đổi âm/ẩn nút hoặc bật giảm chuyển động; vẫn có focus bàn phím. 16 nút chức năng còn lại giữ đúng kiểu UI-53; không đổi dữ liệu, logic đánh dấu, màu ô học, kho âm thanh và bản in. UI-53 Actions run 49501682419 đã đạt logic nhưng Chromium thất bại khi lấy nút Nghe đang disabled làm mẫu bóng; sửa bài kiểm thử dùng nút Tùy chọn đang bật làm mẫu, đối chiếu Nghe sau khi chọn âm và kiểm tra ngôi sao riêng.

UI-55: tăng hiệu ứng ngôi sao từ 1,24×/240ms lên 1,38×/320ms (nhấn 0,84×, hover 1,12×), không khung, không nền, hỗ trợ giảm chuyển động. Chuyển groupJump từ cuộn tới nhóm sang lọc theo đúng thanh mẫu trong Danh sách; luôn có Tất cả thanh mẫu và đầy đủ 22 nhóm, gồm Không thanh mẫu, kể cả khi kết quả tìm kiếm rỗng. Tìm kiếm kết hợp lọc, phạm vi trước/sau, phát và kiểm tra dùng foundRows đã lọc. Đổi nhóm hủy lượt phát, bỏ lựa chọn âm ngoài nhóm và không tự phát; chuyển Bảng/Âm khó hoặc phục hồi sao lưu đặt lại nhóm; giữ bản in đủ 411 âm tiết. Không thêm nút hoặc đổi bảng màu. UI-54 Actions run 49502677896 thành công. Thêm kiểm thử từng nhóm và smoke Chromium cho lọc, đổi nhóm, xóa tìm kiếm và khôi phục Tất cả.

UI-56: giữ nguyên giao diện UI-55 và phạm vi lọc. Sửa điều hướng trước/sau khi chưa chọn âm hoặc âm không còn trong danh sách (vô hiệu hóa cả hai mũi tên). Tách cập nhật danh sách, chi tiết và trạng thái phát, loại bỏ các lần gọi cập nhật điều khiển trùng lặp; biến practiceItems chỉ dùng cục bộ; chỉ ghi trạng thái ô bảng/progress/nút phát khi thay đổi. Kiểm tra hàng đợi bằng Set và Map, mỗi âm tra cứu thanh hợp lệ một lần (tối đa 411 lần cho 1644 tổ hợp). Quản lý đúng animation ngôi sao theo cặp âm/thanh, hủy khi đổi âm/thanh hoặc ẩn trình phát, không hủy nhầm animation khác; giữ 320ms/1,38×. Không thay đổi CSS, bố cục, dữ liệu, cache audio, bản in hoặc tính năng đã chốt, ngoài dấu phiên bản. UI-55 Actions run 49504092888 đã thành công (logic và Chromium). Thêm kiểm thử điều hướng, hàng đợi, vòng đời animation và browser smoke.

UI-57: tối ưu đồng bộ Âm khó bằng cache bản chụp JSON đã phân tích, vẫn so sánh với trạng thái thực và gộp thao tác chưa lưu; lưu dùng một lần đọc storage, không phân tích lại nếu không đổi, không xóa dữ liệu khi storage lỗi. Giữ giới hạn không giao dịch nguyên tử giữa tab. AudioContext chỉ chủ động resume từ lượt nhấn phát, không resume thừa khi lấy context/giải mã; cho phép tạo lại context đã đóng. Giọng máy có watchdog lúc resume (4,5s) và khi đã phát (thời lượng còn lại theo tốc độ + 5s), tính lại khi đổi tốc độ, hủy khi pause/cancel/kết thúc; từ chối metadata sai hoặc nằm ngoài buffer. Nếu không nhận onended, báo lỗi thay vì treo/đếm thành công. Thêm kiểm thử storage, timer, lỗi metadata, context và kiểm thử Chromium phát cả bản thu người thật lẫn giọng máy. UI-56 Actions run 49505060170 đã thành công. Không đổi HTML/CSS/dữ liệu/cache audio ngoài dấu phiên bản.

UI-58: bảo vệ tab cũ khi cache shell bị dọn: chỉ nhận tệp CSS/JS từ mạng nếu marker đúng phiên bản yêu cầu, trả 503 nếu sai thay vì trộn bản; fallback mạng đã kiểm tra vẫn hoạt động nếu không liệt kê được cache. Các tệp cũ không có marker và không còn cache cần tải lại trang. Xử lý If-Range theo ETag mạnh hoặc ngày Last-Modified khớp, trả bản đầy đủ khi không khớp. Giữ cache audio cũ và toàn bộ logic ứng dụng, giao diện, dữ liệu, bản in ngoài dấu phiên bản. Bổ sung kiểm thử logic fallback phiên bản/If-Range và Chromium: đợi worker kiểm soát, kiểm tra Cache Storage, kiểm tra byte-range, ngắt máy chủ, tải lại trang và phát hai nguồn đã cache. UI-57 Actions run 49505852994 đã thành công. Không tuyên bố âm chưa tải sẽ phát offline.

UI-59: điều hướng thông thường dùng HTML shell đã xác minh ngay từ cache; tải lại yêu cầu revalidation vẫn kiểm tra phiên bản và hủy chờ mạng sau 3 giây nếu có shell đã lưu. Service Worker tự kiểm tra bản cập nhật theo vòng đời trình duyệt; có thể cần thêm lượt tải trang sau khi worker mới kích hoạt. Gộp các yêu cầu tải audio toàn phần tương đương đang chạy (bỏ Range/If-Range khi lấy bản đầy đủ, khóa theo URL, headers và chế độ fetch), mỗi người nhận clone độc lập; lưu cache một lần, dọn pending khi thành công/lỗi, vẫn phát nếu ghi cache thất bại. Tôn trọng yêu cầu no-store, reload/no-cache; không trộn request khác header. Kiểm thử byte-range, lỗi quota/mạng, retry, deadline và Chromium tải đồng thời cùng MP3. UI-58 Actions run 49507235257 đã thành công, gồm reload mất mạng và hai nguồn âm thanh đã cache. Không đổi giao diện, logic ứng dụng, dữ liệu và bản in ngoài dấu phiên bản; không tải trước toàn bộ kho.
