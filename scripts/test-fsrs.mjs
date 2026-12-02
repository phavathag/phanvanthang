import { createHash } from 'node:crypto';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=JSON.parse(readFileSync(join(root,'vendor/ts-fsrs/UPSTREAM.json'),'utf8'));
if(manifest.version!=='5.4.2'||manifest.commit!=='bb71e35a2f5af5a5ac6cce9ef7c41ad24855721d'||manifest.files.length!==21)throw Error('Unexpected upstream manifest');
for(const entry of manifest.files){
  const content=readFileSync(join(root,'vendor/ts-fsrs',entry.path));
  const sha=createHash('sha1').update('blob '+content.length+'\0').update(content).digest('hex');
  if(sha!==entry.sha)throw Error('Vendored source integrity failed: '+entry.path);
}
console.log('Pinned upstream source integrity verified');
const dir=mkdtempSync(join(tmpdir(),'pvt-fsrs-'));
try{
  execFileSync('tsc',['-p','tsconfig.fsrs.json','--outDir',dir],{cwd:root,stdio:'inherit'});
  writeFileSync(join(dir,'vendor/ts-fsrs/package.json'),JSON.stringify({version:manifest.version,type:'commonjs'}));
  execFileSync(process.execPath,['--test','tests/fsrs-upstream.test.cjs'],{cwd:root,stdio:'inherit',env:{...process.env,PVT_FSRS_BUILD:dir}});
}finally{rmSync(dir,{recursive:true,force:true});}
