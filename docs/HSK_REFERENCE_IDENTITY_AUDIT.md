# HSK reference identity audit
2026-12-07 · REFERENCE ONLY / NOT IMPORTED / NOT APPROVED

## Purpose and scope

Prevent accidental loss of distinct vocabulary records when preparing a future catalog. Actual pinned private `hsk3_all.json`, 1,510,941 bytes, raw SHA-256 `87af84023a5c1373646483a1e799bc9f35f477049654d86b64a44bb9012bb6d1`; see [PRIVATE_HSK_SOURCE_SNAPSHOT](PRIVATE_HSK_SOURCE_SNAPSHOT.md). Validate contiguous unique reference IDs 1–10920, level metadata counts and field types. Group exact Hanzi globally and within each reference level label. This is not the official syllabus, semantic equivalence, a new reading audit, or a license review.

## Actual observed aggregate

| Reference label | IDs | Distinct exact Hanzi within label | Within-label collision groups | IDs in global collision groups | IDs in cross-level groups |
|---|---:|---:|---:|---:|---:|
| 1 | 300 | 300 | 0 | 10 | 10 |
| 2 | 200 | 198 | 2 | 17 | 13 |
| 3 | 500 | 499 | 1 | 18 | 18 |
| 4 | 1000 | 997 | 3 | 26 | 20 |
| 5 | 1600 | 1595 | 5 | 42 | 34 |
| 6 | 1800 | 1794 | 6 | 37 | 27 |
| 7-9 | 5520 | 5505 | 15 | 51 | 23 |

Globally: 10920 distinct IDs, 10817 exact Hanzi, 98 same-Hanzi groups (93 pairs, 5 triples), 201 participating IDs; 103 records would disappear if collapsed by exact Hanzi alone. 70 groups have more than one level label, 28 are confined to one label. Do not sum distinct Hanzi across levels as global unique count.

38 groups have one normalized display reading; 60 groups have multiple. The 41 repeated-reading clusters (including repeated readings inside mixed groups) compare Pinyin with NFC, whitespace removal and typographic apostrophe normalization, preserving case, tone marks, apostrophe boundaries and slash separators. This is the same display normalization as `audit-hsk-reference.py`, not the flatter dictionary comparison in `audit-hsk3-reading.py`. Zero groups of repeated reading share level, sorted POS and exact Vietnamese meaning with another record in that cluster. That is a field equality check, not a judgment of duplicate senses. These counts do not prove an entry is wrong, redundant, official, or suitable to publish.

## Read-only operator workflow

```sh
python3 -I -B -S scripts/audit-hsk-identity.py /path/to/private/hsk3_all.json
python3 -I -B -S scripts/audit-hsk-identity.py /path/to/private/hsk3_all.json --groups
python3 -I -B -S tests/hsk-identity-audit-test.py
```

Windows: py -3 -I -B -S. Use a regular absolute-path file outside checkout, not a symlink. Default stdout contains aggregate counts only. Optional detailed report adds sorted reference ID groups and normalized-reading subgroup IDs, not Hanzi, readings, POS or meanings. Keep it private outside the checkout; neither report is committed. Exit 0 means report generated; exit 2 rejects changed/invalid input or option. No writes to source/catalog/learner data, no network, no new dependencies. Treat reference IDs, official entry numbers, and stable learner IDs as distinct namespaces. Do not silently merge same-Hanzi or same-Hanzi/Pinyin entries. For a future proposed import, retain all identities and separately adjudicate senses, level labels, source authority/version, licenses, examples, audio and independent review. See [HSK_SOURCE_REVISION_CONFLICT](HSK_SOURCE_REVISION_CONFLICT.md), [HSK5_REFERENCE_READING_AUDIT](HSK5_REFERENCE_READING_AUDIT.md), and [INDEPENDENT_REVIEW_STAGE_DISPATCH](INDEPENDENT_REVIEW_STAGE_DISPATCH.md).

## Evidence and limitations

Actual local Python 3.13.5 isolated two-file harness: `scripts/audit-hsk-identity.py` 5639 bytes Git SHA-256 `57c8d82fdfa2e04de38e5528d5be83b2d47e241b8f37c94ad51f2b9fd598d00e`, `tests/hsk-identity-audit-test.py` 5967 bytes `48b08ff3c7553b2e3d41e83e36b6e1e1c3d05ee66e3b720940130a660dcfb30e`; exact created blobs match. 6/6 synthetic tests PASS (group/level math, normalization, deterministic nonapproving private output, ID/metadata, lexical fields, CLI pins); real aggregate and optional detail both repeated byte-identical, removing detail gives identical aggregate object. Raw stdout SHA-256 aggregate `61d23884a47500e1855a2646d97f4f1325f8436f650ba119b89455a056f7c38c`, detailed `5b013401e4a15ff7a33e9153ec9fc1e93bfae490a14f1dd67b2208e50552c098`. Actual wrong source CLI exit 2, no stdout; source hash unchanged. Add one synthetic-only step after existing reading-audit test in alpha-ci, no permission or dependency change. New CI pending; expected core 210, FSRS 19, identity 6 tests. Git ls-remote DNS exit128; full checkout/build/browser/PWA/native/device/audio/IME not run locally. Source-identity screening selected from HSK5 duplicate groups, not an approval or curriculum expansion; no new dictionary/syllabus semantic cross-check this milestone, no new independent receipts. Runtime dev.20.65, Blueprint, catalog, learner IDs/schema/data, source pins, scheduler, CAS, deps, candidate, main and production unchanged; 0 VND; no merge/deploy/import/migrate. Continue existing independent review and device gates.

Exact runtime Dev.20.65 `b3494e440c1ec3f397708814e63bdcf6d380b62103c624cab26806ba57a9fd38` [#624](https://github.com/phavathag/phanvanthang/actions/runs/47723389444)/[#625](https://github.com/phavathag/phanvanthang/actions/runs/47723395161): 146315994228 test completed/success; 146315994621 browser completed/success; 146316012237 browser in_progress/pending; 146316012544 test completed/success. Both actual test logs 210/210 core, 19/19 pinned FSRS, two lesson-navigation additions and both session recovery markers PASS. Actual #624 browser log confirms both Chromium/WebKit `explicit lesson entry focus, generic tab focus, same-lesson draft and backup parity`, failed-rating recovery, two-version waiting update and PWA exact-SHA readback. #625 browser marker and artifact readback require confirmation. Prior #618–623 12/12 jobs PASS on their exact SHAs; historical #588 timeout remains unresolved. No cross-SHA PASS.
