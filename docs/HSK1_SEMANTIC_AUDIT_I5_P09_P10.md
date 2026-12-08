# HSK1 — I5 đợt 2: Rà soát ngữ nghĩa, Pinyin, ngữ pháp P09–P10

2026-12-09 · PARTIAL AUTHOR AUDIT / NOT APPLIED / NOT IMPORTED / NOT APPROVED / NO SCORE. [JSON registry](HSK1_SEMANTIC_AUDIT_I5_P09_P10.json) · [I5 P01–P08](HSK1_SEMANTIC_AUDIT_I5_P01_P08.md) · [Exact source draft](https://github.com/phavathag/phanvanthang/blob/d0b3c9259ec62f3fd534ac7823c7d2d91cd9fa759558874add30d42b736d333c/docs/HSK1_SEQUENCE_P09_P10.json).

## 1. CI and scope

Exact QA-only parent `d0b3c9259ec62f3fd534ac7823c7d2d91cd9fa759558874add30d42b736d333c`: [push #954](https://github.com/phavathag/phanvanthang/actions/runs/48170337680) and [PR #955](https://github.com/phavathag/phanvanthang/actions/runs/48170348349), attempt 1 completed success, 286/286 test and 67/67 browser steps each. Both exact checkout logs, native-file preview, backup parity, normal/PWA Hanzi, offline and two-version update, seal/readback checked; both PWA manifests revision `6dd343f614f9d889b7fc94594d579ce396e9245e8695bb6b5167f8954b2e38a2`, 71 files/1071746 bytes, artifacts 16222626913 / 16220589055. Chromium install 20s/33s, WebKit 22s/15s; zero apt HTTP Ign entries in both browser logs. Earlier #953 attempts remain cancelled; root network cause and necessity of increased timeout are not proven (healthy installations also fit old cap). No product/physical/audio approval.

P09–P10: 16 existing target words, 39 lines, 16 keys, 10 transfer cards, 4 reading cards/14 checks, 7 grammar checks, 9 clock + 6 duration + 3 ordinal examples, 7 mixed time contrasts and 3 location focus checks. Cumulative I5 P01–P10: 82/300 target words rechecked (not new or approved), 156 lines, 82 keys, 46 transfer cards, 48 reading checks, 21 grammar checks, 72 selected negative-control trials over five author review sessions (not unique cases). Prior 17 number examples and 4 half checks stay separate from this tranche's 18 time/ordinal projections. New docs-only CI pending.

## 2. Exact source and language scope

- Source draft blob `a2a981f6480a3535a06f61deb1c2f62d156e9820e98feb32a592792b6eabe8e1` matches I1; sequence and four earlier draft pins matched. Actual three mounted Project files rehashed in current turn and match `syllabusSha256`, `abilitySha256`, `cedictSha256` in registry. Rendered/viewed all 16 vocabulary row crops (PDF pages 80/81/83/84/85/86/87); coordinate extraction matched headword, number, level, Pinyin, POS, with watermark tokens excluded only by visual inspection. CC-CEDICT 16/16 exact line/headword/reading and actual sense lines reopened. PDF386–388 rendered/viewed: 小—/第—, —边, 方位短语, 存现句1 two functions, 序数 and 钟点. Ability level1 simple communication in everyday scenes. No claim about newer public PDF precedence, no private PDF images or raw dictionary definitions copied.
- Selected Chinese-Chinese sources retrieved 2026-12-09 (not all 16 targets): [哪里](https://zdic.net/hans/%E5%93%AA%E9%87%8C), [那里](https://zdic.net/hans/%E9%82%A3%E9%87%8C), [那边](https://zdic.net/hant/%E9%82%A3%E8%BE%B9), [外边](https://zdic.net/hans/%E5%A4%96%E8%BE%B9), [这里](https://zdic.net/hans/%E8%BF%99%E9%87%8C), [这边](https://dict.revised.moe.edu.tw/dictView.jsp?ID=115026&la=0&powerMode=0), [小时](https://zdic.net/hans/%E5%B0%8F%E6%97%B6), [分钟](https://dict.concised.moe.edu.tw/dictView.jsp?ID=5761&la=0&powerMode=0). Direct simplified 那边 and 外边 opens failed; alternate traditional-interface result and search text retrieved respectively. MOE is supplementary, not HSK scope authority. [GB/T 16159-2012](https://pinyin.info/rules/GBT16159-2012.html) §§5.5, 6.1.1.1, 6.1.4.1–2, 6.1.5.2/4/6, 6.5.2 checked; Pinyin remains candidate, not recorded speech.
- P09 and P10 exact planned 9/7 words, 0/7 recognition, 0/5 shared-writing exposures, 4/3 checkpoints; earlier static preflight assigned 14/25 lines, no undeclared future numeric token in tested assignment. No new glyph asset or stroke approval.

| No. | Target | PDF / CEDICT line | Bounded author decision |
|---:|---|---|---|
| 133 | 哪里 · nǎlǐ | 83 / 21872 | Hỏi địa điểm; không mở nghĩa phiếm chỉ/khiêm nhường. |
| 134 | 哪儿 · nǎr | 83 / 21863 | Hỏi địa điểm, 儿化; phân biệt 那儿. |
| 137 | 那边 · nàbiān | 83 / 109894 | Vùng xa tương đối; PDF biān, CEDICT bian, 汉典 hant biān. |
| 139 | 那里 · nàlǐ | 83 / 109890 | Chỗ kia; PDF nàlǐ vs CEDICT nàli; 汉典 xác nhận lǐ. |
| 140 | 那儿 · nàr | 83 / 109863 | Chỉ nơi, không dạy cách dùng lịch sử khác. |
| 213 | 外边 · wàibian | 85 / 27319 | Ngoài ranh giới, không đồng nghĩa xa; PDF/CEDICT bian nhẹ. |
| 280 | 这边 · zhèbiān | 86 / 107992 | Phía này; biān theo PDF/CEDICT, MOE 這邊. |
| 282 | 这里 · zhèlǐ | 87 / 107990 | Ở đây, gần tương đối; 汉典 đối chiếu. |
| 283 | 这儿 · zhèr | 87 / 107969 | Chỉ nơi gần, 儿化 không phải hai âm tiết. |
| 32 | 第 · dì | 80 / 83156 | Tiền tố thứ tự; không mở nghĩa cổ. |
| 33 | 点 · diǎn | 80 / 124758 | 点1, mốc đồng hồ; POS phụ cấp 3 giữ riêng. |
| 55 | 分 · fēn | 81 / 13462 | fēn phút; phạm vi cấp 1, không mở fèn hay POS phụ. |
| 56 | 分钟 · fēnzhōng | 81 / 13694 | Đơn vị phút, MOE đối chiếu; không tự suy hoàn thành. |
| 186 | 时间 · shíjiān | 84 / 53653 | 有时间 là khả năng thu xếp; không nêu số phút. |
| 236 | 小时 · xiǎoshí | 85 / 34670 | Giờ thời lượng 60 phút; 名 theo PDF, từ điển có phân loại khác; 个 không tuyệt đối. |
| 232 | 现在 · xiànzài | 85 / 73581 | Hiện tại, danh từ thời gian có thể làm trạng ngữ; không tự suy tiếp diễn. |

## 3. Line and semantic checks

All 39 exact lines read with Hanzi, Pinyin candidates, Vietnamese translation/context and speech notes, grouped below; not general pronunciation or independent adjudication.

| IDs | Bounded review |
|---|---|
| E01, E02 | Hỏi nơi, đối tượng đã xác định, không thêm 吗; 2 cách hỏi hợp lệ. |
| E03, E07, E08, D03, D04 | Xác định nơi hoặc giới thiệu số lượng đã nêu, không suy kiểm kê toàn bộ hay vai trò; 是/有 theo ngữ cảnh. |
| E04, E05, E06, E09, D01, D02, D18, E16 | Vị trí, mốc gần/xa và ranh giới; 现在 không mặc định thể tiếp diễn. |
| E10, D11, D21 | Cụm thứ tự, không phải câu; dấu nối 第 + số, không số lượng. |
| E11, E12, D05, D06, D07, D08, D14, D15, D16, D19, D20 | Mốc giờ/giờ hẹn; 8:00, 8:10, 2:30, 9:05, 7:00, 8:30, 9:05, 12:00, 11:59. Không đoán sáng/tối; hỏi không phải câu khẳng định. Dạng đầy đủ 零, không cấm tuyệt đối lược. |
| E13, E15, D09, D10, D17, D22, R01 | Thời lượng, không mốc. Context phiếu là kế hoạch; không suy môn hoặc hoàn thành. E15 context có đề xuất làm rõ; D10 giữ tách lớp yī/yí. |
| E14, D12, D13 | Có/không có thời gian thu xếp; không suy thời lượng hay lịch ngày khác. |

Actual finite V8 checks derive selected values from the Hanzi, not simply from answer fields: keys 16/16; clock 9/9; duration 6/6; ordinal 3/3; mixed 7/7; focus 3/3; transfer 10/10; readingCards 4/4; reading 14/14; grammarAnchor 7/7; layer 1/1; ordinalOrthography 3/3. Zero baseline failures on corrected run. Clock values are 12-hour face readings without AM/PM; duration normalized to minutes, ordinal as number. Four P09 private role combinations and six P10 roles matched model lines and question intentions. Four reading cards derived from bounded line patterns; RC03/06/09/12/13/14 intentionally absent facts (null), not false/zero. Read context is plan/scene; no implied completion or subject. Recognition answer keys independently reasoned from prompts within this same author session, not independent reviewer. Grammar anchor check does not prove all functions in a checkpoint.

First semantic checker attempt had an undefined ordinal identifier; corrected and reran on exact source. Earlier static preflight initially treated null fields as required facts, corrected per readingPolicy. No source content altered for either diagnostic.

21/21 selected in-memory mutations rejected; details in registry. Cases: wrong key, invented period, clock/duration swap, wrong half, ordinal mismatch, mixed kind/value, hidden role swap, wrong answer model/meeting/question, invented owner/completion/subject, wrong count/source/focus/grammar anchor, lost yī layer/hyphen, changed source sentence. Tests were bounded ad hoc code in author environment; standalone executable not added, not CI evidence or exhaustive semantics.

## 4. Decisions and unapplied proposals

| ID | Decision | Notes |
|---|---|---|
| I5-P09-01 | retain-source-variants | Giữ HSK nàbiān/nàlǐ; CEDICT nàbian/nàli, 汉典 (bản hant cho 那边) xác nhận nà biān, nà lǐ. 外边 wàibian theo PDF/CEDICT, header 汉典 wài biān. Không coi thanh nhẹ hoặc nhịp là sai; 儿化 nǎr/nàr/zhèr là một âm tiết theo nguồn, không tách ér. Giữ mốc gần/xa tương đối, ngoài ranh giới không đồng nghĩa xa. |
| I5-P09-02 | clarify-context | GC02 dịch 上 trong 桌子上 là trên/mặt bàn, không khẳng định đồ vật lơ lửng phía trên. Mẫu 已知物+在+处所, 处所+有+数量短语+名词, 处所+是+名词 phân theo ý định, không phải quy tắc cấm mọi cấu trúc khác. Không sửa khóa. |
| I5-P09-03 | retain-unknown-policy | Sáu đáp án null cố ý: không nêu sở hữu, vai trò người, sáng/tối, hoàn thành hoặc môn học. Không thêm field giả vào facts; không đổi null thành 0/false. Kiểm đọc theo nội dung và context cấp phiếu, không lộ lineContextVi. |
| I5-P10-01 | clarify-scope | Điểm 1 và 分 có nhãn 1（3）: ở HSK1 học lượng từ theo PDF, không mở danh từ/động từ cấp phụ. PDF386 gọi nhóm 时量词, nên dịch nhãn trung tính 'lượng từ chỉ thời gian' thay vì diễn giải mọi mục là khoảng thời lượng. 小时 và 现在 vẫn 名 theo PDF, không thay POS bằng phân loại từ điển khác. Giờ trên đồng hồ khác thời lượng. |
| I5-P10-02 | open-review | PDF386 cùng mục tiền tố 小— và 第—. GC05 chỉ trực tiếp hỏi 第. P03/P04 có 小朋友 và 很小 cùng usageVi tiền tố nhưng chưa có đối chứng độc lập cho 小— trong GC05. Ghi nhận exposure, không coi checkpoint đầy đủ. Ứng viên thêm câu hỏi nhận diện chức năng theo ngữ cảnh, phải kiểm từ vượt cấp/cụm công thức và phản biện trước khi áp dụng; không tạo checkpoint mới. |
| I5-P10-03 | propose-context-only | E15 contextVi dùng 'khoảng hai giờ' trong khi phép chiếu 120 phút là chính xác theo thẻ giả định. Đề xuất ghi 'thời lượng dự định là hai giờ (120 phút), không phải mốc hai giờ'; RC11 nêu rõ đơn vị phút. Giữ Hanzi/Pinyin/ID/khóa, không sửa dữ kiện hiện tại. |
| I5-P10-04 | retain-orthography-candidates | GB/T 5.5, 6.1.1.1, 6.1.4, 6.1.5.2/4/6, 6.5.2 ủng hộ nối/tách và dấu nối số thứ tự trong các mẫu chọn. D10 tách yī (chính tả)/yí (dạy âm); giữ shàng lớp gốc và lưu biến thể âm nhẹ theo nhịp. Không chứng nhận cách phát âm từng câu, không chấm audio, không coi mọi Pinyin token projection là chính tả duy nhất. |

GC05 open evidence gap is important: 第 checked, 小— not directly checked here. Earlier 小朋友 and 很小 are exposure/contrast, not proof of productive prefix use. Do not add new vocabulary, change R1 inventory or mark checkpoint mastered. No automatic changes to other open I5 items (P02 fields, contextual 这个/那个/哪个, 多/边/上/下 POS).

## 5. Gate

All proposals remain unapplied. Independent neutral-packet review, rights, actual audio, actual learner evidence, IME/device/native accessibility/owner gates pending. No CT17, import, score, approval, migration, merge, deploy or runtime changes. MASTER BLUEPRINT, Dev.20.97, 300/300 initial vocabulary, 246/246 recognition evidence, 95/100 shared-writing evidence, 66 R1 checks +8 candidates, 59P/0S/0G, Dev.20.19 desktop pin unchanged. Verify exact new CI before P11–P12.
