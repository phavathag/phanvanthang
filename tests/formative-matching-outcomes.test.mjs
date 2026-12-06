import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,skipFormative,revealSkippedFormative,nextFormative,formativeSummary,chooseMatch,matchReady} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativeMatching} from '../architecture-preview/src/formative-draft.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const seeds=[...Array.from({length:128},(_,i)=>i),65535,4294967295];
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function* selections(rows,options,partial,draft=[]){
  if(draft.length===rows){yield draft;return;}
  for(const choice of [...(partial?[-1]:[]),...Array.from({length:options},(_,i)=>i)]){
    if(choice!==-1&&draft.includes(choice))continue;
    yield* selections(rows,options,partial,[...draft,choice]);
  }
}
function chooseAll(task,choices,reverse=false){
  let draft=[];
  const rows=Array.from(choices.keys());
  for(const row of reverse?rows.reverse():rows){
    draft=chooseMatch(task,freeze(draft),row,choices[row]);
  }
  assert.deepEqual(draft,choices);
  return freeze(draft);
}
function finishBySkipping(resolved){
  let round=nextFormative(resolved);
  while(round.index<round.tasks.length)round=nextFormative(skipFormative(round));
  return round;
}
function draftFor(round,matching){
  return freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,matching,error:'retry'});
}

test('generated Foundation matching drafts clear, remount and reselect with grade and skip parity',()=>{
  let rounds=0,clears=0,graded=0,correct=0,skips=0,partialClears=0,completeClears=0;
  let expectedClears=0,expectedGrades=0;
  for(const lesson of freeze(catalog.lessons))for(const seed of seeds){
    const round=freeze(startFormative(lesson,seed)),task=round.tasks[0];
    assert.equal(task?.kind,'match');
    const rows=task.pairs.length,options=task.options.length;
    assert.ok(rows>=2&&rows<=3&&options===rows);
    const right=task.pairs.map(pair=>task.options.indexOf(pair.meaning));
    const reference=task.pairs.map(pair=>pair.hanzi+' = '+pair.meaning).join('; ');
    assert.equal(new Set(right).size,rows);
    assert.deepEqual(gradePractice(task,right),{correct:true,expected:reference});
    const partials=[...selections(rows,options,true)].filter(x=>x.some(i=>i>=0));
    const replacements=[...selections(rows,options,false)];
    const count=rows===2?6:33;
    assert.equal(partials.length,count);
    assert.equal(replacements.length,rows===2?2:6);
    expectedClears+=count;expectedGrades+=count*replacements.length;
    const stale=freeze(startFormative(lesson,seed));
    assert.deepEqual(stale,round);assert.notEqual(stale,round);
    for(const initial of partials){
      const matching=chooseAll(task,initial),selected=draftFor(round,matching);
      assert.equal(matchReady(task,matching),initial.every(i=>i>=0));
      for(const [row,choice] of matching.entries())if(choice>=0){
        const other=(row+1)%rows;
        assert.deepEqual(chooseMatch(task,matching,other,choice),matching);
      }
      assert.equal(clearFormativeMatching(selected,stale),null);
      const cleared=freeze(clearFormativeMatching(selected,round));
      assert.deepEqual(cleared,{...selected,matching:[],error:''});
      assert.equal(cleared.round,round);assert.equal(selected.matching,matching);
      assert.equal(clearFormativeMatching(cleared,round),null);
      assert.equal(matchReady(task,cleared.matching),false);
      assert.throws(()=>answerFormative(round,cleared.matching),/Invalid matching answer/);
      const parked=parkFormativeDraft(cleared);
      assert.equal(Object.hasOwn(parked,'compositionBase'),false);
      const restored=freeze(resumeFormativeDraft(parked));
      assert.deepEqual(restored,cleared);assert.equal(restored.round,round);
      for(const replacement of replacements){
        const reselected=chooseAll(task,replacement,true);
        assert.equal(matchReady(task,reselected),true);
        const result=freeze(answerFormative(restored.round,reselected));
        const isCorrect=replacement.every((choice,row)=>choice===right[row]);
        assert.deepEqual(result.feedback,{correct:isCorrect,expected:reference});
        assert.equal(result.correct,Number(isCorrect));assert.equal(result.skipped,0);
        assert.deepEqual(result,answerFormative(round,replacement));
        assert.equal(clearFormativeMatching(draftFor(result,reselected),result),null);
        assert.equal(answerFormative(result,reselected),result);
        assert.equal(skipFormative(result),result);
        const next=nextFormative(result);
        assert.equal(clearFormativeMatching(draftFor(next,reselected),round),null);
        assert.equal(clearFormativeMatching(draftFor(next,reselected),next),null);
        assert.equal(formativeSummary(finishBySkipping(result)),formativeSummary(finishBySkipping(answerFormative(round,replacement))));
        graded++;correct+=Number(isCorrect);
      }
      const skipped=freeze(skipFormative(restored.round)),revealed=freeze(revealSkippedFormative(skipped));
      assert.deepEqual(skipped,skipFormative(round));
      assert.equal(skipped.correct,0);assert.equal(skipped.skipped,1);
      assert.deepEqual(revealed.feedback,{skipped:true,reference});
      assert.equal(revealSkippedFormative(revealed),revealed);
      for(const terminal of [skipped,revealed])assert.equal(clearFormativeMatching(draftFor(terminal,matching),terminal),null);
      assert.deepEqual(finishBySkipping(revealed),finishBySkipping(skipped));
      assert.deepEqual(selected.matching,initial);
      assert.equal(round.feedback,null);assert.equal(round.correct,0);assert.equal(round.skipped,0);
      clears++;skips++;
      if(initial.every(i=>i>=0))completeClears++;else partialClears++;
    }
    rounds++;
  }
  assert.equal(rounds,catalog.lessons.length*seeds.length);
  assert.equal(clears,expectedClears);assert.equal(graded,expectedGrades);
  assert.equal(clears,partialClears+completeClears);assert.equal(skips,clears);assert.equal(correct,clears);
  console.log(`Checked matching clear: ${rounds} rounds, ${clears} initial clears (${partialClears} partial, ${completeClears} complete), ${graded} graded reselections (${correct} correct), ${skips} skip/reveal paths.`);
});
