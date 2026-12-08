# HSK1 L1 — ứng viên sửa hình câu 4
2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

## Baseline và trạng thái
Baseline `8799aa38c1b28c2bfa207ce2a18da4797b5bf1301a565b1dde52e22137cda4f2`: [push #308](https://github.com/phavathag/phanvanthang/actions/runs/47419160912) và [PR #309](https://github.com/phavathag/phanvanthang/actions/runs/47419168281) exact SHA completed/success 4/4 jobs; fake-port Chromium/WebKit steps success cả hai browser jobs. Candidate L1 slot 4: 3 SVG riêng, scale cốc 0.88 đồng nhất (trước 0.88/0.49/0.88), cùng bàn hẹp hơn, giữ nội dung và source ID A/B/C. Source C vẫn là key; overlay CBA chưa áp dụng, display A ánh xạ C. Checker `tests/hsk1-l1-visual-revision-browser.py` blob `43c0fcd6f210ee147dcbc99083b81ee043250342ec0d2fbc8e45271c6f57f2df`; các lượt trước báo local Chromium 144 PASS 6 views/18 decodes, 4 negative controls, 320/768px/200% text, keyboard; ở lượt commit này không chạy lại local, WebKit/new exact CI pending. Thêm hai CI browser steps. QA-only, không dùng runtime, không AT/physical/audio/rights/owner acceptance; 40/40 draft slots+7 demos, 0 audio/0 listening accepted; ZIP BLOCKED (last 213532672/395322335 bytes, không đo lại), NOT IMPORTED / NOT APPROVED, migration BLOCKED. Dev.20.19 candidate/runtime, source pins, catalog/IDs/schema/learner data/Blueprint/deps/main/production/ledger giữ nguyên; 0đ. Tiếp theo xác minh exact CI (sửa nếu fail), review L2–L4 layout/recognition; không merge/deploy/import.

## Phạm vi thay đổi
Ba hình mới trong `docs/hsk1-listening-l1-revision-candidate/`:

| Source ID | Source blob SHA-256 | Candidate blob SHA-256 | Bytes |
|---|---|---|---:|
| A | 2b3bac8d29cdb2d0d14ce67b1db33683e0c1765175f43a7b7416f652c0d39c70 | a7c5958f6399267949dcfda40967c379512b72865d4c2c4d49284913234588c6 | 534 |
| B | 56d57f8dee2422c7d8082096a8fa1a9a728566e2ca5327829d67cc3e534a5783 | 9605a8196cdde309f24691d799c147ca1cef7ed0294baf36c8b3024d377e47fe | 536 |
| C | 744f445e5a9ca5ec74bb0a67696a07163d93e47590f4c94119416a1e04998419 | 50bfb2b677b9ad384cca5113ebfdba50137cf58eba091e6872dd7bec68b66f68 | 535 |

Cùng canvas 240×200, cùng cup path, scale 0.88, chung bàn x12–148; cốc A trên bàn, B bên phải ngoài chân bàn, C dưới bàn giữa hai chân. B/C cùng cao độ. Đây là quyết định biên tập nhằm loại cue scale; chưa đo nhận diện người học/độ khó. Không đổi source SVG, JSON, alt, keys, IDs hoặc manifest. Candidate chỉ dành QA; không được coi là license/rights approval.

## Checker
Pin raw bytes của draft, review manifest và 6 SVG; so exact delta, kích thước và geometry conservative, mapping ABC/CBA, 4 negative controls (scale, vị trí, script injection, sai overlay). In-memory offline browser, data URI exact candidate bytes, CSP, không HTTP(S), native radio, Space/ArrowRight, neutral names, 3 layouts × 2 orders, 18 decodes, equal rendered widths, distinct screenshots; không transcript, answer UI, audio, score hoặc learner storage. Neutral labels không thay thế AT equivalence. Local result là evidence các lượt trước; commit này không rerun. CI mới chưa được xác nhận.
