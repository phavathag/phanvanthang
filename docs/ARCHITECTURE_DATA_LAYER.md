# Dev.16 data-layer implementation contract

The approved Blueprint is unchanged. Dev.15.2 locks the proven React baseline; Dev.16 implements an isolated Dexie/Zod QA adapter in architecture-preview/data-layer. This is not an activated learner store; CI acceptance and lockfile capture are pending.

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

## Dev.16 implementation
- Adapter source: architecture-preview/data-layer/src/backend.ts; browser-only QA entry: src/qa.ts in that package. Test: tests/data-layer-browser.py. Native backend runs in a fresh synthetic context; Dexie backend is restricted to localhost and QA UUID names. Actual FSRS scheduler is supplied by the existing verified runtime, not a new simulation.
- Existing React package and its lockfile remain unchanged. Data-layer dependency resolution is bootstrapped separately in CI, with exact direct pins and public registry validation. Commit the real generated lockfile after checking its bytes. No learner activation until all acceptance gates are verified.

## Dev.16.1
Dev.16 native/Dexie contract and audit passed both CI runs (47008927745, 47008933229). The committed QA lockfile is verified against both logs, SHA-256 e93ccd79f5e37e929912667bc46cabee034866fa4befa42cc546b8d25202f787. New gates: reproducible build and concurrent independent-connection CAS. React now reads selected JSON in memory through the existing validator; no Dexie activation or real database writes. New CI pending; activation still requires an explicit migration/backup design and device QA.

## Dev.17
Dev.16.1 acceptance passed both runs 47010290258 and 47010297634, including simultaneous CAS and locked builds. The new React workspace uses a memory-only CAS store with the existing schema 3 validator and actual FSRS controller. It can clone a selected backup, and exports a compatible JSON without altering the original. Dexie remains isolated; explicit safe persistent activation, migration/device QA and PWA gates are still pending. Dev.17 CI pending at commit.

## Dev.17.1
Dev.17 passed both CI runs 47011102836 and 47011110381. The explicit React checkpoint uses the validated Dexie/Zod transaction backend and existing CAS/restore logic with a new fixed localhost-only database (pvt-study-preview-v3). It does not open or upgrade any legacy database. A fresh memory session has expected revision zero; only a session loaded from a persisted checkpoint can update that checkpoint. Conflicts and malformed state fail closed, without rebasing or clearing the RAM copy. Manual JSON remains essential. Automatic saving, real learner migration, cross-device testing and production activation remain pending. New CI pending at commit.

## Dev.17.2
Dev.17.1 push 47012021083 verified explicit checkpoints, FSRS reload, CAS/legacy isolation and audit on both engines. PR 47012023608 not yet confirmed successful at commit. Autosave is opt-in per memory session after successful persistence, debounced, serialized, and paused on all errors. A stale session is not rebased or overwritten; export the RAM copy before reopening the stored checkpoint. App-level guard stays mounted across routes. The new browser regression is pending CI. Legacy migration, production activation, device QA and PWA remain pending.
