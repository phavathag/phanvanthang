# Architecture Preview (Dev.15.2 hardening; app version Dev.15.1)

Isolated React / TypeScript / Vite / HashRouter pilot. Uses the existing Foundation catalog and pure learning core. Five routes, read-only lessons, Pinyin toggle and memory-only quiz. No learner storage, progress, FSRS scheduling, backup, PWA or publishing. Keep the existing V3 preview intact.

Node 22.12+. From repository root, run `node scripts/verify-architecture-lock.mjs`; from this directory, run `npm ci --ignore-scripts` and `npm run build`. Serve dist via static HTTP on a separate test origin, never production. CI runs browser tests from a nested path, compares two builds byte for byte, audits dependencies, and uploads the preview with its committed lockfile. Do not commit dist or node_modules.

The lockfile comes from two successful Dev.15.1 CI runs. SHA-256: 4d11596f0a1dc6dc1c66ca2dde4f1497ffe9fe76fd374e76fb16a850803ad304. It is preserved byte-for-byte; package version remains Dev.15.1 because this change is build hardening only. Do not regenerate in CI. For an intentional dependency change, resolve a new lockfile in a controlled environment, inspect the diff, verify integrity and audit, and commit it with package.json.

Next: [isolated data layer plan](../docs/ARCHITECTURE_DATA_LAYER.md). No deployment.

Dev.16 adds a separate [data-layer QA package](data-layer/README.md), not imported by this React shell. The committed React lockfile remains unchanged.

Dev.16.1 adds an explicitly selected JSON backup viewer (V1/V2/V3) using the existing pure validators and review statistics. File size is limited to 5 MiB. The view is in memory only; invalid files retain the last valid view, and clearing/reloading removes it. No storage access or backup restoration. The separate QA package has a committed lockfile. Package metadata stays at Dev.15.1; UI milestone label is Dev.16.1.

Dev.17 adds an explicit memory-only study workspace: planner, enrollment, sequential unlock, recorded quiz, mistake notebook, real FSRS review and JSON export. The build/dev pre-script generates the pinned verified runtime using the existing test script and copies its license. Existing dependencies/lockfiles unchanged. The workspace starts empty or clones a validated selected backup. No IndexedDB access or persistent restoration; export before exiting. New browser QA: tests/learning-browser.py. Not published.

Dev.17.1 adds a localhost-only explicit checkpoint in a separate pvt-study-preview-v3 database. No automatic load/save or legacy migration. Start a memory session, choose Save, and explicitly reopen on reload; a stale or fresh session cannot overwrite an existing checkpoint. Export JSON before ending or retrying conflicts. Build now requires both committed lockfiles: verify each at repository root (react and data), run npm ci --ignore-scripts in data-layer and in architecture-preview, then npm run build in architecture-preview. The lazy Dexie/Zod module is bundled from data-layer, not a CDN. Both lockfiles and package versions are unchanged. New QA tests/checkpoint-browser.py; pending CI at commit. No publishing.

Dev.17.2 adds explicit session-only autosave after the first successful manual checkpoint or resume. Defaults off; uses a one-second debounce, the existing CAS writer, a single in-flight save, and an app-level guard across routes. Changes newer than the captured RAM revision stay dirty. Any write error disables autosave, keeps RAM and export, and never automatically retries or rebases. Autosave is not guaranteed on abrupt shutdown. The preview remains localhost-only for persistence. Extended checkpoint browser tests pending CI at commit.

Dev.18 adds a distinct [PWA build](pwa/README.md) at dist-pwa, with vite-plugin-pwa/Workbox and a guarded localhost-only service worker. Normal dist remains non-PWA. New PWA toolchain lockfile and browser acceptance pending; existing two lockfiles unchanged.

Dev.18.1 independently verifies Dev.18 artifacts, attempts scoped PWA build-only security overrides, adds build IDs and actual two-version update regression. See pwa/README.md. New lockfile and CI acceptance pending. Existing React/data lockfiles unchanged.

Dev.18.2 commits the verified PWA lockfile (all three packages now locked) and adds deterministic SHA-256/size inventory and a directory/ZIP artifact verifier. Runtime unchanged; app build ID remains dev.18.1. See pwa/README.md. New CI pending; no production deployment.

Dev.19 adds [Hanzi Writer](hanzi/README.md) on demand, with 19 unmodified local glyph files from current Foundation vocabulary and both upstream licenses. Build requires architecture-preview/hanzi installed; initial lockfile bootstrap pending. Writing is isolated in a per-character document, no learner storage or official score. Browser QA pending.

Dev.19.1 locks the verified fourth package (Hanzi); all four packages now use committed lockfiles. The generated practice script embeds the local index hash and validates glyph bytes before rendering (HTTPS/localhost required). Adds explicit frame reload and all-glyph/corruption browser tests. Dev.19 baseline CI passed; Dev.19.1 pending. No production deployment.

Dev.19.2 appends Foundation 03/04 (numbers 0–11, 24 total words, 30 distinct glyphs). Both earlier lessons and source indices unchanged. Lesson intro is now visible inside the interactive study session. Old V1/V2/V3 compatibility and new sequential unlock QA added; new CI pending. No dependency or learner schema changes, no official HSK claim. No deployment.

Dev.19.3 adds [isolated Vitest coverage](unit-tests/README.md) of the actual study-store and FSRS session controller. Test-only, no learner runtime/build dependency changes. Fifth lockfile bootstrap and CI acceptance pending; existing four locks and Dev.19.2 app ID unchanged.

Dev.19.3.2 commits the exact verified fifth lockfile (Vitest test-only); no package bootstrap remains. Dev.19.3.1 passed 15 tests and scoped coverage/audit; new equal-due test and locked CI pending. Runtime remains Dev.19.2, content and storage unchanged. See docs/HANDOFF.md at the branch HEAD.

## Dev.19.4 – Foundation expansion (2026-12-03, chưa phát hành)
- Dev.19.3.2 source SHA 6aaedb9a7423a8fb586fc3e1e2be09716b8bbf1211499b1794b0c589a155ae91: push #52/PR #53 completed/success. Documentation checkpoint SHA 3160b9e6b903a4bc9e7f73276024e04c8a02e8da38c465d19fc94552b3eb00b3: [push #54](https://github.com/phavathag/phanvanthang/actions/runs/47030516455), [PR #55](https://github.com/phavathag/phanvanthang/actions/runs/47030522623) completed/success; HEAD and PR #2 matched this SHA before expansion.
- Append Foundation 05/06, 12 words and 12 original questions, total 6 lessons/36 words/36 questions/45 unique Han glyphs. Existing four lessons and eight source entries preserved; exact Dev.19.2 catalog fixture. New lexical sources recorded; not independently reviewed, no expert or official HSK claim.
- Regenerate embedded catalog by replacing only exact prior JSON anchor; retain core. Add two Node regression cases and extend browser contract from two- and four-lesson synthetic V3 backups with real FSRS history. Hanzi generator and existing all-glyph gates derive from catalog. PWA build ID and update test changed to dev.19.4; no schema, dependency or Blueprint changes.
- Static JS structural checks passed (append-only, distinct readings/meanings, question references/answer bounds, glyph count). Local git DNS blocked; Node/TypeScript/Playwright and new CI not yet run/verified. No release, no merge/deploy.
