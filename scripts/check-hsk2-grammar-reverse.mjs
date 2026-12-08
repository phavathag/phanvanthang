// Read-only editorial plan; not runtime import or approval.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {validateGrammarScope as checkHsk1} from './check-hsk1-grammar-scope.mjs';
import {validateGrammarScope as checkHsk2} from './check-hsk2-grammar-scope.mjs';

export function validateReversePlan(plan,s1,s2){
 const req=ok=>{if(!ok)throw Error("Invalid HSK2 reverse plan")};
 const exact=(x,k)=>x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.keys(x).sort().join("|")===[...k].sort().join("|");
 const hash=x=>typeof x==="string"&&/^[0-9a-f]{64}$/.test(x);
 req(exact(plan,["format","status","source","items"])&&plan.format==="pvt-hsk2-reverse-grammar-v1"&&plan.status==="text-plan-not-approved");
 req(s1?.format==="pvt-hsk1-grammar-scope-v1"&&s1.status==="text-scope-not-approved"&&s1.reference?.version==="2.0.0"&&s2?.format==="pvt-hsk2-grammar-scope-v1"&&s2.status==="text-scope-not-approved"&&s2.reference?.version==="1.0.0");
 const source=plan.source;
 req(exact(source,["pdfPages","hsk1ReferenceSha256","hsk2ReferenceCanonicalSha256"])&&JSON.stringify(source.pdfPages)==="[389,391]"&&hash(source.hsk1ReferenceSha256)&&hash(source.hsk2ReferenceCanonicalSha256)&&source.hsk1ReferenceSha256===s1.reference.sha256&&source.hsk2ReferenceCanonicalSha256===s2.reference.canonicalSha256);
 const map=new Map();
 for(const [level,scope,count] of [[1,s1,66],[2,s2,75]]){
  req(Array.isArray(scope.items)&&scope.items.length===count);
  for(const [i,row] of scope.items.entries()){
   req(row?.id==="HSK"+level+"-G"+String(i+1).padStart(2,"0")&&Array.isArray(row.pdfPages)&&row.pdfPages.every(p=>Number.isInteger(p)&&p>=386&&p<=394));
   const has2=row.pdfPages.some(p=>p>=389&&p<=391);
   if(has2&&(level===1?["split-required","extension-only"].includes(row.disposition):["core-candidate","split-required"].includes(row.disposition)))map.set(row.id,{level,disposition:row.disposition});
  }
 }
 const expected=Object.entries({389:57,390:31,391:13}).flatMap(([page,count])=>Array.from({length:count},(_,i)=>({id:"R2-"+page+"-"+String(i+1).padStart(2,"0"),page:+page})));
 req(Array.isArray(plan.items)&&plan.items.length===expected.length);
 const totals={direct:0,partial:0,transfer:0,gap:0},byPage={},used1=new Set(),used2=new Set();
 for(const [i,row] of plan.items.entries()){
  req(exact(row,["id","page","state","refs"])&&row.id===expected[i].id&&row.page===expected[i].page&&Object.prototype.hasOwnProperty.call(totals,row.state)&&Array.isArray(row.refs));
  req(row.refs.every((r,j)=>typeof r==="string"&&(j===0||r>row.refs[j-1])&&map.has(r)));
  const links=row.refs.map(r=>map.get(r));
  req(row.state==="gap"?links.length===0:links.length>0);
  if(row.state==="direct")req(links.every(r=>r.level===2&&r.disposition==="core-candidate"));
  if(row.state==="transfer")req(links.every(r=>r.level===1));
  if(row.state==="partial")req(links.some(r=>r.level===2));
  row.refs.forEach(r=>(map.get(r).level===1?used1:used2).add(r));
  totals[row.state]++;byPage[row.page]??={direct:0,partial:0,transfer:0,gap:0};byPage[row.page][row.state]++;
 }
 return {format:plan.format,integrity:"PASS",sourceCheck:"NOT_RUN",units:plan.items.length,totals,byPage,linkedHsk1Ids:used1.size,linkedHsk2Ids:used2.size,approval:"NOT IMPORTED / NOT APPROVED"};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{
  if(process.argv.length!==2)throw Error('Invalid arguments');
  const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url),'utf8'));
  const plan=read('HSK2_GRAMMAR_REVERSE.json'),s1=read('HSK1_GRAMMAR_SCOPE.json'),s2=read('HSK2_GRAMMAR_SCOPE.json');
  checkHsk1(s1);checkHsk2(s2);
  console.log(JSON.stringify(validateReversePlan(plan,s1,s2),null,2));
 }catch{
  console.error('INVALID OR STALE HSK2 REVERSE PLAN / NOT IMPORTED / NOT APPROVED');
  process.exitCode=2;
 }
}
