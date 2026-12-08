# HSK1 CT03B / CT04 — tiếp nhận phản biện và đề xuất Revision 4

2026-12-07 · DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE.

## 1. Phản hồi thực nhận và đối chiếu

Actual user-supplied pasted reviewer report received (24053 UTF-8 bytes SHA-256 81cfc6c14bfb79bee3386114bdf192416807cc319a41f28f8c0a752f9613af93); exact neutral packet 4406 bytes SHA-256 0c82bed18c1277726cf53e73254bb7b3b5c61f5ccc0acb16e80f2cac5217204d, private receipt 15888 bytes SHA-256 536f00af7281f114f52d01d92f2b750782efb1089ee5451abc8589ce8acdbb4f. Actual Python intake checker exact Git blob 27f9239188c17a7d31f75ec0a699103ee167eb2b1bc09d0190378759f6a36b5e: STRUCTURE_AND_HASH_ONLY, 8 cards/16 row interpretations/32 cases/8 question reviews, exposure none declared, separate conversation unknown/unverified, independenceVerified:false, semanticAgreementVerified:false, approved:false. Author-side parse/transcription and fact comparison against neutral cards and exact revision 3 models: 16/16 interpretations consistent, 32/32 fact-compatible, 16 exact model wordings and 16 alternative expressions (CT03B Q3 yes/no lead-in, Q4 full clause; CT04 Q3/Q4 short 大/不大). No exact-match scoring; 不大 answers polarity, not a universal synonym of 小. All eight question naturalness positive in reviewer report, not expert or HSK certification. Reviewer reports no external sources; raw is pasted copy, original server/session not authenticated. Raw and receipt not committed; user keeps private receipt and original. No personal data published.

| Hạng mục | Xử lý |
|---|---|
| CT03B Q1/Q2 | Giữ câu tiếng Trung; quy ước nói cả buổi và giờ; giảm tương quan tuyệt đối giữa hai ngày |
| CT03B Q3 | Giữ để xác nhận có/không sau câu giờ học; không tính là dữ kiện mới |
| CT03B Q4 | Giữ luyện cấu trúc 什么课 với dữ kiện đã biết; chưa thêm môn mới |
| CT04 Q1/Q2 | Giữ một nơi mỗi ô; Q2 xác nhận vị trí còn lại, không tuyên bố độc lập |
| CT04 Q3/Q4 | Thêm tổ hợp cùng lớn/cùng nhỏ để bỏ đối lập bắt buộc |
| CT04 điểm quy chiếu | Yêu cầu thống nhất hai ô gần/xa trong sơ đồ giả định; chưa thử người học |

Nhận xét và hướng xử lý do bên biên soạn tổng hợp sau khi đọc phản hồi thật; không gán các lựa chọn thiết kế mới cho reviewer. Quyết định giữ luyện xác nhận và mẫu câu nhằm bảo toàn mục tiêu ngữ pháp/vốn từ hiện có, không phải cố làm mọi câu trở thành khoảng trống thông tin.

## 2. Đề xuất thẻ, không thay revision 3

Dùng [overlay](HSK1_TASK_BRIDGE_02_REVISION4.json) và [checker](../scripts/check-hsk1-task-bridge-02-revision4.mjs). A–D mỗi hoạt động nguyên vẹn, E–H tái tổ hợp dòng và câu mẫu nguyên gốc theo đúng dữ kiện. Không thêm từ/cách đọc, không tạo learner IDs, không đổi gói phản biện cũ. Các mã E–H là mã biên tập tạm.

| Thẻ mới | CT03B thứ Hai | CT03B thứ Ba | CT04 trường học | CT04 hiệu sách |
|---|---|---|---|---|
| E | 上午九点 | 上午八点 | 这儿／大 | 那儿／大 |
| F | 下午三点 | 下午两点 | 这儿／小 | 那儿／小 |
| G | 上午八点 | 上午九点 | 那儿／大 | 这儿／大 |
| H | 下午两点 | 下午三点 | 那儿／小 | 这儿／小 |

CT03B có 8/16 cặp giờ có thể có, mỗi giờ một ngày còn hai khả năng cho ngày kia; không khẳng định độc lập thống kê hoàn toàn. CT04 có đủ 8 tổ hợp theo vị trí trường, kích thước trường, kích thước hiệu sách; không loại bỏ quan hệ vị trí đối bổ, được ghi rõ là xác nhận. Không cho người hỏi xem thẻ hoặc các bảng tổng hợp; mẫu chỉ mở sau lượt thử.

## 3. Kiểm thử

```sh
node scripts/check-hsk1-task-bridge-02-revision4.mjs --self-test
node scripts/check-hsk1-task-bridge-02-revision4.mjs --report
node scripts/check-hsk1-task-bridge-02-revision4.mjs --candidate
```

Revision 4 proposal only, separate overlay and read-only expansion checker. Retain 8 original cards A–D and eight questions exactly; create E–H for each activity by recombining existing row/model donors, no new Chinese line objects, IDs only editorial. CT03B each day's four full times has two distinct counterpart times (prior one), all four period pairs twice, each time twice/day; not full 4x4 factorial. Q3 labeled confirmation and Q4 known-pattern practice, require period+hour. CT04 complete 2 position allocations x 2 school sizes x 2 bookstore sizes (8 variants), remove forced opposing sizes; position complement intentionally remains Q2 confirmation; shared reference required. Actual V8 core on exact connector source: 16 cards/32 rows/64 model cases, 104/104 projected lines from original, 16/16 negative controls, deterministic; Node byte loader/new CI pending. No new PDF/dictionary/audio checks or new reviewer feedback on proposed variants; not approved, imported, scored, learner-tested or deployed. Dev.20.97 runtime, MASTER BLUEPRINT, original revision 3/neutral packet/exporters, other pinned drafts, learner data/schema/FSRS/dependencies, owner QA archive pins, main/production unchanged; 0 VND additional.

Exact parent Dev.20.97 9869635e0cbc915778176114a0bcfb70318eedab8b4a6ee6fbcf75b3f68fd827: [#810](https://github.com/phavathag/phanvanthang/actions/runs/47858613999)/[#811](https://github.com/phavathag/phanvanthang/actions/runs/47858632882), tests 146766277534/146766347108 completed/success, actual logs 316/316 core and 19/19 FSRS each including four new assessment navigation tests; browsers 146766278123/146766346551 accessibility and learning success, PWA update/seal/readback pending at observation (2/4 whole jobs PASS). Prior #808/#809 4/4 completed/success. New exact CI pending.

Next: verify exact CI and preserve private raw/receipt, obtain separate review for revised card combinations and role instructions, physical/audio/IME/native accessibility/rights evidence before integration; no automatic approval.


## 4. Phiếu thực hành và gói phản biện Revision 4

2026-12-07 · DRAFT / NOT IMPORTED / NOT APPROVED / NO SCORE. Hai tệp tách biệt đã giao trong chat, không đưa vào repository. **Không gửi ZIP thực hành cho reviewer**, vì chứa câu mẫu. Không cho người hỏi xem toàn bộ thẻ. Chỉ chuyển `HSK1_CT03B_CT04_revision4_neutral_review.json` vào phiên AI mới ngoài project; khai báo đã xem bản trước hay chưa. Tệp chứa 8 câu hỏi, mục tiêu từng câu, 16 thẻ Hán tự và quy ước/hướng dẫn vai; yêu cầu 32 diễn giải dòng, 64 câu trả lời, 8 nhận xét câu hỏi và 2 nhận xét thiết kế. Không có kết luận phụ thuộc của bên soạn, đáp án mẫu, Pinyin hay nghĩa các câu/thẻ. Reviewer có thể tự suy ra dữ kiện từ chính gói, đó là mục tiêu; không phải ranh giới bảo mật.

ZIP ngoại tuyến có 52 phiếu UTF-8, README-VI.txt và SHA256SUMS.txt. Người tổ chức chọn một thẻ A–H; đưa phiếu 01 cho người hỏi, một thẻ 02 cho người đáp. Cùng thống nhất quy ước, CT04 cùng đặt hai ô gần/xa mà không tiết lộ nơi/kích thước. Gợi ý 03 theo đúng vai chỉ mở khi cần; mẫu 04 chỉ sau lượt thử. Không chấm nói theo khớp chuỗi. Luyện một mình không phải kiểm định nghe độc lập. Giữ cả R3 và R4 riêng, không đổi tệp cũ.

Tái tạo đầu ra từ checkout tin cậy (chuyển stdout vào đường dẫn ngoài repo nếu cần):

```sh
node scripts/export-hsk1-task-bridge-02-revision4.mjs --self-test
node scripts/export-hsk1-task-bridge-02-revision4.mjs --packet
node scripts/export-hsk1-task-bridge-02-revision4.mjs --bundle
```

`--bundle` xuất JSON đầy đủ 52 phiếu, chỉ dành cho người tổ chức. Kiểm byte của ba nguồn trước khi gọi checker; nếu pin khác, dừng, không tự repin. Không ghi đĩa hoặc gọi mạng từ exporter, không có chế độ chấm/nhập. Gói ZIP tạo riêng ngoài repo. R3 intake validator khóa đúng packet cũ, không dùng cho gói R4. Chưa có receipt R4; giữ nguyên phản hồi thật R3, không chuyển thông tin đó cho reviewer mới.

Revision 4 practice delivery and neutral re-review input. Exact base, overlay and checker Git SHA-256 bytes recomputed from connector and matched pins 0884de7676d641caef3a4c529312bed9c8283570c46906a714899d56bf825253 / ff7736292cd771904360eb19b5e16e7409b37b153bfe319ac8c0e75db085ef6a / 1886f3fcc61471e9efb1088c2d1bef615c33d0afad845bf19eca29096d8c79d6. New read-only exporter scripts/export-hsk1-task-bridge-02-revision4.mjs blob dfe8315eeefe5eb8b22b190579ca78d029ec33fb759e34a7ebbf153e2fff2258 uses all three byte pins and existing checker candidate via Node child process. V8 actual exact connector core: 8 questions/16 cards/32 rows/64 cases, 52/52 role projections, 6 invalid args +12 invalid data controls, neutral field isolation and deterministic output PASS. Neutral JSON deliberately preserves actual shared scenario, role instructions and purpose labels for reviewer; excludes models, Pinyin, glosses, facts and author judgments. 6764 UTF-8 bytes SHA-256 c540385763d03abc6814f204f7863fc0f308328474b90fafea9e05b571362506, independently reconstructed in local Python from original neutral file and new donor roster, exact byte/hash match. Compact role bundle 60407 bytes SHA-256 c8c167713032cace555d15ee4192382d3ac65c2ad50bd6a6e4d7217c66f20221, independently reconstructed from exact connector projections, matching V8 bytes. 52 sheets: 2 ask,16 card,2 ask hints,16 card hints,16 model. Offline practice ZIP PVT-HSK1-CT03B-CT04-revision4-practice.zip 45254 bytes SHA-256 09ffe6ff2c285812414af4428fb665fbfc8c9eed7366f4ff67bac4a40d7395e8, 54/54 entries CRC/byte readback, 53/53 SHA256SUMS, extracted 52 sheets reconstruct exact bundle, repeated packing byte-identical. Both ZIP and HSK1_CT03B_CT04_revision4_neutral_review.json delivered in chat, not committed, user storage/transfer unverified. Role separation is pedagogical, not a security boundary; do not send ZIP with reviewer input. CI adds actual Node exporter self-test and raw SHA-256 output comparison. Local full checkout/Node CLI/browser not run (git ls-remote DNS error exit128), no new HSK PDF/dictionary/phonetic/rights/device checks. No actual R4 reviewer response; prior R3 private receipt remains preserved, not reused for R4. Dev.20.97 runtime, MASTER BLUEPRINT, original R3 and R4 proposal bytes, old review packets, learner IDs/data/schema, FSRS/deps, owner QA archive pins, main/production unchanged. No approval/import/score/migration/merge/deploy; 0 VND additional.

Exact prior #810/#811 on 9869635e0cbc915778176114a0bcfb70318eedab8b4a6ee6fbcf75b3f68fd827 4/4 jobs completed/success incl accessibility, learning, PWA update and artifact readback. Exact parent 2491cd2d00254c070f12bbd570ff1f79b2e049f0f9e7262372217f957a8d4fd0 [#812](https://github.com/phavathag/phanvanthang/actions/runs/47859770279)/[#813](https://github.com/phavathag/phanvanthang/actions/runs/47859784911): test 146770401879/146770459491 completed/success, actual logs 316/316 core, 19/19 FSRS each and revision4 checker 104 lines/16 controls, 16 cards/64 cases. Browser 146770402686/146770459862 in progress at observation; both accessibility and learning success; #813 PWA update and sealed artifact readback steps success, #812 pending. 2/4 whole jobs completed/success at observation; no cross-SHA PASS. New exact CI pending.

Next: verify exact new CI and actual separately supplied Revision 4 response; ask reviewer to declare prior exposure, assess role instructions and 64 cases, preserve raw privately and compare manually. Do not use R3 receipt schema for R4. Physical/audio/IME/native accessibility/rights gates still pending; no automatic approval.


## 5. Tiếp nhận phản biện R4 và bổ sung tổ chức

2026-12-08 · REVIEW RECEIVED / NOT IMPORTED / NOT APPROVED / NO SCORE.

Actual user-supplied R4 report (pasted copy, 26319 UTF-8 bytes/513 lines, SHA-256 8a59eac0975fdcdc9e1cb54919c1eb63434afcc44a18261894de7f27796f5672) matched original 6764-byte neutral packet SHA-256 c540385763d03abc6814f204f7863fc0f308328474b90fafea9e05b571362506 and pinned offline R4 ZIP. Local Python exact roster/row/answer/basis comparison using the neutral packet and original ZIP models: 16 cards, 32/32 row interpretations, 64/64 answer facts and 64/64 bases consistent, 16/64 model wordings identical, 48/64 compatible variants in context (CT03B short responses, CT04 polarity 大/不大); 8 question observations and 2 design observations extracted with raw line pointers. Private author-side receipt HSK1_CT03B_CT04_revision4_receipt_received.json 38495 bytes SHA-256 edc690806a9e7af4903a3a79ce6df1afda9d259f562c8597f25fccbdf93e4df2, JSON readback PASS; not R3 validator/schema, not independent verification or expert approval. Reviewer declares no prior content access but saw prior filename; separate session/server provenance not authenticated. Raw report/receipt remain outside GitHub; only aggregate results and editorial decisions published.

### Đối chiếu và quyết định biên soạn

| Phát hiện | Quyết định |
|---|---|
| Tất cả 64 câu có dữ kiện xác định | Giữ 16 thẻ, 8 câu hỏi, 64 mẫu và Pinyin/Vi gốc |
| 48 cách diễn đạt khác mẫu | Chấp nhận tương thích dữ kiện trong tình huống; không chấm khớp chuỗi |
| CT03B giờ một ngày còn hai khả năng cho ngày kia; Q1 + Q3 làm Q2 xác định | Giữ tập 8/16 cặp, hỏi Q1–Q4 theo thứ tự, Q2 phải được thử trước Q3. Không gọi các giờ độc lập hoàn toàn |
| CT04 đủ 8/8 tổ hợp; vị trí đối bổ, kích thước không tất định | Giữ Q2 là xác nhận; giữ 3 lượt truy hồi |
| Quyền xem thẻ và điểm quy chiếu cần minh bạch | Hướng dẫn riêng cho người tổ chức và sơ đồ chung trống |

Tách vai đã có trong phiếu R4 và README gốc; báo cáo nhận xét đúng rằng gói trung lập chưa ghi rõ quyền nhìn thẻ. Không sửa ngược gói đã phản biện. Bổ sung quy trình bên ngoài, không biến việc tuân thủ thành bằng chứng thử nghiệm người học. Thứ tự cố định không loại bỏ phụ thuộc toán học, chỉ hạn chế đường tắt Q3 trước Q2. Không cần thêm 8 thẻ CT03B chỉ để tăng số lượng; nếu mục tiêu sau này cần độc lập hoàn toàn, phải thiết kế đủ 16 cặp và phản biện lại phần thay đổi.

### Tài liệu bổ sung công khai

- [Hướng dẫn tổ chức](hsk1-r4-field-kit/HUONG-DAN-TO-CHUC.txt)
- [Sơ đồ quy chiếu CT04 trống](hsk1-r4-field-kit/SO-DO-QUY-CHIEU-CT04.html)
- [Mẫu quan sát lượt thử trống](hsk1-r4-field-kit/QUAN-SAT-LUOT-THU.txt)

R4 text review adjudication: retain all 16 cards, eight questions, 64 models and source/neutral/sheets/exporter pins. Reviewer found no obligatory text correction, but flagged explicit role visibility/shared reference and CT03B conditional dependency. Local Python exhaustive actual packet verification: 2 counterpart times each direction after one full time, 1 Tuesday time after Monday time + Tuesday morning flag, balanced 4/4 morning/afternoon, 8/16 time pairs. CT04 8/8 factorial, other location uniquely determined, other size has two possibilities even given own location+size. Decision: fixed Q1–Q4 order, Q2 attempted before Q3, explicit role/hidden-card access; not full statistical independence. No new cards/Chinese question/model, no extra neutral review cycle solely for unchanged text. Add field protocol, shared empty CT04 reference HTML (only 这儿/那儿, no place/size clues, no script/network elements, static HTML parser checks PASS), blank observation template, all three exact Git blobs matched local ZIP bytes. New PVT-HSK1-CT03B-CT04-revision4-practice-field-kit.zip 49717 bytes SHA-256 6c95c124bf8756338d9f8931e0a5088506e3a07d51ffe081a88dc1455ad1445e: 57/57 entries readback/CRC, 56/56 SHA256SUMS, 52/52 original sheet bytes unchanged, deterministic repeat ZIP. README adds status and protocol; historical footer unchanged. ZIP and private receipt delivered via chat only; transfer/storage not verified. No rendered/physical/learner trial, pronunciation/IME/native accessibility/rights checks, no actual observations; HTML static inspection only. Dev.20.97, MASTER BLUEPRINT, R3/R4 source and old artifact pins, learner data/schema, FSRS/deps, main/production unchanged. No import/score/approval/merge/deploy; 0 VND additional.

Exact #812/#813 on 2491cd2d00254c070f12bbd570ff1f79b2e049f0f9e7262372217f957a8d4fd0 4/4 jobs completed/success. Exact parent 417d835d5449b2fcdd87010bfef1e73381b5fb56f68e6d40fd61232633866730 [#814](https://github.com/phavathag/phanvanthang/actions/runs/47861412535)/[#815](https://github.com/phavathag/phanvanthang/actions/runs/47861428112) 4/4 jobs completed/success (test 146776197251/146776257997; browser 146776197892/146776257259). Both revision4 checker/exporter, exact exported-byte SHA-256 steps, accessibility, learning, PWA update and downloaded sealed artifact verification success. New exact CI pending; no cross-SHA PASS.

Next: verify exact CI; practice one or more actual two-role sessions using field kit if available, preserve anonymized observations separately; self-practice is not independent listening evidence. Continue curriculum development on other unresolved draft content rather than repeat unchanged R4 text review. Keep R4 not approved/imported until owner release and applicable device/audio/rights gates.
