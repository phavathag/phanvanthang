import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {loadManifest,validateManifest,inspectTracked,comparePublicPdf,checkPrivateFingerprints,fingerprint,parseIndex} from '../scripts/check-hsk1-source-provenance.mjs';
const mutations=[["approval",x=>x.status="approved"],
["rights",x=>x.gates.rights="recorded"],
["redistribution",x=>x.files[3].distribution="publish"],
["false byte identity",x=>x.publicSyllabus.publicByteIdentity="MATCH"],
["source license",x=>x.files[3].rights="CC-BY-SA-4.0"],
["missing source",x=>x.files.pop()],
["bad digest",x=>x.files[0].sha256="abc"],
["resolved senses",x=>x.publicSyllabus.numberedDefinitionsVerified=7],
["stale packet",x=>x.reviewPacketBlob="0".repeat(64)]];
test('manifest scope remains blocked',()=>{const m=loadManifest();assert.equal(validateManifest(m),true);assert.equal(m.files.length,8);});
for(const [name,mutate] of mutations)test('reject '+name,()=>{const m=loadManifest();mutate(m);assert.throws(()=>validateManifest(m));});
test('detect exact filename, case variant and renamed identical blob',()=>{const m=loadManifest(),s=inspectTracked(m,[{path:'tmp/HSK3_ALL.JSON',mode:'100644',sha:'0'.repeat(64)},{path:'renamed.dat',mode:'100644',sha:m.files[3].gitBlob}]);assert.equal(s.nameHits,1);assert.equal(s.blobHits,1);assert.equal(s.rawSourceIsolation,'FAIL');});
test('unrelated PDF flagged but not declared infringing',()=>{const s=inspectTracked(loadManifest(),[{path:'other.pdf',mode:'100644',sha:'0'.repeat(64)}]);assert.equal(s.assetFlags,1);assert.equal(s.rawSourceIsolation,'PASS');});
test('reject duplicate or malformed tracked entry',()=>{const m=loadManifest(),x={path:'a',mode:'100644',sha:'0'.repeat(64)};assert.throws(()=>inspectTracked(m,[x,x]));assert.throws(()=>inspectTracked(m,[{...x,sha:'bad'}]));});
test('public comparison does not grant permission',()=>{const m=loadManifest(),f=m.files[0];assert.equal(comparePublicPdf(m,null),'NOT_RUN');assert.equal(comparePublicPdf(m,{pdf:true,bytes:f.bytes,sha256:f.sha256}),'MATCH_PINNED_BYTES');assert.equal(comparePublicPdf(m,{pdf:true,bytes:f.bytes,sha256:'0'.repeat(64)}),'DIFFERENT_BYTES');assert.throws(()=>comparePublicPdf(m,{pdf:false,bytes:f.bytes,sha256:f.sha256}));assert.equal(m.gates.rights,'pending');});
test('private fingerprints require exact identities',()=>{const m=loadManifest(),a=JSON.parse(JSON.stringify(m.files));assert.equal(checkPrivateFingerprints(m,a).length,8);a[0].sha256='0'.repeat(64);assert.throws(()=>checkPrivateFingerprints(m,a));assert.throws(()=>checkPrivateFingerprints(m,a.slice(1)));});
test('index NUL framing and stage validation',()=>{const sha='0'.repeat(64);assert.deepEqual(parseIndex('100644 '+sha+' 0\ta b\0'),[{mode:'100644',sha,path:'a b'}]);assert.throws(()=>parseIndex('100644 '+sha+' 1\ta\0'));assert.throws(()=>parseIndex('100644 '+sha+' 0\ta'));});
test('stream hashes match bytes and Git blob, bounded size',()=>{const dir=mkdtempSync(join(tmpdir(),'pvt-provenance-'));try{const p=join(dir,'fake.pdf'),b=Buffer.from('%PDF-synthetic');writeFileSync(p,b);const f=fingerprint(p,b.length);assert.equal(f.pdf,true);assert.equal(f.sha256,createHash('sha256').update(b).digest('hex'));assert.equal(f.gitBlob,createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex'));assert.throws(()=>fingerprint(p,b.length-1));}finally{rmSync(dir,{recursive:true,force:true});}});
