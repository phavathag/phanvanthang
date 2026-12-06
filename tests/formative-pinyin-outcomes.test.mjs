import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,skipFormative,revealSkippedFormative,nextFormative,formativeSummary} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativePinyinChoice} from '../architecture-preview/src/formative-draft.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const seeds=[...Array.from({length:128},(_,i)=>i),65535,4294967295];
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function finishBySkipping(round){
  let next=nextFormative(round);
  assert.equal(next.index,round.index+1);
  for(let index=next.index;index<next.tasks.length;index++){
    next=nextFormative(skipFormative(next));
    assert.equal(next.index,index+1);
  }
  return next;
}
function draft(round,choice){
  return freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,choice,error:'retry'});
}

test('Pinyin clear/remount/reselect and skip preserve generated Foundation outcomes for every initial choice',()=>{
  let rounds=0,prefixes=0,clears=0,gradedPaths=0,skipPaths=0;
  for(const lesson of freeze(catalog.lessons))for(const seed of seeds){
    const initial=freeze(startFormative(lesson,seed));
    const match=initial.tasks[0];
    assert.equal(match?.kind,'match');
    assert.equal(initial.tasks[1]?.kind,'pinyin');
    const right=match.pairs.map(pair=>match.options.indexOf(pair.meaning));
    const wrong=[...right].reverse();
    assert.equal(gradePractice(match,right).correct,true);
    assert.equal(gradePractice(match,wrong).correct,false);
    for(const prefix of [answerFormative(initial,right),answerFormative(initial,wrong),skipFormative(initial)]){
      const round=freeze(nextFormative(prefix)),task=round.tasks[round.index];
      assert.equal(task.kind,'pinyin');
      assert.equal(round.correct,prefix.correct);
      assert.equal(round.skipped,prefix.skipped);
      assert.equal(round.tasks,initial.tasks);
      assert.equal(round.seed,seed);
      assert.equal(nextFormative(round),round);
      for(const choice of task.options.keys()){
        const selected=draft(round,choice);
        assert.equal(clearFormativePinyinChoice(selected,initial),null);
        const cleared=freeze(clearFormativePinyinChoice(selected,round));
        assert.deepEqual(cleared,{...selected,choice:null,error:''});
        assert.equal(cleared.round,round);
        assert.equal(selected.choice,choice);
        assert.equal(clearFormativePinyinChoice(cleared,round),null);
        const parked=parkFormativeDraft(cleared);
        assert.equal(Object.hasOwn(parked,'compositionBase'),false);
        const restored=freeze(resumeFormativeDraft(parked));
        assert.deepEqual(restored,cleared);
        assert.equal(restored.round,round);
        assert.equal(restored.choice,null);
        for(const replacement of task.options.keys()){
          const reselected=freeze({...restored,choice:replacement});
          const graded=freeze(answerFormative(reselected.round,reselected.choice));
          const direct=answerFormative(round,replacement);
          assert.deepEqual(graded,direct);
          assert.deepEqual(graded.feedback,gradePractice(task,replacement));
          assert.equal(graded.correct,round.correct+Number(replacement===task.answer));
          assert.equal(graded.skipped,round.skipped);
          assert.equal(clearFormativePinyinChoice(draft(graded,replacement),graded),null);
          const next=nextFormative(graded);
          assert.equal(clearFormativePinyinChoice(draft(next,replacement),round),null);
          assert.equal(clearFormativePinyinChoice(draft(next,replacement),next),null);
          assert.equal(formativeSummary(finishBySkipping(graded)),formativeSummary(finishBySkipping(direct)));
          gradedPaths++;
        }
        const skipped=freeze(skipFormative(restored.round));
        assert.deepEqual(skipped,skipFormative(round));
        assert.equal(skipped.skipped,round.skipped+1);
        assert.equal(skipped.correct,round.correct);
        assert.deepEqual(skipped.feedback,{skipped:true});
        const revealed=freeze(revealSkippedFormative(skipped));
        assert.deepEqual(revealed.feedback,{skipped:true,reference:gradePractice(task,task.answer).expected});
        for(const terminal of [skipped,revealed])assert.equal(clearFormativePinyinChoice(draft(terminal,choice),terminal),null);
        assert.deepEqual(finishBySkipping(revealed),finishBySkipping(skipped));
        clears++;skipPaths++;
      }
      prefixes++;
    }
    rounds++;
  }
  assert.equal(rounds,catalog.lessons.length*seeds.length);
  assert.equal(prefixes,rounds*3);
  assert.equal(skipPaths,clears);
  assert.ok(clears>=prefixes*2&&gradedPaths>=clears*2);
  console.log(`Checked ${rounds} seeded rounds, ${prefixes} preceding outcomes, ${clears} clears, ${gradedPaths} graded reselections and ${skipPaths} skip/reveal paths.`);
});
