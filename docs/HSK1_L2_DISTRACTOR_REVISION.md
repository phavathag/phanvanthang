# HSK1 L2 — ứng viên cải tiến phương án nhiễu
2026-12-05 · Editorial QA-only · NOT IMPORTED / NOT APPROVED.

Baseline 64db183c388abddc9427c7dd438becaec99d6a56cf789fab979dbf5fe56e751c: push #314 / PR #315 completed/success 4/4 jobs; L3 revision CLI PASS. Candidate JSON ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957; checker c3aa5c5be5fc1cec5a14a35c69a9dc7d8e6cbd5f645286b3d3d43d43b1f0ae2e.

| Slot | A mới | C mới | Lý do |
|---|---|---|---|
| 6 | 医院在这儿。 | 我九点去医院。 | Vị trí/giờ đi, không trực tiếp trả lời cách đi; B 坐车去。 giữ nguyên. |
| 10 | 衣服在椅子上。 | 我想买那件衣服。 | Vị trí/ý định mua, không xác định sở hữu; B 是我姐姐的。 giữ nguyên. |

Các câu nhiễu có thể đúng ngoài ngữ cảnh; cùng chủ đề nhưng vẫn khác loại thông tin. Không thêm hai phương án trả lời trực tiếp cùng hợp lý. Không đổi source prompt/key/ID/option B/pins. Chưa đo difficulty hoặc independent review. Slots 7–9 giữ nguyên.

Evidence lượt trước: JS core 2 items/4 fields/18 tokens/14 IDs, 9/9 negative controls PASS; 14 rows Project hsk3_all.json, Hanzi/Pinyin lexical 4/4 MATCH. Lượt này khôi phục blobs, không rerun full projection/CC-CEDICT/Node CLI. Checker mặc định kiểm raw pins, shape, mapping, negative controls; --reference tùy chọn kiểm lexical projection. Thêm CLI CI, exact CI mới pending. Lựa chọn dài hơn cần browser QA riêng. Không mở gates, không apply source/runtime. 40/40 draft slots+7 demos, 0 audio/0 listening accepted, ZIP BLOCKED, migration BLOCKED. Blueprint, Dev.20.19, learner data, production, deps giữ nguyên; 0đ; không merge/deploy/import.
