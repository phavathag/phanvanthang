# HSK1 L2 — referent and Pinyin letter audit
2026-12-05 · Editorial QA-only · NOT IMPORTED / NOT APPROVED.

Baseline `cc605bd3674db688e83e8212b467067eda540950d3e1da3d9a00f51b96480881`: [push #328](https://github.com/phavathag/phanvanthang/actions/runs/47447910373)/[PR #329](https://github.com/phavathag/phanvanthang/actions/runs/47447918993) exact SHA completed/success 4/4 jobs, L3 cue CLI và Chromium/WebKit steps PASS cả hai runs. L2 slot7 referent audit: A 不认识这个人。, C 这个人有书。, B giữ nguyên, key A/ID/prompt và mọi source/prior candidate pins giữ nguyên; tránh giả định giới tính. Candidate `328f7f13e1124b40a00dbb055bf4dd355d3a240a488d6478f4952e3eef27a67f`, checker `ccfc855ff738cf769b3e6b98f7a20e1f8113c5f73d3a92d7a98a95c447d7eb76`. Lượt trước thực chạy JS core 11/11 negative controls, 2/2 Hanzi/Pinyin lexical MATCH từ 6 project HSK1 rows, 8 tokens; lượt này khôi phục exact blobs, không rerun full projection/CC-CEDICT/Node CLI. Audit 5 câu L2: source→distractor→balanced→referent, unique shortest Hanzi 1→5→0→0, unique longest Hanzi 1→0→0→0; unique shortest Pinyin letters 1→4→0→0, unique longest Pinyin letters 2→0→2→2 (slots8,9). Slot7 revised A/B/C Hanzi 6/6/5, Pinyin letters 16/18/14. Count Latin letters NFD, không phải width/âm tiết/duration/psychometric performance. Thêm CLI vào CI, exact CI mới pending; QA-only, không apply source/runtime. Dev.20.19, Blueprint, learner data, source/catalog/schema/deps/ledger/main/production giữ nguyên. 40/40 draft slots+7 demos, 0 audio/0 listening accepted, ZIP/migration BLOCKED (last ZIP 213532672/395322335 bytes chưa đo lại), NOT IMPORTED / NOT APPROVED, rights/timing/AT/device/owner/PR1 native pending; 0đ. Next exact CI, fix nếu đỏ; cân bằng Pinyin slots8/9, browser QA referent và L3 recognition/remaining cues. Không merge/deploy/import.

| Slot | Key | Revised Hanzi A/B/C | Revised Pinyin letters A/B/C |
|---|---|---|---|
| 6 | B | 5/6/6 | 13/16/17 |
| 7 | A | 6/6/5 | 16/18/14 |
| 8 | C | 5/6/6 | 16/18/21 |
| 9 | A | 6/6/5 | 20/15/14 |
| 10 | B | 6/7/7 | 16/17/20 |

Slot7 repeats 这个人 to avoid inferring gender; the answer is still a direct negative response and B/C concern location/possession, not acquaintance. Letter counts ignore punctuation, spaces and tone marks. Slot8/9 remain unique longest in Pinyin; no inference about displayed width, acoustics, comprehension or item difficulty. Source and earlier overlays are immutable; this candidate remains editorial-only. No approval gates opened.
