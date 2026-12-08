# HSK1/2 source revision conflict — 50 disputed rows visually compared

2026-12-05 · REVIEW ONLY / NOT IMPORTED / NOT APPROVED. Do not replace existing source pins or learner IDs.

## Evidence and limits

- Recomputed Project PDF SHA-256 `d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad` (4,943,759 bytes, 406 pages) and private vocabulary SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; both match the previous [coordinate check](HSK_PROJECT_VOCAB_COORDINATE.md). Project PDF metadata CreationDate 2025-12-17 UTC, ModDate 2026-10-30 UTC (metadata alone is not revision authority).
- Actual local Poppler rendered Project PDF80–92 at 110 dpi; inspected page80 and a composite of all 17 disputed contiguous row groups from 8 pages. Directly opened [Chinese Test Service syllabus](https://www.chinesetest.cn/syllabus), followed its Examination Syllabus link to [public PDF](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%95%95%E5%A4%A7%E7%BA%B21219.pdf) (web snapshot, 406 pages, cover 2025-11 / 2026-07). Viewed public screenshots zero-based 79,80,82,84,85,87,88,90. Fresh direct HTTPS download attempt from terminal failed DNS (curl exit6); no public PDF bytes/digest, no determination which revision is latest. Web result was crawled about 3 months before observation. Public visual evidence is not a new source approval.
- Compared each disputed row to its private vocabulary reference ID by Hanzi, Pinyin/POS where visible. 35/35 HSK1 and 15/15 HSK2 disputed IDs visually confirmed in both displayed versions; Project order matches historical coordinate snapshot for all 50, public visual order matches reference IDs for these 50. Project page80 has watermark; public visual page80 does not. Do not infer tampering or chronological precedence from that observation. Not an all-row public review of remaining 450, not a full image/Pinyin/POS/meaning audit. No private PDF, crops, reference table, or dictionary data committed.

| PDF page (printed) | Disputed rows | Count |
|---|---|---:|
| 80 (77) | 31–32, 34–39 | 8 |
| 81 (78) | 53–54, 58–59, 62–63 | 6 |
| 83 (80) | 128–130 | 3 |
| 85 (82) | 201–204, 227–230 | 8 |
| 86 (83) | 255–262, 271–272 | 10 |
| 88 (85) | 332–333 | 2 |
| 89 (86) | 371–373 | 3 |
| 91 (88) | 450–451, 453–454, 472–473, 475–476, 479–480 | 10 |

## Revision-aware editorial lookup

New read-only CLI `scripts/check-hsk-source-revision.mjs` stores only numeric observation groups and validates the exact SHA-256 Git blob of the historical coordinate JSON (de5425202aec711414d32e21ace2fde82a9f08f307a03799e1e5f33a511fd676). Scope: ONLY the 50 disputed reference IDs, not a new 500-row canonical map. Explicit source names distinguish the pinned Project bytes from the dated public **visual** snapshot, not a byte-verified public revision. Both forward and inverse lookups return source, referenceId, officialNumber, level, status and publicBytesVerified:false. No default/latest fallback, no learner-ID lookup, no writes. Unknown sources, non-reviewed IDs, invalid arguments, stale snapshot or structural conflicts fail exit2. Exit0 means lookup only, never approval.

```sh
node scripts/check-hsk-source-revision.mjs --self-test
node scripts/check-hsk-source-revision.mjs --source project-pdf-d8b66465 --reference-id 259
node scripts/check-hsk-source-revision.mjs --source public-visual-20261205 --official-number 259
```

Reference 259 resolves to Project 257 vs public visual 259; reference 453 resolves to Project 454 vs public visual 453. Do not copy numbers between revisions without the source tag. Existing drafts/ledger/HSK1 public visual and historical text snapshots remain pinned; no migration or approval changes. Before writing new scored content, treat reference IDs separately from source numbers and record actual revision. Full public bytes/source precedence unresolved; retain HSK2 好多 grammar/vocab exception from prior milestone.

## Executed tests and CI

Actual Node v22.16.0 execution on local reconstruction of exact historical JSON (3904 bytes; SHA-256 Git blob verified identical to repo). Exact new script Git blob eb64f0f012e80062218c180fc05aba510971afd9f6c3a8c4ebbc95cbffefd5e6 (5727 bytes, raw SHA-256 95644547aa78370e8f6322902deda0a1cd7de8e8d5a11d297180df07993e866d): self-test exit0, 200 two-direction assertions over both maps, 4 explicit anchor assertions, 12 rejected invalid controls (8 argument/scope cases, duplicate group, missing group, altered Project permutation, modified snapshot bytes). Two actual CLI lookups exit0; missing source CLI exit2. These test the numeric mapping, not public PDF bytes or independent semantic review. Added self-test to existing test CI; new CI not verified yet.

Exact parent `22e886c3348c7afaa3ca45186b5923bc7da3efe49881cd73cf3b2e60ca8e12bf`: [push #384](https://github.com/phavathag/phanvanthang/actions/runs/47522710545) and [PR #385](https://github.com/phavathag/phanvanthang/actions/runs/47522715519) both in_progress when rechecked. Test jobs 145682363285/145682378442 completed/success; browser jobs 145682363148/145682378611 accessibility and learning steps success, seal/readback pending at last step check. No full PASS or fresh artifact check.

Dev.20.19 desktop candidate unchanged; Dev.20.20 separate kit retained; Foundation 05/06 and L3 independent responses pending; HSK sample ZIP review BLOCKED (not retried), 40/40 draft slots + 7 demos, 0 audio / 0 accepted listening, 10 gates pending, migration BLOCKED, 111 rehearsal records only. Blueprint/runtime/catalog/schema/deps/learner data/ledger/main/production unchanged; 0đ; no merge/deploy/import. Next: verify CI on both commits; resolve public byte acquisition/revision authority without bypassing network policy; continue small HSK2 grammar draft batch with explicit source labels and lexical exception, no scored import; real independent/device/audio evidence.

## Separate follow-up — HSK reference level 3 (2026-12-06)
[HSK3_READING_SOURCE_RECONCILIATION](HSK3_READING_SOURCE_RECONCILIATION.md) records 19 targeted reference-to-Project rows, 8 number differences. No public level-3 revision comparison in that milestone. Keep this separate from the 50 HSK1/2 disputed rows and existing 50-row CLI scope; do not add these 8 to the public-versus-Project count or infer source priority.
