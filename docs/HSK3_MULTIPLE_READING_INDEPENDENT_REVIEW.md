# HSK3 — tiếp nhận phản biện 11 đề xuất nghĩa theo cách đọc

2026-12-06 · OPERATOR GUIDE / 0 RESPONSES / NOT IMPORTED / NOT APPROVED

## Phạm vi

11 đề xuất chưa áp dụng từ 37 mục đã qua first-pass giới hạn; 26 retain không phải phê duyệt. Không mở rộng sang 19 reading differences, 444 single-reading matches hay 50 tranh chấp public-versus-Project của HSK1/2. Đây là chuẩn bị gói phản biện từ các hồ sơ biên tập hiện có, không phải kiểm lại nguồn private, không phải đánh giá ngữ nghĩa mới. Không thay đổi ID, nghĩa, Pinyin, đề thi hay dữ liệu học. Không tăng số mục source-checked.

Nguồn hồ sơ đã đọc đúng HEAD `4e5367ce1d49d319bda4182ff8fd6ca1ae09c4a9bbdaa41a7a30ae31e0003a09`, các Git blob SHA-256:

- [Lô 01](HSK3_MULTIPLE_READING_REVIEW_BATCH_01.md): `722f626f4dd4a65ffc2ca3dcbc729a9a35aadd3afb9ef7a72b63e6d66aadb89b`
- [Lô 02](HSK3_MULTIPLE_READING_REVIEW_BATCH_02.md): `b3dc73f96d77f7f7ecf91a29cb7b894edf1e59a5cac2e70aa488110fd4a59a88`
- [Lô 03](HSK3_MULTIPLE_READING_REVIEW_BATCH_03.md): `69c047c33a6e45f1625d1f8421f6ada6d97b36e6023222cdaec75ab5d00ec5f7`

Snapshot private lịch sử (không đưa byte nguồn lên repo): hsk3_all.json `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; CC-CEDICT `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`; Project PDF `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad`. Dùng [private source snapshot verifier](PRIVATE_HSK_SOURCE_SNAPSHOT.md) trên máy cá nhân trước phản biện; pin lịch sử không chứng minh bản mới nhất, thẩm quyền ưu tiên hay quyền phân phối.

## Quy trình riêng A → B → đối chiếu vận hành

1. Ưu tiên hoàn thành bốn chuỗi đã mở trong [stage dispatch](INDEPENDENT_REVIEW_STAGE_DISPATCH.md). Không cộng 22 record dự kiến của bộ này vào 223 record cũ; có receipt CLI riêng bên dưới, không tích hợp dispatcher cũ. Không dùng công cụ của bộ khác cho bộ này.
2. Gửi riêng nội dung [phiếu A](hsk3-multiple-reading-independent-review/01-lexical.md) sang phiên phản biện chưa thấy lịch sử. Không gửi link repo, lô trước, phiếu B, đề xuất, Pinyin/POS dự kiến hay bảng tọa độ cũ. Cấp quyền truy cập nguồn riêng chỉ khi phù hợp; ghi UNAVAILABLE nếu không có. Danh sách 11 chữ Hán được chọn vì đã có đề xuất, không phải mẫu ngẫu nhiên. Không thể bảo đảm mù hoàn toàn trong repo public.
3. Lưu nguyên văn A.txt ngoài checkout; đối chiếu đủ 11 ID, ghi hash và ngày nhận bằng công cụ local đáng tin cậy, lưu riêng. Không thay A, không dựng dữ liệu để đạt đủ. Nếu thiếu nguồn hoặc có phơi nhiễm trước, lưu đúng trạng thái và HOLD các quyết định cần thiết.
4. Chỉ sau khi A lưu, gửi nội dung [phiếu B](hsk3-multiple-reading-independent-review/02-comparison.md) cho phiên phản biện để so sánh với A. B cố ý tiết lộ đề xuất; không phải phản biện mù lần hai. Lưu B.txt nguyên văn, hash, ngày nhận ngoài repo. 11 record A + 11 record B = 22 record dự kiến, không phải 22 câu hay lượt duyệt. Hiện 0 phản hồi thực được cung cấp.
5. Đối chiếu vận hành từng ID: giữ A/B gốc, kiểm nguồn, ghi đồng thuận/bất đồng và thay đổi tối thiểu có chứng cứ; không tự đổi nguồn, đồng nhất từ loại hoặc cấp trong ngoặc. KEEP_AS_DRAFT không phải phê duyệt. Chỉ xem xét áp dụng sau khi xác minh thẩm quyền/phiên bản đề cương, quyền sử dụng, ví dụ/ngữ pháp/phạm vi và đáp án không mơ hồ, audio theo ngữ cảnh, phản biện thích hợp, phê duyệt chủ dự án. Không import tự động.

## Kiểm tra gói và giới hạn

A chỉ gồm 11 ID/chữ Hán và yêu cầu tự tra; B chứa 11 dòng đề xuất nguyên văn (đánh lại số thứ tự) và 11 tọa độ cũ. Hai khác biệt số mục riêng 875→876, 992→990; giữ ghi chú cấp bổ sung của 731. Không lẫn các ID retain hay 19 differences. Actual in-memory JS on fetched exact pinned batch files: 11/11 projected IDs, exact A headwords/B coordinates/proposal text, 6/6 malformed packet controls rejected (missing/duplicate/changed A row, wrong B coordinate, changed B proposal, early proposal exposure). [Static Node test](../tests/hsk3-multiple-reading-review-packet.test.mjs) registered in CI; checks pinned batch Git blobs and packet consistency, not linguistic truth, blindness, receipt integrity or reviewer independence. Any upstream batch edit requires deliberate repin/review, not bypass. Historical packet milestone: no local Node checkout/browser/PWA/native/audio/IME run. CI #578/#579 packet tests 3/3 PASS, browser chưa hoàn tất tại lần kiểm sau. No new private source read, upload, approval or receipt. No runtime/catalog/learner data changes, import/merge/deploy/migrate; 0đ.

## Công cụ receipt riêng — cập nhật 2026-12-06

Sau CI đúng SHA, dùng Node 22 từ checkout DEV. Tạo một thư mục riêng đã tồn tại ngoài Git checkout, ví dụ D:\pvt-review\hsk3-senses. Không dùng thư mục bốn bộ cũ và không commit phản hồi. Kiểm danh tính nguồn riêng trước khi cấp quyền đọc cho người phản biện.

~~~powershell
node scripts/check-hsk3-review-responses.mjs --check "D:\pvt-review\hsk3-senses"
node scripts/check-hsk3-review-responses.mjs --open A "D:\pvt-review\hsk3-senses"
~~~

Lệnh --open chỉ in nguyên byte Markdown của giai đoạn kế tiếp, không gửi đi. Gửi nội dung A vào phiên chưa xem trước. Sau khi có phản hồi thật, lưu A.txt nguyên văn trong thư mục riêng. Chạy lệnh:

~~~powershell
node scripts/check-hsk3-review-responses.mjs --template A "D:\pvt-review\hsk3-senses"
~~~

Sao chép JSON mẫu từ stdout vào trình soạn thảo, điền từ phản hồi thật rồi lưu A.json (UTF-8, không ghi đè receipt đã tồn tại). Không redirect thẳng vào A.json, vì shell có thể tạo/ghi đè tệp trước khi CLI kiểm. Giữ hash/packet/ID đã tạo; receivedDate là ngày nhận YYYY-MM-DD; reviewType: separate-ai/same-session-ai/human/unknown; priorExposure: yes/no/unknown, ghi đúng tình trạng, B phải yes do biết đề xuất. Mỗi record chứa id dạng chuỗi (ID tham khảo, không phải số PDF), decision đúng nhãn pha, sourceAccess consulted/partial/unavailable/not-consulted, evidence (locator đã truy cập), finding tóm tắt từ phản hồi gốc gồm giới hạn và lý do. consulted chỉ khi thực tế đã đọc đủ nguồn cần thiết, partial nếu còn thiếu; mọi trường hợp không consulted phải HOLD. consulted/partial cần ít nhất một locator; unavailable/not-consulted không ghi locator như đã đọc. Không tự điền dữ liệu tổng hợp vào hồ sơ thật. Công cụ không phân tích ngữ nghĩa của A.txt hoặc tự xác minh những khai báo.

~~~powershell
node scripts/check-hsk3-review-responses.mjs --check "D:\pvt-review\hsk3-senses"
node scripts/check-hsk3-review-responses.mjs --open B "D:\pvt-review\hsk3-senses"
~~~

Chỉ khi --check trả nextPhase B và 11 records thì mở B. Lưu B.txt thật, --template B rồi lưu B.json tương tự. Khi đủ 22 records, nextPhase null; --open từ chối mở thêm. Mọi kết quả luôn approved:false; 22 record hợp lệ không phải 22 quyết định phê duyệt. Nếu thiếu cặp txt/json, sai hash, ID, trình tự, JSON trùng khóa, tệp quá lớn hoặc không hợp lệ, lệnh trả 2 không in gói; hoàn tất/correct hồ sơ theo phản hồi thật, không xóa hoặc sửa lịch sử để ép PASS. --template là ngoại lệ có chủ đích để xử lý txt đã lưu nhưng chưa có json.

Công cụ chỉ đọc tệp giới hạn 2 MiB mỗi tệp, không theo symlink file, không ghi dữ liệu/đường dẫn/phản hồi ra stdout trong --check (chỉ số liệu), không thực hiện network. Nó kiểm hash của gói, raw response và receipt trước; không phải kho lưu trữ bất biến, không chứng minh timestamp, danh tính, nội dung receipt đúng với raw ngoài hash, tính độc lập, quyền hay nguồn. Người có quyền máy vẫn có thể thay cả chuỗi và tính lại hash, hoặc sửa đồng thời; giữ bản gốc đã khóa/hash ngoài checkout ở nơi tin cậy. Repo public không bảo đảm mù. Không tự mở gate phát hành.

Kiểm thử local Node22.16.0: `node --test tests/hsk3-review-responses-test.mjs` 6/6 PASS, 25 malformed chains + 2 invalid templates, CLI với fixture tổng hợp và đúng packet hash; Git DNS fail, exact six files only, CI mới pending. Không có receipt thực được cung cấp. Không import/merge/deploy, không đổi 11 đề xuất.
