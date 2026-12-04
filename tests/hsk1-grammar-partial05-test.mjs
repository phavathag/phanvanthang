import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
import {verifyPartial02Reference} from '../scripts/check-hsk1-grammar-partial02.mjs';
import {validatePartial05,validatePartial05Markdown} from '../scripts/check-hsk1-grammar-partial05.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior04=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_05.md');
function cases(draft,md,inputs,prior,prior02,prior03,prior04,validate,mirror,verify){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=v=>{if(!v)throw Error('partial05 assertion '+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(d=draft,i=inputs,p=prior,q=prior02,r=prior03,s=prior04)=>validate(d,i,p,q,r,s);
 const r=run();yes(r.integrity==='PASS'&&r.partialUnitsWithDrafts===25&&r.remainingPartialUnitsWithoutDrafts===10&&r.examples===18&&r.questions===18&&r.tokens===71&&r.distinctReferenceIds===55&&r.componentSpans===18&&r.priorExamples===94&&r.pinyinBoundaries===18);
 yes(r.approval==='NOT IMPORTED / NOT APPROVED'&&r.sourceCheck==='NOT_RUN'&&r.reviewStatus==='PENDING');yes(mirror(draft,md)===18);
 let x=cp(draft);x.status='approved';no(()=>run(x));x=cp(draft);x.ordinalPolicy='official-number';no(()=>run(x));x=cp(draft);x.source.pdfPage=386;no(()=>run(x));x=cp(draft);x.source.referenceProjectionSha256='f'.repeat(64);no(()=>run(x));x=cp(draft);x.units.pop();no(()=>run(x));
 x=cp(draft);x.units[0].reverseId=prior04.units[0].reverseId;no(()=>run(x));x=cp(draft);x.units[0].id=prior04.units[0].id;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].role='noun-object';no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].span.end=0;no(()=>run(x));x=cp(draft);x.units[0].examples[2].span.end=2;no(()=>run(x));x=cp(draft);x.units[0].examples[0].span.hanzi='忙';no(()=>run(x));x=cp(draft);x.units[0].examples[0].span.extra=true;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=256;no(()=>run(x));x=cp(draft);x.units[0].examples[0].tokens[0].referenceId=301;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('Yīshēng hěn','Yīshēnghěn');no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('.','?');no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;no(()=>run(x));x=cp(draft);x.units[0].questions[0].optionsVi[0]=x.units[0].questions[0].optionsVi[1];no(()=>run(x));x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;no(()=>run(x));
 let i=cp(inputs);i.reverse.items.find(t=>t.id===draft.units[0].reverseId).state='direct';no(()=>run(draft,i));
 x=cp(draft);x.units[0].examples[0].hanzi=prior04.units[0].examples[0].hanzi;no(()=>run(x));
 x=cp(draft);x.units[0].examples[2].hanzi=x.units[0].examples[2].hanzi.replace('两','两，');x.units[0].examples[2].pinyinStandard=x.units[0].examples[2].pinyinStandard.replace('Liǎng ','Liǎng, ');no(()=>run(x));
 x=cp(draft);x.units[0].examples[2].hanzi=x.units[0].examples[2].hanzi.replace('两','两 ');no(()=>run(x));
 x=cp(draft);x.units[3].examples[0].span.end=2;x.units[3].examples[0].span.hanzi='爸爸的';no(()=>run(x));
 no(()=>mirror(draft,md.replace(draft.units[0].questions[0].promptVi,'Sai câu hỏi')));no(()=>mirror(draft,md.replace('token [0, 1)','token [0, 2)')));
 // Swap two answer keys without changing the aggregate A/B/C balance.
 x=cp(draft);[x.units[0].questions[0].correctIndex,x.units[0].questions[1].correctIndex]=[x.units[0].questions[1].correctIndex,x.units[0].questions[0].correctIndex];no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].optionsVi[x.units[0].questions[0].correctIndex]='医生很';no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].optionsVi[0]='医';no(()=>run(x));
 x=cp(draft);x.units[2].questions[2].optionsVi[0]='苹果了';no(()=>run(x));
 const rows=Array.from({length:300},(_,i)=>[i+1,'synthetic','ma',[],'1','synthetic']);for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens)rows[t.referenceId-1]=[t.referenceId,t.hanzi,t.pinyin,[],'1','synthetic'];
 yes(verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>rows)==='PINNED_REFERENCE_TOKENS_MATCH');no(()=>verify(draft,{},()=>'f'.repeat(64),()=>rows));rows[draft.units[0].examples[0].tokens[0].referenceId-1][1]='甲';no(()=>verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>rows));
 return n;
}
test('partial05 scope, component spans, Pinyin, mirror, private verifier and cross-batch isolation',()=>equal(cases(draft,md,inputs,prior,prior02,prior03,prior04,validatePartial05,validatePartial05Markdown,verifyPartial02Reference),36));
test('partial05 CLI integrity only, rejects apply and hides private paths',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial05.mjs',import.meta.url));
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const report=JSON.parse(r.stdout);equal(report.sourceCheck,'NOT_RUN');equal(report.reviewStatus,'PENDING');equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(r.status,2);equal((r.stdout+r.stderr).includes('private-test-path'),false);equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
