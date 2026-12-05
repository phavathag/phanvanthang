import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {canonicalJson} from '../scripts/check-hsk1-grammar-review.mjs';
import {readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
import {validatePartial03Review,computePartial03Revision} from '../scripts/check-hsk1-grammar-partial03-review.mjs';
import {validatePartial03Markdown} from '../scripts/check-hsk1-grammar-partial03.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.md'),inputs=readInputs(read),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),prior02=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_03.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function reviewCases(ledger,draft,md,inputs,prior,prior02,hash,canonical,check,revisionOf,mirror){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=v=>{if(!v)throw Error('partial03 review assertion '+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(l=ledger,d=draft,m=md,i=inputs,p=prior,q=prior02)=>check(l,d,m,i,p,q,hash,canonical);
 const pending=cp(ledger);for(const row of [...pending.records,...pending.gates])Object.assign(row,{status:'pending',evidence:[],revision:null});
 const r=run(pending);yes(r.records===29&&r.gates===5&&r.pending===34&&r.reviewStatus==='BLOCKED'&&r.markdownExamples===12&&r.pinyinBoundaries===12);
 yes(r.sourceCheck==='NOT_RUN'&&r.approval==='NOT IMPORTED / NOT APPROVED');yes(Object.keys(ledger.pins).length===10);
 let x=cp(pending);x.releaseState='approved';no(()=>run(x));
 x=cp(pending);x.records.pop();no(()=>run(x));x=cp(pending);x.records[1].id=x.records[0].id;no(()=>run(x));
 x=cp(pending);x.records[0].kind='question';no(()=>run(x));x=cp(pending);x.gates.pop();no(()=>run(x));
 x=cp(pending);x.records[0].status='recorded';no(()=>run(x));x=cp(pending);x.records[0].evidence=['synthetic evidence'];no(()=>run(x));
 x=cp(pending);Object.assign(x.records[0],{status:'recorded',evidence:['synthetic evidence'],revision:'f'.repeat(64)});no(()=>run(x));
 x=cp(pending);Object.assign(x.records[0],{status:'recorded',evidence:['synthetic evidence'],revision:x.revision});yes(run(x).recorded===1&&run(x).reviewStatus==='BLOCKED');
 x.records[0].evidence.push('synthetic evidence');no(()=>run(x));
 x=cp(pending);Object.assign(x.records[0],{status:'needs-fix',evidence:['synthetic evidence'],revision:x.revision});yes(run(x)['needs-fix']===1);
 let d=cp(draft);d.units[0].goal+=' changed';no(()=>run(pending,d));no(()=>run(pending,draft,md+'\n'));
 let i=cp(inputs);i.catalog.lessons[0].id+=' changed';no(()=>run(pending,draft,md,i));
 let p=cp(prior);p.units[0].goal+=' changed';no(()=>run(pending,draft,md,inputs,p));
 x=cp(pending);Object.assign(x.records[0],{status:'recorded',evidence:['synthetic evidence'],revision:x.revision});Object.assign(x,revisionOf(draft,md,inputs,p,prior02,hash,canonical));no(()=>run(x,draft,md,inputs,p));
 x=cp(pending);for(const row of [...x.records,...x.gates])Object.assign(row,{status:'recorded',evidence:['synthetic evidence'],revision:x.revision});
 yes(run(x).reviewStatus==='RECORDS COMPLETE / NOT APPROVAL'&&run(x).approval==='NOT IMPORTED / NOT APPROVED');x.gates[0].status='needs-fix';yes(run(x).reviewStatus==='BLOCKED');
 x=cp(pending);x.records[0].extra=true;no(()=>run(x));yes(mirror(draft,md)===12);
 no(()=>mirror(draft,md.replace(draft.units[0].questions[0].promptVi,'Sai câu hỏi')));
 no(()=>mirror(draft,md.replace(draft.units[0].examples[0].meaningVi,'Sai bản dịch')));
 let q=cp(prior02);q.units[0].goal+=' changed';no(()=>run(pending,draft,md,inputs,prior,q));
 d=cp(draft);d.units[4].examples[0].role='where';no(()=>run(pending,d));
 d=cp(draft);d.units[0].examples[0].pinyinStandard=d.units[0].examples[0].pinyinStandard.replace('Wǒ xiǎng','Wǒxiǎng');no(()=>run(pending,d));
 yes(revisionOf(draft,md,Object.fromEntries(Object.entries(inputs).reverse()),prior,prior02,hash,canonical).revision===ledger.revision);
 return n;
}

test('partial03 review pins, stale evidence, Markdown mirror and role isolation',()=>equal(reviewCases(ledger,draft,md,inputs,prior,prior02,hash,canonicalJson,validatePartial03Review,computePartial03Revision,validatePartial03Markdown),29));
test('partial03 review CLI separates pending from isolation and refuses apply',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial03-review.mjs',import.meta.url));
 const expected=validatePartial03Review(ledger,draft,md,inputs,prior,prior02,hash,canonicalJson);
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,expected.reviewStatus==='BLOCKED'?1:0);equal(JSON.parse(r.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});equal(r.status,0);equal(JSON.parse(r.stdout).reviewStatus,expected.reviewStatus);equal(JSON.parse(r.stdout).sourceCheck,'NOT_RUN');
 equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
