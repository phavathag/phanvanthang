import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {validateGrammarScope,analyzeExerciseLinks} from '../scripts/check-hsk1-grammar-scope.mjs';
const scope=JSON.parse(readFileSync(new URL('../docs/HSK1_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));

function syntheticCases(scope,validate,analyze) {
  const copy=x=>JSON.parse(JSON.stringify(x));
  let n=0;
  const assert=ok=>{if(!ok)throw Error('Synthetic scope assertion '+n);n++;};
  const rejects=fn=>{let rejected=false;try{fn();}catch{rejected=true;}assert(rejected);};
  assert(Object.values(validate(scope)).reduce((a,b)=>a+b,0)===66);
  let x=copy(scope);x.items.pop();rejects(()=>validate(x));
  x=copy(scope);x.items[1].id=x.items[0].id;rejects(()=>validate(x));
  x=copy(scope);x.status='approved';rejects(()=>validate(x));
  x=copy(scope);x.items[3].disposition='core-candidate';rejects(()=>validate(x));
  x=copy(scope);x.items[4].pdfPages=[386];rejects(()=>validate(x));
  x=copy(scope);x.items[0].pdfPages=[386,386];rejects(()=>validate(x));
  x=copy(scope);x.items[0].pdfPages=[385];rejects(()=>validate(x));
  x=copy(scope);x.items[0].extra='private';rejects(()=>validate(x));
  x=copy(scope);x.items[65].pdfPages=[388];rejects(()=>validate(x));
  const groups=[['part_a_word_ordering','A',5],['part_b_multiple_choice','B',8],['part_c_error_correction','C',4],['part_d_translation_vi_to_zh','D',3]];
  const v={metadata:{version:'2.0.0',volume_1_core_grammar_points:66},volume_1_hsk1:{modules:Array.from({length:8},(_,i)=>({grammar_points:scope.items.filter((_,j)=>j%8===i).map(row=>({id:row.id,title:'private-title'}))})),practice_exercises:Object.fromEntries(groups.map(([key,l,count])=>[key,Array.from({length:count},(_,i)=>({id:'EX-'+l+String(i+1).padStart(2,'0'),grammar_ref:['HSK1-G01'],question:'private-question'}))]))}};
  const a=v.volume_1_hsk1.practice_exercises.part_a_word_ordering;
  a[0].grammar_ref=['HSK1-G04','HSK1-G05'];a[1].grammar_ref=['HSK1-G05'];a[2].grammar_ref=['HSK1-G66'];
  const report=analyze(v,scope);
  assert(report.exerciseCounts['outside-core-link']===2&&report.exerciseCounts['split-link']===1&&report.exerciseCounts['core-candidate-links']===17&&report.approval==='NOT IMPORTED / NOT APPROVED');
  assert(!JSON.stringify(report).includes('private-'));
  x=copy(v);x.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].grammar_ref=['HSK1-G99'];rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].grammar_ref=['HSK1-G01','HSK1-G01'];rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].id='EX-A99';rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_1_hsk1.modules[0].grammar_points.pop();rejects(()=>analyze(x,scope));
  x=copy(v);x.metadata.version='changed';rejects(()=>analyze(x,scope));
  return n;
}

test('grammar scope coverage, level isolation and exercise-link screening',()=>equal(syntheticCases(scope,validateGrammarScope,analyzeExerciseLinks),17));
test('CLI integrity does not verify private source or approve content',()=>{
  const script=fileURLToPath(new URL('../scripts/check-hsk1-grammar-scope.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[script],{encoding:'utf8'});
  equal(result.status,0);
  const report=JSON.parse(result.stdout);
  equal(report.sourceCheck,'NOT_RUN');
  equal(report.approval,'NOT IMPORTED / NOT APPROVED');
  const invalid=spawnSync(process.execPath,[script,'--reference','private-test-path'],{encoding:'utf8'});
  equal(invalid.status,2);
  equal((invalid.stdout+invalid.stderr).includes('private-test-path'),false);
});
