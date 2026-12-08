import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateSecondDraft} from '../scripts/check-hsk1-grammar-gap-batch02.mjs';
import {validateGapDraft} from '../scripts/check-hsk1-grammar-gap-draft.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const draft=read('docs/HSK1_GRAMMAR_GAP_BATCH_02.json'),prior=read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk=read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog=read('content/foundation.json');

function cases(draft,prior,reverse,crosswalk,catalog,check){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const assert=ok=>{if(!ok)throw Error("batch02 assertion "+n);n++};const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
 const r=check(draft,prior,reverse,crosswalk,catalog);
 assert(r.units===4&&r.examples===8&&r.questions===8&&r.combinedDraftedGaps===9&&r.segments===16);
 assert(r.sourceCheck==="NOT_RUN"&&r.reviewStatus==="PENDING"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(draft);x.status="approved";rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units.pop();rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].id=prior.units[0].id;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.source.referenceProjectionSha256="f".repeat(64);rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].reverseId=prior.units[0].reverseId;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].segments[1].start=0;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].segments[1].end=2;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].segments[0].role="predicate";rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[1].examples[0].hanzi="火车。";rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[2].examples[0].segments[1].end=3;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[3].examples[0].hanzi=x.units[3].examples[0].hanzi.replace("，","");rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[3].examples[0].segments[0].end++;x.units[3].examples[0].segments[1].start++;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=1;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].tokens[0].grammarOnly=true;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].pinyinSpoken="tiānqì hén rè";rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].optionsVi[1]=x.units[0].questions[0].optionsVi[0];rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;rejects(()=>check(x,prior,reverse,crosswalk,catalog));
 let y=cp(prior);y.units[0].reverseId=draft.units[0].reverseId;rejects(()=>check(draft,y,reverse,crosswalk,catalog));
 y=cp(prior);y.units[0].examples[0].hanzi=draft.units[0].examples[0].hanzi;rejects(()=>check(draft,y,reverse,crosswalk,catalog));
 y=cp(catalog);y.lessons[0].id=draft.units[0].examples[0].id;rejects(()=>check(draft,prior,reverse,crosswalk,y));
 y=cp(reverse);y.items.find(x=>x.id===draft.units[0].reverseId).state="direct";rejects(()=>check(draft,prior,y,crosswalk,catalog));
 y=cp(prior);const t=y.units[0].examples[0].tokens.find(t=>t.referenceId===221);t.pinyin="wó";rejects(()=>check(draft,y,reverse,crosswalk,catalog));
 return n;
}

test('batch02 structural spans, all nine gaps, cross-batch IDs, token identity and catalog isolation',()=>{
 equal(validateGapDraft(prior,reverse,crosswalk,catalog).integrity,'PASS');
 equal(cases(draft,prior,reverse,crosswalk,catalog,validateSecondDraft),25);
});
test('batch02 CLI integrity does not claim private source verification or approval',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-gap-batch02.mjs',import.meta.url));
 const result=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(result.status,0);
 const report=JSON.parse(result.stdout);
 equal(report.sourceCheck,'NOT_RUN');equal(report.combinedDraftedGaps,9);equal(report.reviewStatus,'PENDING');equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 const bad=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});
 equal(bad.status,2);equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
