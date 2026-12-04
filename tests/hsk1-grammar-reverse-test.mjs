import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateReversePlan} from '../scripts/check-hsk1-grammar-reverse.mjs';
const plan=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_REVERSE.json',import.meta.url),'utf8'));
const scope=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));

function cases(plan,scope,validate){
  const copy=x=>JSON.parse(JSON.stringify(x));let n=0;
  const assert=ok=>{if(!ok)throw Error('reverse plan test '+n);n++};
  const rejects=f=>{let bad=false;try{f()}catch{bad=true}assert(bad)};
  assert(validate(plan,scope).units===74);
  assert(validate(plan,scope).sourceCheck==='NOT_RUN'&&validate(plan,scope).approval==='NOT IMPORTED / NOT APPROVED');
  let x=copy(plan);x.items.pop();rejects(()=>validate(x,scope));
  x=copy(plan);x.items[1].id=x.items[0].id;rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].page=387;rejects(()=>validate(x,scope));
  x=copy(plan);x.status='approved';rejects(()=>validate(x,scope));
  x=copy(plan);x.source.referenceSha256='f'.repeat(64);rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].refs=['HSK1-G04'];rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].refs=['HSK2-G01'];rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].refs=['HSK1-G01','HSK1-G01'];rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].refs=[];rejects(()=>validate(x,scope));
  x=copy(plan);x.items.find(r=>r.state==='gap').refs=['HSK1-G01'];rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].refs=['HSK1-G05'];rejects(()=>validate(x,scope));
  x=copy(plan);x.items[0].extra='private-source-text';rejects(()=>validate(x,scope));
  const y=copy(scope);y.items[0].disposition='extension-only';rejects(()=>validate(plan,y));
  return n;
}

test('reverse editorial coverage, cross-level isolation and reference pin',()=>equal(cases(plan,scope,validateReversePlan),15));
test('CLI integrity cannot claim source check or approval',()=>{
  const path=fileURLToPath(new URL('../scripts/check-hsk1-grammar-reverse.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[path],{encoding:'utf8'});
  equal(result.status,0);
  const report=JSON.parse(result.stdout);
  equal(report.sourceCheck,'NOT_RUN');
  equal(report.approval,'NOT IMPORTED / NOT APPROVED');
  const bad=spawnSync(process.execPath,[path,'private-test-path'],{encoding:'utf8'});
  equal(bad.status,2);
  equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
