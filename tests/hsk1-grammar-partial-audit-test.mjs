import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {canonicalJson} from '../scripts/check-hsk1-grammar-review.mjs';
import {buildPartialInventory,validatePartialAudit,validateAuditMarkdown,verifyAuditReference} from '../scripts/check-hsk1-grammar-partial-audit.mjs';
const readText=p=>new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../'+p,import.meta.url))),read=p=>JSON.parse(readText(p)),hash=s=>createHash('sha256').update(s,'utf8').digest('hex'),ns=Array.from({length:7},(_,i)=>String(i+1).padStart(2,'0')),prefix='docs/HSK1_GRAMMAR_PARTIAL_BATCH_';
const audit=read('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.json'),reverse=read('docs/HSK1_GRAMMAR_REVERSE.json'),drafts=ns.map(n=>read(prefix+n+'.json')),ledgers=ns.map(n=>read(prefix+n+'.review.json')),md=readText('docs/HSK1_GRAMMAR_PARTIAL_AUDIT.md');
function cases(audit,reverse,drafts,ledgers,md,hash,canonical,build,validate,mirror,verify){
 const cp=x=>JSON.parse(JSON.stringify(x));let n=0;
 const yes=v=>{if(!v)throw Error('partial audit assertion '+n);n++},no=f=>{let failed=false;try{f()}catch{failed=true}yes(failed)};
 const run=(a=audit,r=reverse,d=drafts,l=ledgers)=>validate(a,r,d,l,hash,canonical);
 const r=run();yes(r.integrity==='PASS'&&r.units===35&&r.examples===109&&r.questions===109&&r.tokens===554&&r.distinctReferenceIds===161&&r.reviewRecords===253&&r.reviewGates===35&&r.pending===288);
 yes(r.classifications['focus-gap']===5&&r.classifications['sense-index']===5&&r.classifications['sample-only']===25);
 yes(r.sourceCheck==='NOT_RUN'&&r.approval==='NOT IMPORTED / NOT APPROVED'&&r.reviewStatus==='BLOCKED / NOT APPROVAL');
 yes(Object.keys(audit.pins).length===15&&mirror(audit,md)===35);
 let x=cp(audit);x.status='approved';no(()=>run(x));
 x=cp(audit);x.rows.pop();no(()=>run(x));
 x=cp(audit);x.rows[1]=x.rows[0];no(()=>run(x));
 x=cp(audit);x.rows[21].focusGap=[];no(()=>run(x));
 x=cp(audit);x.rows[21].classification='sample-only';no(()=>run(x));
 x=cp(audit);x.rows[0].remaining='closed';no(()=>run(x));
 x=cp(audit);x.rows[0].relatedUnitIds=['missing'];no(()=>run(x));
 x=cp(audit);x.rows[0].recommendation='';no(()=>run(x));
 x=cp(audit);x.source.pdfPages=[387];no(()=>run(x));
 x=cp(audit);x.inventory.totals.pending=0;no(()=>run(x));
 x=cp(audit);delete x.pins.ledger07;no(()=>run(x));
 x=cp(audit);x.revision='f'.repeat(64);no(()=>run(x));
 let d=cp(drafts);d[0].units[0].goal+=' changed';no(()=>run(audit,reverse,d));
 d=cp(drafts);d[1].units[0].examples[0].tokens[0].referenceId=301;no(()=>run(audit,reverse,d));
 d=cp(drafts);d[2].units[0].examples[0].hanzi=d[0].units[0].examples[0].hanzi;no(()=>run(audit,reverse,d));
 let l=cp(ledgers);l[6].records.pop();no(()=>run(audit,reverse,drafts,l));
 l=cp(ledgers);l[6].pins.priorPartial06='f'.repeat(64);l[6].revision=hash(canonical(l[6].pins));no(()=>run(audit,reverse,drafts,l));
 l=cp(ledgers);l[0].records[0].evidence=['synthetic evidence'];no(()=>run(audit,reverse,drafts,l));
 let rev=cp(reverse);rev.items.find(x=>x.state==='partial').state='direct';no(()=>run(audit,rev));
 no(()=>mirror(audit,md.replace('focus-gap','sample-only').replace('10/8/8/5','10/8/8/4').replace('代词、数词、动词（单独）、形容词（单独）','—')));
 // Repin only synthetic audit content to exercise derived checks independently of revision pin.
 x=cp(audit);x.rows[21].focusGap=[];x.revision=hash(canonical({source:x.source,pins:x.pins,rows:x.rows,inventory:x.inventory}));no(()=>run(x));
 x=cp(audit);x.rows[0].relatedUnitIds=[x.rows[0].unitId];x.revision=hash(canonical({source:x.source,pins:x.pins,rows:x.rows,inventory:x.inventory}));no(()=>run(x));
 // Source verifier direct tests, using synthetic projection only in this test.
 const inv=build(reverse,drafts,ledgers,hash,canonical),rows=Array.from({length:300},(_,i)=>[i+1,'synthetic','ma',[],'1','synthetic']);for(const [id,h,p] of inv.triples)rows[id-1]=[id,h,p,[],'1','synthetic'];
 const sourceHash=s=>s===JSON.stringify(rows)?audit.source.referenceProjectionSha256:hash(s);
 yes(verify(audit,reverse,drafts,ledgers,rows,sourceHash,canonical)==='PINNED_REFERENCE_TOKENS_MATCH');
 no(()=>verify(audit,reverse,drafts,ledgers,rows,hash,canonical));
 rows[inv.triples[0][0]-1][2]='wrong';no(()=>verify(audit,reverse,drafts,ledgers,rows,sourceHash,canonical));
 return n;
}
test('aggregate partial audit pins, exact coverage, focus gaps, ledger isolation and source verifier',()=>equal(cases(audit,reverse,drafts,ledgers,md,hash,canonicalJson,buildPartialInventory,validatePartialAudit,validateAuditMarkdown,verifyAuditReference),29));
test('aggregate partial audit CLI read-only and source isolation',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-partial-audit.mjs',import.meta.url));
 let r=spawnSync(process.execPath,[path],{encoding:'utf8'});equal(r.status,0);const report=JSON.parse(r.stdout);equal(report.sourceCheck,'NOT_RUN');equal(report.approval,'NOT IMPORTED / NOT APPROVED');equal(report.markdownRows,35);
 r=spawnSync(process.execPath,[path,'--reference','private-test-path'],{encoding:'utf8'});equal(r.status,2);equal((r.stdout+r.stderr).includes('private-test-path'),false);equal(spawnSync(process.execPath,[path,'--apply'],{encoding:'utf8'}).status,2);
});
