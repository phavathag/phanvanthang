# HSK1 L2 — length balance candidate
2026-12-05 · Editorial QA-only · NOT IMPORTED / NOT APPROVED.

Baseline `999d898d5224fdf2aa1dcaee9cb66498575042db36f4ee5b7f760594fa45f31b`: [push #322](https://github.com/phavathag/phanvanthang/actions/runs/47446334266)/[PR #323](https://github.com/phavathag/phanvanthang/actions/runs/47446340684) exact SHA hai test jobs PASS, full L2 Chromium/WebKit steps PASS cả hai runs; tổng CI chưa hoàn tất. L2 length cue audit source 1/5 unique shortest key → distractor candidate 5/5 → length balance candidate 0/5 unique shortest và unique longest; spread ≤2 Hanzi, 5 correct-response wording changes, giữ key/ID và distractors. Candidate JSON `815abe3412979188f5a54f02cdb2962039d9eac7b0f7c4b05bbb5ab58f8bb270`, checker `822380852cfe5be191ec973df1789fb8e4d0d6fe9e69f0c049c72d76187c97e7`. Lượt trước JS core thực chạy 10/10 negative controls sau sửa một control, 5/5 lexical MATCH với 22 project HSK1 rows; lượt này khôi phục exact blobs, không rerun full projection/CC-CEDICT/Node CLI. Audit chỉ độ dài Hán tự: đáp án mới vẫn nằm giữa hoặc đồng hạng dài nhất, chưa loại hết cue; lưu ý slot 7 他 so với 这个人 (nghe đồng âm tā, giới tính không xác định), cần review ngữ nghĩa độc lập, feedback và độ dài Pinyin/âm tiết. Thêm CLI CI step, exact CI mới pending; không apply source/runtime/candidates. Dev.20.19, Blueprint, learner data, source pins, catalog/schema/deps/ledger/main/production giữ nguyên; 40/40 draft slots+7 demos, 0 audio/0 listening accepted, NOT IMPORTED / NOT APPROVED; ZIP BLOCKED (last 213532672/395322335 bytes, chưa đo lại), migration BLOCKED; rights/AT/device/real audio/timing/owner/PR1 native pending; 0đ. Next exact CI, fix nếu đỏ, browser QA length candidate, cue audit và L3 recognition. Không merge/deploy/import.

| Slot | Source lengths A/B/C | Distractor candidate | Length-balanced candidate |
|---|---|---|---|
| 6 | 3/3/3 | 5/3/6 | 5/6/6 |
| 7 | 3/3/5 | 3/6/4 | 5/6/4 |
| 8 | 3/3/2 | 5/6/2 | 5/6/6 |
| 9 | 4/4/2 | 4/6/5 | 6/6/5 |
| 10 | 4/5/2 | 6/5/7 | 6/7/7 |

Count Han characters only (punctuation excluded), not audio duration, Pinyin visual width or difficulty. Correct option is still never strictly shortest and may be tied longest; do not infer cue-free items. Wording changes apply only in a separate editorial candidate. The original source option object and both distractor candidates are unchanged. Review meaning, feedback, pronoun referent, layout and actual speech before any integration. No gates opened.
