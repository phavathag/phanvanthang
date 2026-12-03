# Dev.16 data-layer implementation contract

The approved Blueprint is unchanged. Dev.15.2 locks the proven React baseline; this document specifies the next implementation step, not an implemented Dexie/Zod adapter.

## Isolation and compatibility
- Keep the legacy V1/V2 stores and existing V3 database untouched by the new shell until integration QA is complete.
- Dexie uses a different database version convention from native IndexedDB. Do not point a new Dexie schema at pvt-learning-v3 or upgrade that database without a validated migration and owner approval.
- Start with a separate synthetic QA database, out-of-line keys, one snapshot key, and an explicit adapter implementing AtomicBackend from src/review/storage.ts.
- Retain createReviewStore as the authority for revision CAS, data validation and restore. A Zod boundary may reject malformed envelopes before delegating to readV3Backup; it must not silently strip valid FSRS history or replace corrupt data with an empty state.
- Preserve all lesson/word IDs, timestamps, ratings, schema 3 JSON, and V1/V2 migration semantics. No invented review logs, backward sync, implicit reset or destructive migration.

## Acceptance gates
1. Native backend and Dexie test backend pass the same load/update/restore contract with synthetic states.
2. Revision zero load does not persist learner state; concurrent revisions conflict; aborted transaction leaves snapshot unchanged; read/modify/write completes atomically.
3. V1/V2 backups migrate without altering the original; V3 backup round trip retains FSRS history and schedule. Corrupt snapshots fail closed.
4. Real IndexedDB tests on Chromium and WebKit; persistence after reload; isolated test databases deleted only by the fixture.
5. Only after successful QA, design explicit opt-in migration/activation and backup safeguard for the real application. Device and PWA gates remain required.

## Dependency policy
Pin direct versions, generate a real lockfile, inspect registry sources and integrity, run npm ci and audit. Do not fabricate a lockfile or reuse one that does not match package.json. The React shell stays storage-free during adapter QA.
