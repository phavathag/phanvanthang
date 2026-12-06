import test from 'node:test';
import assert from 'node:assert/strict';
import {editFormativeOrdering,orderReady} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft} from '../architecture-preview/src/formative-draft.ts';

function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function roundFor(count){
  const tokens=Array.from({length:count},(_,i)=>String(i));
  return freeze({seed:42,tasks:[{kind:'order',tokens,expected:[...tokens].reverse()}],index:0,correct:2,skipped:1,feedback:null});
}
function stateFor(round,ordering){
  return freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,ordering,choice:1,matching:[2,-1,0],typed:'confirmed',error:'retry'});
}
function* drafts(count,partial=[]){
  yield partial;
  for(let index=0;index<count;index++)if(!partial.includes(index))yield* drafts(count,[...partial,index]);
}
function checkEdit(state,round,action,expected){
  const next=freeze(editFormativeOrdering(state,round,action));
  assert.deepEqual(next,{...state,ordering:expected,error:''});
  assert.equal(next.round,round);
  assert.equal(next.matching,state.matching);
  assert.equal(next.round.tasks,round.tasks);
  assert.notEqual(next.ordering,state.ordering);
  const resumed=resumeFormativeDraft(parkFormativeDraft(next));
  assert.deepEqual(resumed,next);
  assert.equal(resumed.round,round);
  assert.equal(orderReady(round.tasks[round.index],resumed.ordering),expected.length===round.tasks[round.index].tokens.length);
}

test('every ordered partial/full draft for 2-5 tokens preserves state across valid append, undo and clear',()=>{
  let states=0,appends=0,undos=0,clears=0,unavailable=0;
  for(const count of [2,3,4,5]){
    const round=roundFor(count);
    for(const ordering of drafts(count)){
      const state=stateFor(round,ordering),before=structuredClone(state);
      states++;
      for(let index=0;index<count;index++){
        const action={kind:'append',index};
        if(ordering.includes(index)){
          assert.equal(editFormativeOrdering(state,round,action),null);unavailable++;
        }else{
          checkEdit(state,round,action,[...ordering,index]);appends++;
        }
      }
      if(ordering.length){
        checkEdit(state,round,{kind:'undo'},ordering.slice(0,-1));undos++;
        checkEdit(state,round,{kind:'clear'},[]);clears++;
      }else for(const kind of ['undo','clear']){
        assert.equal(editFormativeOrdering(state,round,{kind}),null);unavailable++;
      }
      assert.deepEqual(state,before);
    }
  }
  assert.equal(states,412);assert.equal(appends,408);assert.equal(undos,408);assert.equal(clears,408);
  console.log(`Checked ${states} ordering drafts, ${appends} appends, ${undos} undos, ${clears} clears and ${unavailable} unavailable actions.`);
});

test('stale, empty, invalid, wrong-kind, terminal and composing events cannot edit a draft',()=>{
  const round=roundFor(3),state=stateFor(round,[1]);
  const actions=[{kind:'append',index:0},{kind:'undo'},{kind:'clear'}];
  for(const action of actions){
    assert.equal(editFormativeOrdering(state,roundFor(3),action),null);
    assert.equal(editFormativeOrdering({...state,round:null},round,action),null);
    for(const compositionBase of ['', 'confirmed'])assert.equal(editFormativeOrdering({...state,compositionBase},round,action),null);
    for(const invalid of [[0,0],[-1],[3],[1.5],Array(1),[0,1,2,3]])assert.equal(editFormativeOrdering({...state,ordering:invalid},round,action),null);
    for(const other of [{...round,index:1},{...round,tasks:[{kind:'type'}]},{...round,feedback:{correct:true}},{...round,feedback:{correct:false}},{...round,feedback:{skipped:true}},{...round,feedback:{skipped:true,reference:'sample'}}]){
      assert.equal(editFormativeOrdering(stateFor(other,[1]),other,action),null);
    }
  }
  for(const index of [-1,3,1.5,NaN,Infinity,1])assert.equal(editFormativeOrdering(state,round,{kind:'append',index}),null);
  assert.equal(editFormativeOrdering(state,round,{kind:'unknown'}),null);
  assert.equal(state.error,'retry');assert.deepEqual(state.ordering,[1]);
});

test('undo and clear survive remount; repeated unavailable actions preserve the same round',()=>{
  const round=roundFor(3);
  let state=stateFor(round,[2,1,0]);
  state=freeze(resumeFormativeDraft(parkFormativeDraft(editFormativeOrdering(state,round,{kind:'undo'}))));
  assert.deepEqual(state.ordering,[2,1]);assert.equal(orderReady(round.tasks[0],state.ordering),false);
  state=freeze(resumeFormativeDraft(parkFormativeDraft(editFormativeOrdering(state,round,{kind:'clear'}))));
  assert.deepEqual(state.ordering,[]);assert.equal(state.round,round);
  for(const kind of ['undo','clear'])assert.equal(editFormativeOrdering(state,round,{kind}),null);
  for(const index of [0,2,1])state=freeze(editFormativeOrdering(state,round,{kind:'append',index}));
  assert.equal(orderReady(round.tasks[0],state.ordering),true);assert.equal(state.round,round);
  assert.deepEqual(state.ordering,[0,2,1]);assert.equal(round.correct,2);assert.equal(round.skipped,1);
});
