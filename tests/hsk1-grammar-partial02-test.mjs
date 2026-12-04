import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readInputs,validatePartialDraft} from '../scripts/check-hsk1-grammar-partial.mjs';
import {validatePinyinBoundaries} from '../scripts/check-hsk1-grammar-partial-review.mjs';
import {validatePartial02,verifyPartial02Reference} from '../scripts/check-hsk1-grammar-partial02.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),inputs=readInputs(read);

function cases(draft,inputs,prior,check,verify,checkPrior,boundaries){
 let n=0;const cp=x=>JSON.parse(JSON.stringify(x)),yes=v=>{if(!v)throw Error("Partial02 assertion "+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(d=draft,c=inputs,p=prior)=>check(d,c,p,checkPrior,boundaries);
 const r=run();yes(r.partialUnitsWithDrafts===10&&r.remainingPartialUnitsWithoutDrafts===25&&r.targets===22&&r.examples===20&&r.questions===20&&r.splitExamples===1&&r.pinyinBoundaries===20);
 yes(r.sourceCheck==="NOT_RUN"&&r.reviewStatus==="PENDING"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(draft);x.status="approved";no(()=>run(x));
 x=cp(draft);x.ordinalPolicy="official-number";no(()=>run(x));
 x=cp(draft);x.source.referenceProjectionSha256="f".repeat(64);no(()=>run(x));
 x=cp(draft);x.units.pop();no(()=>run(x));
 x=cp(draft);x.units[0].reverseId=prior.units[0].reverseId;no(()=>run(x));
 x=cp(draft);x.units[0].id=prior.units[0].id;no(()=>run(x));
 x=cp(draft);x.units[0].targets.pop();no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=202;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].referenceId=301;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].hanzi="甲";no(()=>run(x));
 x=cp(draft);x.units[0].examples[1].split.start=3;no(()=>run(x));
 x=cp(draft);x.units[0].examples[1].split=null;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].split={target:"看病",start:4,end:7};no(()=>run(x));
 x=cp(draft);x.units[0].examples[1].split.target="生病";no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace("Tā shēngbìng","Tāshēngbìng");no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace(",","");no(()=>run(x));
 x=cp(draft);x.units[2].examples[1].pinyinStandard=x.units[2].examples[1].pinyinStandard.replace("!","?");no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].optionsVi[0]=x.units[0].questions[0].optionsVi[1];no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;no(()=>run(x));
 let y=cp(inputs);y.reverse.items.find(t=>t.id===draft.units[0].reverseId).state="direct";no(()=>run(draft,y));
 y=cp(inputs);y.catalog.lessons[0].id=draft.units[0].id;no(()=>run(draft,y));
 y=cp(prior);y.units[0].examples[0].hanzi=draft.units[0].examples[0].hanzi;no(()=>run(draft,inputs,y));
 x=cp(draft);x.units[0].examples[0].hanzi=prior.units[0].examples[0].hanzi;no(()=>run(x));
 const proj=Array.from({length:300},(_,i)=>[i+1,"synthetic","ma",[],"1","synthetic"]);
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens)proj[t.referenceId-1]=[t.referenceId,t.hanzi,t.pinyin,[],"1","synthetic"];
 yes(verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>proj)==="PINNED_REFERENCE_TOKENS_MATCH");
 no(()=>verify(draft,{},()=>"f".repeat(64),()=>proj));
 proj[draft.units[0].examples[0].tokens[0].referenceId-1][1]="甲";no(()=>verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>proj));
 return n;
}

test('partial02 coverage, split span, reference-only tokens and cross-batch isolation',()=>equal(cases(draft,inputs,prior,validatePartial02,verifyPartial02Reference,validatePartialDraft,validatePinyinBoundaries),29));
test('CLI integrity only, rejects unsupported arguments and does not leak reference paths',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial02.mjs',import.meta.url));
 const r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const data=JSON.parse(r.stdout);equal(data.sourceCheck,'NOT_RUN');equal(data.reviewStatus,'PENDING');equal(data.approval,'NOT IMPORTED / NOT APPROVED');
 const bad=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(bad.status,2);equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
 equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
