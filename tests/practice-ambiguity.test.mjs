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

test('Hanzi sent to TTS must have an unambiguous reading even when the gloss is identical',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jià','A'],['乙','yǐ','B'],['丙','bǐng','C']]);
  for(const seed of seeds){const t=task(l,'listen',seed);assert.ok(t);assert.ok(['word-2','word-3'].includes(t.audioWordId));assert.ok(gradePractice(t,t.answer).correct);}
});
test('listening is omitted when every available Hanzi audio target has conflicting readings',()=>{
  const l=lesson([['甲','jiǎ','A'],['甲','jià','A'],['乙','yǐ','B'],['乙','yì','B']]);
  for(const seed of seeds)assert.equal(task(l,'listen',seed),undefined);
});
const sentence=(id,tokens)=>({id,tokens,meaning:'Fixture',explanation:'Fixture'});
test('ordering uses the first sentence with distinct visible tokens',()=>{
  const l={...lesson([['甲','jiǎ','A'],['乙','yǐ','B']]),practiceSentences:[sentence('unsafe',['甲',' 甲 ']),sentence('safe',['甲','乙','丙'])]};
  const before=structuredClone(l);
  for(const seed of seeds){const t=task(l,'order',seed);assert.equal(t.id,'fixture-safe');assert.equal(new Set(t.tokens.map(key)).size,t.tokens.length);assert.notDeepEqual(t.tokens,t.expected);assert.ok(gradePractice(t,t.expected.map(x=>t.tokens.indexOf(x))).correct);}
  assert.deepEqual(l,before);
});
test('ordering is omitted rather than scoring visually indistinguishable tokens',()=>{
  const l={...lesson([['甲','jiǎ','A'],['乙','yǐ','B']]),practiceSentences:[sentence('spaces',['甲 乙','甲\t乙']),sentence('unicode',['é','e\u0301'])]};
  for(const seed of seeds)assert.equal(task(l,'order',seed),undefined);
});
test('typed Hanzi compares trimmed NFC on both sides and retains the original answer',()=>{
  const l=lesson([[' 甲 ','jiǎ','A']]);
  const t=task(l,'type',0);assert.equal(t.expected,' 甲 ');assert.equal(gradePractice(t,'甲').correct,true);assert.equal(gradePractice(t,' 甲 ').correct,true);assert.equal(gradePractice(t,'乙').correct,false);
});
test('typing never generates an answer longer than the input limit',()=>{
  const l=lesson([['甲'.repeat(201),'jiǎ','A'],['乙','yǐ','B']]);
  for(const seed of seeds){const t=task(l,'type',seed);assert.equal(t.expected,'乙');assert.equal(gradePractice(t,t.expected).correct,true);}
  assert.equal(task(lesson([['甲'.repeat(201),'jiǎ','A']]),'type',0),undefined);
});
test('typed Hanzi at the exact input boundary remains gradable',()=>{
  const l=lesson([['甲'.repeat(200),'jiǎ','A']]);const t=task(l,'type',0);
  assert.ok(gradePractice(t,t.expected).correct);assert.throws(()=>gradePractice(t,t.expected+'甲'));
});
