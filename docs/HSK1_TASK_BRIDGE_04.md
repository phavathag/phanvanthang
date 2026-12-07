# CT06 — Đọc thực đơn và hỏi sở thích ăn uống

2026-12-08 · AI-AUTHORED DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Căn cứ và phạm vi

Đọc và xem ảnh render trang vật lý 8 (in 5) của **新版HSK考试大纲1219.pdf**, nhóm XV 问答中国传统饮食. Mục tiêu nguồn gồm nghe hiểu câu hỏi/giới thiệu ẩm thực truyền thống, hỏi đáp/giới thiệu thói quen và sở thích, đọc thông tin thực đơn. CT06 luyện một phần: sở thích cá nhân giả lập và đọc tên món trong thực đơn. Chưa bao phủ giới thiệu tập quán ẩm thực hay sở thích người thân, chưa có văn bản dài/audio được nghiệm thu. Không biến ví dụ văn hóa thành nhận định mọi người Trung Quốc đều thích cùng món. Không đặt món thật, không dạy giá cả hoặc thành phần/dị ứng.

Bản đồ [pilot](HSK1_PILOT_TASK_MAP.md) không có slot chính thuộc nhóm XV; đã đọc lại bảy JSON đúng pin. L4 đã có sở thích uống trà của mẹ; R2 có câu 你喜欢吃什么？ và lựa chọn 饺子。; R4 có đoạn bố uống sữa thay vì trà. CT06 chủ động tái sử dụng câu hỏi R2, không tuyên bố toàn bộ câu từ mới. Hoạt động khác về thao tác: hai dữ kiện riêng, ghi nhận trước khi đối chiếu, tìm mục trên thực đơn chung. Không sửa 40 slot thi dự thảo.

## 2. Từ vựng và ngữ pháp

[JSON](HSK1_TASK_BRIDGE_04.json) ghi đầy đủ 11 mục từ, số mục, trang PDF, dòng và cách đọc CC-CEDICT, nghĩa tiếng Việt do AI biên soạn theo ngữ cảnh.

| Mục | Pinyin | Nghĩa |
|---|---|---|
| 我 / 你 | wǒ / nǐ | tôi / bạn |
| 喜欢 | xǐhuan | thích |
| 吃 / 喝 | chī / hē | ăn / uống |
| 什么 | shénme | gì |
| 包子 | bāozi | bánh bao có nhân |
| 饺子 | jiǎozi | sủi cảo |
| 面条儿 | miàntiáor | mì sợi; dạng nhi hóa |
| 茶 | chá | trà |
| 水 | shuǐ | nước uống |

Đối chiếu CC-CEDICT bản Project và nguồn Trung–Trung: MOE [包子](https://dict.concised.moe.edu.tw/dictView.jsp?ID=644&la=0&powerMode=0), [饺子](https://dict.revised.moe.edu.tw/dictView.jsp?ID=91496&la=0&powerMode=0), [面条](https://dict.concised.moe.edu.tw/dictView.jsp?ID=4700&la=0&powerMode=0), [茶](https://dict.concised.moe.edu.tw/dictView.jsp?ID=31581&la=0&powerMode=0). Giữ 包子 là bánh có nhân, 饺子 là món bột gói nhân (không khẳng định chỉ luộc), 面条儿 là dạng nhi hóa của 面条; không suy ra nguyên liệu cụ thể. 水 là đồ uống đối chiếu, không gọi là món ẩm thực truyền thống đặc thù. Cách đọc theo đề cương, CC-CEDICT dùng mian4 tiao2 r5; ghi Pinyin miàntiáor theo đề cương. Chú thích dạng nhi hóa ở nghĩa từ chỉ hỗ trợ học, không cần diễn đạt trong bản dịch câu tự nhiên. CC-CEDICT CC BY-SA 4.0, [MDBG](https://www.mdbg.net/chinese/dictionary?page=cc-cedict). Chưa xác nhận toàn bộ quyền phân phối hoặc phát âm thực tế.

Ngữ pháp: câu hỏi đặc chỉ với 什么 (PDF386–387), động từ + tân ngữ 吃/喝 + tên món; mẫu thích hoạt động 喜欢吃/喝. Không diễn giải 喜欢 là động từ năng nguyện chính thức trong bảng; không đưa cấu trúc cao hơn vào chỉ để đa dạng. 11 mục là vốn từ tiên quyết, không khẳng định đều mới hoặc đều đã học.

## 3. Thực đơn chung (ngữ liệu giả định)

| Mã mục | Nhóm (tiếng Việt) | Hán tự |
|---|---|---|
| M1 | Món ăn | 饺子 |
| M2 | Món ăn | 面条儿 |
| M3 | Món ăn | 包子 |
| M4 | Đồ uống | 水 |
| M5 | Đồ uống | 茶 |

Mã mục chỉ là định danh biên tập, không phải learner ID. Không dùng tên tiếng Trung 菜单 làm mục bắt buộc vì không tìm thấy trong 300 từ cấp 1 của bản nguồn đã rà. Thực đơn không có giá, lượng, hình, thương hiệu, thông tin đặt hàng hoặc địa điểm.

## 4. Thực hành hai vai

| Thẻ riêng | Món thích | Đồ uống thích |
|---|---|---|
| A | 包子 | 茶 |
| B | 包子 | 水 |
| C | 饺子 | 茶 |
| D | 饺子 | 水 |
| E | 面条儿 | 茶 |
| F | 面条儿 | 水 |

Chỉ người đáp xem một thẻ; người hỏi không xem thẻ/mã thẻ/bảng tổng hợp/mẫu. Cả hai có thể xem thực đơn trước, úp lại trong lượt nghe và hỏi. Người đáp không tiết lộ trước đồ uống. Thẻ ghi hai sở thích trong lượt giả lập, không nói chỉ thích duy nhất hai món này trong đời thực.

| Câu hỏi | Pinyin | Nghĩa |
|---|---|---|
| 你喜欢吃什么？ | Nǐ xǐhuan chī shénme? | Bạn thích ăn gì? |
| 你喜欢喝什么？ | Nǐ xǐhuan hē shénme? | Bạn thích uống gì? |

Ví dụ thẻ A sau lượt thử: 我喜欢吃包子。 / 我喜欢喝茶。 Có thể đáp ngắn phù hợp ngữ cảnh; không chấm khớp nguyên văn. Biết món ăn còn 2 đồ uống, biết đồ uống còn 3 món ăn; đủ 6/6 tổ hợp trong phạm vi đã chọn, không suy ra xác suất người học. Không yêu cầu thêm trường dữ kiện để tăng số thẻ.

### Lộ trình thực hành

1. Từ và đọc: nhận diện năm mục Hán tự, phân biệt 吃 và 喝; mở nghĩa/Pinyin nếu cần, ghi nhận trợ giúp.
2. Nghe và nói: hỏi Q1 rồi Q2, đáp theo thẻ. Người hỏi ghi nội dung nghe được (Hán tự hoặc tiếng Việt) cùng nguồn nghe được/suy ra/chưa rõ trước khi mở lại thực đơn. Ghi chú nếu xem trước, dùng gợi ý hoặc nghe nhắc lại.
3. Đọc thực đơn: mở danh sách chữ Hán, tìm hai mục tương ứng, ghi mã mục riêng; không sửa ngược phần ghi trước. Đối chiếu với thẻ sau khi hoàn tất cả hai thao tác. Ghi nhận khác biệt chứ không chấm điểm. Đây là nhận diện từ trên thực đơn, không kiểm định đọc văn bản liên kết hoặc nghe độc lập.
4. Viết/gõ hỗ trợ: viết lại một câu sở thích theo thẻ, không suy rằng thi HSK1 có phần viết. Đổi vai nếu có bạn học. Tự luyện không phải bằng chứng giao tiếp hai vai.

## 5. Phản biện và kiểm thử

```sh
node scripts/check-hsk1-task-bridge-04.mjs --self-test
node scripts/check-hsk1-task-bridge-04.mjs --report
node scripts/check-hsk1-task-bridge-04.mjs --packet
```

Gói trung lập HSK1_CT06_neutral_review.json giao riêng qua chat; không gửi tài liệu này, kho mã, JSON gốc, mẫu, Pinyin/Vi hoặc khóa chọn mục cho reviewer mới. Nêu 12 diễn giải, 12 câu đáp, 12 mã thực đơn, hai nhận xét câu hỏi, năm nhận xét mục thực đơn và một nhận xét thiết kế. Quy tắc nhìn thẻ, ghi dữ kiện trước đối chiếu và giới hạn ngữ cảnh được đưa thẳng vào packet. Chưa có phản hồi CT06 thực nhận; không giả lập reviewer. Chưa xuất bộ phiếu tách vai trong lượt này.

CT06 DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Actual Project PDF 新版HSK考试大纲1219.pdf SHA-256 d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad: extract physical page 8 (printed 5), inspect rendered page, group XV 问答中国传统饮食; exact 11 headword/serial/page/Pinyin matches on pages 80–85 and 11 CC-CEDICT exact simplified headword/reading/line matches (SHA-256 0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c). Checked HSK1 grammar PDF386–387 (特指问句, 动宾短语, 动词谓语句); 喜欢 + action as lexical construction, no claim of new official grammar count. Chinese-Chinese MOE 包子/饺子/面条/茶 consulted, use independent Vietnamese contextual glosses, keep 面条儿 miàntiáor per syllabus and CEDICT erhua variant. Five common menu entries, 6 private preference cards full 3 food × 2 drink, 2 retrieval questions, 12 modeled answers and 12 menu matches, 31 line occurrences/73 tokens; 11 prerequisite words, no new learner IDs. Traditional examples 包子、饺子、面条儿、茶 from group XV; 水 is a contrasting ordinary beverage, not presented as a distinct traditional food. Fictional personal preference, not a purchase, a claim about all Chinese people, a price or a real menu. Actual seven pinned pilot JSONs inspected: R2 你喜欢吃什么？ reused deliberately, L4 maternal tea preference, R4 father drinks milk rather than tea; seven distinct normalized sentences compared, exactly one full-line reuse, not a comprehensive originality or rights check. New task is hidden two-field retrieval followed by locating five Hanzi menu entries, not a new exam slot. Shared menu may be read before trial and is covered while asking; listener records heard/inferred/unclear before re-opening, locates two menu IDs without overwriting original record. Prior exposure, guessing, support and recognition remain limits; no claim of independently measured listening/reading. Vocabulary, guided speaking, partner listening, menu reading and writing-support plan only; no audio accepted or real learner trial. Draft JSON blob cafabafe3edacecad6b5358547ae01026ee3369e8536e1840a720655d6aa31a6, checker blob 7e9c48d175b32d0735495a3817733c052741236c67a3f44c610700575011221d. Actual V8 core on exact seven connector pilots: 31/31 line reconstructions, 12/12 menu matches, 6/6 factorial combinations, 21 negative controls rejected, neutral isolation, deterministic PASS. Neutral packet HSK1_CT06_neutral_review.json 4696 bytes SHA-256 6eff02e659c5f0be72b8308a5193d4d5e9554aaece2e0d78416036d7f31540b9, reconstructed independently in local Python and matched Git blob 9507c4c9f86bee7585474ff6031608f1d14586ae471c96b8c198a0ce0ad3d2e3, JSON readback PASS; delivered privately in chat, not committed. Contains five menu items, two questions, six cards, no models/Pinyin/gloss/key mappings. No actual CT06 independent response, local full Node/checkout/browser run or new device/audio/rights evidence. Preserve CT05 and R4 source/receipt/kit pins, prior independent review stages, Runtime Dev.20.97, MASTER BLUEPRINT, learner data/schema/FSRS/deps, main/production. No import/approval/score/migrate/merge/deploy; 0 VND additional external cost.

Exact prior 4b722ca1fb0feeb265a8c68d439271131f787e36a7210d61bbd96d7a8298eb67 [#818](https://github.com/phavathag/phanvanthang/actions/runs/47904454042)/[#819](https://github.com/phavathag/phanvanthang/actions/runs/47904474599) 4/4 jobs completed/success. Exact parent 761a233ab9fcfd4dffbcd32316377be1c4b7371117449de9d86e7e29be79cbd1 [#820](https://github.com/phavathag/phanvanthang/actions/runs/47905684830)/[#821](https://github.com/phavathag/phanvanthang/actions/runs/47905780562): test jobs 146929455427/146929785430 completed/success including CT05 field kit exporter and exact ZIP and neutral packet bytes; browser 146929454369/146929784799 in progress at observation, 2/4 whole jobs PASS. New exact CI pending; no cross-SHA PASS.

Next: verify exact CI; obtain actual separate CT06 textual response if available, with exposure declaration. Teach/verify prerequisites before practice, do not automatically approve or use receipt as pronunciation/device/rights evidence. Continue remaining task gaps in parallel while existing release gates remain closed.
