# Phân loại biên tập 75 ID ngữ pháp HSK2 — chưa nhập
2026-12-04 · TEXT SCOPE / NOT IMPORTED / NOT APPROVED.

## 1. Nguồn và phương pháp
Đọc lại 2398 dòng của `hsk3_0_grammar_curriculum_hsk2_v1.json` v1.0.0 (1–900, 901–1800, 1801–2398), đối chiếu văn bản đề cương `新版HSK考试大纲1219.pdf` đã đọc ở các milestone trước: PDF386–388 HSK1 (in383–385), PDF389–391 HSK2 (in386–388), PDF392–394 HSK3 (in389–391). Chưa kiểm hình ảnh PDF, chưa xác nhận mọi chỉ số nghĩa, chưa thẩm định từng ví dụ. Các ID là của nguồn tham khảo, không phải số mục official hoặc runtime ID. Không sao chép bài giảng/đáp án private.

- core-candidate: chức năng chính có căn cứ trong HSK2; vẫn cần review ví dụ, từ vựng và ngữ nghĩa.
- split-required: có phần HSK2 nhưng còn chức năng cấp khác hoặc biến thể chưa xác định; không sử dụng nguyên điểm như core.
- extension-only: chức năng chính có căn cứ cấp 3; có thể còn phần chưa xác định, không tính là chuẩn HSK2.
- prior-review: chức năng đã có ở HSK1; có thể còn phần cần kiểm, không tính là kiến thức mới HSK2.
- unresolved: chưa xác định mục chức năng riêng từ text đã đọc; không suy ra không tồn tại ở đề cương hoặc gán cấp tùy ý.

Cờ unresolvedParts nghĩa là có phần chưa xác định căn cứ, không có nghĩa các mục không gắn cờ đã được duyệt. Trang PDF là căn cứ chức năng chính hoặc phần cần tách, không khẳng định toàn bộ ví dụ thuộc cấp đó. Quyết định bảo thủ: chỉ phân loại ID tham khảo, không đổi nguồn.

## 2. Bảng đối chiếu từng ID
| ID nguồn | Hướng | PDF page | Chưa rõ một phần | Hành động biên tập |
|---|---|---|---|---|
| G01 | extension-only | 392 | — | Tiền tố 老— thuộc HSK3; không đồng nhất với việc học từ 老师 nguyên khối. |
| G02 | prior-review | 386 | Có | 大家 thuộc HSK1; 人们 cần căn cứ riêng. Ví dụ 越来越 là chức năng HSK3, cần thay khi ôn. |
| G03 | core-candidate | 389 | — | Lặp động từ AA/A一A/A了A; thay cách gọi A了A là thì quá khứ, rà ví dụ 然后 ngoài cấp. |
| G04 | core-candidate | 389 | — | ABAB thuộc lặp động từ; kiểm âm tiết nhẹ, không áp quy tắc B luôn nhẹ. |
| G05 | core-candidate | 389 | — | AA/AABB của tính từ; rà 的/地 và thanh điệu, không khái quát cho mọi tính từ. |
| G06 | extension-only | 392 | — | Lặp lượng từ được liệt kê HSK3; giữ từ thời gian nguyên khối khi phù hợp. |
| G07 | core-candidate | 389 | — | 每 chỉ từng đối tượng; 都 thường đi kèm, không bắt buộc mọi câu. |
| G08 | core-candidate | 389, 391 | — | 为什么 hỏi nguyên nhân và 因为 trả lời; không cấm tuyệt đối vị trí cuối câu trong mọi ngữ cảnh. |
| G09 | split-required | 386, 389, 392 | — | 件/只 HSK1, 条/位/次 HSK2, 张/双/辆/遍 HSK3; tách từng lượng từ, bổ sung 间/名/包. |
| G10 | split-required | 391, 394 | Có | 几 và hai vị trí 多 HSK2; số liền kề HSK3; 左右 cần căn cứ chức năng, không theo nhãn nguồn. |
| G11 | core-candidate | 390 | — | Động từ/cụm chủ-vị làm định ngữ ở HSK2; phân biệt với 的1 đơn giản đã học. |
| G12 | core-candidate | 389 | — | 地 trợ từ kết cấu; 认真听 cũng tự nhiên, không nói mọi trạng ngữ bắt buộc có 地. |
| G13 | core-candidate | 389, 390 | — | 得 trợ từ và bổ ngữ trạng thái; tách 得 děi năng nguyện ở cấp khác. |
| G14 | split-required | 386, 389, 390 | — | Ôn 的1 HSK1, đối chiếu 地/得 HSK2; không gộp mọi nghĩa của 的/地/得 vào một quy tắc. |
| G15 | extension-only | 392 | — | 应该 năng nguyện ở HSK3. |
| G16 | core-candidate | 389 | — | 可能 năng nguyện ở HSK2; rà ví dụ dự đoán và từ hỗ trợ. |
| G17 | extension-only | 392 | — | 愿意 năng nguyện ở HSK3. |
| G18 | extension-only | 392 | — | 必须/得 děi/不用 ở HSK3; phân biệt không cần và không được phép. |
| G19 | split-required | 386, 389, 390, 392 | — | Nhóm ly hợp HSK1/2/3 khác nhau; thời lượng HSK2; 见面 HSK3. Ưu tiên 帮忙/游泳/跳舞/跑步. |
| G20 | split-required | 386, 389, 392 | — | 再1/再2 theo chức năng HSK1/2; 又 tần suất HSK3; không coi đối lập chỉ là quá khứ/tương lai. |
| G21 | split-required | 386, 388, 389 | Có | 已经/还2 và 呢4 thuộc phạm vi HSK2; 没/了/呢 có chức năng HSK1; hai 了 và nghĩa từng chỉ số cần tách. |
| G22 | extension-only | 392 | — | 刚/刚刚 thời gian ở HSK3. |
| G23 | split-required | 389 | Có | 就1/就2 được liệt kê HSK2, nhưng nghĩa sớm/nhanh/ít của ví dụ phải đối chiếu chỉ số chức năng; chưa gán toàn bộ. |
| G24 | extension-only | 392 | — | Chủ điểm 才 ở HSK3; đối chiếu 就 ở điểm khác. Không cấm tuyệt đối 才 với 了. |
| G25 | split-required | 386, 389, 392 | — | 还1 HSK1, 还2 HSK2, 还3 mức độ HSK3; tách nghĩa vẫn còn/thêm/khá. |
| G26 | extension-only | 393 | — | Phủ định hoàn toàn 一…也/都… và 一点儿也不 được liệt kê HSK3. |
| G27 | extension-only | 392, 394 | — | 比较/更 và mẫu 比 + 更/还 ở HSK3; không nhầm với 比 cơ bản. |
| G28 | split-required | 386, 390 | Có | 有（一）点儿 mức độ HSK1; HSK2 có bổ ngữ số lượng/so sánh. Xác minh riêng mẫu tính từ + 一点儿. |
| G29 | split-required | 389, 392 | — | 经常/有时（候） HSK2; 总是 HSK3; tách nghĩa tần suất. |
| G30 | extension-only | 392 | — | 特别 mức độ ở HSK3. |
| G31 | extension-only | 392, 394 | — | 先…再/然后… là mẫu nối tiếp HSK3; ví dụ còn chứa 把. |
| G32 | extension-only | 392 | — | 一定 tình thái ở HSK3; tách phủ định 不一定 và 一定不. |
| G33 | unresolved | — | Có | Chưa thấy 离 ở mục giới từ của các trang HSK1–3 đã đọc; kiểm phần khác trước khi gán cấp. |
| G34 | prior-review | 386 | — | 对 giới thiệu đối tượng ở HSK1; rà nghĩa và từ hỗ trợ như 感兴趣, không tính là điểm mới HSK2. |
| G35 | extension-only | 392 | — | 为 giới thiệu đối tượng/mục đích/nguyên nhân ở HSK3; phân biệt wèi và wéi. |
| G36 | core-candidate | 389 | — | 往 chỉ hướng/đường đi ở HSK2; thay ví dụ chứa 一直/然后 và phương vị ngoài cấp. |
| G37 | extension-only | 392 | — | 向 chỉ đối tượng/hướng ở HSK3. |
| G38 | core-candidate | 389 | — | 从1/从2 ở HSK2; tách thời gian/đường đi, rà ví dụ 刚 ngoài cấp. |
| G39 | extension-only | 393 | Có | 到 trong bổ ngữ kết quả được ghi HSK3; nghĩa kéo dài tới thời điểm cần mapping riêng. |
| G40 | extension-only | 392 | Có | 刻 là lượng từ HSK3; 差 giờ kém chưa có căn cứ chức năng riêng. Không coi nhóm là core HSK2. |
| G41 | extension-only | 393 | Có | Mẫu （在）…以前/以后 ở HSK3; 的时候 cần kiểm chức năng riêng. 以前/以后 còn có thể đứng độc lập. |
| G42 | extension-only | 394 | — | Mẫu hoàn thành rồi nối tiếp V了…（就）… HSK3; phân biệt 一…就… HSK2. |
| G43 | core-candidate | 389, 391 | — | 过 trợ từ trải nghiệm; kiểm phủ định và câu hỏi trong phạm vi mẫu. |
| G44 | split-required | 386, 388, 389, 391 | — | Ôn 了1/了2 HSK1 và 过 HSK2; không nói 过 luôn loại trừ kết quả còn ở hiện tại. |
| G45 | core-candidate | 389, 391 | — | 着 trợ từ chỉ trạng thái/hành động duy trì; phân biệt zháo kết quả. |
| G46 | core-candidate | 390 | — | Tồn hiện nơi chốn + V着 + danh từ; lượng từ có thể tùy trường hợp, không cấm 在 ở mọi cấu trúc khác. |
| G47 | extension-only | 394 | — | V1着V2 chỉ hành động đi kèm thuộc HSK3. |
| G48 | unresolved | — | Có | Hai 了 không thấy là mục riêng ở các trang đã đọc; liên quan hoàn thành, thay đổi và thời lượng. Không khẳng định hành động chắc chắn tiếp tục. |
| G49 | split-required | 390, 393 | Có | 完/好 HSK2, 到 kết quả HSK3; 见 cần mapping riêng. Bổ sung 会 theo mục kết quả HSK2. |
| G50 | split-required | 390 | Có | 懂/错 HSK2; 清楚/对/干净 với chức năng kết quả cần xác minh riêng, không tự gán cấp. |
| G51 | core-candidate | 390 | — | Luyện phủ định/hỏi với bổ ngữ kết quả HSK2; phân biệt sự kiện chưa xảy ra và điều kiện/ý định. |
| G52 | core-candidate | 389, 390 | — | V得 + cụm tính từ thuộc trạng thái HSK2; rà mẫu không tân ngữ. |
| G53 | split-required | 390, 394 | — | Bổ ngữ trạng thái HSK2, 重动句 được liệt kê riêng HSK3. Tách cách lặp động từ khỏi mẫu đơn. |
| G54 | core-candidate | 390 | — | Bổ ngữ chỉ thời gian hành động kéo dài HSK2; không suy mọi câu có thời lượng đúng. |
| G55 | split-required | 390, 394 | — | Thời lượng có tân ngữ HSK2; mẫu lặp động từ HSK3; kiểm trật tự và ly hợp. |
| G56 | split-required | 387, 389, 392 | — | Động lượng HSK1 là nhóm chức năng; 次 HSK2, 遍 HSK3; tách trật tự tân ngữ và mẫu đích. |
| G57 | core-candidate | 390 | — | Xu hướng trực tiếp đơn và phức hợp HSK2; phân biệt nghĩa đen với nghĩa phái sinh HSK3. |
| G58 | split-required | 390 | Có | Căn cứ xu hướng trực tiếp HSK2; vị trí tân ngữ/biến thể chưa xác định theo từng mẫu, không chấm mọi thứ tự khác sai. |
| G59 | split-required | 390, 394 | — | 比 cơ bản HSK2; 不比 được nêu riêng HSK3. Tách so sánh hơn và phản bác. |
| G60 | core-candidate | 390 | — | So sánh với bổ ngữ số lượng/mức độ thuộc HSK2; rà đơn vị từ vựng và sắc thái. |
| G61 | split-required | 390, 394 | — | Hai mẫu 比 kết hợp 得 HSK2; dạng lặp V–O–V–bổ ngữ liên quan 重动句 HSK3. |
| G62 | split-required | 390, 394 | — | 有/没有 B (+这么/那么) + tính từ HSK2; giải thích đối chiếu 不比 thuộc HSK3. |
| G63 | extension-only | 394 | — | 跟…一样 so sánh ngang bằng được liệt kê HSK3. |
| G64 | core-candidate | 390 | — | 是…的 nhấn mạnh thời gian/nơi chốn/cách thức/người thực hiện ở HSK2; phân biệt mẫu nhấn thái độ. |
| G65 | split-required | 390 | Có | Mẫu 是…的 HSK2, nhưng biến thể vị trí tân ngữ chưa có mục riêng; cần phản biện câu mơ hồ và khẩu ngữ. |
| G66 | core-candidate | 391 | — | 兼语句1 chỉ khiến với 请/叫/让 ở HSK2; kiểm chủ ngữ và vai trò kiêm ngữ. |
| G67 | extension-only | 394 | — | 把字句1 thuộc HSK3; không chấm bắt buộc HSK2, kể cả ví dụ viết chữ W05. |
| G68 | split-required | 391, 392, 394 | — | 虽然…但是 HSK2, 可是 và mẫu 虽然…可是 HSK3; tách hai biến thể. |
| G69 | extension-only | 392, 394 | — | 如果…就…/…的话… thuộc HSK3. |
| G70 | extension-only | 392, 394 | — | 不但…而且… HSK3; không áp quy tắc vị trí chủ ngữ tuyệt đối. |
| G71 | extension-only | 392, 394 | — | 一边…一边… HSK3. |
| G72 | extension-only | 394 | — | 又…又… HSK3; bỏ khẳng định bắt buộc hai tính chất cùng sắc thái. |
| G73 | extension-only | 392, 393 | — | 越来越/越…越… HSK3. |
| G74 | extension-only | 394 | — | 反问句 不是…吗？ HSK3; phân biệt với hỏi xác nhận HSK1. |
| G75 | extension-only | 393 | — | 除了…（以外）…还/也/都 HSK3; cần ngữ cảnh xác định bao gồm hoặc loại trừ. |

Tổng 21 core-candidate, 22 split-required, 28 extension-only, 2 prior-review, 2 unresolved = 75/75 ID. Đây là phân loại theo chức năng chính và các biến thể nêu trong nguồn, không phải 100% độ phủ ngữ pháp chính thức.

## 3. Sàng lọc liên kết bài tập
25 bài: 5 sắp xếp, 8 MCQ, 5 viết chữ, 4 sửa lỗi, 3 dịch. Tham chiếu 29/75 ID. Kết quả từng nhóm:
- extension-link: 7 — EX2-B02, EX2-B06, EX2-W05, EX2-C02, EX2-C04, EX2-D01, EX2-D02
- unresolved-link: 2 — EX2-B08, EX2-W04
- split-link: 12 — EX2-A01, EX2-A02, EX2-A05, EX2-B01, EX2-B04, EX2-B05, EX2-B07, EX2-W01, EX2-W02, EX2-W03, EX2-C01, EX2-C03
- prior-review-link: 0 — không có
- core-candidate-links: 4 — EX2-A03, EX2-A04, EX2-B03, EX2-D03
Thứ tự ưu tiên khi có nhiều loại link: extension > unresolved > split > prior-review > core-candidate. Cả bài chỉ link core-candidate cũng chưa được chấm/nhập: grammar_ref không bao phủ mọi cấu trúc, từ vựng, stem hoặc đáp án. Bài viết chữ cần xác minh ngữ cảnh/đề mẫu; câu mở cần rubric, không exact-match duy nhất. Đây là bộ sàng lọc biên tập offline, không phải gate runtime.

## 4. Việc cần bổ sung theo hướng official → giáo trình
Đối chiếu ngược theo từng hàng và chức năng, không dùng 75/75 làm tỷ lệ phủ. Các nhóm chưa thấy mapping đủ: PDF389 hậu tố/phương vị, đại từ 自己 và chỉ thị, số từ/đơn vị, phó từ, giới từ 给/跟/因为, trợ từ; PDF390 loại cụm từ, fixed formats, chủ ngữ chịu tác động, mẫu chủ-vị làm vị ngữ, 是2/有2, câu lựa chọn/cầu khiến; PDF391 双宾语句2, lựa chọn, nhân quả, 一…就…, thứ tự và ước lượng. Một số có nguồn HSK1 tham khảo nhưng đã phân extension; cần ghép chức năng và soạn ví dụ/bài tập gốc, không gộp theo tên từ đơn. Xử lý các điểm ngữ nghĩa nêu ở HSK2_GRAMMAR_REFERENCE_INTAKE §3.

## 5. Công cụ kiểm định (Node 22)
```sh
node scripts/check-hsk2-grammar-scope.mjs
node --test tests/hsk2-grammar-scope-test.mjs
node scripts/check-hsk2-grammar-scope.mjs --reference /path/to/private-hsk2.json
```
Mode mặc định kiểm snapshot, đủ ID, page/disposition và cờ unresolved; sourceCheck NOT_RUN. Mode private parse UTF-8 nghiêm ngặt và SHA-256 canonical toàn bộ JSON đã parse: sắp xếp key object theo JS sort, giữ thứ tự array, serialize key/primitive bằng JSON.stringify và không thêm whitespace; hash trên UTF-8. Bỏ qua thứ tự key object/định dạng whitespace, không bỏ qua nội dung hoặc thứ tự array. Pin canonicalSha256 `7f6d2bed437709f433311cbb947e217e4ae7ddddc0d4a33e00684c89ad86fe6c` từ text đã đọc đủ; đây KHÔNG phải SHA-256 bytes gốc. JSON.parse không kiểm duplicate key trong raw JSON; kiểm bytes gốc/nguồn vẫn là bước riêng. Khớp pin mới kiểm ID và link 25 bài, trả CANONICAL_REFERENCE_LINKS_MATCH; stale hoặc shape sai exit 2. Exit 0 không phải xác nhận phân cấp, ngữ nghĩa hay approval. Không in private text/path, không ghi file, CI chỉ snapshot và synthetic. Không tự repin.

## 6. Checkpoint
Phân loại từng 75 ID nguồn grammar HSK2 v1.0.0, đọc lại đủ 2398 dòng private JSON và đối chiếu text đề cương PDF386–394 đã đọc ở các milestone trước. 21 core-candidate, 22 split-required, 28 extension-only, 2 prior-review, 2 unresolved. Các trạng thái là quyết định biên tập sơ bộ, không phải số điểm official hay approval; riêng prior-review để ôn HSK1, unresolved giữ khóa khi chưa thấy chức năng (G33/G48). Hồ sơ này giải thích từng ID; JSON chỉ ID/disposition/page/unresolvedParts/hash canonical. 25 bài tham khảo: 7 extension-link, 2 unresolved-link, 12 split-link, 0 prior-review-link, 4 core-candidate-links, 29/75 có grammar_ref; link không chứng minh mọi cấu trúc trong bài đúng cấp. Tạo checker read-only và test CI; exact JS core chạy trên private text và 25/25 synthetic assertions PASS, hash canonical full parsed JSON (sorted keys, array order retained, SHA-256 UTF-8; test abc/empty), không phải hash bytes gốc. Node runner/CLI mới chưa chạy; mặc định sourceCheck NOT_RUN. Baseline `a68cd0fd7641650a6d82060f330a2c439d6623737a6e30d965edf9cc360ffe3d` #180/#181 test jobs 144769079486/144769088998 completed/success, log HSK1 scope Node 2/2 mỗi job và integrity PASS, sourceCheck NOT_RUN; browser còn chạy lúc kiểm. #179 completed/success, #178 chưa hoàn tất lúc kiểm. Container ClientError lần này, chưa kiểm ảnh PDF/bytes gốc/ngữ nghĩa độc lập; 13 POS + 1 Pinyin HSK1 còn pending. Không upload nguồn riêng, không đổi draft/ledger/catalog/runtime/candidate/Blueprint/IDs/schema learner/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact CI, reverse coverage theo từng chức năng official HSK1/2, xử lý POS/Pinyin và phản biện hai lô, rights/audio/device/owner trước import. NOT IMPORTED / NOT APPROVED.

### CI cập nhật (2026-12-04)
Exact source 4837b933dfe9338b8fe0d29c1c196c949f7d45e4b737fc66857b1ca9975d914a, #182/#183 test jobs 144771724241/144771747381 completed/success; log HSK2 scope Node 2/2 PASS mỗi job, integrity PASS, sourceCheck NOT_RUN, 21/22/28/2/2, NOT IMPORTED / NOT APPROVED. Browser còn chạy lúc kiểm. Reverse HSK1 đã bắt đầu tại [HSK1_GRAMMAR_REVERSE](HSK1_GRAMMAR_REVERSE.md); reverse HSK2 chưa thực hiện.

### Reverse crosswalk (2026-12-04)
[HSK2_GRAMMAR_REVERSE](HSK2_GRAMMAR_REVERSE.md) ghi 101 unit theo text PDF389–391: 21 direct / 32 partial / 19 transfer / 29 gap. Phân biệt ứng viên từ nguồn HSK2 với chức năng có thể tái biên tập từ HSK1. Không phải official count/approval; chưa sửa draft/ledger/runtime.
