# HSK7–9 private mock reference — Hanzi/Pinyin length screening

2026-12-07 · REFERENCE SCREENING / NOT IMPORTED / NOT APPROVED

## Evidence and scope
HSK7–9 private mock Hanzi/Pinyin length screening: actual pinned 123919-byte source SHA-256 7db783ff0dfead67e84ecbf5e1c25d310092781ae5d81ac787b9e21e53d5b157, 3 exams, 90 questions, 60 selected pairs; vowel letters below unified ideograph count in 46 pairs (audio 26/30, academic essay 3/3, ordering 0/6, speaking prompt 2/6, speaking sample 15/15). NFD vowel-letter count is a screening heuristic, NOT syllable segmentation or a correctness judgment; false positives/negatives possible (erhua, syllabic nasals, initials/finals, foreign words, conventions). Manual spot-check confirms actual omissions/shortened paraphrases in all three essay samples, selected audio scripts across all exams and five speaking samples in exam 1. Not 46 confirmed errors; unflagged pairs not approved. Prioritize full transcription and independent reading/audio/translation review; never auto-expand from abbreviated Pinyin or silently alter Chinese source, retain IDs/combined level. Actual Python 3.13.5 4/4 synthetic unittest PASS, duplicate key/ID, aggregate-only output, normalization and changed/missing/symlink rejection checked; two pinned runs byte-identical report SHA-256 ee3094cb405994c0b76077df5dcb05ad4294ebbde1dc442133e38c7013548b17. Tested local Git blobs a5b1d4a1024a0b3dd148f7de4f7dc3e1d015050bc04df650faa6ccd681749e19 (4224 bytes) and eb327e2e00e0d35fd3d1e301007bd5c34fee8f152e2df6c3a239eb401ff91a7c (3073 bytes) match created blobs; add synthetic-only CI. No private text, numeric locations or raw report committed, no official scope/rights review. Exact parent 031000ba2144fa669678b89a5902e2cc1747d2eeb4e76471b00868dc61b65936 #660/#661 test jobs 146349212566/146349228136 completed/success, actual logs both 231/231 core, 19/19 FSRS and three notebook coverage tests; browsers 146349212327/146349227744 in progress at observation. #656/#657 and #658/#659 each 4/4 jobs success; new exact CI pending. Git ls-remote DNS exit128, no full local checkout/browser/device/audio/IME tests. Runtime Dev.20.70, Blueprint/catalog/IDs/schema/FSRS/learner data/deps/candidate/main/production unchanged. No merge/deploy/import/migrate/approval, 0 VND. Next verify new CI and exact notebook browser marker/PWA readback; private editorial repair plus separate reviewer before migration.

| Pair type | Total | Vowel letters below unified ideographs |
|---|---:|---:|
| Listening script | 30 | 26 |
| Academic essay sample | 3 | 3 |
| Sentence ordering answer | 6 | 0 |
| Speaking prompt | 6 | 2 |
| Speaking sample | 15 | 15 |
| Total | 60 | 46 |

The fixed script counts Unicode names containing CJK UNIFIED IDEOGRAPH in the Chinese field and the letters a/e/i/o/u/v after NFD and lowercasing the paired Pinyin. A vowel letter is not a syllable. Neither this count nor a lack of a flag establishes transcription completeness, tone accuracy, pronunciation, translation fidelity, correct segmentation or official exam format. The exact pinned input is a private reference, not an approved exam bank. The CLI exit 0 means the pinned structural screening completed, not that content passed. CI exercises synthetic inputs only.

## Editorial gates
1. Privately align every paired text sentence by sentence, including speaker turns, punctuation and complete pronunciations; preserve the original as evidence. Separate a deliberately shortened learning note from complete Pinyin. Do not auto-generate a replacement or overwrite the source based solely on this report.
2. Check contextual polyphones, tone marks, word segmentation, neutral tone and erhua against dictionary evidence and obtain separate independent language review. Check Vietnamese support separately. Do not present a shortened transcription as a full listening script.
3. Verify source rights, official syllabus and exam format separately before import; no automated speaking/writing assessment or level-band inference. Retain source IDs and combined 7–9 label. No source text or answers are reproduced here.

## Reproduce privately

```sh
python3 -I -B -S scripts/audit-hsk79-mock-pinyin.py /private/path/hsk3_hsk7_9_mock_exams.json
python3 -I -B -S tests/hsk79-mock-pinyin-test.py
```

Source identity: [PRIVATE_HSK_SOURCE_SNAPSHOT.md](PRIVATE_HSK_SOURCE_SNAPSHOT.md). This complements the existing structural intake, not a substitute for it.
