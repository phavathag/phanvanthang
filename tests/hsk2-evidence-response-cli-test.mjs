import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,symlinkSync,mkdirSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=fileURLToPath(new URL('../',import.meta.url));
const script='scripts/check-hsk2-evidence-review-responses.mjs';
const marker='SYNTHETIC_PRIVATE_RESPONSE_MARKER';
const digest=b=>createHash('sha256').update(b).digest('hex');
const withTemp=fn=>{const dir=mkdtempSync(join(tmpdir(),'pvt-hsk2-review-'));try{fn(dir)}finally{rmSync(dir,{recursive:true,force:true})}};
function cli(args){const r=spawnSync(process.execPath,[script,...args],{cwd:root,encoding:'utf8',timeout:15000,maxBuffer:1024*1024});assert.ifError(r.error);assert.ok(!r.stdout.includes(marker)&&!r.stderr.includes(marker));return r;}
function good(args){const r=cli(args);assert.equal(r.status,0,r.stderr);assert.equal(r.stderr,'');return JSON.parse(r.stdout);}
function bad(args){const r=cli(args);assert.equal(r.status,2);assert.equal(r.stdout,'');assert.equal(r.stderr.trim(),'BLOCKED: invalid package, private path, phase pair, receipt or sequence. No files changed.');}
const check=dir=>good(['--check',dir]);
const put=(dir,name,value)=>writeFileSync(join(dir,name),value);
const read=(dir,name)=>readFileSync(join(dir,name));
function template(dir,phase){put(dir,phase+'.txt',marker+' '+phase+'\n');const r=good(['--template',phase,dir]);assert.equal(r.responseSha256,digest(read(dir,phase+'.txt')));return r;}
function filled(dir,phase){const r=template(dir,phase);r.reviewType='same-session-ai';r.priorExposure='yes';for(const row of r.records){row.assessment='unresolved';row.sourceAccess='unavailable';row.finding=marker+' (synthetic, not real review)';}put(dir,phase+'.json',JSON.stringify(r));return r;}
function expectCount(dir,n){const r=check(dir);assert.equal(r.totalRecords,n);assert.equal(r.sequenceComplete,n===38);assert.equal(r.approved,false);assert.equal(r.officialIndexMappingsConfirmed,0);}
test('real CLI: synthetic A/B/C prefixes and byte preservation',()=>withTemp(dir=>{
 expectCount(dir,0);for(const [phase,n] of [['A',8],['B',23],['C',38]]){const r=filled(dir,phase);if(phase!=='A')assert.equal(r.previousReceiptSha256,digest(read(dir,phase==='B'?'A.json':'B.json')));expectCount(dir,n);}
 const before=Object.fromEntries(readdirSync(dir).map(n=>[n,digest(read(dir,n))]));expectCount(dir,38);assert.deepEqual(Object.fromEntries(readdirSync(dir).map(n=>[n,digest(read(dir,n))])),before);
}));
test('real CLI: unfilled template and existing receipt rejected',()=>withTemp(dir=>{const r=template(dir,'A');put(dir,'A.json',JSON.stringify(r));const before=read(dir,'A.json');bad(['--check',dir]);bad(['--template','A',dir]);assert.deepEqual(read(dir,'A.json'),before);}));
for(const [name,edit] of [
 ['duplicate root key',s=>s.replace(/^\{/,'{"phase":"B",')],
 ['duplicate record key',s=>s.replace('"assessment":"unresolved"','"assessment":"no-issue-noted","assessment":"unresolved"')],
 ['escaped equivalent key',s=>s.replace(/^\{/,'{"prior\\u0045xposure":"no",')]
])test('real CLI: '+name,()=>withTemp(dir=>{filled(dir,'A');const original=read(dir,'A.json').toString('utf8'),changed=edit(original);assert.notEqual(changed,original);put(dir,'A.json',changed);bad(['--check',dir]);assert.equal(read(dir,'A.json').toString('utf8'),changed);}));
test('real CLI: raw response and predecessor tampering',()=>withTemp(dir=>{
 filled(dir,'A');filled(dir,'B');const a=read(dir,'A.txt'),j=read(dir,'A.json');put(dir,'A.txt',Buffer.concat([a,Buffer.from('\n')]));bad(['--check',dir]);put(dir,'A.txt',a);put(dir,'A.json',Buffer.concat([j,Buffer.from('\n')]));bad(['--check',dir]);put(dir,'A.json',j);expectCount(dir,23);
}));
test('real CLI: orphan pairs and out-of-order stages',()=>withTemp(dir=>{
 put(dir,'B.txt',marker);bad(['--check',dir]);bad(['--template','B',dir]);put(dir,'A.txt',marker);bad(['--template','A',dir]);rmSync(join(dir,'B.txt'));bad(['--check',dir]);rmSync(join(dir,'A.txt'));put(dir,'C.json','{}');bad(['--check',dir]);
}));
test('real CLI: rejects invalid UTF-8, whitespace, oversized and directory files',()=>withTemp(dir=>{
 for(const b of [Buffer.from([0xff]),Buffer.alloc(0),Buffer.from(' \n'),Buffer.alloc(2*1024*1024+1,0x61)]){put(dir,'A.txt',b);bad(['--template','A',dir]);assert.deepEqual(read(dir,'A.txt'),b);}
 rmSync(join(dir,'A.txt'));mkdirSync(join(dir,'A.txt'));bad(['--template','A',dir]);
}));
test('real CLI: rejects checkout and nonexistent directory',()=>withTemp(dir=>{bad(['--check',root]);bad(['--check',join(dir,'missing')]);bad(['--template','D',dir]);}));
test('real CLI: rejects symlink files and symlink into checkout',{skip:process.platform==='win32'},()=>withTemp(dir=>{
 put(dir,'target.txt',marker);symlinkSync(join(dir,'target.txt'),join(dir,'A.txt'));bad(['--template','A',dir]);rmSync(join(dir,'A.txt'));filled(dir,'A');const r=read(dir,'A.json');rmSync(join(dir,'A.json'));put(dir,'target.json',r);symlinkSync(join(dir,'target.json'),join(dir,'A.json'));bad(['--check',dir]);symlinkSync(root,join(dir,'checkout'),'dir');bad(['--check',join(dir,'checkout')]);
}));
test('real CLI: no-argument mode is synthetic-only and no private response output',()=>{const r=good([]);assert.equal(r.realResponsesChecked,0);assert.deepEqual(r.phaseRecordCounts,[8,15,15]);assert.equal(r.positiveControls,5);assert.equal(r.negativeControls,25);});
