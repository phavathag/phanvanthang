import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateVisualAudit,buildImpact} from '../scripts/check-hsk1-visual-audit.mjs';
const read=path=>JSON.parse(readFileSync(new URL('../'+path,import.meta.url),'utf8'));
const audit=read('docs/HSK1_VOCAB_VISUAL_AUDIT.json'),cw=read('docs/HSK1_VOCAB_CROSSWALK.json');
const drafts=['docs/HSK1_GRAMMAR_GAP_BATCH_01.json','docs/HSK1_GRAMMAR_GAP_BATCH_02.json','docs/HSK1_GRAMMAR_PRODUCTION.json'].map(path=>({path,data:read(path)}));
const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function auditCases(a,cw,drafts,hashText,check,impactFn){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const assert=ok=>{if(!ok)throw Error("Visual audit assertion "+n);n++};const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
 const r=check(a,cw,hashText);assert(r.visualRows===300&&r.legacyNumberConflicts===35&&r.findings.blank===6&&r.findings.match===4&&r.findings["grouping-difference"]===3&&r.findings["official-reading"]===1);
 assert(r.projectBytesMatch==="NOT_VERIFIED"&&r.migrationStatus==="BLOCKED"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(a);x.status="approved";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.source.projectBytesMatch="VERIFIED";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.numberCorrections.pop();rejects(()=>check(x,cw,hashText));
 x=cp(a);x.numberCorrections[0][2]=32;rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings.pop();rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[0].observed="动";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[1].observed="名";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[6].observed="形、介、（动）、量";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[11].observed="wéi";rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[12].visualNumber=230;rejects(()=>check(x,cw,hashText));
 x=cp(a);x.findings[12].legacyNumber=227;rejects(()=>check(x,cw,hashText));
 x=cp(a);x.secondaryLevels[12][0]=257;rejects(()=>check(x,cw,hashText));
 let y=cp(cw);y.exceptions=[];rejects(()=>check(a,y,hashText));
 y=cp(cw);y.review.posUnresolved=[];rejects(()=>check(a,y,hashText));
 x=cp(a);x.extra="private";rejects(()=>check(x,cw,hashText));
 const original=JSON.stringify(drafts),result=impactFn(a,cw,drafts,hashText);
 assert(result.length===3&&result.reduce((s,r)=>s+r.examples,0)===36&&result.reduce((s,r)=>s+r.tokens,0)===146);
 assert(result.every(r=>r.affected.every(e=>e.changes.every(c=>c.from!==c.to&&c.to===c.referenceId)))&&JSON.stringify(drafts)===original);
 let d=cp(drafts);d[0].data.status="approved";rejects(()=>impactFn(a,cw,d,hashText));
 d=cp(drafts);d[0].data.units[0].examples[0].tokens[0].officialNumber=999;rejects(()=>impactFn(a,cw,d,hashText));
 d=cp(drafts);d[0].data.units[0].examples[0].tokens[3].officialNumber=1;rejects(()=>impactFn(a,cw,d,hashText));
 d=cp(drafts);d[1].data.units[0].examples.pop();rejects(()=>impactFn(a,cw,d,hashText));
 d=cp(drafts);d[2].path=d[1].path;rejects(()=>impactFn(a,cw,d,hashText));
 return n;
}

test('visual findings, migration conflicts, draft impact and fail-closed isolation',()=>equal(auditCases(audit,cw,drafts,hash,validateVisualAudit,buildImpact),24));
test('CLI reports blocked migration and never claims live source verification',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-visual-audit.mjs',import.meta.url));
 const r=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(r.status,1);equal(JSON.parse(r.stdout).migrationStatus,'BLOCKED');
 const isolated=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});
 equal(isolated.status,0);const data=JSON.parse(isolated.stdout);equal(data.sourceCheck,'NOT_RUN');equal(data.projectBytesMatch,'NOT_VERIFIED');equal(data.approval,'NOT IMPORTED / NOT APPROVED');
 const bad=spawnSync(process.execPath,[path,'private-test-path'],{encoding:'utf8'});
 equal(bad.status,2);equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
