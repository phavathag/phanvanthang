# HSK 3.0 sample archive — byte snapshot access evidence

2026-12-05 · ACCESS INTERMITTENT / REVIEW BLOCKED · NOT IMPORTED / NOT APPROVED.

Exact SHA `6cf9543e1a3e8df5bc3b81dc9737f6502bca40f4634fec5f57353cd014944a95`: [push #372](https://github.com/phavathag/phanvanthang/actions/runs/47514429985)/[PR #373](https://github.com/phavathag/phanvanthang/actions/runs/47514433602), test jobs 145656682208/145656693983 completed/success; both browser jobs 145656682088/145656693668 accessibility-browser and learning-browser steps completed/success (scripts run both Chromium/WebKit), remaining browser/PWA stages still in progress at last check. No overall PASS or fresh artifact claim. #370/#371 failure history retained.

## Actual observations of the Project attachment HSK3.0.zip

| Observation | Bytes read | SHA-256 | Result |
|---|---:|---|---|
| Historical partial (Dec 4) | 213532672 | not asserted | BLOCKED |
| Dec 5, first complete read | 395322335 | `eac959efb3ac4d16f15585e7a955a414252e5a8ed89392b5fe7607fb3d8a946a` | ZIP opened; 33 entries, all CRC passed |
| Dec 5, subsequent re-read | 263077888 | `648b4b0abf6f617c51de7c8d2b3f9702ee454a47e07d7c1e71fc7479549a0c1d` | BadZipFile; gap 132244447 bytes |

First complete read used actual bytes in Python kernel, counted 33 members (3 directories / 30 files: 18 PDF and 12 MP3), summed 400624547 unpacked bytes and 395314065 compressed-member bytes; zero encrypted and zero symlink members; `ZipFile.testzip()` returned None. Inventory showed named sample and answer PDFs HSK 1–6 and combined 7–9 (14 PDFs), oral sample PDFs HSK 3–6 (4 PDFs), listening/sample MP3s HSK 1–6 (6), separate 7–9 oral/listening MP3s (2), HSK 3–6 oral MP3s (4). These are filename/ZIP structure facts, not independently verified exam formats, durations or authority of sample content. First full hash is an observed Project snapshot, not a publisher-supplied checksum. The path was not stable across tool invocations: a second open failed; recheck was partial. Container access also returned ClientError. No PDF pages rendered/read, no MP3 playback or timing, no individual member SHA-256 claim, no full sample or rights clearance. Do not relabel fullSample gate as passed. Previous pinned dossiers/readiness audit remain historical snapshots.

## Read-only local verification tool

`scripts/check-hsk-sample-archive.py` exact Git blob `f459860a4a0f7905a82f42409a06f8153adf971dd541405004438a77e5171db7`. No dependencies beyond Python 3 stdlib, no network or extraction. On one file descriptor checks full byte count and SHA before ZIP parsing, validates bounded member count, paths/duplicates, file types and size totals, CRC reads, then rehashes before returning. Snapshot identity only; never passes fullSample/rights/approval, never accepts a partial file, never auto-repins a different source. Run before review, and use the verified snapshot on the same stable local machine; a passing report is not proof of later file access.

```powershell
py -3 scripts/check-hsk-sample-archive.py --self-test
py -3 scripts/check-hsk-sample-archive.py "C:\path\HSK3.0.zip"
if ($LASTEXITCODE -ne 0) { throw "Stop: archive not verified" }
```

On macOS/Linux use python3 and a local path. Actual `python -S` executed on exact script bytes in this milestone: self-test exit0, synthetic positive + 5/5 invalid controls rejected (size, hash, inventory count, unsafe traversal member, CRC corruption); actual later Project ZIP invocation exit1 `BLOCKED: Size/SHA-256 mismatch; stop`, stderr empty. The first complete observation used stdlib directly before the checker existed, not a positive real-file invocation of this checker. CI adds only synthetic self-test; private ZIP is not in CI. No sample or answer files uploaded. A later verified local snapshot still needs source provenance, page render/extraction, HSK1 format/answer and audio review, permission and all other pending gates. No changes to official format snapshot, gate schema, runtime, catalog, data or scores. 10 pending gates; 40/40 draft slots+7 demos; 0 accepted audio/listening; ZIP review and migration BLOCKED. No merge/deploy/import; 0đ.

## Next action

When the exact ZIP is stable and the verification command exits 0, privately review HSK1 sample and answer PDFs first (render + visual check, page provenance) and MP3 separately. Compare official structure to pinned draft without reproducing sample content or assuming rights; record any discrepancy, no new gate approval without evidence. If unavailable, do not repeatedly claim recovery or partial-byte success. Continue device QA and independent content review while blocked.

## Follow-up — 2026-12-05

Fresh Project HSK3.0.zip attempt in Python kernel: read 238403584 bytes (gap 156918751), SHA-256 a2bcfe923e80a91ffe298a74cdc3a2944686abaed31a249635f789f664daab0d; size/hash mismatch, no ZIP open or member analysis. Container ClientError. Complete snapshot observation and pin retained, no current source acceptance.
#374/#375 synthetic guard self-test PASS in both exact test jobs. No gate promotion. Full snapshot pin unchanged.
