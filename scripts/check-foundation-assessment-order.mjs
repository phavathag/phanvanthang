// Verify the assessment-order implementation and guarded retry lifecycle; no approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {readCatalog,gradeLesson} from '../src/core/learning.ts';
import {optionOrder,canonicalIndex,newAssessmentSeed} from '../architecture-preview/src/assessment-order.ts';
function exercise(catalog,ui,grade){
 const req=(ok,m)=>{if(!ok)throw Error(m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 req(catalog.schema===1&&catalog.lessons.length===6&&catalog.lessons.every(l=>l.questions.length===6&&l.questions.every(q=>q.options.length===3)),"baseline changed");
 req(ui.includes('optionOrder(lesson.id,q.id,q.options.length,seed)')&&ui.includes('onAnswer(q.id,canonicalIndex(order,displayIndex))')&&ui.includes('q.options[q.answer]'),"display contract changed");
 const canonical=catalog.lessons.map(l=>({lessonId:l.id,answerPositions:l.questions.map(q=>q.answer)}));
 req(canonical.every(l=>eq(l.answerPositions,[1,0,2,0,1,2])),"answer-position baseline changed");
 const copy=JSON.stringify(catalog), coverage=new Map(), signatures=new Map(catalog.lessons.map(l=>[l.id,new Set()]));
 let permutations=0,mappings=0,grades=0,distinctAcrossLessons=0;
 for(let seed=0;seed<128;seed++){
  const perSeed=[];
  for(const lesson of catalog.lessons){
   const orders=lesson.questions.map(q=>optionOrder(lesson.id,q.id,q.options.length,seed));
   const positions=orders.map((order,i)=>order.indexOf(lesson.questions[i].answer));
   const signature=positions.join(",");
   signatures.get(lesson.id).add(signature);perSeed.push(signature);
   for(let i=0;i<orders.length;i++){
    const q=lesson.questions[i],order=orders[i],key=q.id;
    req(eq(order,optionOrder(lesson.id,key,q.options.length,seed)),"unstable order");
    req(eq([...order].sort((a,b)=>a-b),[0,1,2]),"not a permutation");
    if(!coverage.has(key))coverage.set(key,new Set());
    coverage.get(key).add(positions[i]);permutations++;
    for(let n=0;n<order.length;n++){const mapped=canonicalIndex(order,n);req(mapped===order[n]&&((mapped===q.answer)===(n===positions[i])),"display mapping drift");mappings++;}
   }
   for(const mode of ["all-correct","all-wrong","alternating"]){
    const expected=lesson.questions.map((q,i)=>mode==="all-correct"||mode==="alternating"&&i%2===0?q.answer:(q.answer+1)%q.options.length);
    const display=orders.map((o,i)=>o.indexOf(expected[i]));
    const mapped=display.map((n,i)=>canonicalIndex(orders[i],n));
    const mistakes=lesson.questions.filter((q,i)=>q.answer!==expected[i]).map(q=>q.id);
    const expectedGrade={score:lesson.questions.length-mistakes.length,total:lesson.questions.length,passed:lesson.questions.length-mistakes.length>=lesson.passCount,mistakes};
    req(eq(mapped,expected)&&eq(grade(lesson,mapped),expectedGrade),"canonical grade or mistake IDs changed");grades++;
   }
  }
  if(new Set(perSeed).size>1)distinctAcrossLessons++;
 }
 req(coverage.size===36&&[...coverage.values()].every(s=>s.size===3)&&distinctAcrossLessons===128,"position variation insufficient");
 for(const count of [2,4,5,64]){const order=optionOrder("test-lesson","test-question",count,0xffffffff);req(order.length===count&&order.every((n,i)=>canonicalIndex(order,i)===n),"variable option count");}
 const invalid=[()=>optionOrder("","q",3,1),()=>optionOrder("l","q",1,1),()=>optionOrder("l","q",65,1),()=>optionOrder("l","q",3,-1),()=>optionOrder("l","q",3,0x100000000),()=>optionOrder("l","q",3,1.5),()=>canonicalIndex([0,0,1],0),()=>canonicalIndex([0,1,3],1),()=>canonicalIndex([0,,2],1),()=>canonicalIndex([0,1,2],3),()=>canonicalIndex([0,1,2],1.2),()=>canonicalIndex(null,0)];
 let rejected=0;for(const f of invalid){let threw=false;try{f()}catch{threw=true;}req(threw,"invalid input accepted");rejected++;}
 req(copy===JSON.stringify(catalog),"catalog mutated");
 return {canonical,seedCount:128,questionPermutations:permutations,choiceMappings:mappings,gradeComparisons:grades,questionsWithAllPositions:coverage.size,seedsWithDifferentLessonSignatures:distinctAcrossLessons,distinctSignaturesByLesson:[...signatures].map(([id,set])=>({id,count:set.size})),invalidRejected:rejected};
}
const pins={"catalog":"d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529"};
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const hash=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const catalogBytes=read("content/foundation.json"),uiBytes=read("architecture-preview/src/assessment-questions.tsx");
if(hash(catalogBytes)!==pins.catalog)throw Error('stale catalog; review assessment inventory before repinning');
function assertSeedLifecycle(path,source){
 const common=source.includes('useState(()=>newAssessmentSeed())')&&source.includes('seed={seed}');
 const retry=path==='architecture-preview/src/main.tsx'
  ?source.includes('setSeed(newAssessmentSeed(seed))')
  :path==='architecture-preview/src/study.tsx'&&/function retryAssessment\(\)\s*\{\s*if\(!active\|\|result===null\)return;\s*const next=newAssessmentSeed\(seed\);\s*if\(!submission\.reset\(\)\)return;\s*setError\(''\);setSeed\(next\);setResult\(null\);setAnswers\(\{\}\);\s*\}/.test(source);
 if(!common||!retry)throw Error('missing seed lifecycle: '+path);
}
function verifyLifecycleGuard(path,source){
 assertSeedLifecycle(path,source);
 const required=['useState(()=>newAssessmentSeed())','seed={seed}'];
 if(path==='architecture-preview/src/main.tsx')required.push('setSeed(newAssessmentSeed(seed))');
 else required.push('if(!active||result===null)return;','const next=newAssessmentSeed(seed);','if(!submission.reset())return;','setSeed(next);','setResult(null);setAnswers({});');
 for(const token of required){
  const mutated=source.replaceAll(token,'');
  if(mutated===source)throw Error('seed lifecycle mutation fixture missing: '+path+' '+token);
  let rejected=false;
  try{assertSeedLifecycle(path,mutated)}catch{rejected=true;}
  if(!rejected)throw Error('seed lifecycle guard accepted missing operation: '+path+' '+token);
 }
 return required.length;
}
let lifecycleMutationsRejected=0;
for(const path of ['architecture-preview/src/main.tsx','architecture-preview/src/study.tsx']){
 const source=read(path).toString('utf8');
 lifecycleMutationsRejected+=verifyLifecycleGuard(path,source);
}
console.log('Assessment seed lifecycle guard PASS',JSON.stringify({sources:2,mutationsRejected:lifecycleMutationsRejected}));
const assert=ok=>{if(!ok)throw Error('seed lifecycle control failed')};
assert(newAssessmentSeed(undefined,()=>0)===0);
assert(newAssessmentSeed(0,()=>0)===1);
assert(newAssessmentSeed(0xffffffff,()=>0xffffffff/4294967296)===0);
assert(newAssessmentSeed(0,()=>0.5)===2147483648);
for(const invalid of [()=>newAssessmentSeed(-1),()=>newAssessmentSeed(0,()=>1),()=>newAssessmentSeed(0,()=>NaN)]){let rejected=false;try{invalid()}catch{rejected=true}assert(rejected)}
const result=exercise(readCatalog(JSON.parse(catalogBytes.toString('utf8'))),uiBytes.toString('utf8'),gradeLesson);
console.log('Foundation assessment order runtime PASS (no release approval)',JSON.stringify(result));
