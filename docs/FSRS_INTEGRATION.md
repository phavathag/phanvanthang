# FSRS integration – Dev.5

- Official ts-fsrs 5.4.2 / FSRS-6, MIT, upstream commit bb71e35a2f5af5a5ac6cce9ef7c41ad24855721d. Node >=20. Source: https://github.com/open-spaced-repetition/ts-fsrs/tree/bb71e35a2f5af5a5ac6cce9ef7c41ad24855721d/packages/fsrs
- Vendored 19 runtime TypeScript files, package.json and LICENSE; UPSTREAM.json records original SHA-1 blob IDs. No runtime npm/CDN dependency.
- Node 22 + TypeScript 5.8.3: run `node scripts/test-fsrs.mjs` to check source hashes, compile and execute five adapter tests against upstream. This suite is not yet executed. Terminal DNS prevents direct source downloads. CI configured, execution unverified.
- Legacy cards retain due/stage; first genuine rated due review initializes the official scheduler. No invented historical ratings or memory state. Target retention 0.9 is a scheduling parameter, not measured mastery.
- Model strict typecheck and six tests passed locally; previous 34 regression tests and core sync/typecheck passed again. Adapter and UI integration are not yet verified. Existing HTML, storage and backup remain Dev.4. Review upstream Date.prototype side effects before browser integration.
- Next: real upstream suite, atomic persistence and backup migration, four-rating UI, offline and Safari QA. No merge/deploy until release approval.

## Dev.6 – Review state and CI repair
- Verified all 21 vendored upstream files byte-for-byte using Git SHA-1 blob hashes against UPSTREAM.json. Terminal DNS still blocks npm/raw GitHub. Run 46939141422 failed at checkout (remote commit ref not found); rerun accepted, still queued at inspection.
- Added pure V3 review transactions, legacy backup migration, full review history and actual due-card counts. No browser storage writes or UI changes yet. Correctly distinguish upstream log.due (previous review timestamp after first review) from previousDue and nextDue.
- TypeScript strict and 18/18 model/state tests passed locally (6 prior + 12 new), using a deliberately mocked scheduler for state tests, not FSRS math. Added actual-upstream V3 comparison test to CI; not run yet.
- CI now pins Ubuntu 24.04, checks out named ref and verifies exact expected SHA before tests, so it cannot report success on the wrong revision. This is an attempted checkout repair, not confirmed. Main remains unchanged; no release.

## 2026-12-03 – Dev.7: khắc phục CI và nghiệm thu checkout
- Run 46941376971 lỗi `fatal: mismatched algorithms: client sha1; server sha256` trước khi chạy test. Commit c9ce978 thay checkout@v4 bằng Git init đúng object format, fetch commit cụ thể hoặc ref rồi xác minh chính xác SHA, không lưu token. Hai khối workflow khớp script.
- Kiểm thử lại đúng script đã commit (hash kiểm tra nội dung de4392b6): Git 2.47.3, SHA-1/SHA-256, 7/7 đạt. Thêm tests/checkout-regression.py và kiểm tra script/workflow không lệch. TypeScript 5.8.3 strict, sync-core --check, 34/34 regression cũ và 18/18 model/state đều đạt cục bộ; tổng 59/59. Chưa chạy thư viện FSRS thật.
- Chưa có CI mới cho c9ce978 tại thời điểm kiểm tra; npm/raw GitHub/codeload không tải được vào terminal. Ưu tiên mở PR Core dựa trên PR #1 để kích hoạt nghiệm thu; không merge/deploy trước khi chủ dự án duyệt. UI và kho dữ liệu vẫn Dev.4. Mục tiêu kế tiếp: CI xanh, upstream suite, UI/storage V3, offline/Safari. Không phát sinh chi phí.

## Dev.8 – V3 atomic storage and CI follow-up
- At inspection, PR #2 is draft and open, PR #1 still open, main unchanged; no CI run for the two Dev.7 repair commits. Do not rerun old broken revisions. If no automatic run is created, owner can make a small manual commit directly to feature/core-learning-020 via GitHub UI (for example append a dated QA request to docs/PROJECT_STATE.md), then inspect Actions for that exact new SHA. No need to merge/deploy.
- Add src/review/storage.ts: isolated pvt-learning-v3 IndexedDB backend, single read/write transaction, validate full snapshot, compare-and-swap revision, explicit conflict/blocked/corrupt error, legacy loaded read-only only when no V3 exists. No writes to V1/V2. Restoration also checks revision. UI remains Dev.4; do not activate until upstream scheduler and browser QA pass.
- Local verified: dependency files core/model/state/catalog match repository hashes recorded previously. TypeScript strict and ESM emit pass, model/state/store tests 28/28 (18 previous plus 10 new), with in-memory atomic backend fixture; no claim of actual IndexedDB success. Added six isolated real IndexedDB browser checks to CI, Python syntax and ESM build pass; execution pending because Chromium local/synthetic HTTPS navigation blocked by administrator. Direct npm/codeload/CDN transfer still unavailable. Official FSRS compile/runtime not yet executed. No release.
