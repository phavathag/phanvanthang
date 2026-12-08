# HSK1 — Consolidated readiness audit (read-only QA)

2026-12-05 · BLOCKED · NOT IMPORTED / NOT APPROVED.

## Verified baseline

Exact SHA `b90f9f74c83a5f0962701ee1b786bcc657f8c819c25cecc9fdee97f4717056a4`: [push #356](https://github.com/phavathag/phanvanthang/actions/runs/47488068659) and [PR #357](https://github.com/phavathag/phanvanthang/actions/runs/47488072635), completed/success 4/4 jobs. Browser job logs 145574231373 and 145574246295 verify the revision and both report, per engine: 3 views/141 item checks/279 choice checks/90 image decodes and 48 internal navigation jumps, 8 malformed markup mutations rejected, exact base round trip. Chromium native-file and WebKit offline-html, not native Safari. Earlier [#354](https://github.com/phavathag/phanvanthang/actions/runs/47487672683)/[#355](https://github.com/phavathag/phanvanthang/actions/runs/47487680609) also completed/success 4/4 jobs. These are technical QA results, not release approval or independent human review.

## Single checkpoint for pending conditions

New `scripts/check-hsk1-readiness.mjs` blob `bfb36315641d032d4eec10d7586ba9f6dc7b98248ea1fa39d27aa6421035747c`. Eight pinned dossiers: draft review manifest, source provenance, migration rehearsal, exam format snapshot, composed listening and three reading drafts. The audit reads the current foundation catalog separately, verifies the blocked checkpoint and derives coverage from actual part items.

| Condition | Status / next evidence needed |
|---|---|
| semanticReview | pending — independent review of final prompts, options and feedback, including L3 forced-key/quantity risks |
| pinyinReview | pending — contextual pronunciation and lexical review, not just normalization |
| visualReview | pending — independent blind recognition of active pictures at target sizes |
| accessibility | pending — equivalent nonvisual assessment and real AT review |
| fullSample | pending — exact official archive identity and full HSK1 sample |
| rights | pending — explicit source, image, text and voice permission evidence |
| audioReview | pending — actual local Mandarin voice or licensed audio and pronunciation/playback |
| deviceQA | pending — pinned device QA and physical offline/native Safari/AT |
| timing | pending — measured pacing, pauses, replay count and timing against verified sample |
| owner | pending — explicit separate owner decision after evidence review |

Coverage: 8 parts, 40 scored draft slots + 7 demos, 47 unique IDs. The indexed website snapshot records 20 listening + 20 reading, 35 minutes, 200 maximum; it remains DRAFT / NOT APPROVED and is not full sample verification or authority to implement scoring. Scoring stays disabled. 36 script segments, 0 accepted listening items and no rendered audio. Human recognition NOT RUN.

The archive blocker records expected 395322335 bytes and last observed 213532672 bytes (2026-12-04), historical gap 181789663 bytes. No archive recheck in this milestone; do not interpret this as a current download size. Raw source distribution remains on hold. Migration remains BLOCKED and in-memory-only; the existing rehearsal snapshot has 111 pending reset records/gates (49 gap, 31 production, 31 vocab), not learner progress or live migration. No migration or ledger writes.

## Executed and pending tests

Executed the exact JS audit functions on the eight fetched pinned JSONs and baseline foundation catalog blob `d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529`. Deterministic report and 25/25 rejection controls passed (approval, pending gates, archive, audio, raw distribution, migration, format, reading lineage, duplicate IDs, slot and catalog-injection mutations). Current foundation catalog: 6 lessons, 1027 strings including property names, zero exact draft-ID or draft-ID-prefix matches. This only verifies the specific JSON catalog scan; not a full runtime/package/security/distribution audit. Exact SHA file loader and Node CLI not executed locally this turn. Added --self-test to existing CI; new exact SHA pending.

```sh
node scripts/check-hsk1-readiness.mjs --self-test
node scripts/check-hsk1-readiness.mjs --report
node scripts/check-hsk1-readiness.mjs --require-ready
```

Self-test/report may exit 0 only for a valid blocked checkpoint; require-ready intentionally exits 1 even when integrity passes. Stale pins, malformed inputs or altered blocked-state expectations exit 2. This is not an automated approval workflow or deployed release gate. Legitimate new evidence requires deliberate review and versioned updates; no automatic gate promotion. Public repo cannot guarantee exam secrecy. No generated learner preview published.

## Next action

Verify exact new CI. Prefer recovering actual evidence: attempt byte-access of exact official ZIP if supported; require complete size/hash before reading; no raw-source upload. If unavailable, prepare a bounded independent review packet with final composed materials and no answer key for reviewer; preserve pending statuses until independent evidence exists. Do not continue UI polishing solely to increase test counts.

Dev.20.19, MASTER BLUEPRINT V1.0 FINAL, source/catalog/runtime/schema/dependencies/learner data/ledger/main/production unchanged. 0đ incremental cost. No merge, deploy, import or migration. All 10 gates pending; PR1 native approval also remains pending.

## Follow-up checkpoint — 2026-12-05

Exact baseline `10e9566e2ceff66830ef86ba13a293c8e094410ed58804ba72658acbb30de588`: [push #358](https://github.com/phavathag/phanvanthang/actions/runs/47489831774) / [PR #359](https://github.com/phavathag/phanvanthang/actions/runs/47489837959), completed/success, 4/4 jobs (test 145579787415/145579805337; browser 145579787187/145579805613). Both test logs verify exact SHA and readiness --self-test step success with draftIdHits 0; not independent human/physical acceptance. Fresh ZIP attempt returned ClientError; no new byte observation. Prepared [L3 independent-review intake](HSK1_L3_INDEPENDENT_REVIEW.md) A/B/C, no completed review or gate promotion. This supersedes only the next-action choice; all pinned blocked-state facts remain unchanged.

## Follow-up — intermittent archive access, 2026-12-05

See [exact snapshot evidence and local guard](HSK_SAMPLE_ARCHIVE_ACCESS.md): full raw byte count/hash and all ZIP CRC checks observed once, subsequent file access partial and blocked. The pinned blocker in the original audit is historical, not latest size; no gate or readiness JSON changed. No sample page/audio analysis or rights clearance.
