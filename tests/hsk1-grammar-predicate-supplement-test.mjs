import test from 'node:test';
import assert from 'node:assert/strict';
import {load,validate,verifyReference,render,validateMarkdown} from '../scripts/check-hsk1-grammar-predicate-supplement.mjs';
function regressions(){return [
["approved draft",d=>d.status="approved"],["stale audit",d=>d.auditRevision="0".repeat(64)],["missing gap",d=>d.examples.pop()],["duplicate ID",d=>d.examples[1].id=d.examples[0].id],["wrong target key",d=>d.examples[0].question.correctIndex=0],["duplicate options",d=>d.examples[0].question.options[2]=d.examples[0].question.options[1]],["wrong Pinyin",d=>d.examples[0].pinyin="Ni hao"],["wrong clause split",d=>d.examples[1].spans[1]=[1,4,3,4]],["predicate not single",d=>d.examples[0].spans[0]=[0,4,2,4]],["record falsely approved",d=>d.examples[0].status="recorded"],["gate prematurely closed",d=>d.pendingGates[0].status="recorded"],["forbidden official number",d=>d.examples[0].tokens[0].officialNumber=1]
]}
test('overlay matches audited gaps, prior inventory and Markdown',()=>{
 const {data,audit,prior,markdown}=load();const report=validate(data,audit,prior);
 assert.deepEqual(report,{integrity:'PASS',examples:4,questions:4,tokens:14,spans:6,priorExamples:109,reviewPending:8,gatesPending:6,approval:'NOT IMPORTED / NOT APPROVED'});
 assert.equal(validateMarkdown(data,markdown),true);
});
for(const [name,mutate] of regressions())test('reject '+name,()=>{const {data,audit,prior}=load();mutate(data);assert.throws(()=>validate(data,audit,prior));});
test('reject duplicate old example',()=>{const {data,audit,prior}=load();prior[0].units[0].examples[0].hanzi=data.examples[0].hanzi;assert.throws(()=>validate(data,audit,prior),/duplicate sentence/);});
test('reject reference ID conflict',()=>{const {data,audit,prior}=load();const t=prior.flatMap(b=>b.units).flatMap(u=>u.examples).flatMap(e=>e.tokens).find(t=>t.hanzi!==data.examples[0].tokens[0].hanzi);data.examples[0].tokens[0].referenceId=t.referenceId;assert.throws(()=>validate(data,audit,prior),/reference ID conflict/);});
test('reject invalid reference projection',()=>{const {data}=load();assert.throws(()=>verifyReference(data,[]));});

test('reject missing prior batches at the core boundary',()=>{const {data,audit,prior}=load();assert.throws(()=>validate(data,audit),/prior batches/);assert.throws(()=>validate(data,audit,[]),/prior batches/);assert.throws(()=>validate(data,audit,prior.slice(1)),/prior batches/);});
test('reject prior example ID drift even when counts match',()=>{const {data,audit,prior}=load();prior[0].units[0].examples[0].id+='-drift';assert.throws(()=>validate(data,audit,prior),/prior ID inventory/);});
test('reject prior question ID drift even when counts match',()=>{const {data,audit,prior}=load();prior[0].units[0].questions[0].id+='-drift';assert.throws(()=>validate(data,audit,prior),/prior ID inventory/);});
test('reject merged Pinyin words',()=>{const {data,audit,prior}=load();data.examples[0].pinyin='Nǐmendexuéxiàozěnmeyàng?';assert.throws(()=>validate(data,audit,prior),/Pinyin token/);});
test('reject removed clause comma and incorrect final punctuation',()=>{const {data,audit,prior}=load();data.examples[1].pinyin='Jiějie jiǔ dìdi liù.';assert.throws(()=>validate(data,audit,prior),/Pinyin token/);data.examples[1].pinyin='Jiějie jiǔ, dìdi liù?';assert.throws(()=>validate(data,audit,prior),/Pinyin token/);});
test('reject Pinyin missing sentence capital',()=>{const {data,audit,prior}=load();data.examples[2].pinyin='wǒ lái.';assert.throws(()=>validate(data,audit,prior),/Pinyin token/);});

test('current pinned draft mirror accepts editorial heading and rejects old delimiter',()=>{const {data,markdown}=load();assert.equal(validateMarkdown(data,markdown),true);assert.equal(markdown.includes('\n## Bản nháp\n'+render(data)+'\n\n## Kiểm định\n'),false);});
test('reject drift in draft mirror',()=>{const {data,markdown}=load();assert.throws(()=>validateMarkdown(data,markdown.replace(data.examples[0].meaningVi,'Nội dung đã lệch')),/Markdown section content mismatch/);});
test('reject duplicate draft or review heading',()=>{const {data,markdown}=load();for(const heading of ['Bản nháp','Rà soát biên tập 2026-12-04','Kiểm định'])assert.throws(()=>validateMarkdown(data,markdown+'\n## '+heading+'\n'),/Markdown/);});
test('reject missing or displaced review boundary',()=>{const {data,markdown}=load();assert.throws(()=>validateMarkdown(data,markdown.replace('## Rà soát biên tập 2026-12-04','## Rà soát khác')),/Markdown/);const changed=markdown.replace('\n## Kiểm định\n','\n## Kiểm định khác\n');assert.throws(()=>validateMarkdown(data,changed),/Markdown/);});
test('reject unrelated content within draft section',()=>{const {data,markdown}=load();assert.throws(()=>validateMarkdown(data,markdown.replace('\n## Rà soát biên tập 2026-12-04\n','\nNội dung ngoài bản nháp.\n\n## Rà soát biên tập 2026-12-04\n')),/Markdown section content mismatch/);});
