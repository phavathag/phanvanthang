import { test } from 'node:test';
import { equal } from 'node:assert/strict';
import { auditGrammarReference } from '../scripts/audit-hsk-grammar.mjs';

function cases(check) {
  const e={hanzi:'甲',pinyin_standard:'jiǎ',pinyin_spoken_sandhi:'jiǎ',meaning_vi:'private-gloss'};
  const p={id:'HSK1-G01',title_vi:'private-title',title_zh:'甲',level_tag:'HSK1_Core',formula:'private-formula',
    explanation_vi:'private-explanation',pronunciation_notes:'private-note',vietnamese_pitfall:'private-pitfall',examples:[e]};
  const mk=()=>JSON.parse(JSON.stringify({metadata:{volume_1_core_grammar_points:1},volume_1_hsk1:{
    modules:[{module_id:'M1',title:'private-title',description:'private-desc',grammar_points:[p]}],
    pronunciation_and_sandhi_rules:[{id:'PRON-01',title:'private-title',rule:'private-rule',examples:[e]}],
    common_vietnamese_mistakes:[{id:'PIT-01',mistake_type:'private-type',wrong:'乙',correct:'甲',explanation:'private-explanation'}],
    practice_exercises:{
      part_a_word_ordering:[{id:'EX-A01',tokens:['甲乙','丙'],correct_answer:'丙甲乙。',pinyin:'private-pinyin',grammar_ref:['HSK1-G01'],explanation:'private-explanation'}],
      part_b_multiple_choice:[{id:'EX-B01',question:'private-question',options:['甲','乙'],correct_option:'甲',grammar_ref:['HSK1-G01'],explanation:'private-explanation'}],
      part_c_error_correction:[{id:'EX-C01',wrong_sentence:'乙',correct_sentence:'甲',grammar_ref:['HSK1-G01'],explanation:'private-explanation'}],
      part_d_translation_vi_to_zh:[{id:'EX-D01',prompt_vi:'private-prompt',correct_answer:'甲',pinyin_spoken_sandhi:'private-pinyin',grammar_ref:['HSK1-G01']}]}}}));
  const has=(r,c)=>r.findings.some(f=>f.code===c);
  const a=mk();let r=check(a);if(r.summary.blocking!==0||r.counts.referencedPoints!==1||r.counts.examples!==2||r.summary.review!==4)throw Error('valid fixture');
  const report=JSON.stringify(r);if(report.includes('private-')||report.includes('甲')||report.includes('乙'))throw Error('privacy');
  const a2=mk();a2.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].correct_answer='甲丙乙。';
  if(!has(check(a2),'ordering-token-mismatch'))throw Error('split token');
  const a3=mk();a3.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].tokens=['甲','甲','乙'];a3.volume_1_hsk1.practice_exercises.part_a_word_ordering[0].correct_answer='甲乙甲。';
  if(has(check(a3),'ordering-token-mismatch'))throw Error('repeated token');
  const a4=mk();a4.volume_1_hsk1.practice_exercises.part_b_multiple_choice[0].grammar_ref=['HSK1-G99'];
  if(!has(check(a4),'invalid-grammar-reference'))throw Error('dangling');
  const a5=mk();a5.volume_1_hsk1.practice_exercises.part_b_multiple_choice[0].options=['甲',' 甲 '];
  if(!has(check(a5),'invalid-mcq-options'))throw Error('duplicate option');
  const a6=mk();a6.volume_1_hsk1.practice_exercises.part_b_multiple_choice[0].correct_option='丙';
  if(!has(check(a6),'invalid-mcq-key'))throw Error('key not offered');
  const a7=mk();a7.volume_1_hsk1.modules[0].grammar_points.push(p);
  if(!has(check(a7),'duplicate-id')||!has(check(a7),'declared-point-count-mismatch'))throw Error('duplicate count');
  const a8=mk();a8.volume_1_hsk1.modules[0].grammar_points[0].examples[0].pinyin_spoken_sandhi='';
  if(!has(check(a8),'invalid-text-shape'))throw Error('example shape');
  const a9=mk();a9.volume_1_hsk1.modules[0].grammar_points.push({...p,id:'HSK1-G02'});a9.metadata.volume_1_core_grammar_points=2;
  if(!has(check(a9),'practice-coverage-incomplete'))throw Error('coverage');
  const a10=mk();const q=a10.volume_1_hsk1.practice_exercises.part_b_multiple_choice[0];
  for(let i=2;i<=5;i++)a10.volume_1_hsk1.practice_exercises.part_b_multiple_choice.push({...q,id:'EX-B0'+i});
  if(!has(check(a10),'mcq-unused-key-position'))throw Error('distribution');
  if(!has(check(null),'invalid-root'))throw Error('invalid root');
  return 11;
}

test('grammar intake synthetic validation, privacy and coverage', () => equal(cases(auditGrammarReference), 11));

function hsk2Cases(check) {
  const e={hanzi:'甲',pinyin_standard:'jiǎ',pinyin_spoken_sandhi:'jiǎ',meaning_vi:'private-gloss'};
  const p={title_vi:'private-title',title_zh:'甲',level_tag:'HSK2_Core',formula:'private-formula',
    explanation_vi:'private-explanation',pronunciation_notes:'private-note',vietnamese_pitfall:'private-pitfall',examples:[e]};
  const mk=()=>JSON.parse(JSON.stringify({metadata:{volume_2_new_grammar_points:75},volume_2_hsk2:{
    modules:[{module_id:'M1',title:'private-title',description:'private-desc',grammar_points:Array.from({length:75},(_,i)=>({...p,id:'HSK2-G'+String(i+1).padStart(2,'0')}))}],
    pronunciation_and_polyphone_rules:[{id:'PRON2-01',title:'private-title',rule:'private-rule',examples:[e]}],
    common_vietnamese_mistakes:[{id:'PIT2-01',mistake_type:'private-type',wrong:'乙',correct:'甲',explanation:'private-explanation'}],
    practice_exercises:{
      part_a_word_ordering:[{id:'EX2-A01',tokens:['甲乙','丙'],correct_answer:'丙甲乙。',pinyin:'private-pinyin',grammar_ref:['HSK2-G01'],explanation:'private-explanation'}],
      part_b_multiple_choice:[{id:'EX2-B01',question:'private-question',options:['甲','乙'],correct_option:'甲',grammar_ref:['HSK2-G02'],explanation:'private-explanation'}],
      part_c_hsk2_writing_pinyin_to_hanzi:[{id:'EX2-W01',prompt:'甲 (de) ____ 乙。',hint_pinyin:'de',correct_hanzi:'得',grammar_ref:['HSK2-G03'],explanation:'private-explanation'}],
      part_d_error_correction:[{id:'EX2-C01',wrong_sentence:'乙',correct_sentence:'甲',grammar_ref:['HSK2-G04'],explanation:'private-explanation'}],
      part_e_translation_vi_to_zh:[{id:'EX2-D01',prompt_vi:'private-prompt',correct_answer:'甲',pinyin_spoken_sandhi:'private-pinyin',grammar_ref:['HSK2-G05']}]}}}));
  const has=(r,c)=>r.findings.some(f=>f.code===c);
  const audit=x=>check(x,'2');
  const v=x=>x.volume_2_hsk2;
  const w=x=>v(x).practice_exercises.part_c_hsk2_writing_pinyin_to_hanzi[0];
  let n=0;const assert=ok=>{if(!ok)throw Error('HSK2 synthetic assertion failed: '+n);n++;};
  const a=mk(),r=audit(a);
  assert(r.summary.blocking===0&&r.counts.points===75&&r.counts.writing===1&&r.counts.referencedPoints===5&&r.summary.review===6);
  assert(r.reference_level==='2'&&r.import_status==='NOT IMPORTED / NOT APPROVED'&&!JSON.stringify(r).includes('private-')&&!JSON.stringify(r).includes('甲'));
  assert(has(check(a),'invalid-root'));
  assert(has(check(a,'3'),'unsupported-level'));
  const mixed=mk();mixed.volume_1_hsk1={};assert(has(audit(mixed),'invalid-root'));
  const badId=mk();v(badId).modules[0].grammar_points[74].id='HSK2-G99';assert(has(audit(badId),'hsk2-reference-id-sequence-mismatch'));
  const badRef=mk();w(badRef).grammar_ref=['HSK1-G01'];assert(has(audit(badRef),'invalid-grammar-reference'));
  const missing=mk();delete v(missing).practice_exercises.part_c_hsk2_writing_pinyin_to_hanzi;assert(has(audit(missing),'invalid-list-shape'));
  const unknown=mk();v(unknown).practice_exercises.extra=[];assert(has(audit(unknown),'unsupported-exercise-group'));
  for(const [key,value] of [['hint_pinyin','dé'],['prompt','甲 (de) ____ 乙 ____。'],['correct_hanzi','得地'],['prompt','甲 ____ (de) 乙。'],['prompt','甲 (de) _ 乙。'],['prompt','甲 (de) ____ (de) 乙。'],['correct_hanzi','de']]){
    const x=mk();w(x)[key]=value;assert(has(audit(x),'invalid-writing-hint-or-answer-shape'));
  }
  const wrongGroup=mk();w(wrongGroup).id='EX2-A01';assert(has(audit(wrongGroup),'invalid-id'));
  const contextual=mk();w(contextual).correct_hanzi='地';assert(audit(contextual).summary.blocking===0&&has(audit(contextual),'writing-hanzi-context-review'));
  return n;
}

test('HSK2 profile, writing context, level isolation and fail closed', () => equal(hsk2Cases(auditGrammarReference), 18));
