# Dev.20 — Release Candidate preparation (2026-12-03)

Đây là checklist chuẩn bị, không phải chứng nhận release. Candidate thật phải được ghi theo exact SHA, không dùng nhãn Dev hoặc CI của commit khác. Không publish, không merge, không mở DB người học cũ.

## Baseline và gate
- Dev.19.4.1: 4ffc6e708bfbc594a22dd06a9f439f947491cb2f7922830622aa378863b9e417, push 47035031390, PR 47035038242, đều completed/success. Push test/browser jobs 144008974110/144008974489. PWA baseline 71 files, 998536 bytes (inventory uncompressed, không phải thời gian tải); 45 glyphs, 83140 bytes glyph data. Không coi baseline là kết quả build Dev.20.
- PR #1 head 52e558789c63beed4f201d5885b46ac0d85c2dcc45c64c876ba550f331966fb0: chưa tìm thấy push/PR runs cho đúng SHA, chưa được nghiệm thu. PR #2 stacked. Không dựa vào CI của PR #2 để phê duyệt PR #1.
- Dev.20.0 UI patch: chưa có kết quả CI tại lúc tạo commit. Chạy lại mọi regression, kiểm release seal và artifact đúng SHA. Đo size theo cùng inventory, so baseline và giải trình tăng bất thường. Đề xuất ngưỡng điều tra tổng PWA 1.25 MiB (không phải giới hạn chính thức hay gate đã cài); không đánh đồng với tốc độ trên mạng thật.
- CI log Dev.19.4.1 cảnh báo Node20 runtime cho 3 actions. Migrate actions riêng, pin theo phiên bản hỗ trợ, đọc upstream compatibility và chạy đủ regression. Không trộn với thay đổi UI.

## Gate trước release
| Gate | Evidence required | State |
|---|---|---|
| Exact PR #1 head CI | push/PR run metadata + logs | Blocked/not verified |
| Exact candidate CI | both completed success + exact checkout logs | Pending |
| Reproducible artifacts | matching manifest/file digests, independent ZIP check | Pending |
| Accessibility | two engine regression + physical keyboard, native zoom, screen reader (VoiceOver/TalkBack/NVDA or equivalent) | Pending |
| Performance | compare artifact bytes, cold/warm load on physical low/midrange device, offline startup | Pending |
| Physical device | iPhone Safari, Android Chrome, desktop; see RELEASE_QA | Pending |
| Content | independent AI review per CONTENT_RULES, official syllabus for HSK claim, no unlicensed source redistribution | Pending |
| Migration/activation | reviewed plan and test with synthetic data, fail closed | Pending |
| Owner approval | explicit merge/release order and recovery plan | Pending |

## Manual test protocol (synthetic data only)
1. Record exact SHA, manifest revision, OS/browser/version, viewport/device, available storage, mode and date. Use local HTTPS test host/separate origin approved by owner; current checkpoint is localhost-only, do not disable that restriction to run device tests. For non-localhost use read-only/memory routes, record storage tests blocked until an isolated approved activation build exists.
2. Keyboard: first Tab reveals skip button, Enter focuses main without hash change, next focus advances in content. Test five routes, deep links, back/forward, visible focus including selected study tab, quiz/radio, file import and buttons. On actual browser zoom/text size, check reflow, clipping and reachable controls. Screen reader: route/title, landmarks, H1, Chinese/Pinyin language changes, radio labels, live status, alerts and no focus trap; do not claim WCAG conformance from automated subset.
3. Test study/FSRS, all four ratings, free practice, enrollment/quiz, explicit save and opt-in autosave only where allowed, CAS conflicts, stale reload, corrupt backup rejection, old store unchanged. Export synthetic V3 JSON and validate import in memory. Test Hanzi drawing/touch, offline reload with origin inaccessible, update waiting and old tabs. Record failures with reproduction; never upload actual backups.
4. Performance: compare manifest and asset counts/bytes to baseline, measure cold load and offline reload at least three repetitions with device/network conditions recorded; distinguish cache vs network; no invented timing or universal threshold.

## Migration/activation and rollback proposal (not implemented)
- Before any owner-approved activation, export existing learner JSON locally and keep an untouched copy per source version. Verify parse/validation in memory against the candidate catalog, not by rewriting old storage. Record which schema/IDs the source supports; old catalog can reject new IDs. Never publish backups.
- Design separate, opt-in migration using validated read-only input, a distinct versioned destination, transactional write/CAS, post-write readback + history parity and explicit success only after verification. Keep old DB and backup untouched. Reject unknown ID/schema, invalid data, conflicts, or quota failures; retain RAM and let user export. No auto migration, overwrite or clear; current isolated preview only, no activation changes in Dev.20.0.
- Owner reviews merge order (PR #1 before PR #2, revalidate actual integrated SHA) and release/rollback method before any action. Verify production-specific scope, caching, upgrade from prior version and data isolation on staging first. If failure, stop release, retain old build and backups, offer prior compatible UI/read-only access; never promise new-schema backup will load into old version. No forced reload or service worker activation with unsaved data.
- No real device result, approval, deployment, or certification is recorded here.
