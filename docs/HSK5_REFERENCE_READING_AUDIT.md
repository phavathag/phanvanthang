# Reference level 5 — CC-CEDICT reading comparison
2026-12-07 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

## Scope and source identity
Use the two pinned private files in [PRIVATE_HSK_SOURCE_SNAPSHOT](PRIVATE_HSK_SOURCE_SNAPSHOT.md): hsk3_all.json (1510941 bytes, raw SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`); CC-CEDICT (9884470 bytes, raw SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`, header date 2026-11-30T21:46:55Z and CC BY-SA 4.0). Reference level label is not proof of official scope. Same exact simplified headword and normalized tone-mark comparison as [level 4](HSK4_REFERENCE_READING_AUDIT.md); no semantic, POS, syllable boundary, sandhi, pronunciation/audio, official-scope or rights approval. No raw content or row-level reports committed.

## Observed aggregate
| Status | Rows |
|---|---:|
| MATCH_SINGLE_READING | 1500 |
| MATCH_MULTIPLE_OR_UNSUPPORTED | 72 |
| READING_DIFFERENCE | 28 |
| NO_HEADWORD | 0 |
| UNCOMPARABLE_CANDIDATE | 0 |
| Total | 1600 |

1595 distinct simplified headwords; 125498 dictionary rows; 1806 candidate-line visits. All 72 multiple matches have more than one supported reading (64 with two, 7 with three, 1 with four). One of 28 raw differences is an explicitly slash-separated pair; optional reading-set report finds EQUAL_READING_SETS (2 reference, 2 dictionary, 2 shared). Raw comparison category unchanged. 100 raw priority rows, not a count of confirmed errors. 1500 single matches also require source/sense/usage validation; no published corrections. Keep [source revision conflict](HSK_SOURCE_REVISION_CONFLICT.md) and existing independent review stages prioritized; no automatic content ingestion or scope label upgrade.

## Reproduce on trusted private directory after CI
```sh
python3 -I -B -S scripts/audit-hsk3-reading.py /path/to/private-hsk --level 5
python3 -I -B -S scripts/audit-hsk3-reading.py /path/to/private-hsk --level 5 --reading-sets
python3 -I -B -S tests/hsk3-reading-audit-test.py
```

Windows: py -3 -I -B -S. Keep stdout in a private location outside public checkout; use original pinned files, no network or writes by audit itself. Exit 0 means report produced, not approval; 2 means invalid option/snapshot. Level 3 default and level 4 remain supported. Level 6 and 7–9 not supported by this script. Private directory must be outside checkout.

## Evidence and limitations
Actual local Python 3.13.5: original script `a53f648d48fe62328039ed824a06e3f64910132f8408cc24e6683d6cd6607a32` (8427 bytes) and test `341001d96311ce562faee8b2b220e701ba36fb46339be79e06a19137af418977` (10593 bytes) verified Git SHA-256; baseline 11/11 PASS. Modified exact script `b82d43d44ea506e1144326104512141ef961b40e3f814b5f05f119358c413262` (8449 bytes) and test `64b6f528eda682052bbd39465a2bcec6b07dab9db4bcf7052f5500efe64e0aae` (12790 bytes) match created blobs, 13/13 PASS, no skip. Actual old/new level 3/4 base and optional reports byte-identical; historical base hashes match. Real level 5 raw stdout SHA-256 `5547f05f8329681c611ac63aabc643bccbb345b143b03d3b968f58542d660464`, enhanced `c369f775a4cfc0ab896f03df877dc8f8cac234af3343cba7a7fea8cfede30c2a` (repeat byte-identical); removing supplement gives base JSON. Git ls-remote DNS exit128, isolated exact two-file harness; existing CI invokes tests; new exact CI pending. No full local application/browser/PWA, real device/audio/IME, official syllabus or semantic/rights verification, no new independent review/approval. Bounded reference screening while runtime CI pending, not a replacement for existing priority receipt gates (223 plus separate HSK3 22). Do not expand content import or next level solely for counts. Preserve MASTER BLUEPRINT, runtime dev.20.63, catalog/IDs/schema/FSRS/CAS/deps/lockfiles/learner data/candidate/main/production, 0đ; no merge/deploy/import/migrate. Next verify exact new CI including 13 Python tests, #614/#615 browser prediction marker and actual independent review/physical acceptance.
