import test from 'node:test';
import assert from 'node:assert/strict';
import {reviewStartBlocked,reviewRoundStale,reviewPredictionAllowed,readReviewPredictions} from '../architecture-preview/src/review-controls.ts';

test('initial and completed rounds permit starting either mode',()=>{
  assert.equal(reviewStartBlocked(null,false,false),false);
  assert.equal(reviewStartBlocked({done:true},false,false),false);
});
test('active due and free rounds cannot be replaced before explicit stop',()=>{
  for(const mode of ['due','free'])for(const revealed of [false,true])for(const conflict of [false,true]){
    const view={done:false,mode,revealed,conflict};
    const before=structuredClone(view);
    assert.equal(reviewStartBlocked(view,false,false),true);
    assert.equal(reviewStartBlocked(view,true,false),false);
    assert.deepEqual(view,before);
  }
});
test('pending writes block starts even when the round appears finished or stopped',()=>{
  for(const view of [null,{done:false},{done:true}])for(const stopped of [false,true]){
    assert.equal(reviewStartBlocked(view,stopped,true),true);
  }
});
test('tab navigation with an unchanged RAM revision preserves an active round',()=>{
  for(const mode of ['due','free'])for(const revealed of [false,true]){
    const view={done:false,mode,revealed};
    assert.equal(reviewRoundStale(view,false,false,5,5),false);
    assert.equal(reviewRoundStale(view,false,false,5,6),true);
    assert.equal(reviewRoundStale(view,false,false,null,6),true);
    assert.equal(reviewRoundStale(view,false,false,6,5),true);
  }
});
test('an own successful rating updates its bound revision; other writes remain stale',()=>{
  const view={done:false};
  assert.equal(reviewRoundStale(view,false,true,5,6),false);
  assert.equal(reviewRoundStale(view,false,false,6,6),false);
  assert.equal(reviewRoundStale(view,false,false,6,7),true);
});
test('initial, stopped and completed rounds are not blocked by an old revision',()=>{
  assert.equal(reviewRoundStale(null,false,false,null,7),false);
  assert.equal(reviewRoundStale({done:false},true,false,5,7),false);
  assert.equal(reviewRoundStale({done:true},false,false,5,7),false);
});

test('predictions require a current revealed due card with no busy, conflict or stale state',()=>{
  let cases=0,allowed=0;
  assert.equal(reviewPredictionAllowed(null,false,false,false),false);
  for(const mode of ['due','free'])for(const done of [false,true])for(const revealed of [false,true])for(const conflict of [false,true])for(const stopped of [false,true])for(const busy of [false,true])for(const stale of [false,true]){
    const view={mode,done,revealed,conflict},before=structuredClone(view);
    const expected=mode==='due'&&!done&&revealed&&!conflict&&!stopped&&!busy&&!stale;
    assert.equal(reviewPredictionAllowed(view,stopped,busy,stale),expected);
    assert.deepEqual(view,before);cases++;if(expected)allowed++;
  }
  assert.equal(cases,128);assert.equal(allowed,1);
});
test('four distinct valid predictions are copied without reordering or mutating the source',()=>{
  const input=Object.freeze([Object.freeze({rating:4,due:8640000000000000}),Object.freeze({rating:1,due:0}),Object.freeze({rating:3,due:1000}),Object.freeze({rating:2,due:1000})]);
  const result=readReviewPredictions(input);
  assert.deepEqual(result,input);assert.notEqual(result,input);assert.notEqual(result[0],input[0]);
  result[0].due=1;assert.equal(input[0].due,8640000000000000);
});
test('malformed prediction sets fail closed rather than enabling a partial or invalid rating',()=>{
  const good=()=>[1,2,3,4].map(rating=>({rating,due:1000}));
  const invalid=[null,{},[],good().slice(0,3),[...good(),{rating:4,due:1000}],new Array(4)];
  for(const rating of [0,5,1.5,'1',null,undefined]){const input=good();input[0].rating=rating;invalid.push(input);}
  for(const due of [-1,1.5,NaN,Infinity,8640000000000001,'1000',null,undefined]){const input=good();input[0].due=due;invalid.push(input);}
  const duplicate=good();duplicate[3].rating=1;invalid.push(duplicate);
  for(const input of invalid)assert.throws(()=>readReviewPredictions(input));
  assert.equal(invalid.length,21);
});

// Exercise the complete four-rating domain, not only one valid order and one duplicate.
function* predictionTuples(){
  for(const a of [1,2,3,4])for(const b of [1,2,3,4])for(const c of [1,2,3,4])for(const d of [1,2,3,4])yield [a,b,c,d];
}
const predictionDates=[0,1,8639999999999999,8640000000000000];
const frozenPredictions=tuple=>Object.freeze(tuple.map((rating,i)=>Object.freeze({rating,due:predictionDates[i]})));

test('every four-rating tuple is accepted only if it contains all four ratings exactly once',()=>{
  let valid=0,duplicate=0;
  for(const tuple of predictionTuples()){
    const input=frozenPredictions(tuple),before=structuredClone(input);
    if(new Set(tuple).size===4){
      const result=readReviewPredictions(input);
      assert.deepEqual(result,before);assert.notEqual(result,input);
      for(let i=0;i<4;i++){
        assert.notEqual(result[i],input[i]);
        result[i].due=1000+i;
      }
      valid++;
    }else{
      assert.throws(()=>readReviewPredictions(input),/Invalid review prediction/);duplicate++;
    }
    assert.deepEqual(input,before);
  }
  assert.equal(valid,24);assert.equal(duplicate,232);
});

test('a malformed item at any position fails closed and does not poison a later valid prediction set',()=>{
  const invalidRatings=[0,5,1.5,'1',null,undefined];
  const invalidDates=[-1,1.5,NaN,Infinity,-Infinity,8640000000000001,'1000',null,undefined];
  let rejected=0,recovered=0;
  for(const tuple of predictionTuples()){
    if(new Set(tuple).size!==4)continue;
    const good=frozenPredictions(tuple);
    for(let i=0;i<4;i++){
      const variants=[...invalidRatings.map(rating=>({...good[i],rating})),...invalidDates.map(due=>({...good[i],due})),null,undefined,{}];
      for(const item of variants){
        const input=[...good];input[i]=item===null||item===undefined?item:Object.freeze(item);Object.freeze(input);
        const before=structuredClone(input);
        assert.throws(()=>readReviewPredictions(input),/Invalid review prediction/);
        assert.deepEqual(input,before);rejected++;
        assert.deepEqual(readReviewPredictions(good),good);recovered++;
      }
      const sparse=[...good];delete sparse[i];Object.freeze(sparse);
      assert.throws(()=>readReviewPredictions(sparse),/Invalid review prediction/);rejected++;
      assert.equal(i in sparse,false);
      assert.deepEqual(readReviewPredictions(good),good);recovered++;
    }
  }
  assert.equal(rejected,1824);assert.equal(recovered,1824);
});
