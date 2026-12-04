# HSK1 — bổ sung chức năng ngữ pháp còn thiếu một phần, lô 01
2026-12-04 · AI DRAFT / NOT IMPORTED / NOT APPROVED.

## Phạm vi và nguồn
Đọc lại text tệp Project `新版HSK考试大纲1219.pdf`, PDF386 (in383), và `hsk3_0_grammar_curriculum_hsk1_v2.json` đủ 2199 dòng. Đối chiếu [reverse](HSK1_GRAMMAR_REVERSE.md): 5/35 đơn vị partial được bổ sung một phần, không đổi trạng thái 30 direct/35 partial/9 gap và không tự xác nhận đã hoàn thành chức năng. G05 trộn 边/面 và vị trí ngoài phạm vi; G42–47 thiếu 哪些; G03/G06 chưa bao phủ 它/它们/她们/大家; G07/G08/G12 thiếu cách dùng 有的/有些 và cần tách chỉ thị; G12/G65 chưa dạy riêng 家/件/只. Các nhận xét dựa nội dung tham khảo đã đọc, không sửa file nguồn. Đề cương xác định phạm vi, ví dụ và bài tập dưới đây là AI soạn; không sao chép giáo trình.

Tra CC-CEDICT bản Project: 这边 107992, 那边 109894, 外边 27319, 哪些 21860, 她们 30122, 它 31902/71877, 它们 31903, 大家 27978, 有的 55249, 有些 55032, 家 32885, 件 6608, 只 19102/19103/116024. Đối chiếu Trung–Trung trực tiếp (2026-12-04) [哪些](https://zdic.net/hans/%E5%93%AA%E4%BA%9B), [有的](https://zdic.net/hans/%E6%9C%89%E7%9A%84), [有些](https://zdic.net/hans/%E6%9C%89%E4%BA%9B), [她们](https://www.zdic.net/hans/%E5%A5%B9%E4%BB%AC), [它们](https://www.zdic.net/hans/%E5%AE%83%E4%BB%AC), [家](https://zdic.net/hans/家), [件](https://zdic.net/hans/%E4%BB%B6), [只](https://zdic.net/hans/%E5%8F%AA). Các từ điển hỗ trợ nghĩa/cách dùng, không xác định phạm vi HSK. Chưa tra riêng 这个/那个 trong lượt này; nguồn G07 và danh sách chính thức hỗ trợ phạm vi, cần phản biện riêng. Pinyin standard là dạng từ điển theo token của nguồn (学生 xuéshēng; 那边 nàbiān), chưa nghe audio, không chấm biến điệu. Cần xem ảnh trang PDF Project (container ClientError), chưa xác nhận bytes của bản công khai và private.

Lần này đọc 300 record nguồn `hsk3_all.json` dòng1–303, projection digest khớp pin cũ. Do migration số mục official còn BLOCKED, token chỉ lưu referenceId/Hanzi/Pinyin, không có officialNumber. Reference ID là ID của nguồn riêng, không phải ID learner hoặc số mục official. Không cấp ID cho từ mới. Các đơn vị local R1-386-xx là mã biên tập, không phải số mục thi.

## Bài giảng dự thảo
### hsk1-grammar-partial-01 — Hậu tố phương vị 边 (R1-386-03)

**Mục tiêu:** Nhận diện các từ chỉ nơi chốn kết hợp với 边 trong phạm vi HSK1.

**Mẫu:** 这/那/外 + 边 (các từ đã học); 在 + nơi chốn; nơi chốn + 有 + sự vật.

这边 và 那边 chỉ phía này/phía kia; 外边 chỉ bên ngoài. Trong các ví dụ, chúng dùng làm mốc nơi chốn. 边 còn có nghĩa danh từ riêng; bài này không mở rộng mọi tổ hợp phương vị.

**Lưu ý:** Không mặc định mọi từ có 边 đều đọc thanh nhẹ. Nguồn dự án ghi zhèbiān, nàbiān, wàibian; CC-CEDICT ghi zhèbiān, nàbian, wàibian. Giữ Pinyin từ vựng theo nguồn dự án, chưa kiểm giọng nói; không chấm thanh điệu. Không nhập 面/左/右/旁 theo G05 vào phần này.

**Phần còn thiếu:** Chưa rà toàn bộ kết hợp 边 hoặc danh từ phương vị R1-386-04; chỉ bổ sung 3 từ địa điểm.

**Ví dụ 1:** 这边有商店，那边有医院。 — Zhèbiān yǒu shāngdiàn, nàbiān yǒu yīyuàn. — Phía bên này có cửa hàng, phía bên kia có bệnh viện.

Hai mốc nơi chốn khác nhau, mỗi vế giới thiệu một địa điểm.

Bệnh viện ở phía nào theo lời người nói?
- A. Phía bên kia
- B. Phía bên này
- C. Không nói đến bệnh viện

Đáp án dự kiến: A. 那边有医院 cho biết bệnh viện ở phía bên kia.

**Ví dụ 2:** 猫在外边。 — Māo zài wàibian. — Con mèo ở bên ngoài.

外边 là nơi chốn đứng sau 在.

外边 trong câu chỉ nơi chốn nào?
- A. Bên trong
- B. Bên ngoài
- C. Trên bàn

Đáp án dự kiến: B. 外边 chỉ bên ngoài; trong câu là nơi con mèo đang ở.

### hsk1-grammar-partial-02 — Đại từ nghi vấn 哪些 (R1-386-07)

**Mục tiêu:** Hỏi lựa chọn một số người hoặc vật trong tập hợp.

**Mẫu:** Chủ ngữ + động từ + 哪些 + danh từ？

哪些 hỏi những người/vật nào trong một nhóm. Trong mẫu này đứng trước danh từ, không thêm lượng từ 个 sau 哪些. Người trả lời có thể chỉ ra một hoặc nhiều mục phù hợp; câu hỏi không tự xác định số lượng chính xác.

**Lưu ý:** Phân biệt với 哪 + lượng từ + danh từ và 多少 hỏi số lượng. Không chấm câu trả lời tự do theo một danh sách cố định; tránh quy tắc tuyệt đối rằng 几 luôn dưới 10 hoặc mọi câu hỏi ở cuối đều sai.

**Phần còn thiếu:** Chỉ bổ sung 哪些; các mục 多/几/多少/哪/哪儿/哪里/什么/谁/怎么/怎么样 và chức năng khác vẫn cần rà riêng.

**Ví dụ 1:** 你喜欢哪些水果？ — Nǐ xǐhuan nǎxiē shuǐguǒ? — Bạn thích những loại trái cây nào?

哪些水果 hỏi lựa chọn loại trái cây.

Người nói muốn biết điều gì?
- A. Số lượng trái cây
- B. Giá trái cây
- C. Những loại trái cây người nghe thích

Đáp án dự kiến: C. 哪些 hỏi các loại/mục nào, không trực tiếp hỏi số lượng.

**Ví dụ 2:** 你想买哪些书？ — Nǐ xiǎng mǎi nǎxiē shū? — Bạn muốn mua những quyển sách nào?

哪些书 là đối tượng được hỏi trong kế hoạch mua.

Người nói hỏi về đối tượng nào?
- A. Những quyển sách muốn mua
- B. Nơi mua sách
- C. Thời gian mua sách

Đáp án dự kiến: A. 哪些书 là những quyển sách nào.

### hsk1-grammar-partial-03 — Đại từ nhân xưng bổ sung (R1-386-08)

**Mục tiêu:** Phân biệt đại từ số ít/số nhiều theo đối tượng được nhắc tới và dùng 大家 để chỉ mọi người trong nhóm.

**Mẫu:** 她们/它/它们/大家 + vị ngữ; đối tượng 它/它们 cần rõ từ tình huống hoặc lời nói trước.

她们 chỉ nhóm nữ trong ngữ cảnh; 它 chỉ một động vật hoặc sự vật; 它们 chỉ nhiều động vật hoặc sự vật; 大家 ở đây chỉ mọi người trong nhóm. 他/她/它 và các dạng số nhiều đồng âm trong tiếng Phổ thông nhưng khác chữ và phạm vi tham chiếu. Không bắt buộc phải nhắc lại danh từ trước đại từ nếu tình huống đã làm rõ đối tượng.

**Lưu ý:** Không yêu cầu người học xác định giới tính hay người/vật chỉ dựa vào âm tā/tāmen. Dùng ngữ cảnh khi đọc và nghe; không coi hậu tố 们 chỉ xuất hiện ở đại từ người, vì có 它们. Không suy rằng mọi cách dùng 们 đều giống nhau.

**Phần còn thiếu:** Bổ sung bốn mục còn thiếu so với bài G06; chưa thay thế toàn bộ hệ đại từ nhân xưng hoặc rà mọi cách dùng 您/们.

**Ví dụ 1:** 她们是老师。 — Tāmen shì lǎoshī. — Họ là giáo viên (nhóm nữ).

Chữ 她们 chỉ nhóm nữ trong bài đọc.

Đại từ viết ở đầu câu chỉ nhóm nào trong ngữ cảnh này?
- A. Một người nữ
- B. Một nhóm nữ
- C. Một nhóm đồ vật

Đáp án dự kiến: B. 她们 chỉ nhiều người nữ; âm tāmen cần ngữ cảnh hoặc chữ để phân biệt.

**Ví dụ 2:** 这是我的猫。它很小。 — Zhè shì wǒ de māo. Tā hěn xiǎo. — Đây là mèo của tôi. Nó rất nhỏ.

它 ở câu sau thay cho 猫 được nhắc trước.

Trong hai câu, 它 chỉ đối tượng nào?
- A. Người kể
- B. Người nghe
- C. Con mèo

Đáp án dự kiến: C. Đối tượng được nhắc ngay trước là 猫.

**Ví dụ 3:** 我有两只狗。它们很小。 — Wǒ yǒu liǎng zhī gǒu. Tāmen hěn xiǎo. — Tôi có hai con chó. Chúng rất nhỏ.

它们 thay cho hai con chó đã nêu.

它们 đang chỉ ai hoặc vật gì?
- A. Hai con chó
- B. Hai học sinh
- C. Một con chó

Đáp án dự kiến: A. 两只狗 cho biết hai con chó; 它们 chỉ chúng.

**Ví dụ 4:** 大家都喝茶。 — Dàjiā dōu hē chá. — Mọi người đều uống trà.

大家 chỉ mọi người thuộc nhóm đang nói đến.

Câu này nói về ai?
- A. Chỉ người kể
- B. Mọi người trong nhóm
- C. Chỉ một người nữ

Đáp án dự kiến: B. 大家 chỉ mọi người trong nhóm, 都 biểu thị toàn bộ phạm vi đó.

### hsk1-grammar-partial-04 — Đại từ chỉ thị và chỉ một phần (R1-386-09)

**Mục tiêu:** Phân biệt chỉ một đối tượng gần/xa và chỉ một số thành viên trong nhóm.

**Mẫu:** 这个/那个 + danh từ; 有的/有些 + danh từ + vị ngữ.

这个/那个 dùng để chỉ đối tượng cụ thể theo ngữ cảnh gần/xa hoặc đã xác định. 有的 và 有些 trong các mẫu này chỉ một phần trong một tập hợp; lặp 有的 có thể giới thiệu các nhóm hoặc thuộc tính khác nhau, không tự khẳng định nhóm loại trừ nhau hoặc bao phủ hết tập hợp. 有些 cũng có cách dùng chỉ mức độ ở ngữ cảnh khác, không phải mục tiêu của bài.

**Lưu ý:** Không nói 有的 và 有些 luôn thay được nhau ở mọi cấu trúc. Không thêm 个 sau 这个/那个 trong mẫu danh từ thông thường. Không suy rằng 这/那 lúc nào cũng đo khoảng cách vật lý.

**Phần còn thiếu:** Chỉ bổ sung bốn mục và đối chiếu nhóm; 这/那/这儿/那儿/这里/那里/这些/那些 vẫn cần rà riêng.

**Ví dụ 1:** 有的学生喝茶，有的学生喝水。 — Yǒude xuéshēng hē chá, yǒude xuéshēng hē shuǐ. — Có học sinh uống trà, có học sinh uống nước.

Hai cụm 有的学生 mô tả các phần trong nhóm học sinh.

Câu trực tiếp nêu điều gì về đồ uống của các học sinh?
- A. Tất cả uống trà
- B. Tất cả uống nước
- C. Có người uống trà, có người uống nước

Đáp án dự kiến: C. Hai vế nêu có học sinh uống trà và có học sinh uống nước; không suy mọi người uống cùng một thứ, hai nhóm không giao nhau hoặc tất cả đã được kể đến.

**Ví dụ 2:** 有些学生今天上课。 — Yǒuxiē xuéshēng jīntiān shàngkè. — Một số học sinh hôm nay đi học.

有些学生 là một số học sinh trong nhóm.

Cụm 有些学生 trực tiếp chỉ phạm vi nào, không suy thêm về các học sinh còn lại?
- A. Một số học sinh
- B. Tất cả học sinh
- C. Không có học sinh nào

Đáp án dự kiến: A. 有些 trước 学生 chỉ một phần của nhóm. Câu không cho biết chính xác số người hoặc hoạt động của những người còn lại.

**Ví dụ 3:** 这个杯子很小，那个杯子很大。 — Zhège bēizi hěn xiǎo, nàge bēizi hěn dà. — Cái cốc này rất nhỏ, cái cốc kia rất lớn.

这个 và 那个 xác định hai cái cốc đang được chỉ.

Cái cốc nào được miêu tả là lớn?
- A. Cái cốc này
- B. Cái cốc kia
- C. Cả hai cái cốc

Đáp án dự kiến: B. 那个杯子 rất lớn; 这个杯子 rất nhỏ.

### hsk1-grammar-partial-05 — Danh lượng từ chuyên dụng 家、件、只 (R1-386-11)

**Mục tiêu:** Chọn lượng từ phù hợp với cửa hàng/doanh nghiệp, quần áo hoặc động vật trong mẫu cơ bản.

**Mẫu:** Số từ + lượng từ + danh từ.

家 đếm cơ sở kinh doanh trong mẫu 一家书店; 件 dùng cho quần áo và một số vật/sự việc; 只 (zhī) dùng cho nhiều loại động vật trong phạm vi mẫu con mèo/con chó. Chọn lượng từ theo danh từ và ngữ cảnh, không chỉ theo bản dịch tiếng Việt.

**Lưu ý:** Phân biệt 家 lượng từ với 家 danh từ chỉ nhà/gia đình; 只 đọc zhī khi dùng như lượng từ trong bài, không lẫn nghĩa chỉ (zhǐ). Không khẳng định một lượng từ dùng cho mọi vật hoặc phải có lượng từ rời ở mọi biểu thức số. Pinyin mục từ 一 là yī; trong 一家/一只, cách đọc nối thông thường là yì jiā/yì zhī. Chưa nghe audio thật, không chấm biến điệu.

**Phần còn thiếu:** Bổ sung 3/8 lượng từ chuyên dụng trong nhóm này; 本/个/口/块/元 cần rà chức năng riêng, không dạy 岁/天/年 là danh lượng từ trong mục này.

**Ví dụ 1:** 那边有一家书店。 — Nàbiān yǒu yī jiā shūdiàn. — Phía bên kia có một hiệu sách.

家 đếm cơ sở kinh doanh trong 一家书店.

家 trong 一家书店 dùng để đếm gì?
- A. Sách
- B. Quần áo
- C. Cơ sở kinh doanh

Đáp án dự kiến: C. 一家书店 là một hiệu sách, 家 là lượng từ.

**Ví dụ 2:** 她买了两件衣服。 — Tā mǎi le liǎng jiàn yīfu. — Cô ấy đã mua hai món quần áo.

件 là lượng từ đứng giữa 两 và 衣服.

Trong 两件衣服, lượng từ dùng với 衣服 là gì?
- A. 件
- B. 只
- C. 家

Đáp án dự kiến: A. 件 đứng giữa 两 và 衣服 để đếm hai món quần áo; trong mẫu đã học, 只 dùng cho động vật và 家 dùng cho cơ sở kinh doanh.

**Ví dụ 3:** 我有一只猫。 — Wǒ yǒu yī zhī māo. — Tôi có một con mèo.

只 (zhī) là lượng từ của 猫 trong câu này.

只 trong câu này có chức năng gì?
- A. Phó từ nghĩa chỉ có
- B. Lượng từ đếm con mèo
- C. Danh từ chỉ con vật

Đáp án dự kiến: B. 一只猫 gồm số từ, lượng từ và danh từ.

## Rà có mục tiêu các tham chiếu số mục hiện hữu
Đã đọc 9 Markdown tại baseline `d716dcfd66149833f09f9dcfa2c54a73fb0a25ea3b08de09ae99b9cc3854d1e8`: HSK1_DRAFT_BATCH_01/02, HSK1_GRAMMAR_REFERENCE_INTAKE, HSK2_GRAMMAR_REFERENCE_INTAKE, HSK1_GRAMMAR_SCOPE, HSK1_GRAMMAR_GAP_BATCH_01/02, HSK1_GRAMMAR_GAP_REVIEW, HSK1_GRAMMAR_PRODUCTION. Lọc các tham chiếu số mục/ID đã biết có nguy cơ sai; không phải quét toàn repository. Vocab02 dòng 8 và hàng 明天 tại mục 5 còn số 130, đã có delta trong migration rehearsal. 学生 248 (vocab01, intake HSK1/2) và 喂 218 (gap01) không mâu thuẫn về số mục với visual snapshot; chưa suy toàn bộ nội dung đã đúng. POS 对 44 vẫn cần scope, không đóng cảnh báo. Các báo cáo text historical (206/300, 35 mapping) là lịch sử; crosswalk text có cảnh báo visual mới. Không sửa các tệp được pin bởi rehearsal hoặc ledger. Xem [HSK1_VOCAB_MIGRATION_REHEARSAL](HSK1_VOCAB_MIGRATION_REHEARSAL.md) trước khi dùng số mục.

## Kiểm định
5 nhóm, 14 ví dụ, 14 MCQ nhận biết bằng tiếng Việt, 77 token occurrences, 49 reference IDs. Khóa A/B/C 5/5/4. Có đủ target theo từng nhóm, không đồng nghĩa bao phủ toàn chức năng, không phải chuẩn chấm thi. Không có audio, không thu câu trả lời, không chấm nói. Chưa có hồ sơ phản biện riêng cho lô này; tất cả pending và cách ly. Cần phản biện từng unit/example/question, thêm bài sản sinh/rubric nếu phù hợp, ledger/rights/audio/device/owner trước nhập.

```sh
node scripts/check-hsk1-grammar-partial.mjs
node --test tests/hsk1-grammar-partial-test.mjs
node scripts/check-hsk1-grammar-partial.mjs --reference /private/hsk3_all.json
```
Default kiểm cấu trúc, target coverage, reference ID/token consistency, không officialNumber, ID/câu không trùng hai lô gap và production, catalog ID isolation; sourceCheck NOT_RUN. Mode private kiểm projection hash và từng token của lô này. Không xác minh PDF bytes, ngữ nghĩa, phát âm hay quyền; exit 0 integrity only, exit 2 invalid/stale. Không ghi tệp, không import, luôn NOT APPROVED.

## Checkpoint
Bổ sung draft lô partial01 cho 5/35 đơn vị reverse partial HSK1 PDF386 (in383) R1-386-03/07/08/09/11: 边 (这边/那边/外边), 哪些, 她们/它/它们/大家, 这个/那个/有的/有些, 家/件/只. Đọc lại exact text PDF386 và 2199 dòng grammar HSK1 v2 (G03/05/06/07/08/09/12/40–47/65), đối chiếu từng thiếu hụt; 14 ví dụ/14 MCQ gốc, khóa A/B/C 5/5/4, 15 mục đích token, giải thích phạm vi còn thiếu; không coi 5 partial đã hoàn tất, reverse 30/35/9 giữ nguyên. Hồ sơ này + JSON draft riêng, schema token chỉ referenceId/Hanzi/Pinyin, cấm officialNumber khi migration còn BLOCKED; không gán ID learner hoặc chấm nói. Đọc đủ 300 record private hsk3_all.json dòng1–303, SHA-256 projection khớp pin, 77/77 lượt token và 49 ID khớp private source; không trùng 36 câu grammar gap/production theo Hanzi bỏ dấu câu; không suy tất cả nghĩa đã kiểm. Tra CC-CEDICT 13 mục đích (3 边, 哪些, 4 đại từ nhân xưng, 有的/有些, 家/件/只; chưa tra riêng 这个/那个 trong lượt này) và 汉典 哪些/有的/有些/她们/它们/家/件/只; ghi chú 那边 nàbiān vs nàbian, không chấm phát âm hoặc sửa nguồn. 22/22 synthetic JS assertions + stale private reference reject PASS, exact private source check PASS; Node runner/CLI mới chưa chạy. Rà có mục tiêu 9 Markdown về HSK1/HSK2: vocab02 dòng8 và hàng 明天 trong bảng cần sửa theo rehearsal; 学生 248 và 喂218 không có xung đột số mục theo visual; các checkpoint text là lịch sử, không ghi đè. Chưa quét mọi tài liệu. Baseline `d716dcfd66149833f09f9dcfa2c54a73fb0a25ea3b08de09ae99b9cc3854d1e8` #200/#201 test jobs 144799852765/144799872140 completed/success, log migration Node 3/3 mỗi job, integrity PASS, BLOCKED/NOT_VERIFIED/sourceCheck NOT_RUN; browser còn chạy lúc kiểm. Container ClientError, chưa render PDF Project; không xác nhận bytes public/private. Giữ nguyên migration rehearsal 17 token/16 mẫu/111 record reset giả lập, các pin/ledger thực, catalog/runtime/candidate/Blueprint/learner data/IDs/FSRS/backup/deps/main/production; không merge/deploy/migrate, 0đ. Tiếp theo exact CI; phản biện partial01 theo từng ID và thiết lập ledger riêng, tiếp tục 30 partial chưa có lô bổ sung; rà phần còn thiếu của 5 mục, provenance PDF, quyền/audio/device/owner và các ledger cũ; không nhập. NOT IMPORTED / NOT APPROVED.

### Rà soát biên tập 2026-12-04
Rà 14 ví dụ/14 MCQ; chỉnh câu hỏi 外边/件, phạm vi tham chiếu đại từ, 有的/有些 và ghi chú biến điệu 一; không đổi ví dụ/ID/khóa. Xem [hồ sơ phản biện riêng](HSK1_GRAMMAR_PARTIAL_BATCH_01_REVIEW.md); tra thêm CC-CEDICT 107968/109860 và Hán Điển cho 这个/那个. Checkpoint trước là lịch sử. NOT IMPORTED / NOT APPROVED.
