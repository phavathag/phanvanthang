/** Build the same verified upstream runtime used by the V3 preview. */
import {execFileSync} from 'node:child_process';
import {mkdirSync,rmSync,copyFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const generated=fileURLToPath(new URL('../src/generated/',import.meta.url));
const runtime=fileURLToPath(new URL('../src/generated/review-runtime.js',import.meta.url));
const licenses=fileURLToPath(new URL('../public/licenses/',import.meta.url));
mkdirSync(generated,{recursive:true});
rmSync(runtime,{force:true});
execFileSync(process.execPath,['scripts/test-fsrs.mjs','--bundle',runtime],{cwd:root,stdio:'inherit'});
mkdirSync(licenses,{recursive:true});
copyFileSync(new URL('../../vendor/ts-fsrs/LICENSE',import.meta.url),new URL('../public/licenses/ts-fsrs.txt',import.meta.url));
