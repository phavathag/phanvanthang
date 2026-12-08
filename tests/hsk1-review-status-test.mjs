import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {buildAdjudication} from '../scripts/check-hsk1-gloss-editorial-overlay.mjs';
import {loadStatusInputs,summarizeReviewStatus,parseStatusArgs} from '../scripts/check-hsk1-review-status.mjs';
function statusCases(loaded){
 const clone=x=>JSON.parse(JSON.stringify(x)),req=b=>{if(!b)throw Error("assertion failed")},reject=fn=>{let e=false;try{fn()}catch{e=true}req(e)},ab=()=>({data:clone(loaded.packet.template),digest:"a".repeat(64)}),supp=()=>({data:clone(loaded.supplement.template),digest:"b".repeat(64)}),fillA=r=>Object.assign(r.phaseA,{proposedGlossVi:"synthetic",noteVi:"PRIVATE_NOTE_MARKER",evidence:["PRIVATE_EVIDENCE_MARKER"]}),fillB=(r,verdict="retain")=>Object.assign(r.phaseB,{verdict,noteVi:"PRIVATE_NOTE_MARKER",evidence:["PRIVATE_EVIDENCE_MARKER"]}),fillAB=()=>{const x=ab();x.data.records.forEach(r=>{fillA(r);fillB(r)});return x},cFor=x=>({data:buildAdjudication(loaded.data,loaded.packet,x.data,loaded.overlayRevision,x.digest).template}),fillC=x=>{const c=cFor(x);c.data.records.forEach(r=>Object.assign(r,{verdict:"prefer-proposal",noteVi:"PRIVATE_NOTE_MARKER",evidence:["PRIVATE_EVIDENCE_MARKER"]}));return c},fillS=()=>{const s=supp();s.data.rows.forEach((r,i)=>{Object.assign(r.example,{verdict:"retain",noteVi:"PRIVATE_NOTE_MARKER",evidence:["PRIVATE_EVIDENCE_MARKER"]});Object.assign(r.question,{verdict:"retain",selectedIndex:loaded.supplement.keys[i].index,noteVi:"PRIVATE_NOTE_MARKER",evidence:["PRIVATE_EVIDENCE_MARKER"]})});return s};
 return [
 ["no inputs distinct from blank",()=>{const r=summarizeReviewStatus(loaded);req(r.gloss.inputState==="NOT PROVIDED"&&r.supplement.inputState==="NOT PROVIDED"&&r.gloss.phaseA.pendingIds.length===16&&r.gloss.phaseC.inputState==="WAITING FOR A/B"&&r.supplement.questions.pendingIds.length===38&&r.nextSuggestedStep==="GLOSS_A"&&!r.allRecordsPresent)}],
 ["provided blank",()=>{const r=summarizeReviewStatus(loaded,{ab:ab(),supplement:supp()});req(r.gloss.inputState==="EMPTY"&&r.supplement.inputState==="EMPTY")}],
 ["partial A",()=>{const x=ab();fillA(x.data.records[0]);const r=summarizeReviewStatus(loaded,{ab:x});req(r.gloss.phaseA.recorded===1&&r.gloss.phaseA.pendingIds.length===15&&r.gloss.phaseB.recorded===0)}],
 ["complete A suggests B",()=>{const x=ab();x.data.records.forEach(fillA);req(summarizeReviewStatus(loaded,{ab:x}).nextSuggestedStep==="GLOSS_B")}],
 ["B findings kept",()=>{const x=fillAB();fillB(x.data.records[0],"needs-fix");fillB(x.data.records[1],"uncertain");const r=summarizeReviewStatus(loaded,{ab:x});req(r.findingsPresent&&r.gloss.phaseB.needsFixIds.length===1&&r.gloss.phaseB.uncertainIds.length===1&&r.gloss.phaseC.inputState==="NOT PROVIDED")}],
 ["C missing despite complete AB",()=>req(summarizeReviewStatus(loaded,{ab:fillAB()}).nextSuggestedStep==="GLOSS_C")],
 ["C with no A/B",()=>reject(()=>summarizeReviewStatus(loaded,{c:cFor(fillAB())}))],
 ["C with partial A/B",()=>reject(()=>summarizeReviewStatus(loaded,{ab:ab(),c:cFor(fillAB())}))],
 ["C blank",()=>{const x=fillAB();const r=summarizeReviewStatus(loaded,{ab:x,c:cFor(x)});req(r.gloss.phaseC.inputState==="EMPTY"&&r.gloss.phaseC.pendingIds.length===10)}],
 ["C stale A/B digest rejected",()=>{const x=fillAB(),c=cFor(x);x.digest="b".repeat(64);reject(()=>summarizeReviewStatus(loaded,{ab:x,c}))}],
 ["C uncertain and rewrite tracked",()=>{const x=fillAB(),c=fillC(x);c.data.records[0].verdict="needs-rewrite";c.data.records[1].verdict="uncertain";const r=summarizeReviewStatus(loaded,{ab:x,c});req(r.gloss.phaseC.needsRewriteIds.length===1&&r.gloss.phaseC.uncertainIds.length===1&&r.findingsPresent)}],
 ["supplement partial",()=>{const s=fillS();s.data.rows[0].example=clone(loaded.supplement.template.rows[0].example);const r=summarizeReviewStatus(loaded,{supplement:s});req(r.supplement.language.recorded===37&&r.supplement.questions.recorded===38)}],
 ["disagreement even retain",()=>{const s=fillS();s.data.rows[0].question.selectedIndex=(loaded.supplement.keys[0].index+1)%3;const r=summarizeReviewStatus(loaded,{supplement:s});req(r.supplement.questions.disagreementIds.length===1&&r.findingsPresent)}],
 ["complete records never approve",()=>{const x=fillAB(),c=fillC(x),s=fillS(),before=JSON.stringify([x,c,s]);const r=summarizeReviewStatus(loaded,{ab:x,c,supplement:s});req(r.allRecordsPresent&&!r.findingsPresent&&r.nextSuggestedStep==="VERIFY_EXTERNAL_GATES"&&r.gates.every(g=>g.status==="pending")&&!r.evidenceVerified&&!r.independenceVerified&&!r.phaseOrderVerified&&r.migration==="BLOCKED"&&r.approval==="NOT IMPORTED / NOT APPROVED"&&JSON.stringify([x,c,s])===before&&!JSON.stringify(r).includes("PRIVATE_")&&!JSON.stringify(r).includes(x.digest))}],
 ["complete records with findings",()=>{const x=fillAB(),c=fillC(x),s=fillS();s.data.rows[0].example.verdict="needs-fix";const r=summarizeReviewStatus(loaded,{ab:x,c,supplement:s});req(r.allRecordsPresent&&r.findingsPresent&&r.nextSuggestedStep==="RESOLVE_REVIEW_FINDINGS"&&r.migration==="BLOCKED")}],
 ["stale A/B",()=>{const x=ab();x.data.revision="0".repeat(64);reject(()=>summarizeReviewStatus(loaded,{ab:x}))}],
 ["stale supplement",()=>{const s=supp();s.data.revision="0".repeat(64);reject(()=>summarizeReviewStatus(loaded,{supplement:s}))}],
 ["reject extra approval input",()=>reject(()=>summarizeReviewStatus(loaded,{approval:"APPROVED"}))],
 ["parse options",()=>req(JSON.stringify(parseStatusArgs(["--ab","a.json","--c","c.json","--supplement","s.json"]))===JSON.stringify({ab:"a.json",c:"c.json",supplement:"s.json"}))],
 ["reject invalid options",()=>{for(const a of [["--ab"],["--ab","x","--ab","y"],["--c","c"],["--unknown","x"],["--ab","--c"],["--apply","x"]])reject(()=>parseStatusArgs(a))}]
 ];
}
const loaded=loadStatusInputs();
for(const [name,run] of statusCases(loaded))test(name,run);
const cli=args=>spawnSync(process.execPath,['scripts/check-hsk1-review-status.mjs',...args],{cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',timeout:30000});
test('default CLI only reports missing records',()=>{const r=cli([]);assert.ifError(r.error);assert.equal(r.status,0,r.stderr);const report=JSON.parse(r.stdout);assert.equal(report.gloss.inputState,'NOT PROVIDED');assert.equal(report.supplement.inputState,'NOT PROVIDED');assert.equal(report.migration,'BLOCKED')});
test('local blank template and malformed input privacy',()=>{const dir=mkdtempSync(join(tmpdir(),'pvt-status-'));try{const p=join(dir,'PRIVATE_PATH_MARKER.json');writeFileSync(p,JSON.stringify(loaded.packet.template));let r=cli(['--ab',p]);assert.ifError(r.error);assert.equal(r.status,0,r.stderr);assert.equal(JSON.parse(r.stdout).gloss.inputState,'EMPTY');writeFileSync(p,'PRIVATE_CONTENT_MARKER');r=cli(['--ab',p]);assert.ifError(r.error);assert.equal(r.status,2);assert.equal(r.stdout,'');assert.equal(r.stderr.trim(),'FAIL: invalid arguments, local input or review integrity; no approval.')}finally{rmSync(dir,{recursive:true,force:true})}});
