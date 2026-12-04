import {test} from 'node:test';
import {equal,throws} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateGapDraft,verifyPrivateReference} from '../scripts/check-hsk1-grammar-gap-draft.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const draft=read('docs/HSK1_GRAMMAR_GAP_BATCH_01.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),crosswalk=read('docs/HSK1_VOCAB_CROSSWALK.json'),catalog=read('content/foundation.json');

function cases(draft,reverse,crosswalk,catalog,check){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;
 const assert=ok=>{if(!ok)throw Error("gap assertion "+n);n++};const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
 const r=check(draft,reverse,crosswalk,catalog);
 assert(r.units===5&&r.examples===10&&r.questions===10&&r.grammarOnlyCount===2);
 assert(r.sourceCheck==="NOT_RUN"&&r.reviewStatus==="PENDING"&&r.approval==="NOT IMPORTED / NOT APPROVED");
 let x=cp(draft);x.status="approved";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units.pop();rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[1].id=x.units[0].id;rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.source.referenceProjectionSha256="f".repeat(64);rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].tokens[2].officialNumber=1;rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].tokens[3].hanzi="张";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].hanzi="我喝水。";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].pinyinStandard="wǒ hē yì bēi chá";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].pinyinSpoken="wǒ hē yì bēi shuǐ";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].optionsVi[1]=x.units[0].questions[0].optionsVi[0];rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[4].examples[0].tokens[0].pinyin="wéi";rejects(()=>check(x,reverse,crosswalk,catalog));
 x=cp(draft);x.units[0].examples[0].extra="private";rejects(()=>check(x,reverse,crosswalk,catalog));
 let y=cp(reverse);y.items.find(r=>r.id===draft.units[0].reverseId).state="direct";rejects(()=>check(draft,y,crosswalk,catalog));
 y=cp(crosswalk);y.exceptions.push(y.exceptions[0]);rejects(()=>check(draft,reverse,y,catalog));
 y=cp(catalog);y.lessons[0].id=draft.units[0].id;rejects(()=>check(draft,reverse,crosswalk,y));
 return n;
}

test('gap draft shape, token reconstruction, crosswalk, question links and catalog isolation',()=>equal(cases(draft,reverse,crosswalk,catalog,validateGapDraft),19));
test('private reference must match the projection digest and each token',()=>{
 const projection=Array.from({length:300},(_,i)=>[i+1,'synthetic','ma',[],'1','private']);
 for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens)if(!t.grammarOnly)projection[t.referenceId-1]=[t.referenceId,t.hanzi,t.hanzi==='喂'?'wèi/wéi':t.pinyin,[],'1','private'];
 const project=()=>projection,hash=()=>crosswalk.source.referenceProjectionSha256;
 equal(verifyPrivateReference(draft,{},crosswalk,hash,project),'PINNED_REFERENCE_TOKENS_MATCH');
 throws(()=>verifyPrivateReference(draft,{},crosswalk,()=> 'f'.repeat(64),project));
 projection[draft.units[0].examples[0].tokens[0].referenceId-1][1]='甲';
 throws(()=>verifyPrivateReference(draft,{},crosswalk,hash,project));
});
test('CLI only reports integrity and no approval by default',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-gap-draft.mjs',import.meta.url));
 const result=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(result.status,0);
 const report=JSON.parse(result.stdout);
 equal(report.sourceCheck,'NOT_RUN');equal(report.reviewStatus,'PENDING');equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 const invalid=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});
 equal(invalid.status,2);equal((invalid.stdout+invalid.stderr).includes('private-test-path'),false);
});
