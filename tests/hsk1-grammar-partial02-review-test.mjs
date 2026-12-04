import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {canonicalJson} from '../scripts/check-hsk1-grammar-review.mjs';
import {readInputs} from '../scripts/check-hsk1-grammar-partial.mjs';
import {validatePartial02Review,computePartial02Revision,validatePartial02Markdown} from '../scripts/check-hsk1-grammar-partial02-review.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url)));
const read=p=>JSON.parse(readText(p)),draft=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.json'),md=readText('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.md'),inputs=readInputs(read),prior=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_01.json'),ledger=read('docs/HSK1_GRAMMAR_PARTIAL_BATCH_02.review.json'),hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function reviewCases(ledger,draft,md,inputs,prior,hash,canonical,check,revisionOf,mirror){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;const yes=v=>{if(!v)throw Error('partial02 review assertion '+n);n++},no=f=>{let fail=false;try{f()}catch{fail=true}yes(fail)};
 const run=(l=ledger,d=draft,m=md,i=inputs,p=prior)=>check(l,d,m,i,p,hash,canonical);
 const pending=cp(ledger);for(const row of [...pending.records,...pending.gates])Object.assign(row,{status:'pending',evidence:[],revision:null});
 const r=run(pending);yes(r.records===45&&r.gates===5&&r.pending===50&&r.reviewStatus==='BLOCKED'&&r.markdownExamples===20&&r.pinyinBoundaries===20);
 yes(r.sourceCheck==='NOT_RUN'&&r.approval==='NOT IMPORTED / NOT APPROVED');yes(Object.keys(ledger.pins).length===9);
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
 x=cp(pending);Object.assign(x.records[0],{status:'recorded',evidence:['synthetic evidence'],revision:x.revision});Object.assign(x,revisionOf(draft,md,inputs,p,hash,canonical));no(()=>run(x,draft,md,inputs,p));
 x=cp(pending);for(const row of [...x.records,...x.gates])Object.assign(row,{status:'recorded',evidence:['synthetic evidence'],revision:x.revision});
 yes(run(x).reviewStatus==='RECORDS COMPLETE / NOT APPROVAL'&&run(x).approval==='NOT IMPORTED / NOT APPROVED');x.gates[0].status='needs-fix';yes(run(x).reviewStatus==='BLOCKED');
 x=cp(pending);x.records[0].extra=true;no(()=>run(x));yes(mirror(draft,md)===20);
 no(()=>mirror(draft,md.replace(draft.units[0].questions[0].promptVi,'Sai câu hỏi')));
 no(()=>mirror(draft,md.replace(draft.units[0].examples[0].meaningVi,'Sai bản dịch')));
 no(()=>mirror(draft,md.replace('Span token 4–6','Span token 3–5')));
 d=cp(draft);d.units[0].examples[1].split.start=3;no(()=>run(pending,d));
 d=cp(draft);d.units[0].examples[0].pinyinStandard=d.units[0].examples[0].pinyinStandard.replace('Tā shēngbìng','Tāshēngbìng');no(()=>run(pending,d));
 yes(revisionOf(draft,md,Object.fromEntries(Object.entries(inputs).reverse()),prior,hash,canonical).revision===ledger.revision);
 return n;
}

test('partial02 review pins, stale evidence, Markdown mirror and split isolation',()=>equal(reviewCases(ledger,draft,md,inputs,prior,hash,canonicalJson,validatePartial02Review,computePartial02Revision,validatePartial02Markdown),29));
test('partial02 review CLI separates pending from isolation and refuses apply',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial02-review.mjs',import.meta.url));
 const expected=validatePartial02Review(ledger,draft,md,inputs,prior,hash,canonicalJson);
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,expected.reviewStatus==='BLOCKED'?1:0);equal(JSON.parse(r.stdout).approval,'NOT IMPORTED / NOT APPROVED');
 r=spawnSync(process.execPath,[path,'--check-isolation'],{encoding:'utf8'});equal(r.status,0);equal(JSON.parse(r.stdout).reviewStatus,expected.reviewStatus);equal(JSON.parse(r.stdout).sourceCheck,'NOT_RUN');
 equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
