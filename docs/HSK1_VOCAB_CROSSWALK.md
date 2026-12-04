# HSK1 vocabulary crosswalk — kiểm định text, không nhập
2026-12-04 · TEXT CROSSWALK / NOT IMPORTED / NOT APPROVED.

**CẢNH BÁO — snapshot text lịch sử, không dùng làm số mục official hiện hành.** [HSK1_VOCAB_VISUAL_AUDIT](HSK1_VOCAB_VISUAL_AUDIT.md) đọc trực tiếp 8 ảnh bản công khai HSK PDF80–87: 300/300 identity với reference ID, mâu thuẫn 35 ngoại lệ phía dưới; 6 ô POS trống thật, 4 khớp, 3 nhóm dấu ngoặc và 喂 wèi đã đối chiếu. Chưa xác minh bytes/ảnh tệp Project; snapshot JSON giữ nguyên vì pin. Migration BLOCKED; sửa đồng bộ references/ledger sau xác minh nguồn, không đổi ID learner. Các số liệu phía dưới là lịch sử của lần kiểm text, không phải kết luận visual mới.

## Nguồn và phạm vi
- Tệp riêng Project HSK `新版HSK考试大纲1219.pdf` (2025-11 发布 / 2026-07 实施 theo hồ sơ trước), đọc text PDF 80–87, trang in 77–84. 7 trang × 40 mục + 20 mục cuối. Trang 87 có thêm HSK2 nhưng checker dừng ở mục 300. Không dùng ID tham khảo để đoán thứ tự chính thức.
- Tệp riêng `hsk3_all.json` dòng 1–303, 300 record level 1. Giữ riêng ID nguồn, số mục official và ID learner. Không ghi toàn bộ từ, bản dịch, PDF hoặc dữ liệu riêng vào repo. Không thay nguồn. Bản JSON đi kèm chỉ có ánh xạ số, flags và hash projection.
- Hash projection SHA-256: `7a12a734d029131938501395acda8748d7b08ea58d91d378447aefe83acf7466` trên UTF-8 của JSON.stringify mảng 300 tuple [id,hanzi,pinyin,pos,level,meaning_vi] đã sort theo id, lấy exact strings từ text đã đọc, không phải SHA-256 bytes toàn file. Test vector abc/empty đã kiểm; giữ nguyên dấu và thứ tự POS trong projection.

## Phương pháp và kết quả
Khôi phục theo chính số mục liên tục, 40 anchor/trang, giải quyết Pinyin dòng đầu bị tách vào header, các nhóm 3 hàng đọc theo cột, watermark đứng riêng/đầu dòng và footer đúng trang; giữ 国 trong ô từ (mục 66). Nếu nhóm POS thiếu ô, đánh dấu cả nhóm chưa xác định thay vì điền dựa trên nguồn tham khảo. Chỉ bỏ chữ số nghĩa ở cuối Hanzi official để đối chiếu, dùng NFC/trim; không bỏ dấu thanh hoặc dấu nháy. Ghép đúng một Hanzi với đúng một reference record; compare Pinyin, POS (tách dấu ngoặc giữ cấp phụ), cấp cơ bản. Dừng khi thiếu/sai hình dạng/không duy nhất. Thuật toán chỉ áp dụng text đã quan sát, không phải parser PDF tổng quát. Không đọc ảnh trang do Files không trả ảnh và shell ClientError. Chưa xác minh hình trang/bytes gốc PDF hoặc độc lập.

| Kết quả | Số lượng |
|---|---:|
| Hanzi / cấp cơ bản khớp | 300/300 |
| Pinyin NFC/trim khớp | 299/300 |
| Reference ID khác official number | 35 |
| POS rõ, khớp sau chuyển nhãn | 287 |
| POS rõ nhưng dấu ngoặc khác | 3 |
| POS chưa xác định | 10 |
| Mục có cấp phụ / chỉ số nghĩa | 15 / 6 |

35 cặp khác ID được ghi trong [HSK1_VOCAB_CROSSWALK.json](HSK1_VOCAB_CROSSWALK.json) theo [referenceId, officialNumber]; 265 cặp còn lại identity. Bijection 300/300; không đổi ID runtime. Đây là bảng đối chiếu nguồn theo revision, không phải bản phê duyệt từ vựng.

## Điểm cần xử lý trước biên soạn/nhập
- Mục 218 喂1: official wèi, reference wèi/wéi. Dùng wèi cho nhãn phạm vi official, tra biến thể và ngữ cảnh thực tế riêng; không gán sai tuyệt đối cho wéi. Không tự đổi mục từ nguồn.
- POS 44 对: official 形、介、（动、量）; 46 多: 形、动、代、（数、副）; 55 分: 量、（动、名）. Nguồn tham khảo đặt nhãn lượng từ/phó từ/danh từ cuối ngoài ngoặc tương ứng. Chỉ chọn chức năng cấp 1 khi dạy core; xác minh văn bản giải thích ký hiệu và hình trang trước khi sửa nhãn. Không kết luận toàn bộ nghĩa phụ sai.
- 10 POS pending: 14–16, 23–25 (nhóm 3 hàng chỉ có 2 POS đọc được); 120,147,230,300 (không có POS đọc được ở hàng text). Không tự suy ra ô trống hay nguồn thiếu từ loại. Đối chiếu hình trang trước khi gắn nhãn.
- 15 mục có cấp phụ / 6 mục có chỉ số nghĩa: JSON giữ số mục/cấp phụ; không suy ra mọi nghĩa của cùng chữ Hán đều thuộc HSK1. Cần review nghĩa, từ loại, ví dụ, ngữ pháp và phát âm với CC-CEDICT, Trung–Trung và nguồn chính thức theo CONTENT_RULES.

## Chạy lại offline (Node 22)
```sh
node scripts/check-hsk1-crosswalk.mjs
node --test tests/hsk1-crosswalk-test.mjs
node scripts/check-hsk1-crosswalk.mjs --reference /path/to/hsk3_all.json --syllabus-text /path/to/private-pages-80-87.txt
``
Lệnh 1 kiểm schema, thứ tự, phạm vi, permutation và flags của snapshot, sourceCheck NOT_RUN. Lệnh 3 yêu cầu JSON nguồn thật và text chính xác từ Files gồm marker <PARSED TEXT FOR PAGE: N / 406> cho từng trang 80–87, giữ nguyên cột/space/line; không áp dụng cho mọi output pdftotext. So toàn bộ snapshot/digest và trả TEXT_AND_REFERENCE_MATCH khi khớp; nếu input không đúng format hoặc stale dừng exit 2. Giữ private text ngoài repo; CI chỉ chạy snapshot integrity và test synthetic. Báo cáo số đếm, không in từ/đường dẫn/evidence. Không ghi file, không dùng cho runtime, không xác nhận nguồn official đã render hoặc rights. Mọi mode NOT IMPORTED / NOT APPROVED. Shape/permutation không chứng minh ý nghĩa bản đồ nếu dữ liệu bị chỉnh có chủ ý; cần nguồn thật/đối chiếu hình độc lập.

## Checkpoint
Đọc lại text PDF chính thức 80–87 (trang in 77–84) và hsk3_all.json dòng 1–303; khôi phục đủ 300/300 mục HSK1 theo thứ tự số mục và các cột bị tách. So NFC/trim, chỉ bỏ chỉ số nghĩa ở cuối Hanzi official: 300/300 Hanzi unique, cấp cơ bản 1, 299/300 Pinyin khớp; 35 ID tham khảo khác số mục (265 giữ identity), ánh xạ hai chiều 300/300. 290 mục có POS rõ trong text: 287 khớp, 3 khác phạm vi dấu ngoặc (official 44/46/55); 10 POS chưa xác định (14–16/23–25 nhóm tách cột, 120/147/230/300 không có ô đọc được). 15 mục có cấp phụ, 6 có chỉ số nghĩa; 喂1 mục 218 wèi vs wèi/wéi. Không sửa ID/nguồn/catalog. Hồ sơ này và JSON chỉ chứa số mục/flags và digest projection, không chứa bảng từ hoặc bản dịch. Checker Node `scripts/check-hsk1-crosswalk.mjs` tái lập phép so trên private JSON + text đúng định dạng, fail closed khi lệch; mặc định chỉ kiểm toàn vẹn bản đồ, không approval. JS chạy exact core trên text 8 trang + 300 records, 13 synthetic assertions PASS, Node runner/CLI mới chưa chạy. PDF page images unavailable qua Files; container ClientError; chưa kiểm render/bytes PDF hoặc nghĩa/độc lập. Baseline `0bb1b3c18d0e075af0024a989f7fbd63c43870bd77b1bfefb83d351469b4e820` [push #174](https://github.com/phavathag/phanvanthang/actions/runs/47247303225)/[PR #175](https://github.com/phavathag/phanvanthang/actions/runs/47247310608) completed/success; test jobs 144753728342/144753753621 log 15/15 draft-review PASS mỗi job, batch02 isolation PASS nhưng BLOCKED 26+5, NOT IMPORTED / NOT APPROVED. Giữ ledger01/02, draft, runtime/candidate/Blueprint/IDs/schema/learner/FSRS/deps/main/production. Không merge/deploy/migrate, 0đ. Tiếp theo xác minh CI exact SHA, rà 13 POS + 1 Pinyin, kiểm hình trang khi khả dụng, crosswalk grammar HSK1 theo chức năng và intake HSK2, phản biện độc lập/rights/audio/physical/owner trước import.

### CI cập nhật (2026-12-04)
Exact source 1b9db099a385b18470c4f11b7cf0ab7753ce6b519ce5834511df678a2a9dab6e, test jobs #176/177 (144764218301/144764242785) completed/success; log 2/2 Node test methods PASS mỗi job, CLI integrity PASS, sourceCheck NOT_RUN, count 300, 35 numberDifferences, 10 posUnresolved, 3 posDifference, NOT IMPORTED / NOT APPROVED. Hai workflow còn in_progress, browser chưa hoàn tất khi kiểm. Không coi CI là kiểm nguồn private hay ảnh trang.
