# Dev.20.20 — Cross-commit PWA byte parity

2026-12-05 · NOT APPROVED · Dev.20.19 stays the pinned desktop candidate.

Exact repair `6cf9543e1a3e8df5bc3b81dc9737f6502bca40f4634fec5f57353cd014944a95`: [#372](https://github.com/phavathag/phanvanthang/actions/runs/47514429985)/[#373](https://github.com/phavathag/phanvanthang/actions/runs/47514433602) completed/success 4/4 jobs (test 145656682208/145656693983, browser 145656682088/145656693668). Exact HEAD `4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc`: [#374](https://github.com/phavathag/phanvanthang/actions/runs/47514901377)/[#375](https://github.com/phavathag/phanvanthang/actions/runs/47514904407) completed/success 4/4 jobs (test 145658150456/145658159013, browser 145658150653/145658159276). Both test jobs passed archive guard self-test; browser logs confirm exact SHA, Chromium/WebKit free known retry seed and canonical grade + study keyboard choice/backup parity, reproducible PWA and seal/upload readback. #370/#371 failure history retained; repair regression verified on CI.

## Verified inputs

Keep the [original #368/#369 pair](DEV2020_PWA_PAIR.md) intact and separately named. Both QA-only later workflows #374/#375 sealed the same resources with their own source commit/manifest revision; do not confuse the two revisions or mix ZIPs across pairs.

| Field | QA push #374 | QA PR #375 |
|---|---|---|
| Source SHA | `4ae1f416093f4865a96926637ab16349f438022622a08ecf488d070dbcb70adc` | same |
| Manifest revision | `cf4af09f1644ca7edbd49fe8665444f8dc910acf5fd1a0a1b20965ae75eae725` | same |
| Artifact | [15930756001](https://github.com/phavathag/phanvanthang/actions/runs/47514901377/artifacts/15930756001) | [15929614289](https://github.com/phavathag/phanvanthang/actions/runs/47514904407/artifacts/15929614289) |
| Raw ZIP bytes | 333344 | 333344 |
| SHA-256 | `c55bd2516831851a5173415eebd60136671d60a0fef7d8b452766e3c0b28e0fb` | `0c0640a1182bf17f74b901d6134c63a01bdf34e1cb797c5000b85aebdea2db9f` |
| Expires UTC | 2026-12-19 11:36:56 | 2026-12-19 11:37:04 |
| API expired at check | false | false |

Exact API metadata and browser logs checked; no direct byte claim for #372/#373 artifacts. All four actual archives (#368/#369, #374/#375) read in Python kernel and independently verified by raw digest, bounded safe member paths and CRC, canonical sealed metadata, source and revision. Within each pair 72/72 non-directory entries including manifest identical. Across pairs 71/71 resource bytes identical, 1011722 bytes, manifest only differs in commit and revision. This is stronger than comparing output sizes and metadata alone; scope is these four specific archives, not all possible builds. #374/#375 tested the retry harness repair and archive guard; the byte comparison demonstrates identical deployed resources without changing pins.

## Reusable local check

New `scripts/check-dev2020-pwa-parity.py` exact blob `83bf4850f85c6ecb5046a0c052b90f1ed6a536a502e0a67274cee7e0e13244c3`. Uses existing repository `pwa-release.py` pinned Git blob `03ccd10729e32f5d0e69ebeb4e78fd0e7629d93363327285ef660c838ac86ef5` (10646 bytes), hashes verifier before executing those exact bytes; reads bounded verified ZIP bytes, canonical manifest per commit and resource map comparison. Four distinct local files, no extract/reseal/network or automatic approval. Python 3.9+ stdlib. From repository root after downloading original archives:

```powershell
py -3 -S scripts/check-dev2020-pwa-parity.py dev2020-push.zip dev2020-pr.zip dev2020-374-push.zip dev2020-375-pr.zip
if ($LASTEXITCODE -ne 0) { throw "Stop: parity verification failed" }
```

macOS/Linux: use python3. Only exit 0 RESOURCE_BYTES_MATCH is positive. Exact code executed in Python -S in this milestone; output 4 archives, 71 resources, 1011722 bytes, physicalQA NOT RUN, approval NOT APPROVED. Actual repository verifier CLI also executed separately on each pair with correct pins (exit0 twice; stderr empty). Six actual bad invocations each exit1: swapped original ZIPs, repeated file, truncated ZIP, missing ZIP, cross-commit pair order, modified verifier. No new runtime or CI step. New docs/tooling commit CI pending.

## Offline parity kit

Created `dev2020-pwa-parity-kit.zip` in ChatGPT environment (not committed), 1306557 bytes, SHA-256 `655c229dd1982984e8dfac217e40ed78bac6b42db0510c0e6ac193ea25b29a23`. All 8 entries byte-exact on readback, CRC PASS: four original artifact ZIPs, exact verifier, comparator, README.txt, SHA256SUMS.txt. Extract the outer kit only into a separate folder, keep inner archives intact. Run the same command without the scripts/ prefix. This is a portable verification kit, not the full Dev.20.19 desktop QA kit, no launcher/fixtures/device report, and not an acceptance candidate switch. No Windows or physical test invocation in this environment; owner must rerun actual checks on desktop and decide whether to promote a new candidate. Do not commit local ZIPs, private source, learner data or reports with identifying details.

## Source and release boundaries

Fresh Project HSK3.0.zip attempt in Python kernel: read 238403584 bytes (gap 156918751), SHA-256 a2bcfe923e80a91ffe298a74cdc3a2944686abaed31a249635f789f664daab0d; size/hash mismatch, no ZIP open or member analysis. Container ClientError. Complete snapshot observation and pin retained, no current source acceptance. Source guard is green on #374/#375 but private archive is not in CI. HSK1 fullSample/rights and all ten gates still pending, 40/40 draft slots+7 demos, 0 accepted listening/audio, migration BLOCKED. Foundation 05/06 independent review and L3 A/B/C pending. No source/catalog/runtime/schema/dependencies/Blueprint/learner data changes; no merge/deploy/import; 0đ.

## Follow-up — CI #376/#377

Exact SHA `21f6a1b23420783865030b73fd9083a2418ec793938294844f6cd1c13c7ce372`: [push #376](https://github.com/phavathag/phanvanthang/actions/runs/47516042370)/[PR #377](https://github.com/phavathag/phanvanthang/actions/runs/47516048315) completed/success, 4/4 jobs (test 145661706112/145661721043; browser 145661705929/145661721360). Both browser jobs passed accessibility/learning and PWA seal/readback; both test jobs passed archive self-test. No new archive byte verification or device acceptance this milestone.
No new artifact download or cross-commit byte parity claim for #376/#377. Existing exact four-archive evidence and pinned candidate unchanged.

## Follow-up — separate Dev.20.20 desktop report

Exact parent `ac487b9bc23257ad711e4fbf00af7698070a65a63f9bce03d954996351829a20`: [push #378](https://github.com/phavathag/phanvanthang/actions/runs/47517262058) and [PR #379](https://github.com/phavathag/phanvanthang/actions/runs/47517266464) completed/success 4/4 jobs (test 145665506044/145665520082, browser 145665506254/145665519892). Both archive guard self-tests, accessibility/learning and PWA seal/readback steps PASS. No new artifact byte claim for #378/#379.
[DEV2020_DEVICE_REPORT](DEV2020_DEVICE_REPORT.md) supplies a separately pinned report wrapper, actual pair validation and report-only kit. No candidate switch or new physical evidence.
