import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,nextFormative,skipFormative,revealSkippedFormative,formativeSummary,editFormativeOrdering,orderReady} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft} from '../architecture-preview/src/formative-draft.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const seeds=[...Array.from({length:32},(_,i)=>i),65535,4294967295];
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function* prefixes(indices,chosen=[]){
  yield chosen;
  for(const index of indices)if(!chosen.includes(index))yield* prefixes(indices,[...chosen,index]);
}
function remount(state){
  const parked=parkFormativeDraft(state);
  assert.equal(Object.hasOwn(parked,'compositionBase'),false);
  const restored=freeze(resumeFormativeDraft(parked));
  assert.deepEqual(restored,state);
  assert.equal(restored.round,state.round);
  return restored;
}
function edit(state,action,expected){
  const next=freeze(editFormativeOrdering(state,state.round,action));
  assert.deepEqual(next,{...state,ordering:expected,error:''});
  assert.equal(next.round,state.round);
  assert.equal(next.round.tasks,state.round.tasks);
  assert.equal(orderReady(next.round.tasks[next.round.index],next.ordering),expected.length===3);
  return next;
}
function select(state,indices){
  for(const index of indices)state=edit(state,{kind:'append',index},[...state.ordering,index]);
  return state;
}
function* preceding(round,correct=0,skipped=0){
  const task=round.tasks[round.index];
  if(task.kind==='order'){
    assert.equal(round.correct,correct);assert.equal(round.skipped,skipped);
    yield {round:freeze(round),correct,skipped};return;
  }
  const right=task.kind==='match'?task.pairs.map(p=>task.options.indexOf(p.meaning)):task.kind==='pinyin'?task.answer:task.expected;
  const wrong=task.kind==='match'?[...right].reverse():task.kind==='pinyin'?(right+1)%task.options.length:right+'x';
  assert.equal(gradePractice(task,right).correct,true);
  assert.equal(gradePractice(task,wrong).correct,false);
  yield* preceding(nextFormative(answerFormative(round,right)),correct+1,skipped);
  yield* preceding(nextFormative(answerFormative(round,wrong)),correct,skipped);
  yield* preceding(nextFormative(skipFormative(round)),correct,skipped+1);
}
function summary(correct,skipped){
  return skipped?`Ho\u00e0n th\u00e0nh l\u01b0\u1ee3t luy\u1ec7n: ${4-skipped?`${correct}/${4-skipped} c\u00e2u \u0111\u00e3 tr\u1ea3 l\u1eddi \u0111\u00fang`:'Kh\u00f4ng tr\u1ea3 l\u1eddi c\u00e2u n\u00e0o'} \u00b7 B\u1ecf qua ${skipped}/4 c\u00e2u`:`Ho\u00e0n th\u00e0nh l\u01b0\u1ee3t luy\u1ec7n: ${correct}/4`;
}

// Fixed coverage target: the existing three-token Foundation 02 practice sentence.
// This is a canonical-answer QA matrix, not a linguistic judgment of alternatives.
test('Foundation sentence ordering clear/undo/remount preserves all preceding outcomes and canonical grading',()=>{
  const lesson=freeze(catalog.lessons.find(l=>l.id==='foundation-02'));
  assert.ok(lesson);
  const sentence=lesson.practiceSentences.find(s=>s.id==='self-intro');
  assert.ok(sentence);assert.equal(sentence.tokens.length,3);
  const drafts=[...prefixes([0,1,2])].filter(p=>p.length);
  const permutations=drafts.filter(p=>p.length===3);
  assert.equal(drafts.length,15);assert.equal(permutations.length,6);
  const shuffles=new Set();
  let rounds=0,prior=0,clears=0,undos=0,regraded=0,correctGrades=0,rejected=0,skips=0;
  for(const seed of seeds){
    const initial=freeze(startFormative(lesson,seed));
    assert.deepEqual(initial.tasks.map(t=>t.kind),['match','pinyin','type','order']);
    const task=initial.tasks[3];
    assert.equal(task.id,lesson.id+'-'+sentence.id);
    assert.equal(task.prompt,sentence.meaning);assert.deepEqual(task.expected,sentence.tokens);
    assert.deepEqual([...task.tokens].sort(),[...sentence.tokens].sort());
    assert.notDeepEqual(task.tokens,sentence.tokens);
    shuffles.add(JSON.stringify(task.tokens));
    for(const {round,correct,skipped} of preceding(initial)){
      assert.equal(round.tasks,initial.tasks);assert.equal(round.seed,seed);assert.equal(round.index,3);
      assert.equal(round.feedback,null);prior++;
      const empty=freeze({...resumeFormativeDraft(emptyFormativeDraft()),round});
      for(const ordering of drafts){
        const selected=freeze({...select(empty,ordering),error:'retry'});
        assert.equal(editFormativeOrdering(selected,initial,{kind:'clear'}),null);
        assert.equal(editFormativeOrdering(selected,round,{kind:'append',index:ordering[0]}),null);
        const undone=remount(edit(selected,{kind:'undo'},ordering.slice(0,-1)));
        assert.deepEqual(edit(undone,{kind:'append',index:ordering.at(-1)},ordering),{...selected,error:''});
        undos++;
        const cleared=remount(edit(selected,{kind:'clear'},[]));
        assert.deepEqual(cleared,empty);assert.equal(editFormativeOrdering(cleared,round,{kind:'clear'}),null);
        assert.equal(editFormativeOrdering(cleared,round,{kind:'undo'}),null);
        assert.throws(()=>answerFormative(round,cleared.ordering),/Invalid ordering answer/);rejected++;
        for(const permutation of permutations){
          const response=select(cleared,permutation);
          assert.equal(orderReady(task,response.ordering),true);
          const expected=permutation.every((index,i)=>task.tokens[index]===sentence.tokens[i]);
          const result=freeze(answerFormative(response.round,response.ordering));
          assert.deepEqual(result.feedback,{correct:expected,expected:sentence.tokens.join('')});
          assert.deepEqual(result.feedback,gradePractice(task,permutation));
          assert.equal(result.correct,correct+Number(expected));assert.equal(result.skipped,skipped);
          assert.deepEqual(result,answerFormative(round,permutation));
          assert.equal(editFormativeOrdering({...response,round:result},result,{kind:'clear'}),null);
          assert.equal(answerFormative(result,permutation),result);
          const done=nextFormative(result);
          assert.equal(done.index,4);assert.equal(formativeSummary(done),summary(correct+Number(expected),skipped));
          regraded++;correctGrades+=Number(expected);
        }
        const skippedRound=freeze(skipFormative(cleared.round));
        const revealed=freeze(revealSkippedFormative(skippedRound));
        assert.equal(skippedRound.correct,correct);assert.equal(skippedRound.skipped,skipped+1);
        assert.deepEqual(revealed.feedback,{skipped:true,reference:sentence.tokens.join('')});
        assert.equal(editFormativeOrdering({...cleared,round:revealed},revealed,{kind:'append',index:0}),null);
        assert.deepEqual(nextFormative(revealed),nextFormative(skippedRound));
        assert.equal(formativeSummary(nextFormative(revealed)),summary(correct,skipped+1));
        assert.equal(round.feedback,null);assert.deepEqual(selected.ordering,ordering);assert.equal(selected.error,'retry');
        clears++;skips++;
      }
    }
    rounds++;
  }
  assert.equal(shuffles.size,5);assert.equal(rounds,seeds.length);assert.equal(prior,rounds*27);
  assert.equal(clears,prior*15);assert.equal(undos,clears);assert.equal(regraded,clears*6);
  assert.equal(correctGrades,clears);assert.equal(rejected,clears);assert.equal(skips,clears);
  console.log(`Checked ordering outcomes: ${rounds} rounds, ${shuffles.size} token orders, ${prior} preceding combinations, ${undos} undo/restore paths, ${clears} clears, ${regraded} graded permutations (${correctGrades} correct), ${rejected} incomplete answers rejected, ${skips} skip/reveal paths.`);
});
