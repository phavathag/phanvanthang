# Dev.19.3 Vitest QA (test-only)

Vitest 4.1.12 + @vitest/coverage-v8 4.1.12 with Vite 7.3.8, Node >=22.12.0. Version selection: https://github.com/vitest-dev/vitest/releases/tag/v4.1.12 (security backport), upstream package peer ranges allow Vite 7; https://vitest.dev/guide/coverage.html. This is a separate test-only package, not part of a learner build. It does not replace Node, Python or Playwright QA. No watch server, UI or browser exposed.

Initial CI bootstraps the exact lockfile from npm public registry, validates it with scripts/verify-architecture-lock.mjs vitest, logs public bytes and saves an artifact. After independently recovering and committing that exact verified lockfile, remove bootstrap. Do not invent lock content or apply forced audit upgrades. Local registry lookup was blocked by DNS (EAI_AGAIN); installation and tests have not run locally.

Once lockfile is committed, from this directory:
```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run test
npm run coverage
npm audit --audit-level=moderate
```

The 15 tests exercise actual application modules, deterministic timestamps, real vendored ts-fsrs 5.4.2, workspace revisions and transaction rollback, duplicate/retry/conflict handling, and free review isolation. No learner data, browser storage or fake scheduler result. Coverage include is explicitly study-store.ts and review/session.ts, with lines/statements/functions >=80% and branches >=65%; not whole-application coverage. Report JSON summary and LCOV are QA-only artifacts. CI Dev.19.3 pending, no claimed achieved coverage yet.
