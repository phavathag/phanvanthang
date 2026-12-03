# Dev.18 isolated PWA build

This package is a build tool only, pinned to vite-plugin-pwa 1.3.0 and Vite 7.3.8. Reference: https://github.com/vite-pwa/vite-plugin-pwa/releases/tag/v1.3.0 and https://vite-pwa-org.netlify.app/guide/. Existing React and data-layer lockfiles are unchanged. The initial PWA toolchain lockfile must be generated and validated in CI, then committed; do not invent it. After the lock is committed, use npm ci --ignore-scripts in all three packages. From architecture-preview, run `node pwa/build.mjs`. The output is dist-pwa, separate from dist.

Serve the output under a directory ending in /dist-pwa/ on an isolated localhost or 127.0.0.1 origin. The worker is not registered outside this path/origin. Use synthetic data. The existing Alpha and V3 preview are not replaced. The app registers the worker itself; the generated worker precaches the local shell, all JS/CSS including the lazy persistence chunk, manifest, logo and licenses. No runtime cache, external CDN, or backend. The manifest is relative to this isolated build, uses the existing SVG identity, and is not yet certified for install on physical devices.

Workbox update policy: no automatic skipWaiting, no forced reload. A waiting update is displayed, and the user must save/export and close all preview tabs before reopening. Cleanup of other applications' caches is disabled. Real update-version regression and device installation tests are still required.

CI first builds/tests the normal app and data-layer packages, then resolves the new lockfile, verifies public registry/integrity, installs the PWA package, builds twice, tests actual origin outage in Chromium and WebKit, audits and uploads a distinct QA artifact. Dev.18 CI is pending at commit. No publication or production activation.
