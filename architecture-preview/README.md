# Architecture Preview (Dev.15.2 hardening; app version Dev.15.1)

Isolated React / TypeScript / Vite / HashRouter pilot. Uses the existing Foundation catalog and pure learning core. Five routes, read-only lessons, Pinyin toggle and memory-only quiz. No learner storage, progress, FSRS scheduling, backup, PWA or publishing. Keep the existing V3 preview intact.

Node 22.12+. From repository root, run `node scripts/verify-architecture-lock.mjs`; from this directory, run `npm ci --ignore-scripts` and `npm run build`. Serve dist via static HTTP on a separate test origin, never production. CI runs browser tests from a nested path, compares two builds byte for byte, audits dependencies, and uploads the preview with its committed lockfile. Do not commit dist or node_modules.

The lockfile comes from two successful Dev.15.1 CI runs. SHA-256: 4d11596f0a1dc6dc1c66ca2dde4f1497ffe9fe76fd374e76fb16a850803ad304. It is preserved byte-for-byte; package version remains Dev.15.1 because this change is build hardening only. Do not regenerate in CI. For an intentional dependency change, resolve a new lockfile in a controlled environment, inspect the diff, verify integrity and audit, and commit it with package.json.

Next: [isolated data layer plan](../docs/ARCHITECTURE_DATA_LAYER.md). No deployment.

Dev.16 adds a separate [data-layer QA package](data-layer/README.md), not imported by this React shell. The committed React lockfile remains unchanged.
