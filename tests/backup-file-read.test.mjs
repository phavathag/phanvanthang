import test from 'node:test';
import assert from 'node:assert/strict';
import {readBackupFileBytes} from '../architecture-preview/src/backup-file-read.ts';
import {requestStudyBackup} from '../architecture-preview/src/study-backup.ts';

const limit=5*1024*1024;
function tracked(file){
  let reads=0;
  return {file:{size:file.size,arrayBuffer(){reads++;return file.arrayBuffer()}},reads:()=>reads};
}
test('native File reads retain exact bytes at and below the 5 MiB boundary',async()=>{
  const prefix=new TextEncoder().encode('{"sample":"\u4f60\u597d\ud83c\udf38"}');
  for(const size of [0,prefix.length,limit-1,limit]){
    const bytes=new Uint8Array(size).fill(32);if(size>=prefix.length)bytes.set(prefix);
    const h=tracked(new File([bytes],'synthetic.json',{type:'application/json'}));
    const result=await readBackupFileBytes(h.file,limit);
    assert.equal(result.kind,'read');assert.deepEqual(result.bytes,bytes);assert.equal(h.reads(),1);
  }
});
test('known oversize native files never call arrayBuffer',async()=>{
  const h=tracked(new File([new Uint8Array(limit+1)],'synthetic.json'));
  assert.deepEqual(await readBackupFileBytes(h.file,limit),{kind:'oversize'});
  assert.equal(h.reads(),0);
});
test('returned bytes cannot bypass the cap or mismatch the advertised size',async()=>{
  let reads=0;
  for(const [size,actual] of [[1,limit+1],[limit,limit+1]]){
    const file={size,async arrayBuffer(){reads++;return new ArrayBuffer(actual)}};
    assert.deepEqual(await readBackupFileBytes(file,limit),{kind:'oversize'});
  }
  for(const [size,actual] of [[1,0],[0,1],[4,3],[4,5]]){
    const file={size,async arrayBuffer(){reads++;return new ArrayBuffer(actual)}};
    await assert.rejects(readBackupFileBytes(file,limit),/size mismatch/);
  }
  assert.equal(reads,6);
});
test('invalid limits, invalid metadata and native read failure fail closed',async()=>{
  let reads=0;
  const file={size:1,async arrayBuffer(){reads++;throw Error('synthetic read failure')}};
  for(const max of [0,-1,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1,'5',undefined]){
    await assert.rejects(readBackupFileBytes(file,max),/Invalid backup file size/);
  }
  for(const size of [-1,0.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1,'1',undefined]){
    await assert.rejects(readBackupFileBytes({...file,size},limit),/Invalid backup file size/);
  }
  assert.equal(reads,0);
  await assert.rejects(readBackupFileBytes(file,limit),/synthetic read failure/);assert.equal(reads,1);
});
test('exported native Blob can be read as a File after compaction; oversize export remains complete',async()=>{
  for(const [count,outcome] of [[40000,'requested'],[70000,'requested-oversize']]){
    // Structure-shaped synthetic data, not a scheduler or V3-schema test.
    const state={schema:3,reviewLog:Array.from({length:count},()=>({rating:3,time:1765000000000,wordId:'synthetic-word',previousDue:1765000000000}))};
    let blob,calls=0,releases=0,release;
    const anchor={click(){calls++},remove(){}};
    const platform={doc:{createElement(){return anchor},body:{appendChild(){}}},urls:{createObjectURL(value){blob=value;return 'blob:synthetic'},revokeObjectURL(){releases++}},schedule(fn){release=fn}};
    assert.equal(requestStudyBackup(state,limit,platform),outcome);
    const h=tracked(new File([blob],anchor.download,{type:blob.type}));
    const result=await readBackupFileBytes(h.file,limit);
    assert.equal(calls,1);assert.equal(anchor.download,'pvt-study-v3.json');
    if(outcome==='requested'){
      assert.equal(result.kind,'read');assert.equal(h.reads(),1);
      assert.deepEqual(JSON.parse(new TextDecoder().decode(result.bytes)),{app:'phanvanthang',state});
    }else{
      assert.deepEqual(result,{kind:'oversize'});assert.equal(h.reads(),0);
      assert.deepEqual(JSON.parse(await blob.text()),{app:'phanvanthang',state});
    }
    release();assert.equal(releases,1);
    console.log(`Export/read byte boundary: ${count} synthetic rows, ${blob.size} bytes, ${result.kind}, ${h.reads()} file reads.`);
  }
});
