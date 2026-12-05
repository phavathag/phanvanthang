// HSK2 editorial scope; offline/read-only, not a runtime or approval gate.
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

export function canonicalJson(value) {
  if(value===null||typeof value!=='object')return JSON.stringify(value);
  if(Array.isArray(value))return '['+value.map(canonicalJson).join(',')+']';
  return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonicalJson(value[k])).join(',')+'}';
}

export function validateGrammarScope(scope) {
  const require=ok=>{if(!ok)throw Error('Invalid HSK2 grammar scope');};
  const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  require(exact(scope,['format','status','reference','syllabus','items'])&&scope.format==='pvt-hsk2-grammar-scope-v1'&&scope.status==='text-scope-not-approved');
  const ref=scope.reference,s=scope.syllabus;
  require(exact(ref,['version','count','canonicalSha256'])&&ref.version==='1.0.0'&&ref.count===75&&typeof ref.canonicalSha256==='string'&&/^[0-9a-f]{64}$/.test(ref.canonicalSha256));
  require(exact(s,['pdfPages','corePages'])&&eq(s.pdfPages,[386,394])&&eq(s.corePages,[389,391]));
  require(Array.isArray(scope.items)&&scope.items.length===75);
  const counts={'core-candidate':0,'split-required':0,'extension-only':0,'prior-review':0,'unresolved':0};
  for(const [i,row] of scope.items.entries()){
    require(exact(row,['id','disposition','pdfPages','unresolvedParts'])&&row.id==='HSK2-G'+String(i+1).padStart(2,'0')&&Object.prototype.hasOwnProperty.call(counts,row.disposition)&&typeof row.unresolvedParts==='boolean');
    const p=row.pdfPages;
    require(Array.isArray(p)&&p.every((v,j)=>Number.isInteger(v)&&v>=386&&v<=394&&(j===0||v>p[j-1])));
    const lower=p.some(v=>v<=388),core=p.some(v=>v>=389&&v<=391),higher=p.some(v=>v>=392);
    require(row.disposition==='core-candidate'?core&&!lower&&!higher&&!row.unresolvedParts:
      row.disposition==='split-required'?core&&(lower||higher||row.unresolvedParts):
      row.disposition==='extension-only'?higher&&!core&&!lower:
      row.disposition==='prior-review'?lower&&!core&&!higher:
      p.length===0&&row.unresolvedParts);
    counts[row.disposition]++;
  }
  return counts;
}

export function analyzeExerciseLinks(data,scope) {
  const require=ok=>{if(!ok)throw Error('Invalid HSK2 reference links');};
  const counts=validateGrammarScope(scope),v=data?.volume_2_hsk2;
  require(data?.metadata?.version==='1.0.0'&&data?.metadata?.volume_2_new_grammar_points===75&&v&&Array.isArray(v.modules)&&v.modules.length===8&&!Object.prototype.hasOwnProperty.call(data,'volume_1_hsk1'));
  const map=new Map(scope.items.map(x=>[x.id,x.disposition])),points=[];
  for(const m of v.modules){
    require(Array.isArray(m?.grammar_points)&&m.grammar_points.length>0);
    for(const p of m.grammar_points){require(p&&map.has(p.id));points.push(p.id);}
  }
  require(points.length===75&&new Set(points).size===75);
  const groups=[['part_a_word_ordering','A',5],['part_b_multiple_choice','B',8],['part_c_hsk2_writing_pinyin_to_hanzi','W',5],['part_d_error_correction','C',4],['part_e_translation_vi_to_zh','D',3]];
  require(v.practice_exercises&&Object.keys(v.practice_exercises).length===groups.length);
  const exercises=[],referenced=new Set(),exerciseCounts={'extension-link':0,'unresolved-link':0,'split-link':0,'prior-review-link':0,'core-candidate-links':0};
  for(const [key,letter,len] of groups){
    const group=v.practice_exercises[key];
    require(Array.isArray(group)&&group.length===len);
    for(const [i,e] of group.entries()){
      const id='EX2-'+letter+String(i+1).padStart(2,'0');
      require(e?.id===id&&Array.isArray(e.grammar_ref)&&e.grammar_ref.length>0&&new Set(e.grammar_ref).size===e.grammar_ref.length);
      const links=e.grammar_ref.map(ref=>{require(map.has(ref));referenced.add(ref);return map.get(ref);});
      const state=links.includes('extension-only')?'extension-link':links.includes('unresolved')?'unresolved-link':links.includes('split-required')?'split-link':links.includes('prior-review')?'prior-review-link':'core-candidate-links';
      exerciseCounts[state]++;
      exercises.push({id,scope:state});
    }
  }
  return {counts,exerciseCounts,referencedPoints:referenced.size,exercises,approval:'NOT IMPORTED / NOT APPROVED'};
}

export function verifyReference(data,scope,hashText) {
  validateGrammarScope(scope);
  if(hashText(canonicalJson(data))!==scope.reference.canonicalSha256)throw Error('Stale HSK2 reference');
  return analyzeExerciseLinks(data,scope);
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const args=process.argv.slice(2);
    if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
    const scope=JSON.parse(readFileSync(new URL('../docs/HSK2_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));
    const counts=validateGrammarScope(scope);
    let report={format:scope.format,integrity:'PASS',sourceCheck:'NOT_RUN',counts,approval:'NOT IMPORTED / NOT APPROVED'};
    if(args.length){
      const stat=statSync(args[1]);
      if(!stat.isFile()||stat.size>5000000)throw Error('Invalid input');
      const bytes=readFileSync(args[1]);
      if(bytes.length>5000000)throw Error('Input too large');
      const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      report={...report,...verifyReference(data,scope,s=>createHash('sha256').update(s,'utf8').digest('hex')),sourceCheck:'CANONICAL_REFERENCE_LINKS_MATCH'};
    }
    console.log(JSON.stringify(report,null,2));
  }catch{
    console.error('INVALID OR STALE HSK2 SCOPE / NOT IMPORTED / NOT APPROVED');
    process.exitCode=2;
  }
}
