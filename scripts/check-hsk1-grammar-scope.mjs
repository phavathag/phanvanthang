// Editorial scope only. Never use this file to import or approve learner content.
import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function validateGrammarScope(scope) {
  const require=(ok)=>{if(!ok)throw Error('Invalid grammar scope');};
  const exact=(v,keys)=>v!==null&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===[...keys].sort().join('|');
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  require(exact(scope,['format','status','reference','syllabus','items'])&&scope.format==='pvt-hsk1-grammar-scope-v1'&&scope.status==='text-scope-not-approved');
  const ref=scope.reference, syllabus=scope.syllabus;
  require(exact(ref,['version','sha256','count'])&&ref.version==='2.0.0'&&ref.count===66&&typeof ref.sha256==='string'&&/^[a-f0-9]{64}$/.test(ref.sha256));
  require(exact(syllabus,['pdfPages','corePages'])&&eq(syllabus.pdfPages,[386,394])&&eq(syllabus.corePages,[386,388]));
  require(Array.isArray(scope.items)&&scope.items.length===66);
  const counts={'core-candidate':0,'split-required':0,'extension-only':0,'support-only':0};
  for(const [i,row] of scope.items.entries()){
    require(exact(row,['id','disposition','pdfPages'])&&row.id==='HSK1-G'+String(i+1).padStart(2,'0')&&Object.prototype.hasOwnProperty.call(counts,row.disposition));
    const pages=row.pdfPages;
    require(Array.isArray(pages)&&pages.every((p,j)=>Number.isInteger(p)&&p>=386&&p<=394&&(j===0||p>pages[j-1])));
    const core=pages.some(p=>p<=388),higher=pages.some(p=>p>=389);
    require(row.disposition==='core-candidate'?core&&!higher:row.disposition==='split-required'?core&&higher:row.disposition==='extension-only'?!core&&higher:pages.length===0);
    counts[row.disposition]++;
  }
  return counts;
}

export function analyzeExerciseLinks(data,scope) {
  const require=(ok)=>{if(!ok)throw Error('Invalid grammar reference links');};
  const counts=validateGrammarScope(scope);
  const v=data?.volume_1_hsk1;
  require(data?.metadata?.version==='2.0.0'&&data?.metadata?.volume_1_core_grammar_points===66&&v&&Array.isArray(v.modules)&&v.modules.length===8);
  const map=new Map(scope.items.map(x=>[x.id,x.disposition]));
  const points=[];
  for(const module of v.modules){require(Array.isArray(module?.grammar_points)&&module.grammar_points.length>0);for(const point of module.grammar_points){require(point&&map.has(point.id));points.push(point.id);}}
  require(points.length===66&&new Set(points).size===66);
  const groups=[['part_a_word_ordering','A',5],['part_b_multiple_choice','B',8],['part_c_error_correction','C',4],['part_d_translation_vi_to_zh','D',3]];
  require(v.practice_exercises&&Object.keys(v.practice_exercises).length===groups.length);
  const exercises=[],referenced=new Set();
  for(const [key,letter,length] of groups){
    const group=v.practice_exercises[key];
    require(Array.isArray(group)&&group.length===length);
    for(const [i,exercise] of group.entries()){
      const id='EX-'+letter+String(i+1).padStart(2,'0');
      require(exercise?.id===id&&Array.isArray(exercise.grammar_ref)&&exercise.grammar_ref.length>0&&new Set(exercise.grammar_ref).size===exercise.grammar_ref.length);
      const dispositions=exercise.grammar_ref.map(ref=>{require(map.has(ref));referenced.add(ref);return map.get(ref);});
      const noncore=dispositions.some(d=>d==='extension-only'||d==='support-only');
      const split=dispositions.includes('split-required');
      exercises.push({id,scope:noncore?'outside-core-link':split?'split-link':'core-candidate-links'});
    }
  }
  const exerciseCounts={'outside-core-link':0,'split-link':0,'core-candidate-links':0};
  for(const exercise of exercises)exerciseCounts[exercise.scope]++;
  return {counts,exerciseCounts,referencedPoints:referenced.size,exercises,approval:'NOT IMPORTED / NOT APPROVED'};
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const args=process.argv.slice(2);
    if(!(args.length===0||(args.length===2&&args[0]==='--reference')))throw Error('Invalid arguments');
    const scope=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));
    const counts=validateGrammarScope(scope);
    let report={format:scope.format,integrity:'PASS',sourceCheck:'NOT_RUN',counts,approval:'NOT IMPORTED / NOT APPROVED'};
    if(args.length){
      const stat=statSync(args[1]);
      if(!stat.isFile()||stat.size>5000000)throw Error('Invalid input');
      const bytes=readFileSync(args[1]);
      if(bytes.length>5000000||createHash('sha256').update(bytes).digest('hex')!==scope.reference.sha256)throw Error('Stale reference');
      const data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
      report={...report,...analyzeExerciseLinks(data,scope),sourceCheck:'PINNED_REFERENCE_LINKS_MATCH'};
    }
    console.log(JSON.stringify(report,null,2));
  }catch{
    console.error('INVALID OR STALE SCOPE / NOT IMPORTED / NOT APPROVED');
    process.exitCode=2;
  }
}
