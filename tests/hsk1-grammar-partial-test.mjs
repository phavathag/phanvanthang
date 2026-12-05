import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validatePartialDraft,verifyPartialReference,readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),inputs=readInputs(read);

function cases(draft,inputs,check,verify){
 let n=0;const cp=x=>JSON.parse(JSON.stringify(x)),ok=x=>{if(!x)throw Error("Partial assertion "+n);n++},bad=f=>{let fail=false;try{f()}catch{fail=true}ok(fail)};
 const r=check(draft,inputs);ok(r.partialUnitsDrafted===5&&r.remainingPartialUnits===30&&r.examples===14&&r.questions===14);
 ok(r.sourceCheck==="NOT_RUN"&&r.reviewStatus==="PENDING"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(draft);x.status="approved";bad(()=>check(x,inputs));
 x=cp(draft);x.ordinalPolicy="official-number";bad(()=>check(x,inputs));
 x=cp(draft);x.source.referenceProjectionSha256="f".repeat(64);bad(()=>check(x,inputs));
 x=cp(draft);x.units.pop();bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].reverseId=x.units[1].reverseId;bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].id=inputs.batch01.units[0].id;bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=280;bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].examples[0].tokens[0].referenceId=301;bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].examples[0].tokens[0].hanzi="甲";bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].examples[0].pinyinStandard="wǒ hē chá";bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].targets.pop();bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].questions[0].optionsVi[1]=x.units[0].questions[0].optionsVi[0];bad(()=>check(x,inputs));
 x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;bad(()=>check(x,inputs));
 let y=cp(inputs);y.reverse.items.find(r=>r.id===draft.units[0].reverseId).state="direct";bad(()=>check(draft,y));
 y=cp(inputs);y.catalog.lessons[0].id=draft.units[0].id;bad(()=>check(draft,y));
 y=cp(inputs);y.batch01.units[0].examples[0].hanzi=draft.units[0].examples[0].hanzi;bad(()=>check(draft,y));
 const proj=Array.from({length:300},(_,i)=>[i+1,"synthetic","ma",[],"1","synthetic"]);
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens)proj[t.referenceId-1]=[t.referenceId,t.hanzi,t.pinyin,[],"1","synthetic"];
 ok(verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>proj)==="PINNED_REFERENCE_TOKENS_MATCH");
 bad(()=>verify(draft,{},()=>"f".repeat(64),()=>proj));
 proj[draft.units[0].examples[0].tokens[0].referenceId-1][1]="甲";bad(()=>verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>proj));
 return n;
}

test('partial grammar coverage and lexical-only linkage, no disputed ordinal',()=>equal(cases(draft,inputs,validatePartialDraft,verifyPartialReference),22));
test('CLI checks integrity without approving or claiming live source verification',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial.mjs',import.meta.url));
 const r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const data=JSON.parse(r.stdout);equal(data.sourceCheck,'NOT_RUN');equal(data.ordinalPolicy,'reference-id-only');equal(data.approval,'NOT IMPORTED / NOT APPROVED');
 const bad=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(bad.status,2);equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
