# Tiếp nhận nguồn ngữ pháp HSK2 v1.0.0 — chưa nhập
2026-12-04 · DRAFT REFERENCE / NOT IMPORTED / NOT APPROVED.

## 1. Phạm vi và kết quả kiểm cấu trúc
Đọc đủ text tệp riêng `hsk3_0_grammar_curriculum_hsk2_v1.json` dòng 1–2398 (3 khoảng liên tục), parse JSON bằng JS. Không phải audit bytes gốc; không sao chép bảng nguồn, ví dụ hay toàn bộ định nghĩa lên GitHub. Đọc lại text đề cương chính thức Project `新版HSK考试大纲1219.pdf`, PDF 386–394 (trang in 383–391): HSK1 PDF386–388, HSK2 PDF389–391, HSK3 PDF392–394. Chưa kiểm render hình trang. Các số khai báo 75/141, QA tự khai, thông số bài thi trong metadata chưa phải chứng cứ chính thức, không dùng để hardcode runtime. Không nghiệm thu cấu trúc thi/đề mẫu HSK2 tại milestone này.

| Chỉ tiêu | Kết quả |
|---|---:|
| Module / ID grammar | 8 / 75 |
| Ví dụ grammar / polyphone | 147 / 10 |
| Polyphone rules / pitfalls | 5 / 12 |
| Bài tập sắp xếp / MCQ / viết chữ / sửa lỗi / dịch | 5 / 8 / 5 / 4 / 3 |
| Điểm có grammar_ref trực tiếp | 29/75 |
| Blocking / review theo checker | 0 / 27 |
| MCQ key A/B/C/D | 0/5/3/0 |

75 ID đúng chuỗi HSK2-G01–75, không trùng ID HSK1-G01–66, nhưng không chứng minh nội dung không trùng. Cả 75 tag HSK2_Core; không coi tag là phân cấp chính thức. 5/5 ordering khớp nguyên token, 8/8 MCQ key thuộc options, 5/5 writing shape hợp lệ, chưa kiểm ngữ nghĩa. 46 điểm không có grammar_ref trực tiếp trong bài tập: 01, 02, 03, 04, 05, 06, 07, 08, 11, 15, 16, 17, 18, 21, 22, 25, 26, 29, 30, 31, 32, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 47, 49, 50, 51, 52, 54, 61, 62, 63, 65, 66, 69, 71, 74 (suffix G). Đây là coverage tham chiếu, không phải coverage kỹ năng/đề cương. Metadata polyphone nêu 长 nhưng 5 rule thực tế không có mục riêng cho 长; chưa kiểm mọi từ đa âm.

## 2. Phân cấp sơ bộ theo chức năng (không phải crosswalk đủ 75)

| ID tham khảo (HSK2-G...) | Căn cứ đề cương | Hướng biên tập |
|---|---|---|
| 01 | 老— HSK3 trang 389 | Extension cấp 3 |
| 02 | 大家 HSK1 trang 383 | Ôn lại; 人们 cần đối chiếu riêng |
| 03–05,07–08 | Động từ/tính từ lặp, 每, 为什么 HSK2 trang 386 | Core có căn cứ, rà biến thể |
| 06 | Lặp lượng từ HSK3 trang 389 | Extension cấp 3 |
| 09 | 件/只 HSK1; 条/位/次 HSK2; 张/双/辆/遍 HSK3 (383/386/389) | Tách theo từng lượng từ, không coi 遍 là core HSK2 |
| 10 | Dạng 几/多 HSK2 trang 388; hai số liền kề HSK3 trang 391 | Tách; 左右 chỉ thời lượng ước lượng cần kiểm chức năng riêng |
| 11–14 | 的1 HSK1; định ngữ động từ/chủ-vị, 得/地 HSK2 (383/386–387) | Tách ôn và core; tránh nói mọi trạng ngữ đều cần 地 |
| 15–18 | 可能 HSK2; 应该/愿意/得/必须/不用 HSK3 (386/389) | Giữ G16 core, 15/17/18 extension |
| 19 | 离合词: nhóm HSK1/2/3 (383/386/389) | Dạy từng nhóm và chức năng; không gán toàn bộ cấu trúc là cấp 2 |
| 20–25 | 再1 HSK1, 再2/还2/已经/就1–2 HSK2, 又/刚/才/还3 HSK3 | Tách nghĩa và chức năng; G22/G24 extension |
| 26–32 | Phủ định hoàn toàn, 更/比较/特别/先…再/然后/一定/总是 HSK3; 有（一）点儿 HSK1; 经常/有时 HSK2 | Tách G28/29, G26/27/30/31/32 extension |
| 33–42 | 对 HSK1; 从/往 HSK2; 为/向/到 kết quả/刻/以前以后 cố định/V1了就V2 HSK3 | G33 离, 差 và chức năng bổ sung cần đối chiếu thêm; không coi mốc đồng hồ mở rộng là official HSK2 |
| 43–46 | 过/着/存现句2 HSK2 trang 386–388, 了 HSK1 | Core theo chức năng + ôn |
| 47–48 | V1着V2 HSK3 trang 391; hai 了 không có mục riêng HSK2 quan sát được | G47 extension; G48 review, không khẳng định cấp riêng |
| 49–58 | HSK2: 错/懂/好/会/完, xu hướng trực tiếp, trạng thái, thời lượng; HSK3: 到/重动句/遍 (387/389–391) | Tách G49/50/53/56; 见/清楚/对/干净 và biến thể cần mapping theo chức năng |
| 59–66 | So sánh 比 và 有/没有, 是……的 nhấn mạnh, 兼语句1 HSK2; 跟…一样 HSK3 (387–388/391) | G63 extension; G62 phần 不比 HSK3; G65 cần review trật tự và câu mơ hồ |
| 67–75 | 虽然…但是 HSK2 trang 388; 把/如果/不但/一边/又…又/越/反问/除了 HSK3 trang 389–391 | G68 core; G67/69–75 extension |

Mục cần mapping bổ sung của HSK2 official: hậu tố 面, 左/右, 自己, 那么/那样/这么/这样, 万/好多, lượng từ 间/名/包, 一起, 快/快要/正, 别, 给/跟/因为, 还是 lựa chọn, 的字短语/什么的, 受事主语, 主谓谓语句, 说明/特征 是, 有 đạt đến, 双宾语句2, 一……就……, 因为……所以……, 序数2 và các chức năng trợ từ. Chưa kết luận nguồn hoàn toàn không nhắc các mục này: cần crosswalk từng hàng, không chỉ tiêu đề. Không xóa nội dung hữu ích, nhưng không đưa extension vào yêu cầu bắt buộc hoặc bài chấm cấp 2.

## 3. Cảnh báo cần phản biện (AI lần đầu, chưa phê duyệt)
- G03/04/05 và PRON2: phân biệt thanh chuẩn từ điển với thanh nhẹ/biến điệu theo cụm nói; tránh quy tắc B của ABAB luôn đọc nhẹ. 3 ví dụ chứa 学生 nhưng standard dùng xuésheng: HSK2-G07/2; HSK2-G10/1; HSK2-G14/1. Đề cương mục 248 PDF86 ghi xuéshēng; không coi mọi biến thể nói là lỗi. Cần kiểm audio thật.
- G11: phân biệt định ngữ trước danh từ và câu tỉnh lược/đề ngữ; không tuyên bố mọi chuỗi danh từ + mệnh đề là sai. G07: 都 thường dùng, không bắt buộc; chính ví dụ hỏi thói quen hằng ngày không có 都.
- G24/PIT/EX2-C02: không dùng quy tắc cấm tuyệt đối 才 với 了; phân biệt 了 thể và 了 ngữ khí, thời điểm và ngữ cảnh. G24 才 thuộc HSK3; không đưa vào MCQ core. G48: hai 了 có thể nói khoảng thời gian tính đến hiện tại; không đảm bảo hành động chắc chắn tiếp tục sau đó.
- G41: 以前/以后 có thể làm mốc độc lập; không khẳng định bắt buộc luôn đứng sau sự kiện. G53/EX2-A01: ngoài lặp động từ còn có cách đưa tân ngữ trước theo chính công thức nguồn; câu sắp xếp chỉ là mẫu, không exact-grade mọi biến thể. G55: kiểm câu thời lượng và động từ ly hợp theo ngữ cảnh, không chấm mọi trật tự khác sai. G72: không đặt điều kiện hai tính từ bắt buộc cùng sắc thái đánh giá; cần phản biện ví dụ phối hợp trái sắc thái.
- EX2-B01: dùng 地 theo mục tiêu cấu trúc, nhưng 认真听 cũng tự nhiên; giải thích không nói mọi trường hợp bắt buộc có 地. EX2-B02: khóa 才 hợp ý đến muộn, nhưng thuộc HSK3; stem cần ngữ cảnh/ý nghĩa thay vì quy tắc có/không 了. EX2-B05: 又, 还, 也 có thể biểu thị sắc thái khác; cần xác định mục tiêu và thời điểm. EX2-B06: xác định rõ loại trừ hay bổ sung trước khi chọn khóa. EX2-B07: 遍 thuộc HSK3; chỉ dạy extension, không chấm core. EX2-D03: phân biệt “cảm động” và “hay”; mẫu 非常好看 không biểu đạt chắc chắn cảm động. Câu mở cần rubric, không chỉ một đáp án.
- 5 câu viết chữ theo Pinyin: kiểm 1 blank, 1 hint trong ngoặc trước blank, 1 Hanzi khóa; chưa kiểm đúng chữ trong ngữ cảnh, từ đa âm, hay format đề thi thật. W05 chứa 把 HSK3; W04 cần phân biệt lượng thời gian và câu hai 了. Không dùng như đề mẫu official.

## 4. Công cụ read-only
```sh
node scripts/audit-hsk-grammar.mjs /path/to/private-hsk1.json
node scripts/audit-hsk-grammar.mjs --level 2 /path/to/private-hsk2.json
node --test tests/hsk-grammar-intake-test.mjs
```
HSK1 mặc định giữ v1; HSK2 dùng profile v2 và tên field đúng nguồn, reject chọn nhầm volume/mixed root, kiểm chuỗi 75 ID của revision tham khảo (không phải số chính thức), 5 group bài đã quan sát, viết chữ review-only. Exit 2 blocking/invalid; 1 review; 0 không finding vẫn NOT IMPORTED / NOT APPROVED. Báo cáo ordinal/code/count, không in source text hoặc path. CI chỉ fixture synthetic, không dùng private file. Không thay runtime. Kiểm độc lập, quyền phân phối, audio và thiết bị thật vẫn pending.

## 5. Checkpoint
Tiếp nhận hsk3_0_grammar_curriculum_hsk2_v1.json: đọc toàn bộ 2398 dòng text (3 khoảng liên tục), 8 module/75 ID HSK2-G01–75, 147 ví dụ grammar, 5 polyphone rules/10 ví dụ, 12 pitfalls, 25 bài (5 ordering/8 MCQ/5 viết chữ theo Pinyin/4 sửa lỗi/3 dịch); tất cả 75 tag HSK2_Core. Exact JS checker mở rộng profile HSK2 (mặc định v1 HSK1 giữ nguyên), kiểm sequence ID/shape/refs/MCQ/token ≤12/1 hint–1 blank–1 Hanzi, output privacy, viết/ngữ nghĩa review-only. Chạy exact core trên text HSK1: 66 điểm, 0 blocking/22 review, 29/66 phủ; HSK2: 75 điểm, 157 ví dụ, 0 blocking/27 review, 29/75 điểm có grammar_ref, MCQ key 0/5/3/0, 18/18 ca synthetic JS PASS, Node runner/CLI mới chưa chạy. Không đồng nhất 75/141 với số chính thức. Đọc text đề cương PDF386–394 (in 383–391): phát hiện nhiều chức năng HSK1/3 trong core HSK2; xem hồ sơ này, phân core/review/extension, thiếu các cấu trúc official, cần tách theo chức năng. 3 cặp ví dụ HSK2 có 学生 với xuésheng ở pinyin_standard (đề cương xuéshēng); không tự sửa toàn bộ biến thể. Cần review EX2-B02/B05/B06/B07, EX2-A01, EX2-C02, EX2-D03; không chấm exact-match câu mở. Baseline crosswalk `1b9db099a385b18470c4f11b7cf0ab7753ce6b519ce5834511df678a2a9dab6e`: [push #176](https://github.com/phavathag/phanvanthang/actions/runs/47250358248)/[PR #177](https://github.com/phavathag/phanvanthang/actions/runs/47250365908) đang chạy lúc kiểm, test jobs 144764218301/144764242785 completed/success, log 2/2 Node crosswalk và snapshot integrity PASS, sourceCheck NOT_RUN; browser pending. Không ghi PASS cho HEAD mới. Không upload private source, chưa audit bytes gốc/ảnh PDF/kiểm độc lập; 13 POS + 1 Pinyin HSK1 vẫn pending. Không đổi draft/ledger/catalog/runtime/candidate/Blueprint/IDs/schema learner/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact-HEAD CI, crosswalk chức năng HSK1/2, xử lý 13 POS/Pinyin, phản biện độc lập/rights/audio/device/owner, không nhập.

### CI cập nhật (2026-12-04)
Exact source addf604fb99a6928daf02eefeea093ebab7aa428e6e05f10031a2c366bd8cc7a, #178/#179 test jobs 144765929733/144765956515 completed/success, log grammar intake Node 2/2 PASS mỗi job (11 HSK1 + 18 HSK2 ca synthetic), workflow browser còn chạy lúc kiểm. Không chạy nguồn private trong CI. HSK1 đã có scope từng ID ở [HSK1_GRAMMAR_SCOPE](HSK1_GRAMMAR_SCOPE.md); HSK2 vẫn chỉ đối chiếu nhóm §2, cần từng 75 ID.

## 6. Scope từng ID nguồn HSK2 (2026-12-04)
[HSK2_GRAMMAR_SCOPE](HSK2_GRAMMAR_SCOPE.md) và JSON: 21 core-candidate, 22 split-required, 28 extension-only, 2 prior-review, 2 unresolved; 25 bài: 7 extension-link, 2 unresolved-link, 12 split-link, 0 prior-review-link, 4 core-candidate-links. Kết quả thay thế phân nhóm sơ bộ §2 ở mức ID, không thay thế review từng ví dụ/ảnh trang hay reverse coverage. Cần kiểm nghĩa 就1/2, 还2/3, bổ ngữ, mẫu 不比 và dạng lặp V theo chức năng; không coi 75/75 là độ phủ official. Canonical pin full parsed JSON khác bytes gốc. Chưa nhập hoặc đổi ledger.
