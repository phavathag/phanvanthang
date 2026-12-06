import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,skipFormative,revealSkippedFormative,nextFormative,formativeSummary} from '../architecture-preview/src/formative-round.ts';
import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft} from '../architecture-preview/src/formative-draft.ts';

const catalog=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const seeds=[0,1,2,7,42,127,65535,4294967295];
function deepFreeze(value){
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    for(const child of Object.values(value))deepFreeze(child);
    Object.freeze(value);
  }
  return value;
}
function answers(task){
  if(task.kind==='type')return [task.expected,task.expected+'错'];
  if(task.kind==='pinyin')return [task.answer,(task.answer+1)%task.options.length];
  const correct=task.kind==='match'?task.pairs.map(p=>task.options.indexOf(p.meaning)):task.expected.map(t=>task.tokens.indexOf(t));
  return [correct,[...correct].reverse()];
}
function expectedSummary(total,correct,skipped){
  if(total===0)return 'Không có câu luyện phù hợp trong bài này.';
  if(skipped===0)return `Hoàn thành lượt luyện: ${correct}/${total}`;
  const answered=total-skipped;
  return `Hoàn thành lượt luyện: ${answered?`${correct}/${answered} câu đã trả lời đúng`:'Không trả lời câu nào'} · Bỏ qua ${skipped}/${total} câu`;
}
function remount(round){
  const state=deepFreeze({...resumeFormativeDraft(emptyFormativeDraft()),round});
  const parked=parkFormativeDraft(state);
  assert.equal(Object.hasOwn(parked,'compositionBase'),false);
  const restored=resumeFormativeDraft(parked);
  assert.deepEqual(restored,state);
  assert.equal(restored.round,round);
  return restored.round;
}
function checkAllPaths(initial,kinds){
  const total=initial.tasks.length;
  let completed=0;
  function visit(round,correct,wrong,skipped){
    deepFreeze(round);
    assert.equal(round.correct,correct);
    assert.equal(round.skipped,skipped);
    assert.equal(round.index,correct+wrong+skipped);
    assert.equal(round.feedback,null);
    assert.equal(round.tasks,initial.tasks);
    assert.equal(round.seed,initial.seed);
    assert.equal(nextFormative(round),round);
    assert.equal(revealSkippedFormative(round),round);
    const task=round.tasks[round.index];
    if(!task){
      assert.equal(round.index,total);
      assert.equal(skipFormative(round),round);
      assert.equal(answerFormative(round,null),round);
      assert.equal(formativeSummary(remount(round)),expectedSummary(total,correct,skipped));
      completed++;
      return;
    }
    kinds.add(task.kind);
    const [right,bad]=answers(task);
    assert.equal(gradePractice(task,right).correct,true);
    assert.equal(gradePractice(task,bad).correct,false);
    for(const outcome of ['correct','wrong','skip']){
      const resolved=deepFreeze(outcome==='skip'?skipFormative(round):answerFormative(round,outcome==='correct'?right:bad));
      const c=correct+Number(outcome==='correct'),w=wrong+Number(outcome==='wrong'),s=skipped+Number(outcome==='skip');
      assert.notEqual(resolved,round);
      assert.equal(resolved.index,round.index);
      assert.equal(resolved.correct,c);
      assert.equal(resolved.skipped,s);
      if(outcome==='skip'){
        assert.deepEqual(resolved.feedback,{skipped:true});
        const revealed=deepFreeze(revealSkippedFormative(remount(resolved)));
        assert.deepEqual(revealed.feedback,{skipped:true,reference:gradePractice(task,right).expected});
        assert.deepEqual({...revealed,feedback:resolved.feedback},resolved);
        assert.equal(revealSkippedFormative(revealed),revealed);
        assert.equal(skipFormative(revealed),revealed);
        assert.equal(answerFormative(revealed,null),revealed);
        assert.deepEqual(nextFormative(remount(revealed)),nextFormative(resolved));
      }else{
        assert.deepEqual(resolved.feedback,gradePractice(task,outcome==='correct'?right:bad));
        assert.equal(revealSkippedFormative(resolved),resolved);
      }
      assert.equal(skipFormative(resolved),resolved);
      assert.equal(answerFormative(resolved,null),resolved);
      const next=nextFormative(remount(resolved));
      assert.equal(next.index,round.index+1);
      visit(next,c,w,s);
    }
  }
  visit(initial,0,0,0);
  assert.equal(completed,3**total);
  return completed;
}

test('all correct/wrong/skip sequences preserve formative counters and draft boundaries for Foundation',()=>{
  const lessons=deepFreeze(catalog.lessons),kinds=new Set();
  let completed=0,rounds=0;
  for(const lesson of lessons)for(const seed of seeds){
    const initial=startFormative(lesson,seed);
    assert.ok(initial.tasks.length>0);
    completed+=checkAllPaths(initial,kinds);
    rounds++;
    const fresh=startFormative(lesson,(seed+1)>>>0);
    assert.equal(fresh.correct,0);assert.equal(fresh.skipped,0);assert.equal(fresh.index,0);assert.equal(fresh.feedback,null);
  }
  assert.deepEqual([...kinds].sort(),['match','order','pinyin','type']);
  assert.ok(completed>=rounds);
  console.log(`Checked ${completed} complete outcome paths across ${rounds} seeded rounds.`);
});

test('empty and one-task rounds have separate completion and retry behavior',()=>{
  const kinds=new Set();
  assert.equal(checkAllPaths(startFormative({id:'empty',words:[]},0),kinds),1);
  const lesson={id:'single',words:[{id:'single-word',hanzi:'甲',pinyin:'jiǎ',meaning:'Fixture'}]};
  const round=startFormative(lesson,42);
  assert.equal(round.tasks.length,1);
  assert.equal(checkAllPaths(round,kinds),3);
  assert.deepEqual([...kinds],['type']);
});
