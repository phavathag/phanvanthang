import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
import {verifyPartial02Reference} from '../scripts/check-hsk1-grammar-partial02.mjs';
import {validatePartial04,validatePartial04Markdown} from '../scripts/check-hsk1-grammar-partial04.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),prior03=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_04.md');
function cases(draft,md,inputs,prior,prior02,prior03,validate,mirror,verify){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=v=>{if(!v)throw Error('partial04 assertion '+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(d=draft,i=inputs,p=prior,q=prior02,r=prior03)=>validate(d,i,p,q,r);
 const r=run();yes(r.integrity==='PASS'&&r.partialUnitsWithDrafts===20&&r.remainingPartialUnitsWithoutDrafts===15&&r.examples===12&&r.questions===12&&r.tokens===58&&r.distinctReferenceIds===47&&r.phraseSpans===12&&r.priorExamples===82&&r.pinyinBoundaries===12);
 yes(r.approval==='NOT IMPORTED / NOT APPROVED'&&r.sourceCheck==='NOT_RUN'&&r.reviewStatus==='PENDING');yes(mirror(draft,md)===12);
 let x=cp(draft);x.status='approved';no(()=>run(x));x=cp(draft);x.ordinalPolicy='official-number';no(()=>run(x));x=cp(draft);x.source.pdfPage=386;no(()=>run(x));x=cp(draft);x.source.referenceProjectionSha256='f'.repeat(64);no(()=>run(x));x=cp(draft);x.units.pop();no(()=>run(x));
 x=cp(draft);x.units[0].reverseId=prior03.units[0].reverseId;no(()=>run(x));x=cp(draft);x.units[0].id=prior03.units[0].id;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].role='preposition-place';no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].span.start=1;no(()=>run(x));x=cp(draft);x.units[0].examples[0].span.end=100;no(()=>run(x));x=cp(draft);x.units[0].examples[0].span.hanzi='妈妈';no(()=>run(x));x=cp(draft);x.units[0].examples[0].span.extra=true;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=114;no(()=>run(x));x=cp(draft);x.units[0].examples[0].tokens[0].referenceId=301;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('Māma hé','Māmahé');no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('.','?');no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;no(()=>run(x));x=cp(draft);x.units[0].questions[0].optionsVi[0]=x.units[0].questions[0].optionsVi[1];no(()=>run(x));x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;no(()=>run(x));
 let i=cp(inputs);i.reverse.items.find(t=>t.id===draft.units[0].reverseId).state='direct';no(()=>run(draft,i));
 x=cp(draft);x.units[0].examples[0].hanzi=prior03.units[0].examples[0].hanzi;no(()=>run(x));
 no(()=>mirror(draft,md.replace(draft.units[0].questions[0].promptVi,'Sai câu hỏi')));no(()=>mirror(draft,md.replace('token [0, 3)','token [1, 3)')));
 x=cp(draft);x.units[0].examples[0].hanzi=x.units[0].examples[0].hanzi.replace('妈妈','妈妈，');x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('Māma ','Māma, ');no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].hanzi=x.units[0].examples[0].hanzi.replace('妈妈','妈妈 ');no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].hanzi=x.units[0].examples[0].hanzi.replace('妈妈','妈妈。');x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('Māma ','Māma. ');no(()=>run(x));
 const rows=Array.from({length:300},(_,i)=>[i+1,'synthetic','ma',[],'1','synthetic']);for(const u of draft.units)for(const e of u.examples)for(const t of e.tokens)rows[t.referenceId-1]=[t.referenceId,t.hanzi,t.pinyin,[],'1','synthetic'];
 yes(verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>rows)==='PINNED_REFERENCE_TOKENS_MATCH');no(()=>verify(draft,{},()=>'f'.repeat(64),()=>rows));rows[draft.units[0].examples[0].tokens[0].referenceId-1][1]='甲';no(()=>verify(draft,{},()=>draft.source.referenceProjectionSha256,()=>rows));
 return n;
}
test('partial04 scope, phrase spans, Pinyin, mirror, private-source verifier and cross-batch isolation',()=>equal(cases(draft,md,inputs,prior,prior02,prior03,validatePartial04,validatePartial04Markdown,verifyPartial02Reference),32));
test('partial04 CLI integrity only, rejects apply and hides private paths',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial04.mjs',import.meta.url));
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const report=JSON.parse(r.stdout);equal(report.sourceCheck,'NOT_RUN');equal(report.reviewStatus,'PENDING');equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(r.status,2);equal((r.stdout+r.stderr).includes('private-test-path'),false);equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
