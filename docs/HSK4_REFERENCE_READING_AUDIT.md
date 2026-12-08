# Reference level 4 — CC-CEDICT reading comparison
2026-12-06 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

## Phạm vi
Dùng đúng hai nguồn private ghim tại [PRIVATE_HSK_SOURCE_SNAPSHOT](PRIVATE_HSK_SOURCE_SNAPSHOT.md), hsk3_all.json 1510941 bytes/raw SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1` và CC-CEDICT 9884470 bytes/raw SHA-256 `0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c`. Metadata reference không chứng minh official scope. CC-CEDICT theo header CC BY-SA 4.0; không sao chép định nghĩa hay upload file private. Giữ phương pháp/giới hạn [level 3](HSK3_REFERENCE_READING_AUDIT.md): simplified headword exact, numbered reading → dấu thanh, NFC/casefold, bỏ whitespace/dấu nháy; không suy đoán cú pháp không hỗ trợ, giữ khác biệt thanh/dấu nối. Không xác minh nghĩa, âm tiết, POS, biến điệu, audio hoặc cấp HSK chính thức.

## Kết quả thực tế
| Status | Rows |
|---|---:|
| MATCH_SINGLE_READING | 915 |
| MATCH_MULTIPLE_OR_UNSUPPORTED | 59 |
| READING_DIFFERENCE | 26 |
| NO_HEADWORD | 0 |
| UNCOMPARABLE_CANDIDATE | 0 |
| Tổng | 1000 |

997 distinct simplified headwords, 125498 dictionary rows, 1176 candidate-line visits. All 59 multiple matches have >1 supported normalized reading. 974/1000 has at least one matching normalized reading; not academic accuracy. 85 priority review rows (59+26), not errors automatically; 915 single matches also require semantic review. Reference IDs differ from official numbers and learner IDs.

26 READING_DIFFERENCE reference IDs (only IDs; full report private): 1043, 1044, 1045, 1046, 1047, 1048, 1200, 1290, 1304, 1313, 1320, 1347, 1458, 1485, 1534, 1684, 1688, 1689, 1717, 1773, 1818, 1865, 1869, 1908, 1919, 1947. No classification as erroneous, proposal, correction, new approval or import. First reconcile exact Project syllabus with recorded source revision conflict and appropriate dictionary sense/context; keep existing independent review gates prioritized.

## Chạy lại sau CI đúng SHA
```sh
python3 -I -B -S scripts/audit-hsk3-reading.py /path/to/private-hsk --level 4
python3 -I -B -S tests/hsk3-reading-audit-test.py
```
Windows `py -3 -I -B -S` và đường dẫn thư mục riêng. Default and `--level 3` preserve historical results; only 3/4 supported. Exit 0 audit completed (not approval); 2 invalid options/snapshot. Output contains only IDs/status/count/dictionary line references, no raw content or private path. Keep output outside public checkout. Existing trusted-directory/file pin limitations remain; no network/write/import.

## Bằng chứng và giới hạn
Actual Python 3.13.5 `python -I -B -S tests/hsk3-reading-audit-test.py` 8/8 PASS, 0 skip; 2 added tests selection/default parity and malformed level CLI/private failure. Both original local Git SHA-256 blobs verified before editing. New script `bbd17d5f2df5387921e787fbda1d04f28d794ed9ebfc9773caf55cd0c289a166` 6192 bytes and test `c079f1b9f63e39e477f77e81ff0f606915451381d0459662465a80bc769de0a4` 7068 bytes match created blobs. Actual old/default/explicit level 3 reports byte-identical with historical raw SHA-256 `cd18addd7dd7053ab0459ea9d3c38882c41989ec68ff04b6e33eb08511300877`; two real level 4 CLI runs byte-identical raw SHA-256 `1422c5d25d4a4ead7c09455617fb974d34a7918ad13b9282b04e8fa2226a4d67` (stdout including newline). `git ls-remote` exit 128 DNS; isolated exact two-file checkout only, sources opened locally from Project. No full build/browser/PWA/native/audio/IME run locally, new CI pending. Selected bounded source-quality screening while runtime CI pending; not independent review or official-source/rights verification. Existing level 3 source dispute and independent gates unchanged. Preserve Blueprint/runtime dev.20.57/core/FSRS/CAS/schema/catalog/IDs/deps/lockfiles/learner data/candidate/main/production, no merge/deploy/import/migrate, 0đ.

## Optional reading-set comparison (2026-12-06)

Add optional `--reading-sets` to existing `scripts/audit-hsk3-reading.py PRIVATE_DIRECTORY [--level 3|4] [--reading-sets]`. Separate `slashReadingComparison` report for explicit ASCII slash-delimited display readings only. Distinguish equal sets, all reference readings matched with dictionary extras, partial, disjoint, missing headword, unsupported reference/candidate. Reject empty, duplicate normalized or unsupported character alternatives; normalization unchanged, not full syllable validation. No automatic correction or approval. Supplement contains IDs, statuses and counts only; base report unchanged. Expand existing synthetic Python tests from 8 to 11, with seven status categories, malformed options and source rejection, level isolation and raw parity. Existing CI command covers all tests.

Actual local Python 3.13.5: 11/11 PASS, 0 skip; two source pins verified by existing CLI, level 3 and 4 default stdout byte-identical with historical SHA-256 `cd18addd7dd7053ab0459ea9d3c38882c41989ec68ff04b6e33eb08511300877` / `1422c5d25d4a4ead7c09455617fb974d34a7918ad13b9282b04e8fa2226a4d67`. Removing optional supplement from enhanced result gives exactly the base report. Level 3 has 0 slash rows; level 4 has 2 partial matches (one of two displayed readings matched in each), no historical status changed. Two enhanced level-4 runs byte-identical, stdout SHA-256 `83f70d9d89963e21cf9370019405de370bea4769440c5394d0cd33989687bd92`. Exact Git blobs match tested local code: audit `a53f648d48fe62328039ed824a06e3f64910132f8408cc24e6683d6cd6607a32` 8427 bytes; tests `341001d96311ce562faee8b2b220e701ba36fb46339be79e06a19137af418977` 10593 bytes. No source data or raw reports uploaded.

Git ls-remote DNS fail exit 128; isolated exact two-file harness, no local full build/browser/PWA/native device/audio/IME run. Exact new CI pending. Previous local-only HSK4 reconciliation supplement remains outside repo and uncommitted; no retry of blocked publication. No new independent review or content approval. Selected bounded tooling improvement; keep runtime dev.20.57, Blueprint, catalog, IDs, learner data, schema, FSRS, CAS, dependencies, candidate, main and production unchanged; no merge/deploy/import/migrate, 0đ. Next verify new exact CI, review actual outstanding source/sense and device gates.
