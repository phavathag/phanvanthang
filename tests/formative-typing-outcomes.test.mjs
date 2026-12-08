import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,skipFormative,revealSkippedFormative,nextFormative,formativeSummary} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativeTyped} from '../architecture-preview/src/formative-draft.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const seeds=[...Array.from({length:128},(_,i)=>i),65535,4294967295,3041712678];
// Extra dispersed seed covers targets missed by the contiguous seed range.
function freeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))freeze(child);
    Object.freeze(value);
  }
  return value;
}
function draft(round,typed){
  return freeze({...resumeFormativeDraft(emptyFormativeDraft()),round,typed,error:'retry'});
}
function finishBySkipping(resolved){
  let round=nextFormative(resolved);
  while(round.index<round.tasks.length)round=nextFormative(skipFormative(round));
  return round;
}

// This tests pure draft/round/grader composition, not native IME or React events.
test('generated Foundation typing clear/remount/retype preserves all preceding outcome combinations',()=>{
  let rounds=0,prefixes=0,clears=0,graded=0,correct=0,rejected=0,imeBlocked=0,skips=0;
  const targetIds=new Set();
  assert.ok(catalog.lessons.length>0);
  for(const lesson of freeze(catalog.lessons))for(const seed of seeds){
    const start=freeze(startFormative(lesson,seed)),match=start.tasks[0];
    assert.equal(match.kind,'match');
    const right=match.pairs.map(pair=>match.options.indexOf(pair.meaning)),wrong=[...right].reverse();
    assert.equal(gradePractice(match,right).correct,true);
    assert.equal(gradePractice(match,wrong).correct,false);
    for(const matchOutcome of [answerFormative(start,right),answerFormative(start,wrong),skipFormative(start)]){
      const pinyin=freeze(nextFormative(matchOutcome)),choice=pinyin.tasks[pinyin.index];
      assert.equal(choice.kind,'pinyin');
      const wrongChoice=(choice.answer+1)%choice.options.length;
      for(const preceding of [answerFormative(pinyin,choice.answer),answerFormative(pinyin,wrongChoice),skipFormative(pinyin)]){
        const round=freeze(nextFormative(preceding)),task=round.tasks[round.index];
        assert.equal(task.kind,'type');
        assert.equal(round.tasks,start.tasks);assert.equal(round.seed,seed);
        assert.equal(round.correct,preceding.correct);assert.equal(round.skipped,preceding.skipped);
        assert.equal(nextFormative(round),round);
        const target=lesson.words.find(word=>word.id+'-type'===task.id);
        assert.ok(target);assert.equal(task.expected,target.hanzi);assert.equal(task.prompt,target.meaning);
        targetIds.add(task.id);
        const rightText=target.hanzi,wrongText=rightText+'\u9519',limitText='\u9519'.repeat(200);
        assert.ok(rightText.trim().length&&rightText.length+2<=200);
        assert.notEqual(rightText,limitText);
        const replacements=[[rightText,true],[' '+rightText+' ',true],[wrongText,false],[limitText,false]];
        for(const typed of [rightText,wrongText,'   ',limitText]){
          const selected=draft(round,typed),composing=freeze({...selected,typed:'unfinished',compositionBase:typed});
          assert.equal(clearFormativeTyped(selected,pinyin),null);
          assert.equal(clearFormativeTyped(composing,round),null);imeBlocked++;
          assert.equal(resumeFormativeDraft(parkFormativeDraft(composing)).typed,typed);
          const cleared=freeze(clearFormativeTyped(selected,round));
          assert.deepEqual(cleared,{...selected,typed:'',error:''});assert.equal(cleared.round,round);
          assert.equal(selected.typed,typed);assert.equal(clearFormativeTyped(cleared,round),null);
          const newComposition=freeze({...cleared,typed:'unfinished',compositionBase:''});
          assert.equal(clearFormativeTyped(newComposition,round),null);imeBlocked++;
          const parked=parkFormativeDraft(newComposition);
          assert.equal(Object.hasOwn(parked,'compositionBase'),false);
          const resumed=freeze(resumeFormativeDraft(parked));
          assert.deepEqual(resumed,cleared);assert.equal(resumed.round,round);
          for(const invalid of [resumed.typed,'   ','\u9519'.repeat(201)]){
            assert.throws(()=>answerFormative(resumed.round,invalid),/Invalid typed answer/);rejected++;
          }
          for(const [response,isCorrect] of replacements){
            const retyped=freeze({...resumed,typed:response});
            const result=freeze(answerFormative(retyped.round,retyped.typed));
            assert.deepEqual(result.feedback,{correct:isCorrect,expected:rightText});
            assert.deepEqual(result.feedback,gradePractice(task,response));
            assert.equal(result.correct,round.correct+Number(isCorrect));assert.equal(result.skipped,round.skipped);
            const direct=answerFormative(round,response);assert.deepEqual(result,direct);
            assert.equal(clearFormativeTyped(draft(result,response),result),null);
            assert.equal(answerFormative(result,rightText),result);assert.equal(skipFormative(result),result);
            const next=nextFormative(result);
            assert.equal(clearFormativeTyped(draft(next,response),round),null);
            assert.equal(clearFormativeTyped(draft(next,response),next),null);
            assert.equal(formativeSummary(finishBySkipping(result)),formativeSummary(finishBySkipping(direct)));
            graded++;correct+=Number(isCorrect);
          }
          const skipped=freeze(skipFormative(resumed.round)),revealed=freeze(revealSkippedFormative(skipped));
          assert.deepEqual(skipped,skipFormative(round));
          assert.equal(skipped.correct,round.correct);assert.equal(skipped.skipped,round.skipped+1);
          assert.deepEqual(revealed.feedback,{skipped:true,reference:rightText});
          assert.equal(revealSkippedFormative(revealed),revealed);
          for(const terminal of [skipped,revealed])assert.equal(clearFormativeTyped(draft(terminal,typed),terminal),null);
          assert.deepEqual(finishBySkipping(revealed),finishBySkipping(skipped));
          assert.equal(round.feedback,null);assert.equal(selected.typed,typed);
          assert.equal(round.correct,preceding.correct);assert.equal(round.skipped,preceding.skipped);
          clears++;skips++;
        }
        prefixes++;
      }
    }
    rounds++;
  }
  assert.deepEqual([...targetIds].sort(),catalog.lessons.flatMap(lesson=>lesson.words.map(word=>word.id+'-type')).sort());
  assert.equal(rounds,catalog.lessons.length*seeds.length);
  assert.equal(prefixes,rounds*9);assert.equal(clears,prefixes*4);
  assert.equal(graded,clears*4);assert.equal(correct,clears*2);
  assert.equal(rejected,clears*3);assert.equal(imeBlocked,clears*2);assert.equal(skips,clears);
  console.log(`Checked typing clear: ${rounds} rounds, ${targetIds.size} distinct targets, ${prefixes} preceding combinations, ${clears} initial clears, ${graded} graded retypes (${correct} correct), ${rejected} invalid answers rejected, ${imeBlocked} composition blocks, ${skips} skip/reveal paths.`);
});
