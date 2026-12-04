import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
import {validatePartial03,validatePartial03Markdown} from '../scripts/check-hsk1-grammar-partial03.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),inputs=readInputs(read),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.md');
function cases(draft,md,inputs,prior,prior02,check,mirror){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;
 const yes=v=>{if(!v)throw Error('partial03 assertion '+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(d=draft,i=inputs,p=prior,q=prior02)=>check(d,i,p,q);
 const r=run();yes(r.integrity==='PASS'&&r.partialUnitsWithDrafts===15&&r.remainingPartialUnitsWithoutDrafts===20&&r.examples===12&&r.questions===12&&r.tokens===64&&r.distinctReferenceIds===42&&r.pinyinBoundaries===12);
 yes(r.approval==='NOT IMPORTED / NOT APPROVED'&&r.sourceCheck==='NOT_RUN'&&r.reviewStatus==='PENDING');yes(mirror(draft,md)===12);
 let x=cp(draft);x.status='approved';no(()=>run(x));x=cp(draft);x.ordinalPolicy='official-number';no(()=>run(x));x=cp(draft);x.source.referenceProjectionSha256='f'.repeat(64);no(()=>run(x));x=cp(draft);x.units.pop();no(()=>run(x));
 x=cp(draft);x.units[0].reverseId=prior.units[0].reverseId;no(()=>run(x));x=cp(draft);x.units[0].reverseId=prior02.units[0].reverseId;no(()=>run(x));x=cp(draft);x.units[0].id=prior02.units[0].id;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].role='ongoing';no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].tokens[0].officialNumber=221;no(()=>run(x));x=cp(draft);x.units[0].examples[0].tokens[0].referenceId=301;no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace('Wǒ xiǎng','Wǒxiǎng');no(()=>run(x));
 x=cp(draft);x.units[0].examples[0].pinyinStandard=x.units[0].examples[0].pinyinStandard.replace(',','');no(()=>run(x));
 x=cp(draft);x.units[0].questions[0].correctIndex=3;no(()=>run(x));x=cp(draft);x.units[0].questions[0].optionsVi[0]=x.units[0].questions[0].optionsVi[1];no(()=>run(x));x=cp(draft);x.units[0].questions[0].exampleId=x.units[0].examples[1].id;no(()=>run(x));
 let i=cp(inputs);i.reverse.items.find(t=>t.id===draft.units[0].reverseId).state='direct';no(()=>run(draft,i));
 x=cp(draft);x.units[0].examples[0].hanzi=prior02.units[0].examples[0].hanzi;no(()=>run(x));
 x=cp(draft);x.units[1].examples[0].tokens[2].hanzi='家';no(()=>run(x));
 x=cp(draft);x.units[2].examples[0].tokens.reverse();no(()=>run(x));
 x=cp(draft);x.units[4].examples[2].hanzi=x.units[4].examples[2].hanzi.replace('。','？');x.units[4].examples[2].pinyinStandard=x.units[4].examples[2].pinyinStandard.replace('.','?');no(()=>run(x));
 no(()=>mirror(draft,md.replace(draft.units[0].questions[0].promptVi,'Sai câu hỏi')));no(()=>mirror(draft,md.replace(draft.units[0].examples[0].meaningVi,'Sai nghĩa')));
 return n;
}
test('partial03 scope, role anchors, Pinyin, mirror and cross-batch isolation',()=>equal(cases(draft,md,inputs,prior,prior02,validatePartial03,validatePartial03Markdown),25));
test('partial03 CLI integrity only, rejects apply and hides private paths',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial03.mjs',import.meta.url));
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const report=JSON.parse(r.stdout);equal(report.sourceCheck,'NOT_RUN');equal(report.reviewStatus,'PENDING');equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(r.status,2);equal((r.stdout+r.stderr).includes('private-test-path'),false);equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
