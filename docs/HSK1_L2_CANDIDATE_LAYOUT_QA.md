# HSK1 L2 — browser QA cho phương án nhiễu ứng viên
2026-12-05 · QA-only · NOT IMPORTED / NOT APPROVED.

Baseline 8d58aa5a3e68ce8e3a230f59570a520d873853568cdfbb86e3ad0caf150fc2bd. Push #316 / PR #317: hai test jobs success, L2 distractor CLI success; bốn L2–L4 source layout browser steps success, tổng CI chưa hoàn tất khi kiểm.

Kế thừa [L2–L4 QA](HSK1_L2_L4_LAYOUT_QA.md) và [L2 revision](HSK1_L2_DISTRACTOR_REVISION.md). Mở rộng harness tests/hsk1-l2-l4-layout-browser.py từ blob cf801c1d6e1a5ad40ab489d52d08bc46e9b3466228e91fff5a3c1891d4658b7d sang 30aee222e5f3b9ee5eceda7ef51830c3c27ccebaad79ef200a7706154d272c53.

- Pin exact candidate JSON ddd52587f7abe0e43ff375b8ea1c8bd1eacc99f89af891c28fa1404326c6c957. Chỉ project A/C mới ở slot 6 và 10, giữ B source object; không apply source, không thay prompt/key/ID/overlay.
- Thêm hai layout variants, tám negative controls (bốn loại mỗi item: sai ID, sửa B, answerId leakage, duplicate đáp án). Tổng 18 item IDs, 22 variants, 66 views, 252 choice checks, 108 image decodes, 12 controls mỗi engine; đây là số assertion dự kiến, CHƯA chạy bản mở rộng.
- Kế thừa 320/768px, 200% font size, text exact, language tags, keyboard, overflow, 44px targets, offline/no HTTP(S)/pageerror. Không khẳng định screen-reader, font glyph, độ khó hay physical device acceptance.
- Tận dụng CI Chromium/WebKit steps hiện có, không đổi workflow/deps. Local/new CI chưa chạy tại lúc ghi checkpoint. Không player/audio/score/storage, không đổi runtime/catalog/schema/learner data/Blueprint/production.
- 40/40 draft slots+7 demos; 0 audio, 0 listening accepted; ZIP BLOCKED, migration BLOCKED; không mở gates. Tiếp theo xác minh exact CI, fix nếu đỏ, review L2 slots 7–9 và L3 cue cuối. Không merge/deploy/import. 0đ.
