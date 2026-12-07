# HSK7–9 reference: cross-lesson text reuse

2026-12-07 · FIRST-PASS STRUCTURAL AUDIT / NOT APPROVED / NOT IMPORTED

## Scope and results
HSK7–9 reference cross-lesson exact text reuse audit (tooling only): pinned private lesson7-9 SHA-256 d5b6567bcc8f8df29a7b2a37169c41b5615a4894dc91e343cd8b062ad7b93d93, 6066914 bytes, 60 sequential lessons, 12 selected text fields. NFC and outer trim only, no semantic equivalence or official scope inference. Real results: listening script/prompt each 60 rows/10 distinct/10 cross-lesson groups/60 cross rows, translation prompt 60/30/30/60, translation sample 60/10/10/60, grammar example 60/10/10/60, reading question 60/1/1/60, reading answer 60/10/10/60, dialogue lines 120/70/10/60; writing prompt/sample and reading passage each 60 distinct/60 rows with zero cross-lesson groups; vocabulary example Hanzi 5520 rows/5508 distinct, no cross-lesson group (within-lesson repeats only). Repetition is a review signal, not automatic error. Keep reference-only, distinguish deliberate spaced retrieval from independent assessment; no source text published or modified, no auto grading, imports, approvals or new official level boundaries. New script accepts exact pinned regular file only, optional private numeric locations, no text in output, no network/write. Actual local 5/5 Python unittest PASS, duplicate-key rejection, NFC/trim, within-lesson isolation and fail-closed pin tested. Two actual location reports byte-identical, stripping locations equals aggregate. Raw report SHA-256 1b333b1dae23444b31049ab4769641f1997da34b4c0185d8026bb9d2536efb5c, private location report bf8c36aa74f6275f10bbf3c766d8c874c9499e55ee27f74fe458b8607512598c. Exact locally tested Git blobs script b7b081197f59e57daeaaa7bcda565a73ebe9eebc04ca49d666ed9cda0f550ff6 (4353 bytes), test 634e26e364ec876ddcf5fa8d58f6e46f6904bf625ec8e288aa4459b520d33e39 (4216 bytes) match created blobs. CI adds synthetic-only test (workflow blob c4716de6df2770f251204ec93d3cf4d01056360bf519e298c2eda43d4794eebf). Git ls-remote DNS exit128; no full local checkout/browser/device/audio/IME testing. Runtime dev.20.68 unchanged.

| Field | Rows | Distinct | Cross-lesson groups | Rows in those groups |
|---|---:|---:|---:|---:|
| Listening script | 60 | 10 | 10 | 60 |
| Listening prompt | 60 | 10 | 10 | 60 |
| Translation prompt | 60 | 30 | 30 | 60 |
| Translation sample | 60 | 10 | 10 | 60 |
| Writing prompt | 60 | 60 | 0 | 0 |
| Writing sample | 60 | 60 | 0 | 0 |
| Reading passage | 60 | 60 | 0 | 0 |
| Reading question | 60 | 1 | 1 | 60 |
| Reading answer | 60 | 10 | 10 | 60 |
| Grammar example Hanzi | 60 | 10 | 10 | 60 |
| Dialogue line Hanzi | 120 | 70 | 10 | 60 |
| Vocabulary example Hanzi | 5520 | 5508 | 0 | 0 |

## Editorial response
- Keep all reference IDs and the combined 7–9 label. Inspect repeated listening scripts and their questions in a private review batch; assess whether repetition is deliberate recall, not independent examination evidence.
- Reading questions sharing one wording may be legitimate across different passages. Check whether each answer is supported by its own passage and question; do not label a repeated question wrong on frequency alone.
- Review translation prompt/sample pairs and grammar examples for context, varied vocabulary and valid alternatives. Design fresh assessment materials separately from instructional examples.
- Uniqueness is not proof of correctness, difficulty, licensing or official alignment. No correction applied and no independent receipt generated.

## Reproduce locally
Use the exact [private source pin](PRIVATE_HSK_SOURCE_SNAPSHOT.md), outside repository. Keep numeric locations private too. The flattened ordinal is within the named field in a lesson, not a stable vocabulary ID.

```sh
python3 -I -B -S scripts/audit-hsk79-reuse.py /path/to/hsk3_hsk7_9_complete_60_lessons.json
python3 -I -B -S scripts/audit-hsk79-reuse.py /path/to/hsk3_hsk7_9_complete_60_lessons.json --locations
python3 -I -B -S tests/hsk79-reuse-test.py
```

Exit 0 means comparison completed, not approval; exit 2 means unsupported/changed input. The utility checks a trusted local file and fixed hash, not adversarial filesystem behavior. It is not a general lesson parser or semantic duplicate detector.

## CI
Exact runtime `c6d531d0889d1845734a045f72436b059a323dad6731eec4b609eebea5c77a31` [#642](https://github.com/phavathag/phanvanthang/actions/runs/47729236660)/[#643](https://github.com/phavathag/phanvanthang/actions/runs/47729241692) 4/4 jobs completed/success; actual logs 225/225 core, 19/19 FSRS, 17 reading tests, 555 page projections; both engines paging marker, two-version waiting update and exact-SHA PWA readback manifest accd407e12054875f835a1f2e836ccd7ff5f72a95de39541f76b01240aea8f7a PASS in both runs. Exact checkpoint QA parent `d59426d3c2181093606850a3e572dd06e78ad43a2410d7c0308ffeebf891ac22` [#644](https://github.com/phavathag/phanvanthang/actions/runs/47729701295)/[#645](https://github.com/phavathag/phanvanthang/actions/runs/47729706901) test jobs 146336005595/146336024345 completed/success, actual 225 core/19 FSRS/17 reading tests and 555 projections each; browser 146336005391/146336024617 pending at observation. New exact CI pending; next check actual checkpoint history marker on both engines and new synthetic reuse test, build identity/PWA readback before runtime milestone. No cross-SHA PASS. MASTER BLUEPRINT, catalog/IDs/schema/scheduler/CAS/learner data/deps/candidate Dev.20.19/main/production unchanged. No merge/deploy/import/migrate/approval, 0 VND. Physical-device and independent review gates open; historical #588 unresolved.
