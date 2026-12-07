# Mở đúng giai đoạn phản biện — hướng dẫn người vận hành

2026-12-06 · TOOLING ONLY / NO RESPONSES / NOT APPROVED.

Bốn bộ phản biện đã ghim vẫn giữ nguyên nội dung và thủ tục. Công cụ mới chỉ hỗ trợ người vận hành **kiểm tra hồ sơ cục bộ và mở đúng giai đoạn kế tiếp**, không gửi cho người phản biện, không thay đổi các tệp, không chấm điểm và không tự xác nhận tính độc lập.

| Mã lệnh | Hồ sơ gốc | Số record A/B/C |
|---|---|---:|
| foundation | [Foundation 05/06](FOUNDATION_05_06_INDEPENDENT_REVIEW.md) | 12/12/14 |
| hsk1-l3 | [HSK1 L3](HSK1_L3_INDEPENDENT_REVIEW.md) | 6/7/12 |
| hsk2-gap | [HSK2 gap](HSK2_GAP_INDEPENDENT_REVIEW.md) | 64/29/29 |
| hsk2-evidence | [HSK2 evidence](HSK2_EVIDENCE_INDEPENDENT_REVIEW.md) | 8/15/15 |

Bốn chuỗi là riêng biệt; 223 record dự kiến là tổng số bản ghi theo giai đoạn, không phải 223 câu, người phản biện hay lần phê duyệt. Không có phản hồi thực mới trong milestone này.

## Sử dụng trên máy cá nhân

Tạo một thư mục riêng cho từng bộ **bên ngoài checkout Git** (ví dụ đường dẫn Windows bên dưới; dùng thư mục đã tồn tại). Từ thư mục gốc repo, với Node 22:

~~~sh
node scripts/open-review-stage.mjs --status foundation "D:\pvt-review\foundation"
node scripts/open-review-stage.mjs --phase foundation A "D:\pvt-review\foundation"
~~~

Lệnh status chỉ in mã bộ, số record đã nhận/dự kiến, nextPhase và approved:false. Lệnh phase chỉ in nguyên byte Markdown của đúng giai đoạn kế tiếp được phép. Sao chép riêng nội dung đã in sang phiên phản biện mới; không gửi hướng dẫn vận hành, bảng đối chiếu sau khóa, đường dẫn repo hoặc đáp án. Với HSK1 L3 giai đoạn A, gửi thêm sáu SVG trung tính gốc a–f theo hướng dẫn HSK1 L3 và giữ đường dẫn tương đối khi cần; CLI không đóng gói hoặc hiển thị hình.

Sau khi nhận phản hồi thật, lưu nguyên văn vào A.txt ngoài repo. Dùng lệnh --template của đúng bộ để tạo mẫu receipt A.json, điền dựa trên phản hồi thực tế, rồi kiểm tra bằng --check. Chi tiết schema và lệnh nằm trong hướng dẫn gốc. Không sửa phản hồi để ép PASS; không điền dữ liệu tổng hợp vào hồ sơ thực. Công cụ mới không tạo receipt thay người vận hành.

~~~sh
node scripts/check-foundation-review-responses.mjs --template A "D:\pvt-review\foundation"
node scripts/check-foundation-review-responses.mjs --check "D:\pvt-review\foundation"
node scripts/open-review-stage.mjs --status foundation "D:\pvt-review\foundation"
node scripts/open-review-stage.mjs --phase foundation B "D:\pvt-review\foundation"
~~~

Thực hiện tương tự B trước C. Khi chuỗi đầy đủ, nextPhase là null; CLI từ chối in thêm giai đoạn. Khi có phản hồi chưa kèm receipt, cặp tệp sai, sai mã bộ, tệp bị thay đổi hoặc sai thứ tự, CLI trả mã 2 và không in gói. Dùng công cụ receipt gốc để hoàn thành hồ sơ thiếu; không xóa lịch sử hoặc bỏ qua lỗi.

## Tổng hợp bốn bộ phản biện (chỉ đọc)

Tạo bốn thư mục con có đúng tên `foundation`, `hsk1-l3`, `hsk2-gap`, `hsk2-evidence` trong một thư mục riêng bên ngoài checkout, ví dụ `D:\pvt-review`. Có thể dùng các thư mục đã có hồ sơ; không di chuyển hoặc sao chép hồ sơ vào repo. Công cụ không tự tạo thư mục.

~~~sh
node scripts/open-review-stage.mjs --overview "D:\pvt-review"
~~~

Kết quả JSON cho biết mã từng bộ, số record dự kiến, số record đã qua kiểm toàn vẹn receipt, giai đoạn kế tiếp và trạng thái. Tổng dự kiến 223 record; không phải 223 câu hay phê duyệt. `AWAITING_STAGE` nghĩa là prefix receipt hợp lệ và còn giai đoạn, `RECEIPT_SEQUENCE_COMPLETE` chỉ nghĩa là đủ chuỗi receipt (chưa duyệt), `BLOCKED` nghĩa là thiếu thư mục hoặc không kiểm được hồ sơ. Mỗi bộ vẫn chạy validator gốc. Lệnh từ chối thư mục nằm trong repo, không theo liên kết thư mục con.

Nếu có bộ bị chặn, lệnh trả mã 2 cùng JSON tổng hợp: `receivedRecords:null` (không biết tổng thật), `validatedReceivedRecords` chỉ là tổng con của những bộ kiểm được. Không coi null là 0. Xem từng bộ bằng lệnh --status sau khi xử lý thư mục/receipt, không bỏ qua lỗi. Lệnh không in nội dung phản hồi, đường dẫn hay lỗi parser; không mở giai đoạn, không thay đổi dữ liệu và luôn `approved:false`. Không dùng kết quả tổng hợp làm chứng cứ độc lập hoặc quyết định phát hành.

## Tùy chọn báo cáo chi tiết (2026-12-06)

Sau khi CI đúng SHA đạt, dùng cùng thư mục bốn bộ đã tạo:

~~~sh
node scripts/open-review-stage.mjs --overview "D:\pvt-review" --details
~~~

Lệnh cũ không có --details giữ nguyên JSON. Tùy chọn mới chỉ bổ sung `declarations` cho mỗi bộ và tổng chung, `validatedDeclarations` là tổng con đã kiểm được. Các trường `issues` (issue-noted), `unresolved`, `noIssueNoted` là ba nhóm khai báo của **record đã nhận và qua kiểm toàn vẹn**, tổng bằng số record nhận. `sourceConsulted` và `sourceNotConsulted` (unavailable/not-consulted) là một trục khác, không cộng chồng vào ba nhóm trên. Đây là khai báo trong receipt, không phải kiểm chứng nguồn, số lỗi duy nhất, số mục đã duyệt hay tỷ lệ chính xác. Nếu một bộ BLOCKED thì declarations của bộ và tổng chung là null; validatedDeclarations chỉ tổng các bộ hợp lệ. Với bộ hợp lệ chưa có receipt, các số đếm là 0; không suy ra nội dung không có lỗi. Lệnh vẫn exit 2 nếu bất kỳ bộ nào BLOCKED, luôn approved:false. Chỉ xuất số đếm đã kiểm, không in raw finding/evidence/đường dẫn. Giữ riêng HSK3 A/B (22 record), không thêm vào 223. Không thay đổi thủ tục mở gói hoặc tạo receipt. Không đưa stdout chứa thông tin công việc riêng lên repo.

## Chi tiết từng giai đoạn của một bộ

Sau khi kiểm tra overview, có thể xem riêng một bộ mà không mở gói phản biện:

~~~sh
node scripts/open-review-stage.mjs --status foundation "D:\pvt-review\foundation" --details
~~~

Thay foundation bằng một trong bốn mã đã liệt kê. Lệnh giữ toàn bộ trường của --status cũ và thêm declarations tổng của bộ cùng phases (A/B/C), mỗi pha có state, expectedRecords, receivedRecords và declarations. Chỉ xuất năm số đếm đã kiểm từ receipt hợp lệ. Pha MISSING có receivedRecords:0 nhưng declarations:null (chưa có nhận định); tổng của prefix rỗng vẫn là 0. Nếu hồ sơ thiếu cặp tệp, sai thứ tự/hash hoặc số đếm không hợp lệ, lệnh trả 2 và không in JSON. Không in đường dẫn, nội dung phản hồi, bằng chứng hay ID từng record. Không đổi --overview, --phase, receipt, quy trình phản biện hoặc cổng phê duyệt. Các số đếm là khai báo, không phải kết luận về độ chính xác hay tính độc lập; HSK3 A/B vẫn riêng.

## Chẩn đoán lựa chọn của giai đoạn B (2026-12-07)

Hai bộ có thống kê lựa chọn riêng từ validator gốc. Xem chúng sau khi chạy CI đúng SHA, không mở gói mới:

~~~sh
node scripts/open-review-stage.mjs --status hsk1-l3 "D:\pvt-review\hsk1-l3" --choices
node scripts/open-review-stage.mjs --status hsk2-gap "D:\pvt-review\hsk2-gap" --choices
~~~

Tùy chọn này giữ trạng thái receipt cũ và thêm `choiceDiagnostics` với phase B, expectedQuestionRecords và counts. Nếu B chưa nhận, counts:null (không phải không có vấn đề). HSK1 L3 có 6 câu ảnh-hội thoại trong 7 record B (record bank không phải câu); hai lượt riêng có Missing, NoMatch, Ambiguous, Single. changedChoiceSets và secondPassRepeatedSingletons là chẩn đoán chồng lấp, không cộng vào tổng câu. HSK2 gap có 29 câu, phân hoạch missing/noMatch/single/multiple. Một lựa chọn không chứng minh đúng đáp án chính thức; nhiều lựa chọn không tự động chứng minh câu lỗi. Đối chiếu nguồn, ngữ cảnh và finding thật trước đề xuất sửa. Không in đáp án, ID, finding, evidence hoặc đường dẫn. Không thay validator, receipt, packet, quy trình A/B/C hay cổng phê duyệt. Chỉ hai bộ trên hỗ trợ --choices; không kết hợp --details hoặc --phase. Nếu hồ sơ hoặc số đếm không hợp lệ, exit 2, không in JSON. Chưa nhận phản hồi thực mới.

## Bảo vệ và giới hạn

- Dùng danh sách bốn bộ cố định, chạy validator receipt gốc qua Node không qua shell, kiểm lại mã bộ, số lượng record, thứ tự và trạng thái chưa duyệt. Kiểm Git SHA-256 của Markdown trước khi in.
- Không in phản hồi riêng, lỗi parser hoặc đường dẫn riêng; không ghi, upload, tự tạo thư mục hay kết nối mạng. Không chép stdout/receipt chứa thông tin riêng vào repo.
- Đây là hàng rào quy trình cục bộ, không phải bảo mật: repo public, có thể mở trực tiếp các tệp. Kiểm tra không ngăn người có quyền sửa máy hoặc thay đổi đồng thời sau lúc đọc. Receipt toàn vẹn không chứng minh nội dung đúng, nguồn đã truy cập, phản biện thật/độc lập hoặc quyền phát hành.
- Giữ nguyên các cổng nguồn chính thức, bản quyền, âm thanh, thiết bị và phê duyệt của chủ dự án.

Kiểm thử CI: node --test tests/open-review-stage-test.mjs tests/review-overview-test.mjs. Các hồ sơ tổng hợp trong test dùng thư mục tạm, không phải dữ liệu người học hay phản hồi thật.
