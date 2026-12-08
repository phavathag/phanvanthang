# Reference level 6 — CC-CEDICT reading comparison
2026-12-07 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

Extended pinned private reading audit to explicit level 6 (1800 IDs, 1794 exact Hanzi, 125498 dictionary rows, 2029 candidate visits): 1673 single matches, 83 multiple matches (73 two, 9 three, 1 four), 44 differences, 0 missing/uncomparable; no slash rows. 127 priority rows, not confirmed errors. Actual Python 3.13.5 15/15 PASS (baseline 13/13); all six level 3/4/5 base and optional reports byte-identical, level 6 repeat identical. No source text or raw report committed. Exact source/test blobs match locally tested bytes. Full checkout blocked by Git DNS; no new local app/browser/device/audio/IME tests. Exact runtime parent #628/#629 test jobs PASS, actual 213/213 core and 19/19 FSRS each; browser pending at observed checkpoint. New CI pending. Keep independent review and physical device gates; no approval/import/migration/merge/deploy; runtime dev.20.66, Blueprint, learner data, catalog/IDs/schema/FSRS/deps/candidate/main/production unchanged, 0 VND.

## Reproduce privately
```sh
python3 -I -B -S scripts/audit-hsk3-reading.py /path/to/private-hsk --level 6
python3 -I -B -S scripts/audit-hsk3-reading.py /path/to/private-hsk --level 6 --reading-sets
python3 -I -B -S tests/hsk3-reading-audit-test.py
```
Use exact [pinned sources](PRIVATE_HSK_SOURCE_SNAPSHOT.md) outside checkout. Exit 0 is report completion, not approval. No semantics, POS, syllable boundary, sandhi, audio, official scope or rights verification. All 1800 rows still require appropriate editorial checks. Level 7–9 remains unsupported.

## Evidence
Base stdout SHA-256 `f07253d8ba9d7a621c647a3680d589c89d95ff6a96c8417eca6cc73438fb9647`; optional stdout `a648ab6951682f488eac98ce1444c001231d1a937831438ed678911e291717a6`. Removing optional supplement yields identical base JSON. Script blob `595472c3184a28e5062eb49157615f313116feaf2d495bb069bac8287774ad99` (8471 bytes), test blob `78f9a9fb0e7cc40339049afc2d85a3ccb794fc8037a3f0194ac70d70f501b7d0` (15206 bytes). Existing level 5 report remains historical.
