import test from 'node:test';
import assert from 'node:assert/strict';
import {load,validate,verifyReference,render} from '../scripts/check-hsk1-grammar-predicate-supplement.mjs';
function regressions(){return [
["approved draft",d=>d.status="approved"],["stale audit",d=>d.auditRevision="0".repeat(64)],["missing gap",d=>d.examples.pop()],["duplicate ID",d=>d.examples[1].id=d.examples[0].id],["wrong target key",d=>d.examples[0].question.correctIndex=0],["duplicate options",d=>d.examples[0].question.options[2]=d.examples[0].question.options[1]],["wrong Pinyin",d=>d.examples[0].pinyin="Ni hao"],["wrong clause split",d=>d.examples[1].spans[1]=[1,4,3,4]],["predicate not single",d=>d.examples[0].spans[0]=[0,4,2,4]],["record falsely approved",d=>d.examples[0].status="recorded"],["gate prematurely closed",d=>d.pendingGates[0].status="recorded"],["forbidden official number",d=>d.examples[0].tokens[0].officialNumber=1]
]}
test('overlay matches audited gaps, prior inventory and Markdown',()=>{
 const {data,audit,prior,markdown}=load();const report=validate(data,audit,prior);
 assert.deepEqual(report,{integrity:'PASS',examples:4,questions:4,tokens:14,spans:6,priorExamples:109,reviewPending:8,gatesPending:6,approval:'NOT IMPORTED / NOT APPROVED'});
 assert.ok(markdown.includes('\n## Bản nháp\n'+render(data)+'\n\n## Kiểm định\n'));
});
for(const [name,mutate] of regressions())test('reject '+name,()=>{const {data,audit,prior}=load();mutate(data);assert.throws(()=>validate(data,audit,prior));});
test('reject duplicate old example',()=>{const {data,audit,prior}=load();prior[0].units[0].examples[0].hanzi=data.examples[0].hanzi;assert.throws(()=>validate(data,audit,prior),/duplicate sentence/);});
test('reject reference ID conflict',()=>{const {data,audit,prior}=load();const t=prior.flatMap(b=>b.units).flatMap(u=>u.examples).flatMap(e=>e.tokens).find(t=>t.hanzi!==data.examples[0].tokens[0].hanzi);data.examples[0].tokens[0].referenceId=t.referenceId;assert.throws(()=>validate(data,audit,prior),/reference ID conflict/);});
test('reject invalid reference projection',()=>{const {data}=load();assert.throws(()=>verifyReference(data,[]));});
