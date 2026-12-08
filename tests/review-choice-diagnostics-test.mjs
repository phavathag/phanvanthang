import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewChoiceDiagnostics} from '../scripts/review-choice-diagnostics.mjs';
const row=(expected,choiceDiagnostics)=>({phase:'B',expected,records:expected,state:'RECEIPT_INTEGRITY_ONLY',choiceDiagnostics});
const picture={firstPassMissing:1,secondPassMissing:2,firstPassNoMatch:1,secondPassNoMatch:1,firstPassAmbiguous:2,secondPassAmbiguous:1,changedChoiceSets:1,secondPassRepeatedSingletons:1};
const gap={missing:25,noMatch:1,single:1,multiple:2};
test('missing phase has null counts, distinct from a received all-missing phase',()=>{
 for(const [key,expected,questions] of [['hsk1-l3',7,6],['hsk2-gap',29,29]]){
  assert.deepEqual(reviewChoiceDiagnostics(key,{phase:'B',expected,records:0,state:'MISSING'}),{phase:'B',expectedQuestionRecords:questions,counts:null});
 }
 assert.deepEqual(reviewChoiceDiagnostics('hsk2-gap',row(29,{missing:29,noMatch:0,single:0,multiple:0})).counts,{missing:29,noMatch:0,single:0,multiple:0});
});
test('picture counts use six questions, not seven records including the bank; inputs unchanged',()=>{
 const input=Object.freeze(row(7,Object.freeze({...picture}))),before=structuredClone(input);
 assert.deepEqual(reviewChoiceDiagnostics('hsk1-l3',input),{phase:'B',expectedQuestionRecords:6,counts:{...picture,firstPassSingle:2,secondPassSingle:2}});
 assert.deepEqual(input,before);
});
test('gap partition is exact for all possible count distributions',()=>{
 let cases=0;
 for(let missing=0;missing<=29;missing++)for(let noMatch=0;noMatch<=29-missing;noMatch++)for(let single=0;single<=29-missing-noMatch;single++){
  const counts={missing,noMatch,single,multiple:29-missing-noMatch-single};
  assert.deepEqual(reviewChoiceDiagnostics('hsk2-gap',row(29,counts)).counts,counts);cases++;
 }
 assert.equal(cases,4960);
});
test('malformed diagnostics fail closed without exposing extra data',()=>{
 for(const d of [{...gap,missing:26},{...gap,multiple:-1},{...gap,single:1.5},{...gap,privateFinding:'private'},{missing:29,noMatch:0,single:0},null,[]])assert.throws(()=>reviewChoiceDiagnostics('hsk2-gap',row(29,d)));
 for(const d of [{...picture,firstPassMissing:3,secondPassMissing:2},{...picture,firstPassAmbiguous:6},{...picture,changedChoiceSets:5},{...picture,secondPassRepeatedSingletons:2},{...picture,privateFinding:'private'}])assert.throws(()=>reviewChoiceDiagnostics('hsk1-l3',row(7,d)));
 for(const bad of [{...row(29,gap),phase:'A'},{...row(29,gap),records:28},{...row(29,gap),state:'MISSING',records:0},row(7,gap)])assert.throws(()=>reviewChoiceDiagnostics('hsk2-gap',bad));
 assert.throws(()=>reviewChoiceDiagnostics('foundation',row(7,picture)));
});
