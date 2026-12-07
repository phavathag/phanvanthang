# HSK7–9 reference reading structure

2026-12-07 · STRUCTURAL SCREENING / NOT APPROVED / NOT IMPORTED

## Scope and evidence
HSK7–9 reading-shape audit: actual pinned private lesson source SHA-256 d5b6567bcc8f8df29a7b2a37169c41b5615a4894dc91e343cd8b062ad7b93d93, 6066914 bytes, 60 lessons. All 60 fit observed punctuation/whitespace layout (not a general Mandarin parser); 60 topic values, one opening with quoted topic removed, one attribution label, ten central claims of six occurrences each, one closing, one question, ten answers of six occurrences each. Unicode Latin-letter flag: seven passages, six central claims and two topic strings (one overlapping), zero other components. Manual inspection confirms six Vietnamese translations embedded in Chinese passage field and HSK abbreviation in two topic strings, one overlapping; abbreviation not itself an error. All 60 reading objects lack any of five selected explicit source keys; not a claim that provenance does not exist elsewhere. Repetition and language flags are screening evidence, not semantic judgments, official scope, difficulty, rights or approvals. Preserve original IDs and combined label; proposed editorial work: separate translations, replace generic claims/closings with original topic-linked passages, support answer from passage, distinguish instructional recall from independent assessment, record verifiable provenance. No reference text, raw report or numeric locations committed. Actual local Python 3.13.5 4/4 unittest PASS after fixing initial sentinel-related false positive (initial 1/4 failure, not concealed); duplicate keys, invalid shape, NFC, Latin categories, changed/missing/symlink rejection and input immutability tested. Two pinned-source runs byte-identical, report SHA-256 bbf462bda788b30a9d06b0a2806da5ed67063447cc04bb6e07c2fd91d529ddc4. Tested Git blobs script 0143d1e178f9f8aa01f8f58649390fdc67ef9f026d0924ed788d66c8f8518189 (3967 bytes), tests 44ff89ae0f6504f3995230ac898f51711612ad1b926eda6ee3bc025cff78e0e7 (3772 bytes) exactly match created blobs. Synthetic-only CI test; no private source required by CI. Git ls-remote DNS exit128, no full local app/browser/device/audio/IME tests. Runtime dev.20.68 unchanged.

| Component | Distinct in 60 | Frequency per group |
|---|---:|---:|
| Quoted topic | 60 | 1 |
| Opening without quoted topic | 1 | 60 |
| Attribution label | 1 | 60 |
| Central claim | 10 | 6 |
| Closing | 1 | 60 |
| Question | 1 | 60 |
| Answer | 10 | 6 |

The six embedded Vietnamese glosses are a concrete formatting concern for Chinese-only reading assessment; use an explicitly bilingual teaching mode if pedagogically intended. A Latin-letter flag alone does not establish contamination. No automatically rewritten text. The script only handles the fixed observed layout of this exact pinned source; it is not an NLP or proficiency evaluator. For subsequent editorial batches, use the numeric locations privately, verify each passage/answer pairing against meaning and source, and request independent review before any content migration.

## Reproduce privately
```sh
python3 -I -B -S scripts/audit-hsk79-reading-shape.py /path/to/hsk3_hsk7_9_complete_60_lessons.json
python3 -I -B -S tests/hsk79-reading-shape-test.py
```

Use [private source pins](PRIVATE_HSK_SOURCE_SNAPSHOT.md) outside the checkout. Do not publish the source or raw output. This complements [exact reuse audit](HSK79_REFERENCE_REUSE_AUDIT.md).

## CI and gates
Exact checkpoint QA `d59426d3c2181093606850a3e572dd06e78ad43a2410d7c0308ffeebf891ac22` #644/#645 4/4 jobs completed/success (146336005391/146336005595/146336024345/146336024617). Actual browser logs both engines, paged assessment history and checkpoint recorded history/draft-free restore/page reset/UI-only navigation/FSRS parity, two-version waiting update/offline and exact-SHA PWA readback manifest afe5cb60bff1853069219120efddeb4e60766d66b73b54ba6c8469a47c76d2bb. Exact reuse audit parent `72290e681046755515496142a2a0a552d83afcbefeca81042d0ce442e1ef428b` [#646](https://github.com/phavathag/phanvanthang/actions/runs/47730266999)/[#647](https://github.com/phavathag/phanvanthang/actions/runs/47730272428) test jobs 146337781349/146337798400 completed/success; actual logs 225/225 core, 19/19 FSRS, 17 reading tests and 5 reuse tests each; browsers 146337781064/146337798200 in progress at observation, no failed step observed. New exact CI pending; verify four new synthetic tests, parent and new browser outcomes before next runtime work. No cross-SHA PASS. MASTER BLUEPRINT, catalog/IDs, schema, scheduler/CAS/FSRS, learner data, dependencies, candidate Dev.20.19, main and production unchanged. No merge/deploy/import/migrate/approval; 0 VND. Physical-device and independent review gates remain; historical #588 unresolved.
