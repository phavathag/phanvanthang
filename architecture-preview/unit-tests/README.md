# Dev.19.3.2 Vitest QA (test-only, locked)

Pinned Vitest 4.1.12, @vitest/coverage-v8 4.1.12, Vite 7.3.8, Node >=22.12.0. This package is not included in learner builds. The scoped .npmrc legacy-peer-deps=true addresses the npm resolver failure in Dev.19.3 (npm/cli#9787); Dev.19.3.1 test jobs verified it with npm ci, npm ls --all, coverage and moderate audit. Do not apply that setting to other packages. 

The committed lockfile is 57232 bytes, 111 entries, SHA-256 a036fc1c8c939f01705222965dc652ee7296f62b5900fe431cd32f5a749bc39c. Recovered from both successful test jobs and four independently verified ZIPs. No bootstrap in CI. From repo root run node scripts/verify-architecture-lock.mjs vitest. In this directory run npm ci --ignore-scripts --no-audit --no-fund, npm ls --all, npm run coverage, npm audit --audit-level=moderate. Do not force dependency updates.

Dev.19.3.1: 15/15 tests, 50/50 lines, 97/97 statements, 30/30 functions, 56/57 branches (98.24%) in study-store.ts and review/session.ts; 0 vulnerabilities at CI. The reports are QA-only, not whole-app coverage. Dev.19.3.2 adds the equal-due ID-order test (16 cases expected); CI pending. All previous Node, Python and Playwright tests remain mandatory. No learner data or runtime changes.
