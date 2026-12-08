// Generate the self-contained Alpha page from the TypeScript core and JSON catalog.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const read = p => readFileSync(join(root,p),'utf8');
const start = '// PVT CORE GENERATED BEGIN';
const end = '// PVT CORE GENERATED END';
const tmp = mkdtempSync(join(tmpdir(),'pvt-core-'));
try {
  execFileSync('tsc',['src/core/learning.ts','--strict','--target','ES2022','--module','ES2022','--outDir',tmp],{cwd:root,stdio:'inherit'});
  const compiled = readFileSync(join(tmp,'learning.js'),'utf8');
  const module = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
  const catalog = module.readCatalog(JSON.parse(read('content/foundation.json')));
  if (catalog.lessons[0].id !== 'foundation-01') throw Error('Missing legacy foundation-01');
  const json = JSON.stringify(catalog).replaceAll('<','\\u003c');
  const core = compiled.replace(/^export /gm,'').trimEnd();
  const block = start+'\nconst catalogData = '+json+';\nconst sources = catalogData.sources;\nlet lesson = catalogData.lessons[0];\nlet questions = lesson.questions; let passCount = lesson.passCount;\nconst learningCore = (()=>{\n'+core+'\nreturn {readCatalog,migrateV1Backup,planSession,gradeLesson,emptyState,readBackup,isUnlocked,recordAttempt,mistakeNotebook,practiceTasks,gradePractice};\n})();\n'+end;
  const html = read('index.html');
  const a = html.indexOf(start), b = html.indexOf(end);
  if(a<0 || b<a || html.indexOf(start,a+start.length)>=0 || html.indexOf(end,b+end.length)>=0) throw Error('Missing/duplicate generated block markers');
  const next = html.slice(0,a)+block+html.slice(b+end.length);
  if(process.argv.includes('--check')) {
    if(next !== html) throw Error('Generated index.html is stale; run node scripts/sync-core.mjs');
    console.log('Generated core/catalog match');
  } else {writeFileSync(join(root,'index.html'),next);console.log('Generated index.html');}
} finally {rmSync(tmp,{recursive:true,force:true});}
