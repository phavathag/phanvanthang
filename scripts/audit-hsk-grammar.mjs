import { readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function auditGrammarReference(data, level='1') {
  const counts = { modules: 0, points: 0, pronunciationRules: 0, examples: 0, pitfalls: 0,
    ordering: 0, mcq: 0, correction: 0, translation: 0, referencedPoints: 0 };
  const findings = [], grammarIds = new Set(), allIds = new Set(), refs = new Set();
  const flag = (code, severity, location = {}) => findings.push({ code, severity, ...location });
  const obj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const str = x => typeof x === 'string' && x.trim().length > 0 && x.length <= 10000;
  const norm = x => x.normalize('NFC').trim();
  const shape = (x, keys, location) => {
    if (!obj(x) || keys.some(k => !str(x[k]))) {
      flag('invalid-text-shape', 'blocking', location);
      return false;
    }
    return true;
  };
  const arr = (x, location) => {
    if (!Array.isArray(x) || !x.length || x.length > 500) {
      flag('invalid-list-shape', 'blocking', location); return [];
    }
    return x;
  };
  const id = (x, pattern, location) => {
    if (!obj(x) || typeof x.id !== 'string' || !pattern.test(x.id)) {
      flag('invalid-id', 'blocking', location); return false;
    }
    if (allIds.has(x.id)) {
      flag('duplicate-id', 'blocking', location); return false;
    }
    allIds.add(x.id); return true;
  };
  const example = (x, location) => {
    counts.examples++;
    shape(x, ['hanzi','pinyin_standard','pinyin_spoken_sandhi','meaning_vi'], location);
  };
  const second=level==='2';
  if(second) counts.writing=0;
  const finish = () => ({
    schema: second?'pvt-hsk-grammar-intake-v2':'pvt-hsk-grammar-intake-v1',
    ...(second?{reference_level:'2'}:{}),
    scope: 'reference-structure-not-linguistic-approval',
    import_status: 'NOT IMPORTED / NOT APPROVED', counts,
    summary: { blocking: findings.filter(x => x.severity === 'blocking').length,
      review: findings.filter(x => x.severity === 'review').length }, findings
  });
  if (!['1','2'].includes(level)) {flag('unsupported-level','blocking');return finish();}
  const volumeKey=second?'volume_2_hsk2':'volume_1_hsk1';
  const otherVolumeKey=second?'volume_1_hsk1':'volume_2_hsk2';
  if (!obj(data) || !obj(data.metadata) || !obj(data[volumeKey]) ||
      Object.prototype.hasOwnProperty.call(data,otherVolumeKey)) {
    flag('invalid-root', 'blocking'); return finish();
  }
  const v = data[volumeKey];
  const moduleIds = new Set();
  for (const [mi, m] of arr(v.modules, { group:'modules' }).entries()) {
    const loc = { module:mi+1 };
    counts.modules++;
    if (!obj(m)) { flag('invalid-module', 'blocking', loc); continue; }
    if (typeof m.module_id !== 'string' || !/^M[1-9][0-9]?$/.test(m.module_id) || moduleIds.has(m.module_id))
      flag('invalid-or-duplicate-module-id','blocking',loc);
    else moduleIds.add(m.module_id);
    shape(m,['title','description'],loc);
    for (const [gi, g] of arr(m.grammar_points,loc).entries()) {
      const where = {...loc, point:gi+1};
      counts.points++;
      if (id(g,second?/^HSK2-G[0-9]{2}$/:/^HSK1-G[0-9]{2}$/,where)) grammarIds.add(g.id);
      if (!obj(g)) continue;
      shape(g,['title_vi','title_zh','level_tag','formula','explanation_vi','pronunciation_notes','vietnamese_pitfall'],where);
      if (!(second?['HSK2_Core','HSK3_Extension']:['HSK1_Core','HSK2_Extension']).includes(g.level_tag))
        flag('unrecognized-level-tag','review',where);
      for (const [ei,e] of arr(g.examples,where).entries()) example(e,{...where,example:ei+1});
    }
  }
  const declared=data.metadata[second?'volume_2_new_grammar_points':'volume_1_core_grammar_points'];
  if (!Number.isInteger(declared) || declared !== counts.points)
    flag('declared-point-count-mismatch','blocking');
  // Source-declared HSK2 sequence is not an official grammar count.
  if(second && (grammarIds.size!==75 || Array.from({length:75},(_,i)=>'HSK2-G'+String(i+1).padStart(2,'0')).some(x=>!grammarIds.has(x))))
    flag('hsk2-reference-id-sequence-mismatch','blocking');
  const pronKey=second?'pronunciation_and_polyphone_rules':'pronunciation_and_sandhi_rules';
  for (const [i,p] of arr(v[pronKey],{group:'pronunciation'}).entries()) {
    const loc={group:'pronunciation',item:i+1}; counts.pronunciationRules++;
    id(p,second?/^PRON2-[0-9]{2}$/:/^PRON-[0-9]{2}$/,loc);
    if (!obj(p)) continue;
    shape(p,['title','rule'],loc);
    for (const [j,e] of arr(p.examples,loc).entries()) example(e,{...loc,example:j+1});
  }
  for (const [i,p] of arr(v.common_vietnamese_mistakes,{group:'pitfalls'}).entries()) {
    const loc={group:'pitfalls',item:i+1}; counts.pitfalls++;
    id(p,second?/^PIT2-[0-9]{2}$/:/^PIT-[0-9]{2}$/,loc);
    shape(p,['mistake_type','wrong','correct','explanation'],loc);
  }
  const parts = second?[
    ['part_a_word_ordering','ordering','A'],['part_b_multiple_choice','mcq','B'],
    ['part_c_hsk2_writing_pinyin_to_hanzi','writing','W'],['part_d_error_correction','correction','C'],
    ['part_e_translation_vi_to_zh','translation','D']
  ]:[
    ['part_a_word_ordering','ordering','A'],['part_b_multiple_choice','mcq','B'],
    ['part_c_error_correction','correction','C'],['part_d_translation_vi_to_zh','translation','D']
  ];
  if (!obj(v.practice_exercises)) { flag('invalid-practice-root','blocking'); return finish(); }
  if(second && Object.keys(v.practice_exercises).some(k=>!parts.some(p=>p[0]===k)))
    flag('unsupported-exercise-group','blocking');
  const used = [0,0,0,0,0,0], offered = [0,0,0,0,0,0];
  let validKeys=0;
  const clean = s => s.normalize('NFC').replace(/[\s\p{P}]/gu,'');
  // Exact token segmentation, not just a character multiset. Cap the search by
  // requiring <= 12 nonempty Hanzi tokens (at most 4096 subset states).
  function usesAllTokens(tokens, answer) {
    const target=clean(answer), full=(1<<tokens.length)-1, failed=new Set();
    if (tokens.reduce((n,s)=>n+s.length,0)!==target.length) return false;
    function visit(mask,pos) {
      if (mask===full) return pos===target.length;
      if (failed.has(mask)) return false;
      for (let i=0;i<tokens.length;i++) {
        if (!(mask&(1<<i)) && target.startsWith(tokens[i],pos) &&
            visit(mask|(1<<i),pos+tokens[i].length)) return true;
      }
      failed.add(mask); return false;
    }
    return visit(0,0);
  }
  for (const [key,group,letter] of parts) {
    for (const [i,x] of arr(v.practice_exercises[key],{group}).entries()) {
      const loc={group,item:i+1}; counts[group]++;
      id(x,new RegExp('^EX'+(second?'2':'')+'-'+letter+'[0-9]{2}$'),loc);
      if (!obj(x)) continue;
      const links=arr(x.grammar_ref,loc);
      const seen=new Set();
      for (const ref of links) {
        if (typeof ref!=='string' || !grammarIds.has(ref) || seen.has(ref))
          flag('invalid-grammar-reference','blocking',loc);
        else {seen.add(ref);refs.add(ref);}
      }
      if (group==='ordering') {
        if (!shape(x,['correct_answer','pinyin','explanation'],loc)) continue;
        if (!Array.isArray(x.tokens) || !x.tokens.length || x.tokens.length>12 ||
          x.tokens.some(t=>!str(t)||!/^[\p{Script=Han}]{1,20}$/u.test(t))) {
          flag('ordering-token-shape-unchecked','blocking',loc); continue;
        }
        if (!usesAllTokens(x.tokens,x.correct_answer)) flag('ordering-token-mismatch','blocking',loc);
        flag('ordering-alternative-review','review',loc);
      } else if (group==='mcq') {
        if (!shape(x,['question','correct_option','explanation'],loc)) continue;
        if (!Array.isArray(x.options)||x.options.length<2||x.options.length>6||x.options.some(t=>!str(t))||
            new Set(x.options.map(norm)).size!==x.options.length) {
          flag('invalid-mcq-options','blocking',loc);continue;
        }
        const idx=x.options.map(norm).indexOf(norm(x.correct_option));
        if (idx<0) flag('invalid-mcq-key','blocking',loc);
        else { validKeys++;used[idx]++;for(let j=0;j<x.options.length;j++)offered[j]++; }
        flag('mcq-meaning-review','review',loc);
      } else if(group==='writing') {
        if(!shape(x,['prompt','hint_pinyin','correct_hanzi','explanation'],loc)) continue;
        const prompt=norm(x.prompt),hint=norm(x.hint_pinyin),answer=norm(x.correct_hanzi);
        // Only the observed HSK2 source format: one hint and one blank,
        // answer a single Han character. Not a pronunciation/meaning checker.
        const blanks=prompt.match(/_+/g)??[];
        const hintGroups=[...prompt.matchAll(/\(([^()]*)\)/g)];
        if(blanks.length!==1||blanks[0].length<2||hintGroups.length!==1||
          norm(hintGroups[0][1])!==hint||
          !prompt.slice(hintGroups[0].index+hintGroups[0][0].length).match(/^\s*_{2,}/u)||
          !/^[\p{Script=Latin}\p{M}’']+$/u.test(hint)||!/^\p{Script=Han}$/u.test(answer))
          flag('invalid-writing-hint-or-answer-shape','blocking',loc);
        flag('writing-hanzi-context-review','review',loc);
      } else {
        shape(x,group==='correction'?['wrong_sentence','correct_sentence','explanation']:
          ['prompt_vi','correct_answer','pinyin_spoken_sandhi'],loc);
        flag('open-answer-review','review',loc);
      }
    }
  }
  counts.referencedPoints=refs.size;
  if (grammarIds.size>refs.size) flag('practice-coverage-incomplete','review',
    {referenced:refs.size,total:grammarIds.size});
  if (validKeys>=5 && offered.some((n,i)=>n===validKeys && used[i]===0))
    flag('mcq-unused-key-position','review',{validKeys,used:used.slice(0,offered.findLastIndex(n=>n>0)+1)});
  return finish();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const args=process.argv.slice(2);
    const level=args.length===1?'1':args.length===3&&args[0]==='--level'&&args[1]==='2'?'2':null;
    if (level===null || statSync(args.at(-1)).size > 5_000_000) throw Error('invalid input');
    const bytes = readFileSync(args.at(-1));
    if (bytes.length > 5_000_000) throw Error('input too large');
    const report = auditGrammarReference(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),level);
    report.source_sha256 = createHash('sha256').update(bytes).digest('hex');
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.summary.blocking ? 2 : report.summary.review ? 1 : 0;
  } catch {
    console.error('INVALID INPUT — NOT IMPORTED / NOT APPROVED');
    process.exitCode = 2;
  }
}
