# HSK1 L3 — response-order cue revision
2026-12-05 · Editorial QA-only · NOT IMPORTED / NOT APPROVED.

Baseline `c802e0dc40ff4ae8757703e869920962773c457adb365be59942b7db4851c918`: #324/#325 length balance CLI và Chromium/WebKit steps PASS, tổng CI pending; #326/#327 exact SHA hai test jobs PASS, balanced L2 layout 3/4 browser steps PASS, tổng CI pending. [push #326](https://github.com/phavathag/phanvanthang/actions/runs/47447345722), [PR #327](https://github.com/phavathag/phanvanthang/actions/runs/47447354883). L3 slot11 response-order candidate trên contrast revision trước: giữ câu hỏi 你想买书吗？, đổi speaker2 thành 我想买手机，不想买书。; key D/ID, slot13 contrast, image bank/pins và source giữ nguyên. Last-mentioned picture-token diagnostic trên 5 scored items: source 5/5, contrast trước 5/5, mới 4/5 (slot11 B,D,B); hai contrast items 2/2→1/2. Không suy psychometric validity; 3 item chỉ nhắc 1 loại hình, recognition, audio, timing/independent review chưa đạt. Candidate `1f772fe0fae11a10ee13b3746179523a13c4070a4ca94bde252a19238aed3595`, checker `d2f2359e8bdc7c172a943d26a454394c31c048e2d7160e3990efbb6ef030c0b0`. JS core thực chạy 1 item/1 field/8 tokens/6 unique IDs, 10/10 negative controls PASS; trực tiếp 6 rows hsk3_all.json HSK1 Hanzi/normalized lexical Pinyin 1/1 MATCH. Full projection/CC-CEDICT/Node CLI mới chưa chạy. Thêm CLI vào CI, exact CI mới pending. QA-only candidate, không apply source/runtime. Dev.20.19, Blueprint, learner data, catalog/schema/deps/ledger/main/production giữ nguyên; 40/40 draft slots+7 demos, 0 audio/0 listening accepted; ZIP BLOCKED (last 213532672/395322335 bytes chưa đo lại), migration BLOCKED, NOT IMPORTED / NOT APPROVED, rights/AT/device/owner/PR1 native pending; 0đ, không merge/deploy/import. Next exact CI, fix nếu đỏ; L3 remaining cue/recognition và L2 Pinyin/slot7.

| Slot | Key | Source picture mentions | Contrast revision | Response-order candidate |
|---|---|---|---|---|
| 11 | D | D | B,D | B,D,B |
| 12 | A | A,A | A,A | A,A |
| 13 | B | B | D,B | D,B |
| 14 | F | F,F | F,F | F,F |
| 15 | C | C,C | C,C | C,C |

Diagnostic maps exact reference IDs 狗/书/下雨/手机/米饭/飞机 to picture IDs A–F. It is not speech recognition or learner performance. Slot 11 explicitly rejects book after confirming phone, keeping the previous question and slot13 contrast unchanged. Added repetition increases script length, so timing and naturalness need review. Image bank and all source data untouched. No approval gates opened.
