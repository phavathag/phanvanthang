# Dev.16.1 data layer QA

Separate package, not imported by the React learner app. Dexie 4.4.7 and Zod 4.6.7 remain pinned. Lockfile recovered byte-for-byte from both successful Dev.16 CI runs: 35991 bytes, 67 entries, SHA-256 e93ccd79f5e37e929912667bc46cabee034866fa4befa42cc546b8d25202f787. Run `node scripts/verify-architecture-lock.mjs data` from repository root, then `npm ci --ignore-scripts` and `npm run build` in this directory. CI must not regenerate the lockfile.

The adapter uses a single outbound key and read/write transaction, implements AtomicBackend, checks shape with Zod without replacing the original value, and delegates semantic validation/CAS/migration to createReviewStore. Only QA UUID database names and localhost origins are permitted. Never use the QA harness at the real learner origin.

Run tests/data-layer-browser.py after building preview-v3 and the QA package. Dev.16 native/Dexie contract tests passed in Chromium and WebKit. Dev.16.1 adds simultaneous independent-connection CAS and malformed reviewLog checks, plus reproducible builds. New CI is pending. No publication, actual learner data, or automatic branch writes.

Dev.17.1 adds a fixed-name localhost-only preview backend for explicit React checkpoints; the QA UUID-only entry remains restricted. No legacy DB access by the checkpoint. Both packages must be installed from the committed lockfiles before building React. New CI pending.
