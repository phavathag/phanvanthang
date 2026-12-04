import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateReversePlan} from '../scripts/check-hsk2-grammar-reverse.mjs';
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url),'utf8'));
const plan=read('HSK2_GRAMMAR_REVERSE.json'),s1=read('HSK1_GRAMMAR_SCOPE.json'),s2=read('HSK2_GRAMMAR_SCOPE.json');

function syntheticCases(plan,s1,s2,check){
 const clone=x=>JSON.parse(JSON.stringify(x));let n=0;
 const assert=ok=>{if(!ok)throw Error("HSK2 reverse assertion "+n);n++};
 const rejects=fn=>{let bad=false;try{fn()}catch{bad=true}assert(bad)};
 assert(check(plan,s1,s2).units===101);
 assert(check(plan,s1,s2).sourceCheck==="NOT_RUN"&&check(plan,s1,s2).approval==="NOT IMPORTED / NOT APPROVED");
 let x=clone(plan);x.items.pop();rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[1].id=x.items[0].id;rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[0].page=390;rejects(()=>check(x,s1,s2));
 x=clone(plan);x.status="approved";rejects(()=>check(x,s1,s2));
 x=clone(plan);x.source.hsk1ReferenceSha256="f".repeat(64);rejects(()=>check(x,s1,s2));
 x=clone(plan);x.source.hsk2ReferenceCanonicalSha256="f".repeat(64);rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[0].refs=["HSK1-G04"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[0].refs=["HSK2-G03"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[2].refs=["HSK2-G01"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[2].refs=["HSK2-G09"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[2].refs=["HSK2-G03","HSK2-G03"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[2].refs=[];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items.find(r=>r.state==="gap").refs=["HSK2-G03"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items.find(r=>r.state==="partial").refs=["HSK1-G05"];rejects(()=>check(x,s1,s2));
 x=clone(plan);x.items[0].extra="private";rejects(()=>check(x,s1,s2));
 const y=clone(s2);y.items[2].pdfPages=[392];rejects(()=>check(plan,s1,y));
 return n;
}

test('HSK2 reverse coverage, transfer links and scope isolation',()=>equal(syntheticCases(plan,s1,s2,validateReversePlan),18));
test('CLI integrity without source verification or approval',()=>{
 const path=fileURLToPath(new URL('../scripts/check-hsk2-grammar-reverse.mjs',import.meta.url));
 const result=spawnSync(process.execPath,[path],{encoding:'utf8'});
 equal(result.status,0);
 const report=JSON.parse(result.stdout);
 equal(report.sourceCheck,'NOT_RUN');
 equal(report.approval,'NOT IMPORTED / NOT APPROVED');
 const bad=spawnSync(process.execPath,[path,'private-test-path'],{encoding:'utf8'});
 equal(bad.status,2);
 equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
