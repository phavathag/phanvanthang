# Architecture Preview (Dev.15.1)

Isolated React / TypeScript / Vite / HashRouter pilot. Uses the existing Foundation catalog and pure learning core. Five routes, read-only lessons, Pinyin toggle and memory-only quiz. No learner storage, progress, FSRS scheduling, backup, PWA or publishing. Keep the existing V3 preview intact.

Node 22.12+; from this directory, generate a lockfile with `npm install --package-lock-only --ignore-scripts` only when missing, then `npm ci --ignore-scripts` and `npm run build`. The initial lockfile is to be obtained from CI, not fabricated. Build uses relative URLs. Serve dist via static HTTP; do not use the production origin for testing. CI tests the output from a nested path and packages the lockfile with the preview. Do not commit dist or node_modules. No dependency on a backend or runtime CDN.

Next: commit the CI-generated lockfile, audit dependencies, validate storage adapter against V3 transaction/revision/migration contracts, and gradually integrate the remaining UI. No deployment.

Dev.15.1 fixes the unused callback parameter in the shared core and its generated HTML, retaining strict/no-unused compiler options. CI uploads the generated lockfile separately before attempting the build, records public registry-only lockfile bytes for bootstrap and audits dependencies after browser checks. The initial lockfile must still be committed from CI. Remove the bootstrap output and conditional generation once it is committed.
