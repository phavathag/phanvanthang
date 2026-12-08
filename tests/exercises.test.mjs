import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCatalog, practiceTasks, gradePractice } from '../src/core/learning.ts';
const raw=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const [one,two]=readCatalog(raw).lessons;
const task=(lesson,kind,seed=42)=>practiceTasks(lesson,seed).find(t=>t.kind===kind);

test('practice generated deterministically, source lessons and assessment remain unchanged',()=>{
  const original=structuredClone(two);
  assert.deepEqual(practiceTasks(two,42),practiceTasks(two,42));
  assert.deepEqual(two,original);
  assert.deepEqual(practiceTasks(one,0).map(t=>t.kind),['match','pinyin','type','listen']);
  assert.deepEqual(practiceTasks(two,0).map(t=>t.kind),['match','pinyin','type','order','listen']);
  assert.throws(()=>practiceTasks(two,-1));
});
test('matching all pairs required; duplicate, blank and sparse responses rejected',()=>{
  const t=task(two,'match');const correct=t.pairs.map(p=>t.options.indexOf(p.meaning));
  assert.equal(gradePractice(t,correct).correct,true);
  const wrong=[...correct];[wrong[0],wrong[1]]=[wrong[1],wrong[0]];assert.equal(gradePractice(t,wrong).correct,false);
  assert.throws(()=>gradePractice(t,[0,0,1]));assert.throws(()=>gradePractice(t,[-1,0,1]));assert.throws(()=>gradePractice(t,Array(3)));
});
test('pinyin options remain distinct and the answer matches the displayed word across seeds',()=>{
  for(let seed=0;seed<200;seed++){
    const t=task(two,'pinyin',seed);
    assert.equal(new Set(t.options).size,t.options.length);
    assert.equal(t.options[t.answer],two.words.find(w=>w.hanzi===t.prompt).pinyin);
    assert.equal(gradePractice(t,t.answer).correct,true);
    assert.equal(gradePractice(t,(t.answer+1)%t.options.length).correct,false);
    assert.throws(()=>gradePractice(t,99));
  }
});
test('typed Hanzi exact comparison, no fake success on blank or alternate strings',()=>{
  const t=task(two,'type');assert.equal(gradePractice(t,' '+t.expected+' ').correct,true);
  assert.equal(gradePractice(t,t.expected+'!').correct,false);assert.throws(()=>gradePractice(t,' '));assert.throws(()=>gradePractice(t,0));
});
test('ordering uses only taught tokens; shuffle not already solved; rejects duplicate indices',()=>{
  for(let seed=0;seed<100;seed++){
    const t=task(two,'order',seed);assert.notDeepEqual(t.tokens,t.expected);
    const correct=t.expected.map(token=>t.tokens.indexOf(token));
    assert.equal(gradePractice(t,correct).correct,true);
    assert.equal(gradePractice(t,[0,1,2]).correct,false);
    assert.throws(()=>gradePractice(t,[0,1,1]));assert.throws(()=>gradePractice(t,[0,1]));
  }
});
test('listening never chooses a target with ambiguous homophones; response validates',()=>{
  for(let seed=0;seed<200;seed++){
    const t=task(two,'listen',seed),w=two.words.find(w=>w.id===t.audioWordId);
    assert.equal(two.words.filter(x=>x.pinyin===w.pinyin).length,1);
    assert.equal(t.options[t.answer],w.meaning);
    assert.equal(new Set(t.options).size,t.options.length);
    assert.equal(gradePractice(t,t.answer).correct,true);
  }
  const onlyHomophones={...two,words:two.words.filter(w=>w.id.startsWith('f02-ta'))};
  assert.equal(task(onlyHomophones,'listen'),undefined);
});
test('catalog rejects invalid ordering data',()=>{
  const bad=structuredClone(raw);bad.lessons[1].practiceSentences[0].tokens=['x','x'];assert.throws(()=>readCatalog(bad));
  const duplicate=structuredClone(raw);duplicate.lessons[1].practiceSentences.push(duplicate.lessons[1].practiceSentences[0]);assert.throws(()=>readCatalog(duplicate));
});
