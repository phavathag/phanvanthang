// Isolated QA-only candidate, not imported into any learner runtime.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {readCatalog,gradeLesson} from '../src/core/learning.ts';
function optionOrder(lessonId,questionId,count,seed){
 const validId=x=>typeof x==="string"&&/^[a-z][a-z0-9-]*$/.test(x);
 if(!validId(lessonId)||!validId(questionId)||!Number.isSafeInteger(count)||count<2||count>64||!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error("invalid order input");
 // Non-cryptographic deterministic shuffle; caller must hold one seed for an attempt.
 let state=(2166136261^seed)>>>0;
 for(const c of `${lessonId}/${questionId}`)state=Math.imul(state^c.charCodeAt(0),16777619)>>>0;
 const next=()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 const order=Array.from({length:count},(_,i)=>i);
 for(let i=count-1;i>0;i--){let j=Math.floor(next()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 return order;
}
function canonicalIndex(order,displayIndex){
 if(!Array.isArray(order)||order.length<2||order.length>64||new Set(order).size!==order.length||!Array.from(order).every(n=>Number.isInteger(n)&&n>=0&&n<order.length)||!Number.isInteger(displayIndex)||displayIndex<0||displayIndex>=order.length)throw Error("invalid display mapping");
 return order[displayIndex];
}
function exercise(catalog,ui,grade){
 const req=(ok,m)=>{if(!ok)throw Error(m)},eq=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 req(catalog.schema===1&&catalog.lessons.length===6&&catalog.lessons.every(l=>l.questions.length===6&&l.questions.every(q=>q.options.length===3)),"baseline changed");
 req(ui.includes('q.options.map((option,n)')&&ui.includes('onAnswer(q.id,n)')&&ui.includes('q.options[q.answer]'),"pinned display contract changed");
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
const pins={"catalog":"d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529","ui":"409f099b1eac64861ab84a2e33627bcb405d76e6e6e51fa202f5af5e64422780"};
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const hash=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const catalogBytes=read("content/foundation.json"),uiBytes=read("architecture-preview/src/assessment-questions.tsx");
if(hash(catalogBytes)!==pins.catalog||hash(uiBytes)!==pins.ui)throw Error('stale QA baseline; review candidate before repinning');
const result=exercise(readCatalog(JSON.parse(catalogBytes.toString('utf8'))),uiBytes.toString('utf8'),gradeLesson);
console.log('Foundation assessment order candidate PASS (QA only)',JSON.stringify(result));
