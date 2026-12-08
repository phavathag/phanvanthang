import {test} from 'node:test';
import {equal} from 'node:assert/strict';
import {readFileSync,mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {canonicalJson,validateGrammarScope,analyzeExerciseLinks,verifyReference} from '../scripts/check-hsk2-grammar-scope.mjs';
const scope=JSON.parse(readFileSync(new URL('../docs/HSK2_GRAMMAR_SCOPE.json',import.meta.url),'utf8'));
const hash=s=>createHash('sha256').update(s,'utf8').digest('hex');

function syntheticCases(scope,validate,analyze,canonical,verify,hashText) {
  const copy=x=>JSON.parse(JSON.stringify(x));
  let n=0;
  const assert=ok=>{if(!ok)throw Error('HSK2 scope assertion '+n);n++;};
  const rejects=fn=>{let rejected=false;try{fn()}catch{rejected=true}assert(rejected)};
  assert(Object.values(validate(scope)).reduce((a,b)=>a+b,0)===75);
  let x=copy(scope);x.items.pop();rejects(()=>validate(x));
  x=copy(scope);x.items[1].id=x.items[0].id;rejects(()=>validate(x));
  x=copy(scope);x.status='approved';rejects(()=>validate(x));
  x=copy(scope);x.items[0].disposition='core-candidate';rejects(()=>validate(x));
  x=copy(scope);x.items[8].pdfPages=[389];rejects(()=>validate(x));
  x=copy(scope);x.items[32].unresolvedParts=false;rejects(()=>validate(x));
  x=copy(scope);x.items[22].unresolvedParts=false;rejects(()=>validate(x));
  x=copy(scope);x.items[2].pdfPages=[389,389];rejects(()=>validate(x));
  x=copy(scope);x.items[2].pdfPages=[395];rejects(()=>validate(x));
  x=copy(scope);x.items[2].extra='private';rejects(()=>validate(x));
  x=copy(scope);x.items[1].pdfPages=[389];rejects(()=>validate(x));
  const groups=[['part_a_word_ordering','A',5],['part_b_multiple_choice','B',8],['part_c_hsk2_writing_pinyin_to_hanzi','W',5],['part_d_error_correction','C',4],['part_e_translation_vi_to_zh','D',3]];
  const v={metadata:{version:'1.0.0',volume_2_new_grammar_points:75},volume_2_hsk2:{modules:Array.from({length:8},(_,i)=>({grammar_points:scope.items.filter((_,j)=>j%8===i).map(row=>({id:row.id,title:'private-title'}))})),practice_exercises:Object.fromEntries(groups.map(([key,l,count])=>[key,Array.from({length:count},(_,i)=>({id:'EX2-'+l+String(i+1).padStart(2,'0'),grammar_ref:['HSK2-G03'],question:'private-question'}))]))}};
  const a=v.volume_2_hsk2.practice_exercises.part_a_word_ordering;
  a[0].grammar_ref=['HSK2-G01','HSK2-G33','HSK2-G09'];a[1].grammar_ref=['HSK2-G33','HSK2-G09'];a[2].grammar_ref=['HSK2-G09','HSK2-G02'];a[3].grammar_ref=['HSK2-G02'];
  const report=analyze(v,scope);
  assert(report.exerciseCounts['extension-link']===1&&report.exerciseCounts['unresolved-link']===1&&report.exerciseCounts['split-link']===1&&report.exerciseCounts['prior-review-link']===1&&report.exerciseCounts['core-candidate-links']===21&&report.approval==='NOT IMPORTED / NOT APPROVED');
  assert(!JSON.stringify(report).includes('private-'));
  x=copy(v);x.volume_2_hsk2.practice_exercises.part_c_hsk2_writing_pinyin_to_hanzi[0].grammar_ref=['HSK1-G01'];rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_2_hsk2.practice_exercises.part_a_word_ordering[0].grammar_ref=['HSK2-G03','HSK2-G03'];rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_2_hsk2.practice_exercises.part_a_word_ordering[0].id='EX2-A99';rejects(()=>analyze(x,scope));
  x=copy(v);delete x.volume_2_hsk2.practice_exercises.part_c_hsk2_writing_pinyin_to_hanzi;rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_2_hsk2.modules[0].grammar_points.pop();rejects(()=>analyze(x,scope));
  x=copy(v);x.volume_1_hsk1={};rejects(()=>analyze(x,scope));
  assert(canonical({b:1,a:['甲',{z:2,a:3}]})==='{"a":["甲",{"a":3,"z":2}],"b":1}');
  const pinned=copy(scope);pinned.reference.canonicalSha256=hashText(canonical(v));
  assert(verify(v,pinned,hashText).referencedPoints===5);
  x=copy(v);x.volume_2_hsk2.modules[0].grammar_points[0].title='changed';rejects(()=>verify(x,pinned,hashText));
  const reordered={volume_2_hsk2:v.volume_2_hsk2,metadata:v.metadata};
  assert(verify(reordered,pinned,hashText).referencedPoints===5);
  rejects(()=>verify(v,scope,hashText));
  return n;
}

test('HSK2 scope, link screening, privacy and canonical revision pin',()=>equal(syntheticCases(scope,validateGrammarScope,analyzeExerciseLinks,canonicalJson,verifyReference,hash),25));
test('CLI integrity does not verify private source or approve content',()=>{
  const script=fileURLToPath(new URL('../scripts/check-hsk2-grammar-scope.mjs',import.meta.url));
  const result=spawnSync(process.execPath,[script],{encoding:'utf8'});
  equal(result.status,0);
  const report=JSON.parse(result.stdout);
  equal(report.sourceCheck,'NOT_RUN');
  equal(report.approval,'NOT IMPORTED / NOT APPROVED');
  const dir=mkdtempSync(join(tmpdir(),'pvt-hsk2-'));
  try{
    const path=join(dir,'private-test-source.json');
    writeFileSync(path,JSON.stringify({private:'private-content'}));
    const stale=spawnSync(process.execPath,[script,'--reference',path],{encoding:'utf8'});
    equal(stale.status,2);
    equal((stale.stdout+stale.stderr).includes('private-content'),false);
    equal((stale.stdout+stale.stderr).includes(path),false);
  }finally{rmSync(dir,{recursive:true,force:true});}
});
