// Read-only editorial register. Not a learner-content import or approval mechanism.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

export function validateReversePlan(plan,scope) {
  const require=ok=>{if(!ok)throw Error('Invalid HSK1 reverse plan');};
  const exact=(x,keys)=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===[...keys].sort().join('|');
  require(exact(plan,['format','status','source','items'])&&plan.format==='pvt-hsk1-reverse-grammar-v1'&&plan.status==='text-plan-not-approved');
  require(scope?.format==='pvt-hsk1-grammar-scope-v1'&&scope.status==='text-scope-not-approved'&&scope.reference?.version==='2.0.0'&&Array.isArray(scope.items)&&scope.items.length===66);
  const s=plan.source;
  require(exact(s,['pdfPages','referenceVersion','referenceSha256'])&&JSON.stringify(s.pdfPages)==='[386,388]'&&s.referenceVersion===scope.reference.version&&typeof s.referenceSha256==='string'&&/^[0-9a-f]{64}$/.test(s.referenceSha256)&&s.referenceSha256===scope.reference.sha256);
  const scopeMap=new Map();
  for(const [i,row] of scope.items.entries()){
    require(row?.id==='HSK1-G'+String(i+1).padStart(2,'0')&&['core-candidate','split-required','extension-only','support-only'].includes(row.disposition));
    scopeMap.set(row.id,row.disposition);
  }
  const expected=Object.entries({386:32,387:30,388:12}).flatMap(([page,count])=>Array.from({length:count},(_,i)=>({id:'R1-'+page+'-'+String(i+1).padStart(2,'0'),page:+page})));
  require(Array.isArray(plan.items)&&plan.items.length===expected.length);
  const totals={direct:0,partial:0,gap:0},byPage={},used=new Set();
  for(const [i,row] of plan.items.entries()){
    require(exact(row,['id','page','state','refs'])&&row.id===expected[i].id&&row.page===expected[i].page&&Object.prototype.hasOwnProperty.call(totals,row.state)&&Array.isArray(row.refs));
    require(row.refs.every((ref,j)=>typeof ref==='string'&&(j===0||ref>row.refs[j-1])&&['core-candidate','split-required'].includes(scopeMap.get(ref))));
    require(row.state==='gap'?row.refs.length===0:row.refs.length>0);
    // A direct candidate must have at least one core link; partial may need all links split.
    require(row.state!=='direct'||row.refs.some(ref=>scopeMap.get(ref)==='core-candidate'));
    row.refs.forEach(ref=>used.add(ref));
    totals[row.state]++;
    byPage[row.page]??={direct:0,partial:0,gap:0};
    byPage[row.page][row.state]++;
  }
  return {format:plan.format,integrity:'PASS',sourceCheck:'NOT_RUN',units:plan.items.length,totals,byPage,linkedReferenceIds:used.size,approval:'NOT IMPORTED / NOT APPROVED'};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    if(process.argv.length!==2)throw Error('Invalid arguments');
    const plan=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_REVERSE.json',import.meta.url),'utf8'));
    const scope=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));
    console.log(JSON.stringify(validateReversePlan(plan,scope),null,2));
  }catch{
    console.error('INVALID OR STALE HSK1 REVERSE PLAN / NOT IMPORTED / NOT APPROVED');
    process.exitCode=2;
  }
}
