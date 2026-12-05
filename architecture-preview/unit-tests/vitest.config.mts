import {defineConfig} from 'vitest/config';
import {fileURLToPath} from 'node:url';

// Test-only package. The root allows coverage of the actual application
// modules, not copies or mocks. No changes to any learner-facing build.
export default defineConfig({
  root:fileURLToPath(new URL('../../',import.meta.url)),
  cacheDir:fileURLToPath(new URL('./node_modules/.vite',import.meta.url)),
  test:{
    include:['architecture-preview/unit-tests/*.test.ts'],
    environment:'node',
    watch:false,
    passWithNoTests:false,
    clearMocks:true,
    restoreMocks:true,
    testTimeout:10000,
    coverage:{
      provider:'v8',
      include:['architecture-preview/src/study-store.ts','src/review/session.ts'],
      reporter:['text','json-summary','lcov'],
      reportsDirectory:'architecture-preview/unit-tests/coverage',
      thresholds:{lines:80,statements:80,functions:80,branches:65}
    }
  }
});
