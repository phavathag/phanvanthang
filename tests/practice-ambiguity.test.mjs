import test from 'node:test';
import assert from 'node:assert/strict';
import {practiceTasks,gradePractice} from '../src/core/learning.ts';

// Synthetic lesson shapes: exercise generation, not a vocabulary/HSK source.
const lesson=rows=>({id:'fixture',words:rows.map(([hanzi,pinyin,meaning],i)=>({id:'word-'+i,hanzi,pinyin,meaning}))});
const seeds=Array.from({length:128},(_,i)=>i);
const key=s=>s.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
const reading=s=>key(s).replace(/ /g,'');
const task=(l,kind,seed)=>practiceTasks(l,seed).find(t=>t.kind===kind);

test('a bare written prompt never selects a character with multiple readings in the lesson',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jià','B'],['乙','yǐ','C'],['丙','bǐng','D']]);
  for(const seed of seeds){const t=task(l,'pinyin',seed);assert.ok(t);assert.notEqual(t.prompt,'甲');assert.ok(gradePractice(t,t.answer).correct);}
});
test('matching never assigns one arbitrary meaning to a written prompt with conflicting meanings',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jiǎ','B'],['乙','yǐ','C'],['丙','bǐng','D']]);
  for(const seed of seeds){const t=task(l,'match',seed);assert.ok(t);assert.equal(t.pairs.length,2);assert.ok(t.pairs.every(p=>p.hanzi!=='甲'));assert.ok(gradePractice(t,t.pairs.map(p=>t.options.indexOf(p.meaning))).correct);}
});
test('typing excludes visibly equivalent meaning prompts with different written answers',()=>{
  const l=lesson([['甲','jiǎ','Bạn'],['乙','yǐ','  BA\u0323N  '],['丙','bǐng','C']]);
  for(const seed of seeds){const t=task(l,'type',seed);assert.equal(t.expected,'丙');assert.ok(gradePractice(t,t.expected).correct);}
});
test('Pinyin choices deduplicate case, canonical accents and spacing without changing displayed strings',()=>{
  const l=lesson([['甲','nǐ hǎo','A'],['乙','NI\u030cHA\u030cO','B'],['丙','bǐng','C']]);
  for(const seed of seeds){const t=task(l,'pinyin',seed);assert.ok(t);assert.equal(t.options.length,2);assert.equal(new Set(t.options.map(reading)).size,t.options.length);assert.equal(t.options[t.answer],l.words.find(w=>w.hanzi===t.prompt).pinyin);}
});
test('listening excludes equivalent Pinyin variants and matching uses distinct displayed meanings',()=>{
  const l=lesson([['甲','tā','Bạn'],['乙','TA\u0304','  BA\u0323N  '],['丙','bǐng','C']]);
  for(const seed of seeds){const listen=task(l,'listen',seed),match=task(l,'match',seed);assert.ok(listen);assert.equal(listen.audioWordId,'word-2');assert.equal(new Set(match.options.map(key)).size,match.options.length);assert.equal(new Set(listen.options.map(key)).size,listen.options.length);}
});
test('no eligible prompt is safer than an ambiguous exercise',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jià','B']]);
  for(const seed of seeds){assert.equal(task(l,'match',seed),undefined);assert.equal(task(l,'pinyin',seed),undefined);}
});
test('ordinary unique prompts keep all four activities, deterministic grading and source data',()=>{
  const l=lesson([['甲','jiǎ','A'],['乙','yǐ','B'],['丙','bǐng','C']]),before=structuredClone(l);
  for(const seed of seeds){const tasks=practiceTasks(l,seed);assert.deepEqual(tasks,practiceTasks(l,seed));assert.deepEqual(tasks.map(t=>t.kind),['match','pinyin','type','listen']);for(const t of tasks){const answer=t.kind==='match'?t.pairs.map(p=>t.options.indexOf(p.meaning)):t.kind==='type'?t.expected:t.answer;assert.ok(gradePractice(t,answer).correct);}}
  assert.deepEqual(l,before);
});
