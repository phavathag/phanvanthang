# Dev.20.20 — CI artifact pair, external byte check and retry QA fix

2026-12-05 · NOT APPROVED · Separate Dev.20.20 candidate; Dev.20.19 remains the pinned desktop candidate.

Exact runtime `a0a3f4efc1f9abcaa1521c601a7b5419b2c5b691049a6948ca54da540e06c865`: [push #368](https://github.com/phavathag/phanvanthang/actions/runs/47513434208)/[PR #369](https://github.com/phavathag/phanvanthang/actions/runs/47513439958), all 4/4 jobs completed/success (test 145653629283/145653646200, browser 145653629148/145653646299). Both browser logs checked: Chromium/WebKit free/study assessment focus, stable order, correct scoring and backup parity, 2/4-lesson V3 synthetic history continued through six units, reproducible architecture/PWA builds, waiting update and offline new build, V3/FSRS unchanged, seal/readback PASS. Revision `6f8e0f40dfd55dd8885b46ff6c1d8a647aadb5548990c469b9cb6736c855dfbf`, 71 files/1011722 bytes. Exact retry-test HEAD `d557df977cad60e80f2850c7256e9a76df22e48d12464e626880f3db9fa1676b`: [#370](https://github.com/phavathag/phanvanthang/actions/runs/47513771233)/[#371](https://github.com/phavathag/phanvanthang/actions/runs/47513774334) completed/failure; test 145654664605/145654673630 success, browser 145654664406/145654673900 fail in accessibility-browser.py after Chromium free retry PASS, timeout at study word feedback (line 289); learning/browser remainder/PWA seal skipped. No #370/#371 artifact claim.

## Exact artifact metadata and independent byte evidence

| Field | Push | PR |
|---|---|---|
| Artifact | [15930296191](https://github.com/phavathag/phanvanthang/actions/runs/47513434208/artifacts/15930296191) | [15930582071](https://github.com/phavathag/phanvanthang/actions/runs/47513439958/artifacts/15930582071) |
| ZIP bytes | 333345 | 333345 |
| SHA-256 (raw ZIP) | `cf3719070799eb12c84ac3422f4e79c22e88b146c8c04bbf4d3db8fc5e04a6c4` | `aef72fba21e8210fcfc46f41ee584c43b51165714982060b3a1e81b158baa11b` |
| Expires UTC | 2026-12-19 11:20:10 | 2026-12-19 11:20:29 |
| API expired at check | false | false |

Both exact API head_sha values match the runtime commit. Both CI logs show revision `6f8e0f40dfd55dd8885b46ff6c1d8a647aadb5548990c469b9cb6736c855dfbf`, 71 files/1011722 bytes. Compared with Dev.20.19, compressed size +488 bytes, resource inventory bytes +1200. No inference that revision equality alone proves identical ZIP payload.

Downloaded both real archives via GitHub connector. Python kernel read actual bytes (container access failed ClientError). Independent Python stdlib verification, no extraction: SHA-256 and size before parsing; reject duplicate/unsafe path or member type and enforce size bounds; read entries/CRC, parse unique-key canonical manifest, recompute revision and compare exact commit, 71 entry length/SHA-256 checks per archive, verify required Hanzi and PWA resources, compare all 72 non-directory entries including manifest byte-for-byte. PASS both ZIPs, 72/72 exact bytes; 69 dist-pwa files + 2 lockfiles, 1011722 resource bytes; JS bundle contains dev.20.20 marker. Actual negative controls 4/4 rejected wrong digest, commit, revision, push as PR. Different outer ZIP digests are expected here; content/manifest identical. This was an independently written check, not execution of repo verifier or browser app; no desktop/physical/audio/timing acceptance.

## QA defect and fix

Both #370/#371 failed after free retry test had passed on Chromium, in the subsequent StudyLesson navigation; test helper saved a return value from a bare function expression rather than the function. Local Playwright system Chromium on about:blank reproduced bare evaluate_handle('Math.random') -> number, wrapper () => ({random:Math.random}) -> function, exact callable restore -> true. Bundled Chromium/WebKit binaries absent; system Chromium probe only, not full app. Fix object-wrapped handle and add precondition and exact identity/type check after restoration, dispose in nested finally; no weakened assessment assertions, no runtime/source/catalog change. New exact CI must verify both full suites. Do not mark WebKit, physical or retry-test fix PASS until executed.

## Source projection

Compared exact recursive non-truncated Git trees using the existing Dev.20.19 parity scope (tracked non-tree paths outside docs/tests/scripts/.github and root README/CHANGELOG, plus six build helper scripts). Dev.20.19 95 entries; Dev.20.20 96. Added architecture-preview/src/assessment-order.ts; changed architecture-preview/pwa/build.mjs and src/assessment-questions.tsx, content-feedback.ts, main.tsx, study.tsx; none removed, 90 unchanged. Runtime commit to retry-test HEAD: 96/96 path/mode/type/blob match. Expected DRIFT against Dev.20.19, not a build failure; no working tree/untracked output/environment parity claim. Historical candidate and manifest remain pinned.

## Owner desktop (not yet performed)

Keep both original ZIP files intact (rename to dev2020-push.zip and dev2020-pr.zip). Obtain exact runtime source [ZIP](https://github.com/phavathag/phanvanthang/archive/a0a3f4efc1f9abcaa1521c601a7b5419b2c5b691049a6948ca54da540e06c865.zip), extract source only into a new directory. Place the original artifact ZIPs beside scripts, run PowerShell from source root:

```powershell
py -3 scripts/pwa-release.py verify-pair dev2020-push.zip --compare dev2020-pr.zip --commit a0a3f4efc1f9abcaa1521c601a7b5419b2c5b691049a6948ca54da540e06c865 --revision 6f8e0f40dfd55dd8885b46ff6c1d8a647aadb5548990c469b9cb6736c855dfbf --archive-sha256 cf3719070799eb12c84ac3422f4e79c22e88b146c8c04bbf4d3db8fc5e04a6c4 --compare-sha256 aef72fba21e8210fcfc46f41ee584c43b51165714982060b3a1e81b158baa11b
if ($LASTEXITCODE -ne 0) { throw "Stop: verify-pair failed" }
```

Use python3 on macOS/Linux, stop on any nonzero exit. Do not substitute Dev.20.19 or newer docs HEAD digest/revision; do not reseal, mix artifacts, extract unverified archive, or expose LAN. Do not use Dev.20.19-specific report/kit pins for Dev.20.20. Owner decision and separate exact report/physical acceptance required. Historical candidate remains unchanged. Pending: new retry QA CI, desktop verify-pair invocation, native/physical D01-D10, audio/timing, independent Foundation 05/06 and HSK1 review, PR1 native and owner approval. HSK1 40/40 draft slots+7 demos; 10 pending gates, ZIP/migration BLOCKED, NOT IMPORTED / NOT APPROVED. No merge/deploy/import; no learner data; 0đ.

## Follow-up — retry QA repair CI

Exact SHA `6cf9543e1a3e8df5bc3b81dc9737f6502bca40f4634fec5f57353cd014944a95`: [push #372](https://github.com/phavathag/phanvanthang/actions/runs/47514429985)/[PR #373](https://github.com/phavathag/phanvanthang/actions/runs/47514433602), test jobs 145656682208/145656693983 completed/success; both browser jobs 145656682088/145656693668 accessibility-browser and learning-browser steps completed/success (scripts run both Chromium/WebKit), remaining browser/PWA stages still in progress at last check. No overall PASS or fresh artifact claim. #370/#371 failure history retained.
The prior #368/#369 artifact pair and Dev.20.19 pinned candidate remain unchanged. No desktop/physical approval.

## Follow-up — repair verified and cross-commit byte parity

Exact repair `6cf9543e1a3e8df5bc3b81dc9737f6502bca40f4634fec5f57353cd014944a95`: [#372](https://github.com/phavathag/phanvanthang/actions/runs/47514429985)/[#373](https://github.com/phavathag/phanvanthang/actions/runs/47514433602) completed/success 4/4 jobs (test 145656682208/145656693983, browser 145656682088/145656693668). Exact HEAD `4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc`: [#374](https://github.com/phavathag/phanvanthang/actions/runs/47514901377)/[#375](https://github.com/phavathag/phanvanthang/actions/runs/47514904407) completed/success 4/4 jobs (test 145658150456/145658159013, browser 145658150653/145658159276). Both test jobs passed archive guard self-test; browser logs confirm exact SHA, Chromium/WebKit free known retry seed and canonical grade + study keyboard choice/backup parity, reproducible PWA and seal/upload readback. #370/#371 failure history retained; repair regression verified on CI.
See [Dev.20.20 parity](DEV2020_PWA_PARITY.md): exact repository verify-pair CLI executed successfully on both pairs; all 71 resources identical, manifest only differs in source/revision. Original pin unchanged; new portable verification kit, no physical approval.
