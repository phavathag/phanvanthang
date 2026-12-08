# Changelog

## 2026-12-09 — HSK1 I5 author audit P11–P14 and candidate corrections

[I5 P11–P14](docs/HSK1_SEMANTIC_AUDIT_I5_P11_P14.md) / [JSON](docs/HSK1_SEMANTIC_AUDIT_I5_P11_P14.json): 33 existing words, 90 lines, 33 keys, 22 transfer cards, 32 reading checks, 12 grammar checks, 29 calendar/period +9 routine-clock projections, 36/36 selected negative trials. Cumulative I5 P01–P14 115/300 rechecked, 246 lines, 115 keys, 68 transfer cards, 80 reading checks, 33 grammar checks, 108 negative trials. Targeted source checks, reuse prior exact pins. Nine unapplied decisions: RC13 pragmatic wording, four weekday Pinyin candidates, D03 下课 translation, two object-reference roles and candidate adverbial exercise; retain scope/variants. Exact parent `dec8d63bab276539ff7a7e35c730215129bc1240566386d68eb472cd3bb8b5b1`: [#956](https://github.com/phavathag/phanvanthang/actions/runs/48172854162) / [#957](https://github.com/phavathag/phanvanthang/actions/runs/48172868362) in progress at initial observation. Prior #954/#955 exact QA-only PASS retained. Independent docs-only audit proceeds without repeated polling; verify CI before application/integration. New docs-only CI pending. No pinned draft/runtime change.

## 2026-12-09 — HSK1 I5 author audit P09–P10

[I5 P09–P10](docs/HSK1_SEMANTIC_AUDIT_I5_P09_P10.md) / [JSON](docs/HSK1_SEMANTIC_AUDIT_I5_P09_P10.json): 16 existing target words, 39 lines, 16 keys, 10 transfer cards, 14 reading checks, 7 grammar checks, 18 clock/duration/ordinal projections +7 mixed +3 focus; 21/21 selected negative controls rejected. Cumulative P01–P10 82/300 rechecked, 156 lines, 82 keys, 46 transfer cards, 48 reading checks, 21 grammar checks, 72 selected control trials. Three actual private source hashes match, 16/16 PDF row images and CEDICT lines, PDF386–388 reopened; selected Chinese-Chinese sources checked with direct-open limitations. GC05 小— evidence gap, time-class label/context clarification, null and tone/orthography boundaries recorded; all proposals unapplied. Exact QA-only parent `d0b3c9259ec62f3fd534ac7823c7d2d91cd9fa759558874add30d42b736d333c`: [#954](https://github.com/phavathag/phanvanthang/actions/runs/48170337680) / [#955](https://github.com/phavathag/phanvanthang/actions/runs/48170348349) attempt1 completed success, 286/286 test and 67/67 browser each; both Chromium/WebKit setup, normal/PWA Hanzi, offline/update, seal and upload readback. No apt Ign in these runs; prior #953 cancellations retained, upstream cause not proven. New docs-only CI pending. No source draft, runtime or release gate changes.

## 2026-12-09 — QA-only CI browser setup budget mitigation

Exact I5 parent [#952](https://github.com/phavathag/phanvanthang/actions/runs/48091738554) PASS 286/67; [#953](https://github.com/phavathag/phanvanthang/actions/runs/48091759476) attempts 1–3 cancelled during WebKit apt setup at ~20m job cap; test PASS each. [Diagnostics](docs/PROJECT_STATE.md#2026-12-09--ci-browser-setup-budget-mitigation). Bound browser job at 60m and setup steps at 20m/30m; commands/assertions and runtime/content unchanged; no retries/bypass. Static inverse diff and step/checkout parity verified; changed workflow CI pending. No P09–P10 until exact push+PR PASS; no release gate lifted.

## 2026-12-08 — HSK1 I5 author audit P01–P08 checkpoint

[Audit](docs/HSK1_SEMANTIC_AUDIT_I5_P01_P08.md) / [JSON](docs/HSK1_SEMANTIC_AUDIT_I5_P01_P08.json). I5 partial author audit P01–P08: 66 distinct target words (not new), 117 lines, 66 keys, 36 transfer cards, 34 reading checks, 14 grammar checks, 17 number examples, 4 half checks, 51/51 selected negative controls rejected across four actual author sessions. Four exact source blobs rechecked; public Chinese dictionaries selectively reopened, not all words. All proposals unapplied. Exact I4 0b2c05ba1131a545727e7fe6985b022bcca76c2a836ce454553adf2eafb66e8f: [#950](https://github.com/phavathag/phanvanthang/actions/runs/48088365543) and [#951](https://github.com/phavathag/phanvanthang/actions/runs/48088385561) attempt 1 completed success, 286/286 test and 67/67 browser each. Issue #3 remains closed for verified QA mitigation, historical failures retained. I5 tranche CI pending at commit. No runtime/content import/approval.

## 2026-12-08 — HSK1 I4 integrated task evidence audit

[Audit](docs/HSK1_INTEGRATED_TASK_EVIDENCE_I4.md) / [JSON](docs/HSK1_INTEGRATED_TASK_EVIDENCE_I4.json). 38/59 explicit task tags unchanged; 21 untagged IDs have bounded anchors (19 D, 2 H: T01.3/T12.3); 62 groups/175 reference occurrences, 10/10 negative controls, 30 source pins and 16 I1 batch pins rechecked. One preflight GP05 pin transcription corrected against exact Git blob; no source edits. Overlay replay 26 records/18 changes ends 59P/0S/0G unchanged. Scope bounded, no competence/approval/import or runtime change. Exact I3 `74d94b4c0b4f3a94de0c11df148f8abf4829a1f98bfe70181b9df09a54b70cbd`: [#948 attempt 2](https://github.com/phavathag/phanvanthang/actions/runs/48081200126/attempts/2) / [#949 attempt 1](https://github.com/phavathag/phanvanthang/actions/runs/48081212982/attempts/1) both completed success (286 test / 67 browser steps each), native backup download, Hanzi normal/PWA, PWA update and sealed artifact readback. #948 attempt 1 cancelled during WebKit system dependency fetch before application regression; history retained. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) closed as verified QA mitigation; #944/#588 retained, historical root cause not proven. I4 CI pending at commit.

## 2026-12-08 — HSK1 I3 early character/grammar evidence

[Audit](docs/HSK1_EARLY_EVIDENCE_I3.md) / [JSON](docs/HSK1_EARLY_EVIDENCE_I3.json). I3 early evidence: 71/71 recognition and 50/50 scheduled shared-writing glyphs occur in same-session words (135 links); 32 writing rows in Foundation glyph scope, 18 entry-only, no new assets or stroke approval. Combined I1/I3: 246/246 recognition IDs and 95/100 scheduled shared-writing IDs have explicit-row or word-occurrence evidence (different evidence types); five writing IDs deferred. Eight unapplied R1 check candidates for I1 gaps (6 early + 2 P01); 66 existing structured checkpoint IDs + 8 separate candidates = proposed 74/74, not applied. One declared formula support, zero undeclared future tokens, 17/17 Python negative controls. 300/300 actual vocabulary unchanged. Reopened local precommit ZIP, CRC/member SHA-256 and exact private-source Python verifier PASS; rebuilt candidate from exact GitHub pins, compact FNV match 0299d130265c20d2; status/gate metadata only differ. Renders inspected in prior author session. No original content pin changes. I2 proposals remain unapplied; no new score/audio/learner/asset/IME/approval.

[#946](https://github.com/phavathag/phanvanthang/actions/runs/48077352577)/[#947](https://github.com/phavathag/phanvanthang/actions/runs/48077375235) exact QA-only parent test/browser PASS (286/67 each), both native backup downloads, Hanzi, PWA normal/update and artifact readback. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) mitigation verified for these runs; retain #944/#588 failures, historical cause not proven. Keep tracking open pending I3 regression evidence; no longer blocks this docs-only I3 commit. I3 CI pending. No runtime/import/merge/deploy.

## 2026-12-08 — Pace Chromium backup regression requests and correlate lifecycle

Exact I2 parent: [#944](https://github.com/phavathag/phanvanthang/actions/runs/48074257491) test PASS/browser FAIL (native download timeout), [#945](https://github.com/phavathag/phanvanthang/actions/runs/48074267134) all PASS. Failure retained; no rerun. Local Chromium 144.0.7559.96, exact pinned study-backup.ts, compiled TS in about:blank synthetic fixture: initial run hit tool execution limit; subsequent unpaced diagnostic 10 real saved-file readbacks, request 11 at page time 738 ms (first 192 ms) returned anchor, active user gesture, no native event in 30 s, URL revoked at 1738 ms. [Blink source: burst limit 10](https://chromium.googlesource.com/chromium/src/+/367e6b86b25babd39bb5e7c962dea15bbbba293c/third_party/blink/renderer/core/frame/local_frame.cc) and [one-second reset](https://chromium.googlesource.com/chromium/src/+/a1c9218b7404043e334327f5469a6dd290a37585/third_party/blink/renderer/core/frame/local_frame.cc) explain reproduced throttle; exact installed tag retrieval unavailable. Fresh controlled experiment with 200 ms between request starts: 40/40 native files parsed and matched expected JSON (20 each 375/320px), event latency 10–73 ms, all tracked URLs released, bounded history 32. Strong CI hypothesis, not retrospective proof of #944/#588.

QA-only change: learning-browser.py waits at least 200 ms after previous successful export completion before next Chromium test click; WebKit unchanged cadence. No retry, timeout extension, in-memory fallback, skipped assertions, app timing or schema change. Still require exact native download filename, saved-file readback, existing parity and exactly one native event; per-URL numeric/boolean lifecycle metadata (32 rows max, no URL/body logging), request ordinal, viewport, elapsed/gap and native event delta on timeout. Six Node probe tests PASS locally; both JS blobs byte-match local tests. Full modified browser integration not run locally; exact new CI required. [Issue #3](https://github.com/phavathag/phanvanthang/issues/3) remains OPEN. Dev.20.97 runtime/candidate and content pins unchanged. No I3 commit; exact new CI pending.

## 2026-12-08 — HSK1 source reconciliation I2

[I2](docs/HSK1_SEQUENCE_SOURCE_RECONCILIATION.md) / [JSON](docs/HSK1_SEQUENCE_SOURCE_RECONCILIATION.json). I2 source reconciliation: 241/241 P exact CEDICT locator/reading projection fingerprint match, 24/24 entry surfaces at recorded locators, 7 support + 3 composed locators opened, 3 Foundation Pinyin flags classified, 17/17 missing level labels visually confirmed, 12/12 associations classified (2 existing JSON, 8 explicit MD, 2 editorial contextual), 0 undeclared future token in mapped lines, 1 declared support, 10 V8 rejects. Proposals only, not applied; all prior content pins preserved. 300/300 actual vocabulary unchanged, no approval. Three private source SHA-256 match; 20 selected PDF rows rendered/viewed. FNV transfer comparison not cryptographic proof; entry readingRaw equality not claimed; full Foundation locators/semantics/orthography remain pending. 不客气 base/spoken; 没关系 word boundary; 女儿 apostrophe. No CT17/overlay change. [#942](https://github.com/phavathag/phanvanthang/actions/runs/48072264416)/[#943](https://github.com/phavathag/phanvanthang/actions/runs/48072272814) exact parent PASS; I2 CI pending. No runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 full sequence inventory I1 (structural)

[Audit](docs/HSK1_SEQUENCE_INVENTORY_AUDIT.md) / [JSON](docs/HSK1_SEQUENCE_INVENTORY_AUDIT.json). Actual inventory: 300/300 official vocabulary (35 Foundation + 24 entry + 241 P; composite 十一 excluded), no duplicate/missing; 16 JSON drafts/31 P sessions, 895 ordinary lines, 241 keys, 284 roles, 142 reading cards/499 checks, 143 grammar checks, 109 contrasts. 119 prior pins. Source text compare: P241 surfaces/Pinyin/POS/pages match, 17 missing level metadata; three Foundation Pinyin differences. No reference/key/Hanzi projection issues in tested fields; 8 declared support uses, 12 lines with unassigned session under tested fields. Actual explicit P recognition 175/246 and writing 45/100; early 71 recognition/50 shared-writing scheduled, not verified explicit rows here; five writing deferred. 68 P grammar checkpoints + 6 early scheduled = 74 editorial units; 66 with structured checks, 8 without. 38/59 explicit task rehearsal tags; existing overlay 59P/0S/0G unchanged, absence of tags not proof of missing activities. Source hashes match; source locator metadata 241/241 present, exact CEDICT bulk lookup pending. Not semantic or independent approval. [#940](https://github.com/phavathag/phanvanthang/actions/runs/48068740613)/[#941](https://github.com/phavathag/phanvanthang/actions/runs/48068759137) exact parent PASS; I1 CI pending. No CT17/runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P31 R2 work schedule, roles and split morphology

[R2](docs/HSK1_SEQUENCE_P31.md) / [JSON](docs/HSK1_SEQUENCE_P31.json): 5/6/2 source rows, 54 lines (48 utterances + 6 labels; 44 old stable)/5 keys, 54 lexical Pinyin projections + 2 full split-example projections, 18 roles/9 pairs, 14 reading/48 checks, 10 R1 checks/2 checkpoints, 15 contrasts, 36 V8 rejects. 300/300 initial vocabulary content by sequence; not approval. [#938](https://github.com/phavathag/phanvanthang/actions/runs/48066684669)/[#939](https://github.com/phavathag/phanvanthang/actions/runs/48066697383) exact parent PASS; new R2 CI pending. P31 R2: job vs destination vs current location, scheduled work vs busy/employment, arrival/start and elapsed vs travel duration, split-example source-ID projections, yī jiā vs spoken yì jiā, family occupations independent of workplace scene; RC06 field corrected to arrivalPlace, RC30 unknown workplace. 工/作 stroke evidence retained. T14/CT14 reference-only; 59P/0S/0G unchanged. Sequence V1 planned 300 vocabulary/246 recognition/95 shared writing; five deferred, actual corpus union audit pending. No CT17/runtime/import/approval/independent/audio/learner/merge/deploy.

## 2026-12-08 — HSK1 P31 work and work-hour draft

[Lessons](docs/HSK1_SEQUENCE_P31.md) / [JSON](docs/HSK1_SEQUENCE_P31.json): 5/6/2 source rows, 44 lines (38 utterances + 6 labels)/5 keys, 44 lexical Pinyin projections + 2 bounded separable demos, 16 roles/8 pairs, 9 reading/29 checks, 10 R1 checks/2 checkpoints, 10 context contrasts, 32 V8 rejects. 300/300 initial vocabulary content by sequence; not approval. [#936](https://github.com/phavathag/phanvanthang/actions/runs/48063442373)/[#937](https://github.com/phavathag/phanvanthang/actions/runs/48063451556) exact parent PASS; new CI pending. P31 工作/公司/上班/下班/忙; contextual start/end vs arrival, job vs workplace/current location, two bounded split morphology demos, 2 shared HSK1–2 writing stroke codes; T14/CT14 reference-only, no overlay increase. Sequence V1 set integrity: 300 vocabulary, 246 recognition, 95/100 scheduled shared writing; five deferred per existing plan, not a full corpus audit. No CT17/runtime/import/approval/independent/audio/learner/merge/deploy.

## 2026-12-08 — HSK1 P29/P30 R2 role, time and orthography review

[R2](docs/HSK1_SEQUENCE_P29_P30.md) / [JSON](docs/HSK1_SEQUENCE_P29_P30.json): 15/9/0 source rows, 86 lines (78 utterances + 8 labels; 76 old IDs stable, 1 targeted orthography correction)/15 keys, 86 lexical Pinyin projections, 30 roles/15 pairs, 19 reading/64 checks, 6 R1 checks/1 checkpoint, 18 context contrasts, 1 task phrase exception, 36 V8 rejects. 295/300 initial content, not approval. [#934](https://github.com/phavathag/phanvanthang/actions/runs/48061270592)/[#935](https://github.com/phavathag/phanvanthang/actions/runs/48061282871) exact parent PASS; R2 CI pending. 看病 two contextual roles, today/tomorrow scope, visiting vs exam, nonexclusive preferences, independent R03/R08 labels; 多休息 task-only exception, D50 kànle orthography vs kàn le token teaching. No CT17/runtime/import/approval/independent/audio/learner/merge/deploy.

## 2026-12-08 — HSK1 P29/P30 illness, visiting and leisure draft

[Lessons](docs/HSK1_SEQUENCE_P29_P30.md) / [JSON](docs/HSK1_SEQUENCE_P29_P30.json): 15/9/0 source rows, 76 lines (68 utterances + 8 labels)/15 keys, 76 lexical Pinyin projections, 28 roles/14 pairs, 12 reading/43 checks, 6 R1 checks/1 checkpoint, 12 context contrasts, 35 V8 rejects. 295/300 initial content, not approval. [#932](https://github.com/phavathag/phanvanthang/actions/runs/48058029210)/[#933](https://github.com/phavathag/phanvanthang/actions/runs/48058039858) exact parent PASS; new CI pending. 病 noun/verb, 看病 patient/doctor, 时候 and 主谓短语, leisure preferences, plans and labels. Artificial medical dialogues only; no CT17/runtime/import/approval/independent/audio/learner/merge/deploy.

## 2026-12-08 — HSK1 P27/P28 R2 location, transport and weather

[R2](docs/HSK1_SEQUENCE_P27_P28.md): 12/9/0 source rows, 74 lines (66 utterances + 8 labels; 66 old stable)/12 keys, 74 lexical Pinyin projections, 26 roles/13 pairs, 15 reading/59 checks, 6 R1 checks/1 checkpoint, 12 context contrasts, 29 V8 rejects. 280/300 initial content, not approval. [#930](https://github.com/phavathag/phanvanthang/actions/runs/48054489189)/[#931](https://github.com/phavathag/phanvanthang/actions/runs/48054496048) exact parent PASS; R2 CI pending. Clarify residence/current location, retrospective/current rain, separate snow panel, independent plan/arrival labels and shared preference-role scene. No runtime/import/approval/independent/audio/learner/merge/deploy.

## 2026-12-08 — HSK1 P27/P28 transport, lodging and weather draft

[Lessons](docs/HSK1_SEQUENCE_P27_P28.md) / [JSON](docs/HSK1_SEQUENCE_P27_P28.json): 12/9/0 source rows, 66 lines (58 utterances + 8 labels)/12 keys, 66 lexical Pinyin projections, 27 selected boundary checks, 24 roles/12 pairs, 10 reading/42 checks, 6 R1 checks/1 checkpoint, 8 context contrasts, 35 V8 rejects on initial stage and 3 targeted readback rejects after residence-pair correction. 280/300 initial content, not approval. #928/#929 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P25/P26 R2 arrival, taxi and ownership

[R2](docs/HSK1_SEQUENCE_P25_P26.md): 15/17/1 source rows, 1 stroke code, 96 lines/15 stable keys (77 old), 96 lexical Pinyin projections, 45 selected boundary checks, 32 roles/16 pairs, 17 reading/65 checks, 16 R1 checks/3 checkpoints, 13 context contrasts, 40 V8 rejects. 268/300 initial content, not approval. #926/#927 exact test/browser PASS; R2 CI pending. Corrected morning arrival and taxi pair; ownership, garment price and location confirmation. Next P27/P28 after exact CI; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P25/P26 clothing, pets, travel and directions draft

[Lessons](docs/HSK1_SEQUENCE_P25_P26.md) / [JSON](docs/HSK1_SEQUENCE_P25_P26.json): 15/17/1 source rows, 1 stroke code, 77 lines (67 utterances + 10 labels)/15 keys, 77 lexical Pinyin projections, 34 selected boundary checks, 26 roles/13 pairs, 10 reading/37 checks, 11 R1 checks/3 checkpoints, 9 context contrasts, 34 V8 rejects. 268/300 initial content, not approval. #924/#925 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P23/P24 R2 shopping stock, total price and labels

[R2](docs/HSK1_SEQUENCE_P23_P24.md#10-r2--rà-soát-mua-hàng-giá-và-lượng-từ): 17/13/1 source rows, 1 stroke code, 92 lines/17 stable keys (78 old), 92 lexical Pinyin projections, 13 selected boundary/scope checks, 26 roles/13 pairs, 14 reading/55 checks, 16 R1 checks/3 checkpoints, 11 context contrasts, 39 V8 rejects. 253/300 initial content, not approval. #922/#923 exact test/browser PASS; R2 CI pending. GC08/D01 corrections, explicit total and current stock, hidden notes and shuffled labels. Next P25/P26 after exact CI; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P23/P24 shopping, prices and choices draft

[Lessons](docs/HSK1_SEQUENCE_P23_P24.md) / [JSON](docs/HSK1_SEQUENCE_P23_P24.json): 17/13/1 source rows, 1 stroke code, 78 lines (66 utterances + 12 labels)/17 keys, 78 lexical Pinyin projections, 9 selected boundary checks, 20 roles/10 pairs, 9 reading/38 checks, 13 R1 checks/3 checkpoints, 8 context contrasts, 37 V8 rejects. 253/300 initial content, not approval. #920/#921 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P21/P22 R2 meal companions, degree and food context

[R2](docs/HSK1_SEQUENCE_P21_P22.md#10-r2--rà-soát-ba-bữa-sở-thích-và-nấu-ăn): 16/8/1 source rows, 1 stroke code, 77 lines/16 stable keys (65 old), 77 lexical Pinyin projections, 23 selected boundary checks, 26 roles/13 pairs, 14 reading/49 checks, 12 R1 checks/3 checkpoints, 11 context contrasts, 39 V8 rejects. 236/300 initial content, not approval. #918/#919 exact test/browser PASS; R2 CI pending. GC07 target 还 corrected; source-bounded culture note, no coverage increase. Next P23/P24 after exact CI; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P21/P22 meals, preferences and cooking draft

[Lessons](docs/HSK1_SEQUENCE_P21_P22.md) / [JSON](docs/HSK1_SEQUENCE_P21_P22.json): 16/8/1 source rows, 1 stroke code, 65 lines (55 utterances + 10 labels)/16 keys, 65 lexical Pinyin projections, selected erhua/做饭 boundaries, 16 roles/8 pairs, 8 reading/29 checks, 7 R1 checks/3 checkpoints, 8 context contrasts, 35 V8 rejects. 236/300 initial content, not approval. #916/#917 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P19/P20 R2 aspect, classifiers and food labels

[R2](docs/HSK1_SEQUENCE_P19_P20.md#10-r2--rà-soát-thể-của-hành-động-và-ăn-uống): 13/13/2 source rows, 2 stroke codes, 69 lines/13 stable keys (60 old; Q04 stem fixed), 69 lexical Pinyin projections, 15 selected le boundaries, 1 grammar-only 杯/10 uses, 22 roles/11 pairs, 10 reading/37 checks, 19 R1 checks/10 checkpoints, 10 context contrasts, 40 V8 rejects. 220/300 initial content, not approval. #914/#915 exact test/browser PASS; R2 CI pending. Corrected T15.3, Q04 stem and out-of-scope Pinyin note; next P21/P22 after exact CI. No runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P19/P20 perception, aspect and food draft

[Lessons](docs/HSK1_SEQUENCE_P19_P20.md) / [JSON](docs/HSK1_SEQUENCE_P19_P20.json): 13/13/2 source rows, 2 stroke codes, 60 lines (54 utterances + 6 labels)/13 keys, 60 lexical Pinyin projections, 11 selected le boundary checks, 1 grammar-only 杯 token/7 uses, 16 roles/8 pairs, 5 reading/17 checks, 14 R1 checks/10 checkpoints, 8 context contrasts, 35 V8 rejects. 220/300 initial content, not approval. #912/#913 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P17/P18 R2 intentions, messages and phone dialogue

[R2](docs/HSK1_SEQUENCE_P17_P18.md#10-r2--rà-soát-cảm-xúc-nhu-cầu-và-điện-thoại): 16/12/2 rows, 2 stroke codes, 55 lines/16 stable keys (44 old), 55 lexical Pinyin projections, 20 roles/10 contrast pairs, 8 reading/26 checks incl guided message and call/hand-over dialogue, 15 R1 checks/10 checkpoints, 9 context contrasts, 35 V8 rejects. 207/300 initial content, not approval. #910/#911 exact test/browser PASS; R2 CI pending. Next P19/P20 after exact CI; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P17/P18 emotions and phone interaction draft

[Lessons](docs/HSK1_SEQUENCE_P17_P18.md) / [JSON](docs/HSK1_SEQUENCE_P17_P18.json): 16/12/2 source rows, 2 stroke codes, 44 lines/16 keys, 44 lexical Pinyin projections, 14 roles/7 contrast pairs, 4 reading/12 checks, 12 R1 checks/10 checkpoints, 6 context contrasts, 31 V8 rejects. 207/300 initial content, not approval. #906–909 exact test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P15/P16 R2 modal overlap and request dialogue

[R2](docs/HSK1_SEQUENCE_P15_P16.md#10-r2--rà-soát-năng-lực-và-lời-đề-nghị): 17/13/4 rows, 4 stroke codes, 46 lines/17 stable keys (38 old), 46 lexical Pinyin projections, 16 roles/8 contrast pairs, 2 guided character-reference cases, 5 reading/16 checks, 10 R1 checks, 6 context contrasts, 36 V8 rejects. 191/300 initial content, not approval. #906/#907 exact test jobs PASS; full browser completion not established; R2 CI pending. Next P17/P18 after CI. No runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P15/P16 school levels and requests draft

[Lessons](docs/HSK1_SEQUENCE_P15_P16.md) / [JSON](docs/HSK1_SEQUENCE_P15_P16.json): 17/13/4 source rows, 4 stroke codes, 38 lines/17 keys, 38 lexical Pinyin projections, 12 roles/5 contrast pairs, 4 reading/12 checks, 7 R1 checks, 4 context contrasts, 27 V8 rejects. 191/300 initial content, not approval. #904/#905 exact test/browser PASS; new CI pending. Next R2, no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P13/P14 R2 contextual and timetable review

[R2](docs/HSK1_SEQUENCE_P13_P14.md#10-r2--rà-soát-sinh-hoạt-và-việc-học): 17/9/2 rows, 45 lines/17 keys, 45 lexical Pinyin projections, 9 clocks, 12 roles/4 contrast pairs, 5 reading/17 checks, 7 R1 checks, 4 context contrasts, 31 V8 rejects; 174/300 initial content, not approval. #902/#903 exact test/browser jobs PASS; R2 CI pending. Next P15/P16 after exact CI. No import/runtime/approval/independent/audio/learner.


## 2026-12-08 — HSK1 P13/P14 daily routine and study draft

- [Lessons](docs/HSK1_SEQUENCE_P13_P14.md) / [JSON](docs/HSK1_SEQUENCE_P13_P14.json): 17/9/2 source rows, 2 stroke codes, 37 lines/17 keys, 7 routine-clock projections, 8 roles, 4 reading/12 checks, 7 R1 checks, 4 context contrasts, 28 V8 rejects. 174/300 initial content, not approval. Exact baseline #898–901 test/browser PASS; new CI pending. Next R2; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P11/P12 R2 calendar boundary and time clarification

- [R2](docs/HSK1_SEQUENCE_P11_P12.md#10-r2--rà-soát-lịch-và-hẹn-giờ): 16/7/4, 45 lines/16 keys, 29 projections, 2 early-late/2 clarification/2 grammar contrasts, 10 roles/5 reading/15 checks/5 grammar, 30 negatives. #896/#897 full PASS, #898/#899 tests PASS browsers pending, new CI pending. Next P13/P14; no runtime/import/approval/independent/audio/learner.

## 2026-12-08 — HSK1 P11/P12 author-side calendar and day-period draft

- [Lessons](docs/HSK1_SEQUENCE_P11_P12.md) / [JSON](docs/HSK1_SEQUENCE_P11_P12.json): 16 words/7 recognition/4 writing, 36 lines, 16 keys, 21 date/year/period projections, 8 role cards/4 reading/12 checks/5 grammar checks, 27 negatives. 157/300 initial content only. #894/#895 full PASS, #896/#897 tests PASS browser pending; new CI pending. Next P11/P12 R2; no import/approval/runtime/merge/deploy.

## 2026-12-08 — HSK1 P09/P10 R2 location and duration review

- [R2](docs/HSK1_SEQUENCE_P09_P10.md#10-r2--rà-soát-vị-trí-thời-lượng-và-thứ-tự): 16 words/7 recognition/5 writing, 39 lines, 5 duration syntax corrections stable IDs, 16 keys, 18 projections/7 mixed/3 focus cases, 10 role cards, 4 reading/14 checks, 7 grammar checks, 28 negatives. #894/#895 tests PASS browser pending; new CI pending. Next P11/P12, no approval/import/runtime/independent/audio/learner.

## 2026-12-08 — HSK1 P09/P10 author-side lesson draft

- [Lessons](docs/HSK1_SEQUENCE_P09_P10.md) / [JSON](docs/HSK1_SEQUENCE_P09_P10.json): 16 targets/7 recognition/5 writing, 34 lines, 16 questions, 14 time/ordinal projections, 8 role cards, 4 reading/12 checks/7 grammar checks, 27 negative controls. 141/300 initial content only. #892/#893 full PASS, new CI pending. Next P09/P10 R2; no import/approval/runtime/merge/deploy.

## 2026-12-08 — HSK1 P07/P08 R2 number and position review

- [R2](docs/HSK1_SEQUENCE_P07_P08.md#9-r2--rà-soát-số-lượng-và-phương-vị): 17 vocab/15 recognition/10 shared writing, 33 lines/17 numeral examples, 4 half cases, 10 role cards/2 scenes, 4 reading cards/12 checks and 6 grammar checks; neutral context, stable options/keys; 27 negatives. #888–891 full PASS, new CI pending. No independent/audio/learner/approval/import. Next P09/P10.

## 2026-12-08 — HSK1 P07/P08 author-side lesson draft

- [Lessons](docs/HSK1_SEQUENCE_P07_P08.md) / [JSON](docs/HSK1_SEQUENCE_P07_P08.json): 17 targets, 15 recognition/10 shared writing, 31 token lines, 11 numeral examples, 17 questions, 8 role cards/4 reading cards/12 checks/6 grammar checks, 25 V8 rejects. 125/300 initial content, not completion. #886/#887 full PASS; #888/#889 tests PASS browser pending; new CI pending. Next P07/P08 review; no runtime/import/approval/merge/deploy.

## 2026-12-08 — HSK1 P05/P06 R2 author-side recheck and deictic transfer

- [R2](docs/HSK1_SEQUENCE_P05_P06.md#9-r2--rà-soát-và-mốc-chỉ-định): 16 vocab/13 recognition/0 new writing/11 earlier writing, 28 lines/16 keys retained, 6 usage/10 line/5 question clarifications, 1 shared scene, 10 transfer cards, 12 reading checks/4 cards, 3 grammar checks, 23 negatives. #884/#885 full PASS, #886/#887 tests PASS browser pending; R2 CI pending. No approval/import/independent/audio/learner. Next P07/P08.

## 2026-12-08 — HSK1 P05/P06 author-side lesson draft

- [Lessons](docs/HSK1_SEQUENCE_P05_P06.md) / [JSON](docs/HSK1_SEQUENCE_P05_P06.json): 16 targets, 13 recognition/0 new shared writing, 28 lines/16 questions/8 role cards, 4 reading cards/10 checks, 3 grammar checks; 22 negative controls. 108/300 initial content, no approval. #882/#883 full PASS, #884/#885 tests PASS browser pending, new CI pending. Next P05/P06 review; no runtime/import/merge/deploy.

## 2026-12-08 — HSK1 P03/P04 R2 author-side recheck and structured reading

- [R2](docs/HSK1_SEQUENCE_P03_P04.md#8-r2--rà-soát-và-đọc-hiểu-có-dữ-kiện): 16 vocab/13 recognition/5 writing/5 strokes rechecked, 2 word/8 line/4 question clarifications, 31 lines including 2 new reading-only and 2 teaching, 4 reading cards/10 checks, 5 grammar checks, 22 controls rejected. Keys/plan stable; #880/#881 full PASS, #882/#883 tests PASS browser pending; new CI pending. No independent/audio/learner or import/approval. Next P05/P06.

## 2026-12-08 — HSK1 P03/P04 author-side lesson draft

- [Lessons](docs/HSK1_SEQUENCE_P03_P04.md) / [JSON](docs/HSK1_SEQUENCE_P03_P04.json): 16 source-checked vocab, 13 recognition/5 shared writing, 27 model lines, 16 questions, 8 transfer cards, 17 V8 controls. 92/300 initial content, not approval. #878/#879 PASS; #880/#881 tests PASS, browser pending; new CI pending. No runtime/import/merge/deploy. Next bounded review.

## 2026-12-08 — HSK1 P01/P02 R2 author-side recheck

- [R2](docs/HSK1_SEQUENCE_P01_P02.md#7-r2--rà-soát-nguồn-pinyin-và-chuyển-giao): 17 exact vocab/11 recognition/6 writing/6 stroke checks, 2 usage and 8 question clarifications (keys stable); 20 Pinyin candidates, 5 transfer lines, 8 role cards; 15 rejects. No independent/audio/learner evidence; #878/#879 exact tests PASS, browser pending, R2 CI pending. Next P03/P04; no import/approval/runtime/merge/deploy.

## 2026-12-08 — HSK1 P01/P02 author-side lesson draft

- [Lessons](docs/HSK1_SEQUENCE_P01_P02.md) / [JSON](docs/HSK1_SEQUENCE_P01_P02.json): 17 source-checked words, 17 lexical examples/3 additional lines/17 written checks, 11 recognition/6 shared writing exposures, audio:null and open practice. 13 V8 controls rejected, no new packet or permanent checker. Exact #876/#877 PASS; new CI pending. No runtime/import/approval; next linguistic and orthography review.

## 2026-12-08 — HSK1 source scope and curriculum sequence V1

- [Plan](docs/HSK1_CURRICULUM_SEQUENCE.md) / [JSON](docs/HSK1_CURRICULUM_SEQUENCE.json): 41 intro slots, 300 vocab/246 recognition/100 shared writing HSK1–2, 74 R1/59 objectives, 235 bridge lexical rows. Direct PDF/hash checks, 300 headwords found (not meaning review), 9 V8 controls. Exact #874/#875 PASS; new CI pending. P01–P02 next; no runtime/approval/import/merge/deploy.

## 2026-12-08 — HSK1 residual scope audit after CT16

- [Audit](docs/HSK1_COMMUNICATIVE_RESIDUAL_AUDIT.md): 59/59 rows, 11 A / 48 B, 26 transitions replayed, 59P/0S/0G unchanged; proposed transfer/evidence checks and prioritized reuse, not new learner content or approval. Exact parent #872/#873 4/4 jobs PASS, new CI pending. No runtime/merge/deploy/import.

## 2026-12-08 — CT16 review, compact kit and initial coverage closure

- CT16 actual report: 8 pairs/16 cards/64 fields compatible, no mandatory edits; 下课/后 are HSK1, 下课后 derived phrase, no extra official entry. Compact 26-entry kit exporter 63/16/25 checks PASS local. [CT16 overlay](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT16.json) 59P/0S/0G across 59 objectives/15 groups, shared checker core 21 existing +9 target mutations PASS in V8; no extra checker or automatic approval.
- Exact #868–871 all jobs PASS; #870/#871 exact CT16 Node/packet, chain, retired-file guard, browser PWA normal/update/sealed readback PASS. New exact CI pending. [Details](docs/HSK1_TASK_BRIDGE_14.md). Next residual audit, then full curriculum sequencing; no import/runtime changes.

## 2026-12-08 — CT16 compact school and after-class introduction draft

- [CT16](docs/HSK1_TASK_BRIDGE_14.md): 21 terms, 8 shared pairs stored once, 16 cards/64 references; 22 controls V8 PASS, 10 pins and exact packet. No review/kit/audio/approval yet; 58P/1S/0G unchanged.
- Exact parent `d6b75469bca3561960740db5b71fb62c0793656d34a70975e5eb372b55bdc160` [#868](https://github.com/phavathag/phanvanthang/actions/runs/47976037315)/[#869](https://github.com/phavathag/phanvanthang/actions/runs/47976043126) 4/4 whole jobs completed/success: test 147173513142/147173529865, browser 147173512810/147173530274. Real Node coverage-chain, retired-file guard, CT15 exporter/exact ZIP and packet, accessibility/learning/PWA normal/update and sealed artifact readback PASS. New exact CI pending. Runtime and prior pins unchanged; no merge/deploy.

## 2026-12-08 — CT15 review, compact field kit and coverage

- CT15 actual report: 10 pairs/16 cards/80 fields compatible; retain 面条儿 official form and accept 面条 in context; no mandatory edits. Compact 26-entry kit exporter 59/15/25 checks PASS local. [Overlay CT15](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT15.json) 58P/1S/0G, shared checker V8 21 existing +8 target mutations PASS, no extra checker.
- Exact #864–867 all jobs PASS; #866/#867 exact CT15 Node/packet, chain, retired-file guard, browser PWA normal/update/sealed readback PASS. New exact CI pending. [Details](docs/HSK1_TASK_BRIDGE_13.md). Next CT16; no approval/import/runtime changes.

## 2026-12-08 — CT15 compact meal and cooking-ability introduction draft

- [CT15](docs/HSK1_TASK_BRIDGE_13.md): 15 terms, 10 fact/model pairs stored once, 16 cards/80 references; 22 controls V8 PASS, 9 pins and exact neutral projection. No audio, kit, review or approval yet; 57P/2S/0G unchanged.
- Exact parent `2ea8b7701431dd7ee5ce02017b8639420a48728dd0d252573f3a5d1b42004f39`, [#864](https://github.com/phavathag/phanvanthang/actions/runs/47972839900)/[#865](https://github.com/phavathag/phanvanthang/actions/runs/47972846413): 3/4 jobs completed/success at observation. test 147162931753 completed/success; browser 147162932147 in_progress; test 147162954870 completed/success; browser 147162955318 completed/success. Both test jobs PASS cumulative coverage-chain, retired history guard, CT14 exporter, exact kit ZIP and neutral packet. Browser jobs not all complete; no cross-SHA PASS. New exact CI pending. Runtime and earlier pins unchanged; no merge/deploy.

## 2026-12-08 — CT14 review, compact field kit and coverage

- CT14 received report, 上班 confirmed HSK1; preserve exact source/checker/packet. Add compact 30-entry kit exporter, 45/14/29 checks PASS local. Add [CT14 overlay](docs/HSK1_COMMUNICATIVE_COVERAGE_DELTA_CT14.json), 57P/2S/0G, shared checker V8 PASS (21 existing and 7 CT14 mutations); no extra checker.
- Exact #860/#861 4/4 whole jobs PASS; #862 whole jobs PASS, #863 test and browser accessibility/learning/PWA normal PASS, update/readback pending at last observation. New exact CI pending. [Details](docs/HSK1_TASK_BRIDGE_12.md). Next CT15; no approval/import/runtime changes.


## 2026-12-08 — CT14 work information draft

- Add [CT14](docs/HSK1_TASK_BRIDGE_12.md) for T14.1–3: 22 official words, 4 questions, 8 cards, 32 responses reused for listening and introduction, no separate duplicate transcript. 20 controls V8 PASS, 8 pins, exact neutral projection; audio:null, no review/approval/import yet.
- #860/#861 exact test jobs passed including cumulative checker and retired-reference guard; browser PWA/readback pending. New CI pending. Runtime and pinned baseline/overlays unchanged; no merge/deploy.


## 2026-12-08 — CT13 coverage and repository housekeeping

- Editorial coverage: CT13 T02.3/T02.4 S→P, 54P/5S/0G; unchanged draft, source/checker/kit and prior overlays. Reusable overlay chain and 21 negative controls in V8. Exact new CLI/CI pending.
- Repository hygiene: remove four verified duplicate historical copies (3,086,369 bytes) from current tree only; preserve originals at commit `0e8bcdf4064e1946b48cfa57b68a9ca8c5f8c410f840cdde100c8d1c6f760a65`; compact README/HANDOFF/PROJECT_STATE/ROADMAP/CHANGELOG and retain historical headings in the journals. Add root ignore rules and retired-name CI guard. No runtime/dependency/storage/learner/production changes.
- Exact previous #858/#859 4/4 jobs PASS. [Details](docs/PROJECT_STATE.md). Next CT14 after exact CI and lexical/grammar audit.

## Lịch sử nguyên văn

Bản đầy đủ ngay trước lần dọn dẹp: commit [ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/docs/HANDOFF.md). Không tạo thêm bản sao toàn văn trong cây hiện hành; các liên kết cố định giữ nguyên dữ liệu lịch sử. [CHANGELOG nguyên văn](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md). Không dùng lịch sử thay trạng thái hiện tại.

## 2026-12-08 — HSK1 CT13 — actual text review adjudication, lexical level control and event practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct13--actual-text-review-adjudication-lexical-level-control-and-event-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 11 — CT13 event introduction and public invitation notices

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-11--ct13-event-introduction-and-public-invitation-notices).

## 2026-12-08 — HSK1 bounded CT12 coverage delta and CT13 preflight

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-bounded-ct12-coverage-delta-and-ct13-preflight).

## 2026-12-08 — HSK1 CT12 — actual text review adjudication and location practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct12--actual-text-review-adjudication-and-location-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 10 — CT12 signs, location confirmation and place introduction

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-10--ct12-signs-location-confirmation-and-place-introduction).

## 2026-12-08 — HSK1 bounded communicative coverage delta CT08–CT11

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-bounded-communicative-coverage-delta-ct08ct11).

## 2026-12-08 — HSK1 CT11 — actual text review adjudication and travel practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct11--actual-text-review-adjudication-and-travel-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 09 — CT11 transport information and trip introduction

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-09--ct11-transport-information-and-trip-introduction).

## 2026-12-08 — HSK1 CT10 — actual text review adjudication and purchase/label practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct10--actual-text-review-adjudication-and-purchaselabel-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 08 — CT10 purchase intention, price, stock and labels

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-08--ct10-purchase-intention-price-stock-and-labels).

## 2026-12-08 — HSK1 CT09 — actual text review adjudication and weather practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct09--actual-text-review-adjudication-and-weather-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 07 — CT09 local weather and rain preference

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-07--ct09-local-weather-and-rain-preference).

## 2026-12-08 — HSK1 CT08 — actual text review adjudication and message practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct08--actual-text-review-adjudication-and-message-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 06 — CT08 short messages and simple requests

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-06--ct08-short-messages-and-simple-requests).

## 2026-12-08 — HSK1 consolidated 15-group / 59-objective communicative coverage audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-consolidated-15-group--59-objective-communicative-coverage-audit).

## 2026-12-08 — HSK1 CT07 — actual text review adjudication and schedule/listening field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct07--actual-text-review-adjudication-and-schedulelistening-field-kit).

## 2026-12-08 — HSK1 task bridge 05 — CT07 after-class plans and schedule

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-05--ct07-after-class-plans-and-schedule).

## 2026-12-08 — HSK1 CT06 — actual text review adjudication and menu practice field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct06--actual-text-review-adjudication-and-menu-practice-field-kit).

## 2026-12-08 — HSK1 task bridge 04 — CT06 traditional food menu and preference exchange

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-04--ct06-traditional-food-menu-and-preference-exchange).

## 2026-12-08 — HSK1 CT05 — actual text review adjudication and listening-record field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-ct05--actual-text-review-adjudication-and-listening-record-field-kit).

## 2026-12-08 — HSK1 task bridge 03 — CT05 illness notification, intended medical visit and caring dialogue

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-03--ct05-illness-notification-intended-medical-visit-and-caring-dialogue).

## 2026-12-08 — HSK1 task bridge 02 — actual revision 4 review adjudication and field kit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-08--hsk1-task-bridge-02--actual-revision-4-review-adjudication-and-field-kit).

## 2026-12-07 — HSK1 task bridge 02 — revision 4 role sheets and neutral re-review delivery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02--revision-4-role-sheets-and-neutral-re-review-delivery).

## 2026-12-07 — HSK1 task bridge 02 — actual review intake and revision 4 proposal

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02--actual-review-intake-and-revision-4-proposal).

## 2026-12-07 — Dev.20.97 — đi nhanh từ đầu bài kiểm tra

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2097--%C4%91i-nhanh-t%E1%BB%AB-%C4%91%E1%BA%A7u-b%C3%A0i-ki%E1%BB%83m-tra).

## 2026-12-07 — HSK1 task bridge 02 — neutral packet delivery and private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02--neutral-packet-delivery-and-private-receipt-intake).

## 2026-12-07 — HSK1 task bridge 02 — neutral review input

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02--neutral-review-input).

## 2026-12-07 — HSK1 role-separated practice sheets

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-role-separated-practice-sheets).

## 2026-12-07 — HSK1 task bridge 02 revision 3

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02-revision-3).

## 2026-12-07 — HSK1 task bridge 02 revision 2

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02-revision-2).

## 2026-12-07 — HSK1 task bridge 02

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-task-bridge-02).

## 2026-12-07 — HSK1 pilot task map

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-pilot-task-map).

## 2026-12-07 — HSK1 entry communicative task bridge

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-entry-communicative-task-bridge).

## 2026-12-07 — HSK1 orthography evidence

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-orthography-evidence).

## 2026-12-07 — pinned external pair verification

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--pinned-external-pair-verification).

## 2026-12-07 — Dev.20.96 — PWA active-worker readiness

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2096--pwa-active-worker-readiness).

## 2026-12-07 — preserve pinned device QA archives

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--preserve-pinned-device-qa-archives).

## 2026-12-07 — operator handoff recovery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--operator-handoff-recovery).

## 2026-12-07 — Dev.20.95 — manual PWA update guard

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2095--manual-pwa-update-guard).

## 2026-12-07 — HSK1 outstanding distractor headword lookups

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-outstanding-distractor-headword-lookups).

## 2026-12-07 — HSK1 guided grammar all-option lexical audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-all-option-lexical-audit).

## 2026-12-07 — HSK1 written speech receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-written-speech-receipt-intake).

## 2026-12-07 — Dev.20.94 — stop local speech when hidden

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2094--stop-local-speech-when-hidden).

## 2026-12-07 — Compact active journals, preserve exact history

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--compact-active-journals-preserve-exact-history).

## 2026-12-07 — HSK1 written speech review request

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-written-speech-review-request).

## 2026-12-07 — HSK1 guided grammar batch 01 — lexical speech-context screening

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01--lexical-speech-context-screening).

## 2026-12-07 — HSK1 guided grammar batch 01 — reproducible candidate Pinyin audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01--reproducible-candidate-pinyin-audit).

## 2026-12-07 — HSK1 guided grammar batch 01 — additional dictionary evidence

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01--additional-dictionary-evidence).

## 2026-12-07 — Dev.20.93 — backup preview dismissal focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2093--backup-preview-dismissal-focus).

## 2026-12-07 — Dev.20.92 — manual PWA update focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2092--manual-pwa-update-focus).

## 2026-12-07 — HSK1 guided grammar private review delivery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-private-review-delivery).

## 2026-12-07 — HSK1 guided grammar receipt diagnostics

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-receipt-diagnostics).

## 2026-12-07 — HSK1 guided grammar batch 01 private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01-private-receipt-intake).

## 2026-12-07 — HSK1 guided grammar batch 01 neutral review packet

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01-neutral-review-packet).

## 2026-12-07 — HSK1 guided grammar batch 01 (runtime Dev.20.91 unchanged)

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk1-guided-grammar-batch-01-runtime-dev2091-unchanged).

## 2026-12-07 — Dev.20.91 notebook navigation focus recovery

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2091-notebook-navigation-focus-recovery).

## 2026-12-07 — Dev.20.90 notebook clear-choice focus isolation

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2090-notebook-clear-choice-focus-isolation).

## 2026-12-07 — Dev.20.89 shared clear-choice keyboard focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2089-shared-clear-choice-keyboard-focus).

## 2026-12-07 — Dev.20.88 listening choice clear focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2088-listening-choice-clear-focus).

## 2026-12-07 — Dev.20.87 speech terminal keyboard focus

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--dev2087-speech-terminal-keyboard-focus).

## 2026-12-07 — HSK1/2 supporting vocabulary scope audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk12-supporting-vocabulary-scope-audit).

## 2026-12-07 — HSK1/2 official grammar target scope audit

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk12-official-grammar-target-scope-audit).

## 2026-12-07 — HSK1/2 grammar MCQ private receipt intake

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk12-grammar-mcq-private-receipt-intake).

## 2026-12-07 — HSK1/2 neutral grammar MCQ review packet

[Nguyên văn tại checkpoint ad0acbb45ff7](https://github.com/phavathag/phanvanthang/blob/ad0acbb45ff7340c8bb6bbbf73c7c4a7e471b14ec7fe65546179127c1f659122/CHANGELOG.md#2026-12-07--hsk12-neutral-grammar-mcq-review-packet).
