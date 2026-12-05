# HSK1 L3 — Phiếu nhận diện hình độc lập (QA-only)

2026-12-05 · NOT IMPORTED / NOT APPROVED.

## Mục tiêu và bằng chứng hiện tại

Baseline `a49f2bc7240cf72e1a5d2a6dc0e83ced590f4c60b05f48e52dd88c6f2485295f`: [push #334](https://github.com/phavathag/phanvanthang/actions/runs/47452225512) / [PR #335](https://github.com/phavathag/phanvanthang/actions/runs/47452231154). Hai test jobs và hai Chromium final-layout steps success; WebKit/tổng CI chưa hoàn tất tại lần kiểm. Không thay evidence của SHA mới.

Đã đọc manifest L3 và 6 SVG đúng blob SHA; ASCII lengths 1115, 590, 503, 472, 563, 472. Rà source vector, không render lại: A có hai hình chó giống nhau, tai cụp và mõm (cần xác định người xem nhận ra loài và số lượng); E có bát và nét gợi hạt cơm (nguy cơ hiểu là bát thức ăn chung); B quyển sách mở, C mây/mưa, D điện thoại, F máy bay có hình dạng đặc trưng. Đây là giả thuyết về nhận diện, không phải kết quả người xem.

## Tạo phiếu cho người phản biện

Dùng checkout DEV có script `scripts/hsk1-l3-recognition-packet.mjs` blob `064203d93bd45fb5a1270a962de4e06faae00f6f054f81bb27c884b362177949` sau khi CI exact SHA xanh. Node 22, không cài thêm dependency. Tại thư mục repo, chạy:

```sh
node scripts/hsk1-l3-recognition-packet.mjs --self-test
node scripts/hsk1-l3-recognition-packet.mjs --form A --width 120 > /tmp/l3-form-a.html
node scripts/hsk1-l3-recognition-packet.mjs --form B --width 160 > /tmp/l3-form-b.html
```

Windows: dùng cmd.exe redirection vào thư mục tạm ngoài repo để giữ UTF-8; không commit HTML hoặc phản hồi. Nếu CLI lỗi, xóa output rỗng và dừng. Có thể chọn mỗi form ở 120 hoặc 160 CSS px. Mở file local, kiểm offline, hình hiển thị đủ, ghi kích cỡ thực tế nếu bị co trên màn hình hẹp. Chỉ gửi một file HTML riêng cho người xem không biết ngân hàng hình hoặc đáp án; không gửi tài liệu này, source hay bảng giải mã. Không cho biết mục tiêu cụ thể từng hình. Không thu tên, giọng nói hoặc dữ liệu học. Ghi trên giấy hoặc tệp riêng ngoài repo. Không đưa kết quả cá nhân lên GitHub.

Ghi: form, width, OS/browser/zoom, hình 1–6, mô tả tự do, số lượng nếu thấy, mức chắc chắn, điều gây nhầm. Ưu tiên người xem khác nhau ở hai width; nếu cùng người, phải ghi hiệu ứng ghi nhớ. Hai thứ tự cố định, không phải ngẫu nhiên hóa thống kê. Không hỏi có/không theo tên vật. Nếu mô tả chưa rõ, hỏi mở một lần và ghi riêng trước/sau gợi ý. Không ép một từ tiếng Việt cụ thể. Đánh dấu đúng/nhầm/chưa rõ theo bảng operator dưới đây, không tự nâng trạng thái dựa trên một lượt thử. Nếu nhầm, xem lại hình theo ID, lập candidate riêng, không đổi pin hoặc source trực tiếp.

## Bảng riêng cho người điều phối — không gửi người xem

| Số | Form A | Form B |
|---|---|---|
| 1 | D — điện thoại | C — mưa |
| 2 | A — hai chó | B — sách |
| 3 | F — máy bay | E — cơm |
| 4 | C — mưa | A — hai chó |
| 5 | E — cơm | F — máy bay |
| 6 | B — sách | D — điện thoại |

A: cần nhận ra chó và hai con; E: phân biệt cơm với thức ăn chung; C: phân biệt trời mưa với mây không mưa; B/D/F: nhận đúng đối tượng, không cần diễn giải hành động hoặc điểm đến. Không coi mô tả bổ sung từ người xem là lỗi nếu không ảnh hưởng ý nghĩa. Không sử dụng phiếu này để chấm người học.

## Kiểm thử

Core JS thực chạy trên exact fetched manifest/6 SVG: 4/4 form-width configurations, 24 panels, 14/14 invalid inputs/mutations rejected. Kiểm thứ tự, decode round-trip, caption/neutral alt, CSP, không lộ trường source/key/feedback, không HTTP(S) literal, không script/form/input. Node CLI/hash loader chưa chạy; thêm self-test vào alpha-ci.yml, CI exact SHA mới pending. Chỉ pin SVG đã biết, không phải sanitizer SVG tổng quát. Chưa render HTML trên browser hoặc thử nhận diện bởi người thật trong lượt này.

Phiếu nhận diện chỉ dành cho thị giác, alt rỗng để không gợi đáp án; không giải quyết tiếp cận phi thị giác. AT review và phương án tương đương cần quy trình riêng, không tuyên bố WCAG. Không tạo audio, không đánh giá khó/dễ hoặc năng lực HSK. 40/40 draft slots+7 demos, 0 audio/0 listening accepted; ZIP/migration BLOCKED, mọi approval gates giữ pending. Dev.20.19, Blueprint, source/catalog/schema/learner data/deps/ledger/main/production giữ nguyên, ngân sách 0đ. Không merge/deploy/import.
