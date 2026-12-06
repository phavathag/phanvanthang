import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';
import {startFormative,answerFormative,nextFormative} from '../architecture-preview/src/formative-round.ts';
import {startListening,listeningWord,noticeListening,listeningReady,answerListening} from '../architecture-preview/src/listening-round.ts';

const {lessons}=JSON.parse(readFileSync(new URL('../content/foundation.json',import.meta.url),'utf8'));
const ids=['foundation-01','foundation-02','foundation-03','foundation-04','foundation-05','foundation-06'];
const seeds=Array.from({length:256},(_,i)=>Math.imul(i,0x9e3779b9)>>>0);
const key=s=>s.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
const reading=s=>key(s).replace(/ /g,'');
const sorted=xs=>[...xs].sort();
const rotate=xs=>[...xs.slice(1),xs[0]];

// Deliberately pin current runtime coverage. Any catalog extension requires an
// explicit review of this contract, not an automatic new content approval.
test('Foundation coverage contract names exactly the six current lessons',()=>{
  assert.deepEqual(lessons.map(l=>l.id),ids);
  assert.equal(lessons.reduce((n,l)=>n+l.words.length,0),36);
  assert.deepEqual(lessons.filter(l=>l.practiceSentences?.length).map(l=>l.id),['foundation-02']);
});
for(const id of ids)test(`${id}: generated tasks, React round parity and target coverage over 256 seeds`,()=>{
  const lesson=lessons.find(l=>l.id===id),before=structuredClone(lesson);
  const targets={match:new Set(),pinyin:new Set(),type:new Set(),listen:new Set()};
  const wordIds=sorted(lesson.words.map(w=>w.id));
  const expectedListen=wordIds.filter(w=>id!=='foundation-02'||!['f02-ta-m','f02-ta-f'].includes(w));
  for(const seed of seeds){
    const tasks=practiceTasks(lesson,seed),expectedKinds=['match','pinyin','type',...(id==='foundation-02'?['order']:[]),'listen'];
    assert.deepEqual(tasks.map(t=>t.kind),expectedKinds);
    let round=startFormative(lesson,seed);
    assert.deepEqual(round.tasks,tasks.filter(t=>t.kind!=='listen'));
    for(const task of round.tasks){
      let right,wrong;
      if(task.kind==='match'){
        assert.equal(task.pairs.length,3);
        assert.equal(new Set(task.options.map(key)).size,task.options.length);
        assert.equal(new Set(task.pairs.map(p=>p.hanzi.trim().normalize('NFC'))).size,task.pairs.length);
        for(const pair of task.pairs){
          const word=lesson.words.find(w=>w.hanzi===pair.hanzi&&w.meaning===pair.meaning);
          assert.ok(word);targets.match.add(word.id);
        }
        right=task.pairs.map(p=>task.options.indexOf(p.meaning));wrong=rotate(right);
      }else if(task.kind==='pinyin'){
        const word=lesson.words.find(w=>w.hanzi===task.prompt&&w.pinyin===task.options[task.answer]);
        assert.ok(word);targets.pinyin.add(word.id);
        assert.equal(new Set(task.options.map(reading)).size,task.options.length);
        right=task.answer;wrong=(right+1)%task.options.length;
      }else if(task.kind==='type'){
        const word=lesson.words.find(w=>w.meaning===task.prompt&&w.hanzi===task.expected);
        assert.ok(word);targets.type.add(word.id);
        assert.equal(lesson.words.filter(w=>key(w.meaning)===key(task.prompt)).length,1);
        right=task.expected;wrong='错';
      }else{
        assert.equal(task.kind,'order');assert.equal(id,'foundation-02');
        const sentence=lesson.practiceSentences.find(s=>`${id}-${s.id}`===task.id);
        assert.ok(sentence);assert.deepEqual(task.expected,sentence.tokens);assert.equal(task.prompt,sentence.meaning);
        assert.notDeepEqual(task.tokens,task.expected);right=task.expected.map(t=>task.tokens.indexOf(t));wrong=rotate(right);
      }
      assert.equal(gradePractice(task,wrong).correct,false);
      const answered=answerFormative(round,right);
      assert.equal(answered.feedback.correct,true);assert.equal(answerFormative(answered,right),answered);
      round=nextFormative(answered);
    }
    assert.equal(round.correct,round.tasks.length);assert.equal(round.index,round.tasks.length);
    const listen=startListening(lesson,seed),task=listen.task,word=listeningWord(lesson,listen);
    assert.deepEqual(task,tasks.at(-1));assert.ok(word);targets.listen.add(word.id);
    assert.equal(lesson.words.filter(w=>reading(w.pinyin)===reading(word.pinyin)).length,1);
    assert.equal(new Set(task.options.map(key)).size,task.options.length);
    assert.equal(answerListening(listen,task.answer),listen);
    const ready=noticeListening(noticeListening(listen,{kind:'playing',active:true}),{kind:'completed',active:false});
    assert.equal(listeningReady(ready),true);
    assert.equal(answerListening(ready,task.answer).result.correct,true);
    assert.equal(answerListening(ready,(task.answer+1)%task.options.length).result.correct,false);
  }
  for(const kind of ['match','pinyin','type'])assert.deepEqual(sorted(targets[kind]),wordIds,kind);
  assert.deepEqual(sorted(targets.listen),expectedListen);
  assert.deepEqual(lesson,before);
});
