# FSRS integration – Dev.5

- Official ts-fsrs 5.4.2 / FSRS-6, MIT, upstream commit bb71e35a2f5af5a5ac6cce9ef7c41ad24855721d. Node >=20. Source: https://github.com/open-spaced-repetition/ts-fsrs/tree/bb71e35a2f5af5a5ac6cce9ef7c41ad24855721d/packages/fsrs
- Vendored 19 runtime TypeScript files, package.json and LICENSE; UPSTREAM.json records original SHA-1 blob IDs. No runtime npm/CDN dependency.
- Node 22 + TypeScript 5.8.3: run `node scripts/test-fsrs.mjs` to check source hashes, compile and execute five adapter tests against upstream. This suite is not yet executed. Terminal DNS prevents direct source downloads. CI configured, execution unverified.
- Legacy cards retain due/stage; first genuine rated due review initializes the official scheduler. No invented historical ratings or memory state. Target retention 0.9 is a scheduling parameter, not measured mastery.
- Model strict typecheck and six tests passed locally; previous 34 regression tests and core sync/typecheck passed again. Adapter and UI integration are not yet verified. Existing HTML, storage and backup remain Dev.4. Review upstream Date.prototype side effects before browser integration.
- Next: real upstream suite, atomic persistence and backup migration, four-rating UI, offline and Safari QA. No merge/deploy until release approval.

## Dev.6 – Review state and CI repair
- Verified all 21 vendored upstream files byte-for-byte using Git SHA-1 blob hashes against UPSTREAM.json. Terminal DNS still blocks npm/raw GitHub. Run 46939141422 failed at checkout (remote commit ref not found); rerun accepted, still queued at inspection.
- Added pure V3 review transactions, legacy backup migration, full review history and actual due-card counts. No browser storage writes or UI changes yet. Correctly distinguish upstream log.due (previous review timestamp after first review) from previousDue and nextDue.
- TypeScript strict and 18/18 model/state tests passed locally (6 prior + 12 new), using a deliberately mocked scheduler for state tests, not FSRS math. Added actual-upstream V3 comparison test to CI; not run yet.
- CI now pins Ubuntu 24.04, checks out named ref and verifies exact expected SHA before tests, so it cannot report success on the wrong revision. This is an attempted checkout repair, not confirmed. Main remains unchanged; no release.
