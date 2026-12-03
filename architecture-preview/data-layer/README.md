# Dev.16 data layer QA

Separate package, not imported by the React learner app. Dexie 4.4.7 and Zod 4.6.7 are pinned; npm registry availability was checked against public package metadata. See https://www.npmjs.com/package/dexie and https://www.npmjs.com/package/zod. This initial package needs a real CI-generated lockfile; the existing architecture-preview/package-lock.json is unchanged.

The backend uses a single outbound key and a Dexie read/write transaction, implements AtomicBackend, checks the snapshot shape with Zod without replacing it with the parsed copy, and delegates semantic validation/CAS/migration to createReviewStore. The backend refuses production database names and non-localhost origins. The separate test entry also exposes the native backend exclusively for a disposable browser context. Never serve the QA harness at the real learner origin.

Build from this directory with npm ci --ignore-scripts after obtaining the lockfile. Run tests/data-layer-browser.py from the repository root after building preview-v3 with the verified upstream FSRS runtime. Tests use synthetic backups, two tabs, rollback, four real FSRS ratings, JSON restoration, reload and corruption checks in both engines. No publication or use of real learner data.

CI initially generates and captures the public-registry-only lockfile before build, then installs, builds and tests. Commit the actual lockfile from CI and remove bootstrap in the next revision. No automated branch writes.
