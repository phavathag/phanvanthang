import test from 'node:test';
import {loadManifest,validateManifest,parseTree,compareSource,inspectHead} from '../scripts/check-dev2019-source-parity.mjs';
function cases(m,current,head){
 const clone=x=>JSON.parse(JSON.stringify(x)),req=b=>{if(!b)throw Error("assertion failed")},reject=f=>{let bad=false;try{f()}catch{bad=true}req(bad)},base=clone(m.entries),run=x=>compareSource(m,x,head),fake=(path)=>({path,mode:"100644",type:"blob",sha:"a".repeat(64)}),encode=x=>x.map(e=>`${e.mode} ${e.type} ${e.sha}\t${e.path}\0`).join("");
 return [
 ["synthetic exact source parity",()=>{const r=run(current);req(r.status==="MATCH"&&r.candidateEntries===95&&r.inspectedEntries===95&&!r.buildReproduced&&!r.workingTreeChecked&&r.physicalQA==="NOT RUN"&&r.approval==="NOT APPROVED")}],
 ["manifest validates",()=>req(validateManifest(m))],
 ["exact tree parsing",()=>req(JSON.stringify(parseTree(encode(base)))===JSON.stringify(base))],
 ["excluded doc and QA files",()=>req(run([...base,fake("docs/new.md"),fake("tests/new.mjs"),fake("scripts/check-new.mjs"),fake(".github/workflows/new.yml"),fake("README.md"),fake("CHANGELOG.md")]).status==="MATCH")],
 ["source added",()=>{const r=run([...base,fake("src/new.ts")]);req(r.status==="DRIFT"&&r.added.join("|")==="src/new.ts")}],
 ["source deleted",()=>{const r=run(base.filter(e=>e.path!=="index.html"));req(r.removed.join("|")==="index.html")}],
 ["source changed",()=>{const x=clone(base),e=x.find(e=>e.path==="index.html");e.sha="a".repeat(64);req(run(x).changed.join("|")==="index.html")}],
 ["source mode changed",()=>{const x=clone(base),e=x.find(e=>e.path==="index.html");e.mode="100755";req(run(x).changed.join("|")==="index.html")}],
 ["build helper changed",()=>{const x=clone(base),e=x.find(e=>e.path==="scripts/pwa-release.py");e.sha="b".repeat(64);req(run(x).changed.join("|")==="scripts/pwa-release.py")}],
 ["lockfile changed",()=>{const x=clone(base),e=x.find(e=>e.path==="architecture-preview/package-lock.json");e.sha="c".repeat(64);req(run(x).changed.join("|")==="architecture-preview/package-lock.json")}],
 ["symlink substitution",()=>{const x=clone(base),e=x.find(e=>e.path==="index.html");e.mode="120000";req(run(x).changed.join("|")==="index.html")}],
 ["reject duplicate path",()=>reject(()=>run([...base,base[0]]))],
 ["reject malformed path",()=>reject(()=>run([...base,fake("../source")]))],
 ["reject truncated framing",()=>reject(()=>parseTree(encode(base).slice(0,-1)))],
 ["reject wrong object format",()=>reject(()=>parseTree("100644 blob "+"a".repeat(40)+"\tfile\0"))],
 ["reject stale candidate",()=>{const x=clone(m);x.candidateCommit="0".repeat(64);reject(()=>validateManifest(x))}],
 ["reject approval injection",()=>{const x=clone(m);x.approval="APPROVED";reject(()=>validateManifest(x))}],
 ["reject missing baseline entry",()=>{const x=clone(m);x.entries.pop();reject(()=>validateManifest(x))}],
 ["reject false external verification",()=>{const x=clone(m);x.externalVerifyPair="VERIFIED";reject(()=>validateManifest(x))}]
 ];
}
const m=loadManifest();
for(const [name,run] of cases(m,m.entries,m.candidateCommit))test(name,run);
test('inspect actual committed tree without requiring MATCH on future runtime',()=>{const r=inspectHead(m);if(!['MATCH','DRIFT'].includes(r.status)||r.approval!=='NOT APPROVED'||r.buildReproduced!==false||r.externalVerifyPair!=='NOT VERIFIED')throw Error('invalid actual report');});
