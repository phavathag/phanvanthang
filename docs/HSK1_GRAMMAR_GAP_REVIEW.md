# Hồ sơ phản biện ngữ pháp HSK1 — hai lô gap
2026-12-04 · DRAFT / NOT IMPORTED / NOT APPROVED.

## Rà soát biên tập lần đầu
Đọc cả hai JSON tại baseline `7b094a33c66751365046c180ca61377e046ab3dd8f86abbb2d8f3dcd29a1b913`, đối chiếu bảng reverse PDF386–388 đã lập trước đó, 300 record nguồn riêng `hsk3_all.json` dòng 1–303 (projection hash khớp), và tra trực tiếp [BLCU 现代汉语一 第六节 单句](https://manage.eblcu.cn/specls/cls/201083/coures/unit01/01_6_D.html), [汉典 喂](https://zdic.net/hans/%E5%96%82), [教育部國語辭典簡編本 喂](https://dict.concised.moe.edu.tw/dictView.jsp?ID=43584), CC-CEDICT dòng 22493–22494 ngày 2026-12-04. BLCU hỗ trợ phân biệt câu theo cấu trúc và ngữ điệu, bao gồm câu phi chủ–vị với thán từ; từ điển xác nhận 喂 có chức năng gọi chú ý. Các nguồn này không thay thế xác minh phạm vi đề cương. Không kiểm lại ảnh PDF/bytes private trong lần này. Nhận xét là AI biên tập cùng workflow, KHÔNG phải phiên phản biện độc lập hay xác nhận chuyên gia.

| ID suffix | Chủ điểm | Nhận xét và việc còn cần kiểm |
|---|---|---|
| 01 | 杯 | Sửa câu hỏi đơn vị để ba đáp án đều là tên đơn vị, không gộp số lượng; cần luyện gọi đồ uống và kiểm audio 一杯/两杯. |
| 02 | 有点儿 | Sửa giải thích: biểu thị mức độ hơi đắt, không làm đổi giá thực tế; kiểm đối lập 有点儿/一点儿 và biến điệu thanh 3; không khẳng định luôn tiêu cực. |
| 03 | 和 | Giữ hai mẫu người cùng tham gia; phân biệt 和2 liên từ, kiểm 我想 và luyện giao tiếp, không chấm mọi cách phân tích ngoài hai mẫu. |
| 04 | 对 | Sửa câu hỏi và phương án chỉ rõ người kể, tránh nhầm người nói trong lời dẫn trực tiếp; POS official 44 còn pending; không coi 对/和 luôn hoán đổi. |
| 05 | 喂 | Nhãn wèi theo hồ sơ đề cương; CC-CEDICT 22493 ghi wéi cho điện thoại, 22494 ghi wèi cho gọi chú ý. Hai từ điển Trung–Trung xác nhận wèi gọi chú ý. Chưa nghe audio; không đóng cảnh báo Pinyin 218. |
| 06 | 主谓短语 | Giữ 天气很冷/妹妹读书 để nhận diện thành phần; không phân biệt cụm/câu chỉ bằng dấu câu; cần luyện ngữ cảnh, không nhập chức năng lồng ghép cấp cao. |
| 07 | 非主谓句 | Thay 好！ bằng 喂！ trong ngữ cảnh gọi bạn để có mẫu danh từ và thán từ độc lập. Không kết luận 好！ sai; tránh chấm duy nhất lời đáp tỉnh lược. Giữ ID/khóa, sửa ví dụ và giải thích. |
| 08 | 存现句 | Sửa lưu ý 是/有: xác định đối tượng tại vị trí so với giới thiệu tồn tại/số lượng; không thay máy móc, kiểm ngữ cảnh 我的书. |
| 09 | 不用关联词语的复句 | Giữ hai mẫu song song/đối chiếu; hai vế độc lập cấu trúc và liên quan ý nghĩa, không dựa chỉ vào dấu phẩy; cần rubric nhiều đáp án hợp lệ. |

JSON và Markdown đã đồng bộ; thay token 好 → 喂 (đã có nguồn), giữ tất cả ID và khóa. 9 gap có draft, không phải nghiệm thu giáo trình. Những nhận xét này không được ghi thành recorded trong ledger.

## Ledger và điều kiện
[HSK1_GRAMMAR_GAP.review.json](HSK1_GRAMMAR_GAP.review.json): 45 record (9 unit/18 example/18 question) và 4 gate rights/audio/device-qa/owner, 49 pending. Pin 5 JSON đã parse: sort key object theo JS, giữ thứ tự array, JSON.stringify key/primitive, không whitespace; SHA-256 UTF-8 của mỗi JSON canonical, revision là SHA-256 object pins canonical. Không ghim bytes gốc, duplicate key raw JSON, Markdown hoặc ảnh PDF. Revision: `1faf6af8b632a89dcb32879a98c59bb42567448f065029b05e06582bd0c92cb1`.

- Unit: phạm vi chức năng, mục tiêu, mẫu, giải thích, lỗi và căn cứ nguồn.
- Example: tự nhiên, chức năng, từ vựng/số mục, Pinyin chuẩn/nói, nghĩa, span, ngữ cảnh.
- Question: stem, khóa, nhiễu, tính duy nhất theo ngữ cảnh, kỹ năng, giải thích.
- Gates: căn cứ quyền thực tế, nghe audio thật, báo cáo thiết bị/candidate đúng phiên bản, quyết định riêng của chủ dự án.

Mở phiên ChatGPT riêng đọc exact revision và nguồn thật, phản biện từng record. Pending: evidence=[] và revision=null. Needs-fix/recorded: evidence tham chiếu thật, 8–500 ký tự mỗi chuỗi, không trùng, không nguồn private/dữ liệu cá nhân; revision phải khớp. Khi input đổi, ledger stale: reset mọi record/gate pending và lập pin mới trước ghi nhận lại; không repin header để giữ evidence cũ. Recorded chỉ ghi hồ sơ, không chứng minh đúng hay phê duyệt. Không importer.

```sh
node scripts/check-hsk1-grammar-review.mjs
node scripts/check-hsk1-grammar-review.mjs --check-isolation
node --test tests/hsk1-grammar-review-test.mjs
```
Default exit 1 BLOCKED, exit 0 RECORDS COMPLETE / NOT APPROVAL, exit 2 invalid/stale. Isolation exit 0 nếu cấu trúc, hai draft validators và pin hợp lệ kể cả BLOCKED. Không xác nhận evidence thật, ngữ nghĩa hoặc mọi đường dẫn runtime. CI không có private source/thiết bị. Luôn NOT IMPORTED / NOT APPROVED.

## Checkpoint
Rà soát biên tập AI lần đầu đủ 9 mục grammar gap, 18 ví dụ/18 MCQ. Sửa câu hỏi đơn vị 杯, giải thích 有点儿, ngữ cảnh người kể/đối tượng lời nói 对, thay 好！ bằng 喂！ (thán từ gọi chú ý, giữ ID 07-ex-2/q-2), sửa lưu ý 是/有; giữ số lượng/mã/khóa đáp án. Đối chiếu BLCU 现代汉语一 §6, 汉典 và 教育部國語辭典, CC-CEDICT dòng 22493/22494, đọc lại 300 record private hsk3_all.json: exact validators lô01/02 và private source token check đều PASS trên text, 19+25 regression assertions JS PASS; lô02 27/27 token, tổng 74/76 (2 杯 grammar-only), 49 ID nguồn, 16 span. Hồ sơ này ghi nhận xét theo 9 ID, ledger riêng 45 record (9 unit/18 example/18 question)+4 gate rights/audio/device-qa/owner đều pending, 49 tổng; pin canonical JSON SHA-256 cả 5 input (2 draft/reverse/crosswalk/catalog), revision `1faf6af8b632a89dcb32879a98c59bb42567448f065029b05e06582bd0c92cb1`; reject stale/missing/duplicate/revision cũ, CLI mặc định BLOCKED exit1, isolation exit0 chỉ kỹ thuật, 23/23 synthetic JS assertions PASS, Node runner/CLI mới chưa chạy. Baseline `7b094a33c66751365046c180ca61377e046ab3dd8f86abbb2d8f3dcd29a1b913` #190/#191 test jobs 144781531126/144781555931 completed/success, log lô02 2/2 Node tests mỗi job, integrity PASS sourceCheck NOT_RUN; browser còn chạy lúc kiểm. Chưa chạy phiên phản biện độc lập, chưa kiểm hình trang PDF/13 POS + 1 Pinyin/audio/device/rights/owner; không ghi evidence giả, không phê duyệt. Lần ghi đầu chạm giới hạn tool-call trước commit; dựng lại đúng revision SHA-256 đã kiểm và chạy lại 23 assertions trước ghi. Không đổi ID learner, reverse, crosswalk, ledger từ vựng, catalog/runtime/candidate/Blueprint/schema/FSRS/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact CI, bài sản sinh/rubric cho 9 mục, phản biện riêng và ghi hồ sơ thật, kiểm POS/Pinyin/hình trang, hoàn thiện partial HSK1 trước HSK2. NOT IMPORTED / NOT APPROVED.
