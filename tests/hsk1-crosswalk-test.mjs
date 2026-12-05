import { test } from 'node:test';
import { equal, deepEqual } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as checker from '../scripts/check-hsk1-crosswalk.mjs';
const snapshot=JSON.parse(readFileSync(new URL('../docs/HSK1_VOCAB_CROSSWALK.json',import.meta.url),'utf8'));

function syntheticPage() {
  const lines=['        序号 等级 词语 拼音','            ma    考    词性','        1    1    甲    名'];
  for(let i=2;i<=40;i++){
    if(i===14){lines.push('        14','        15','        16','                1','                1','                1','                       甲','                       乙','                       丙','                                ma','                                ma','                                ma','                                             名','                                             动');i=16;continue;}
    if(i===20){lines.push('        20    1    国','                                  国','                                  ma    名');continue;}
    if(i===40){lines.push('        40    1','                           际甲    ma    名','                       国','                  考    77');continue;}
    lines.push('        '+i+'    1    甲    ma    名');
  }
  return lines.join('\n');
}

function exerciseChecks(sample, reference, funcs) {
  const {expandMapping,summary,assertSameCrosswalk,referenceProjection,parsePage,parseSyllabusText}=funcs;
  const clone=x=>JSON.parse(JSON.stringify(x));
  let count=0;
  function check(ok){if(!ok)throw Error('Synthetic assertion failed');count++;}
  function rejects(fn){let bad=false;try{fn()}catch{bad=true}check(bad);}
  const map=expandMapping(sample);
  check(map.length===300&&new Set(map).size===300&&map[128]===130&&map[202]===201&&map[270]===272);
  check(summary(sample,false).sourceCheck==='NOT_RUN'&&summary(sample,false).approval==='NOT IMPORTED / NOT APPROVED');
  let v=clone(sample);v.exceptions.splice(0,1);rejects(()=>expandMapping(v));
  v=clone(sample);v.exceptions[0]=[1,1];rejects(()=>expandMapping(v));
  v=clone(sample);v.status='approved';rejects(()=>expandMapping(v));
  v=clone(sample);v.review.posDifference.push(v.review.posUnresolved[0]);v.review.posDifference.sort((a,b)=>a-b);rejects(()=>expandMapping(v));
  v=clone(sample);v.source.referenceProjectionSha256='f'.repeat(64);rejects(()=>assertSameCrosswalk(sample,v));
  check(referenceProjection(reference).length===300);
  v=clone(reference);v.words.find(x=>x.level==='1').id=300;rejects(()=>referenceProjection(v));
  const rows=parsePage(80,syntheticPage());
  check(rows.length===40&&rows[0].pinyin==='ma'&&rows[13].pos===null&&rows[14].pos===null&&rows[15].pos===null&&rows[19].hanzi==='国'&&rows[39].pinyin==='ma');
  rejects(()=>parsePage(80,syntheticPage().replace('        15\n','')));
  rejects(()=>parsePage(80,syntheticPage().replace('            ma    考    词性','')));
  rejects(()=>parseSyllabusText('<PARSED TEXT FOR PAGE: 80 / 406>\n'+syntheticPage()));
  return count;
}

const reference={words:Array.from({length:300},(_,i)=>({id:i+1,hanzi:String.fromCodePoint(0x4e00+i),pinyin:'ma',pos:[],level:'1',meaning_vi:'synthetic'}))};
test('crosswalk integrity, collision, review flags and strict extraction',()=>equal(exerciseChecks(snapshot,reference,checker),13));
test('CLI integrity does not claim source verification or approval',()=>{
  const script=fileURLToPath(new URL('../scripts/check-hsk1-crosswalk.mjs',import.meta.url));
  const run=spawnSync(process.execPath,[script],{encoding:'utf8'});
  equal(run.status,0);
  deepEqual(JSON.parse(run.stdout),checker.summary(snapshot,false));
  const bad=spawnSync(process.execPath,[script,'--reference','private-test-path'],{encoding:'utf8'});
  equal(bad.status,2);
  equal((bad.stdout+bad.stderr).includes('private-test-path'),false);
});
