import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,readdirSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {readCatalog,emptyState} from '../src/core/learning.ts';
import {readV3Backup} from '../src/review/state.ts';

const rawCatalog={schema:1,sources:[{title:'Fixture',url:'https://example.invalid/'}],lessons:[{
  id:'foundation-01',title:'Fixture',objective:'Fixture',status:'source-checked',version:'fixture',passCount:1,
  words:[{id:'private-fixture-word',hanzi:'A',pinyin:'a',meaning:'A',note:'Fixture',source:[0]}],
  questions:[{id:'private-fixture-question',word:'private-fixture-word',prompt:'Fixture',options:['A','B'],answer:0,explanation:'Fixture'}]
}]};
const catalog=readCatalog(rawCatalog),id='private-fixture-word';
const state=()=>({...emptyState(),seen:[id],cards:{[id]:{stage:2,due:1000}}});
const env=state=>({app:'phanvanthang',state});
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const cli=fileURLToPath(new URL('../scripts/backup-preflight.mjs',import.meta.url));
function fixture(a,b,run){
  const dir=mkdtempSync(join(tmpdir(),'pvt-compare-'));
  try{
    const primary=join(dir,'private-primary.json'),secondary=join(dir,'private-secondary.json'),cat=join(dir,'catalog.json');
    writeFileSync(primary,JSON.stringify(a));writeFileSync(secondary,typeof b==='string'?b:JSON.stringify(b));writeFileSync(cat,JSON.stringify(rawCatalog));
    const call=(...args)=>spawnSync(process.execPath,['--experimental-strip-types',cli,'--backup',primary,'--catalog',cat,...args],{encoding:'utf8',timeout:10000});
    const before=[primary,secondary,cat].map(p=>readFileSync(p));
    run({call,primary,secondary,cat,dir});
    for(const [i,p] of [primary,secondary,cat].entries())assert.deepEqual(readFileSync(p),before[i]);
    assert.deepEqual(readdirSync(dir).sort(),['catalog.json','private-primary.json','private-secondary.json']);
  }finally{rmSync(dir,{recursive:true,force:true});}
}
function report(result,status){
  assert.equal(result.status,status,result.stderr);assert.ok(!result.stdout.includes(id));assert.ok(!result.stdout.includes('private-primary'));assert.ok(!result.stdout.includes('private-secondary'));
  const r=JSON.parse(result.stdout);assert.equal(r.activationApproved,false);return r;
}
test('different valid copies with equal counts are identified without selecting a winner',()=>{
  const a=state(),b=structuredClone(a);b.cards[id].due=2000;b.minutes=25;
  fixture(env(a),env(b),({call,secondary})=>{
    const r=report(call('--compare-backup',secondary),1);
    assert.equal(r.comparison.relation,'different-converted-state');assert.deepEqual(r.comparison.differingSections,['cards','minutes']);
    assert.equal(r.comparison.selection,'not-performed');assert.equal(r.comparison.backupSha256,hash(readFileSync(secondary)));assert.equal(r.comparison.sourceSchema,2);
  });
});
test('identical converted state can have different raw bytes, schemas and export timestamps',()=>{
  const a={...env(state()),exportedAt:'2026-12-01T00:00:00Z'};
  const converted=readV3Backup(a,catalog),b={exportedAt:'2026-12-05T00:00:00Z',state:converted,app:'phanvanthang'};
  fixture(a,b,({call,secondary})=>{
    const r=report(call('--compare-backup',secondary),0);assert.equal(r.comparison.relation,'same-converted-state');
    assert.deepEqual(r.comparison.differingSections,[]);assert.notEqual(r.backupSha256,r.comparison.backupSha256);assert.equal(r.comparison.sourceSchema,3);assert.equal(r.comparison.selection,'not-performed');
  });
});
test('attempt history and settings differences are not hidden by identical counts',()=>{
  const a=state(),b=structuredClone(a);a.attempts=[{lessonId:'foundation-01',time:10,score:1,total:1,mistakes:[]}];
  b.attempts=[{...a.attempts[0],time:20}];b.pinyin=false;
  fixture(env(a),env(b),({call,secondary})=>{const r=report(call('--compare-backup',secondary),1);assert.deepEqual(r.comparison.differingSections,['attempts','pinyin']);});
});
test('invalid secondary input never produces a comparison or echoes its contents',()=>{
  const a=env(state());for(const b of ['{"private-secret":1,"private-secret":2}',env({...state(),futureField:true})]){
    fixture(a,b,({call,secondary})=>{const r=call('--compare-backup',secondary);assert.equal(r.status,2);assert.equal(r.stdout,'');assert.ok(!r.stderr.includes('private-secret'));assert.ok(!r.stderr.includes(secondary));});
  }
});
test('unreadable or symlink secondary fails closed, preserving all files',()=>{
  fixture(env(state()),env(state()),({call,secondary,dir})=>{
    const missing=call('--compare-backup',join(dir,'missing.json'));assert.equal(missing.status,2);assert.equal(missing.stdout,'');
    const link=join(dir,'link.json');symlinkSync(secondary,link);try{const r=call('--compare-backup',link);assert.equal(r.status,2);assert.equal(r.stdout,'');}finally{rmSync(link);}
  });
});
test('single-input reports remain unchanged and do not imply comparison or approval',()=>{
  fixture(env(state()),env(state()),({call})=>{const r=report(call(),0);assert.equal(r.format,'pvt-backup-preflight-v1');assert.equal(r.roundTrip,'preserved');assert.ok(!Object.hasOwn(r,'comparison'));});
});
