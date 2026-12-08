import test from 'node:test';
import assert from 'node:assert/strict';
import {createPwaUpdateGate} from '../architecture-preview/src/pwa-registration.ts';

test('manual update acquires synchronously before focus or async work',async()=>{
  const gate=createPwaUpdateGate();
  const release=gate.acquire();
  assert.equal(typeof release,'function');
  assert.equal(gate.acquire(),null);
  await Promise.resolve();
  assert.equal(gate.acquire(),null);
  release();
  const next=gate.acquire();
  assert.equal(typeof next,'function');
  next();
});

test('a duplicate or stale release cannot unlock a newer update',()=>{
  const gate=createPwaUpdateGate();
  const first=gate.acquire();
  first();first();
  const second=gate.acquire();
  assert.equal(typeof second,'function');
  first();
  assert.equal(gate.acquire(),null);
  second();
  assert.equal(typeof gate.acquire(),'function');
});

test('explicit finally releases after synchronous or asynchronous failure',async()=>{
  const gate=createPwaUpdateGate();
  async function check(work){
    const release=gate.acquire();
    if(!release)return false;
    try{await work();return true;}finally{release();}
  }
  await assert.rejects(check(()=>{throw Error('focus failure')}),/focus failure/);
  await assert.rejects(check(()=>Promise.reject(Error('update failure'))),/update failure/);
  let finish;
  const pending=check(()=>new Promise(resolve=>{finish=resolve}));
  assert.equal(await check(()=>assert.fail('duplicate work')),false);
  finish();
  assert.equal(await pending,true);
  assert.equal(await check(()=>{}),true);
});

test('independent mounted owners do not share locks',()=>{
  const a=createPwaUpdateGate(),b=createPwaUpdateGate();
  const release=a.acquire(),other=b.acquire();
  assert.equal(typeof release,'function');
  assert.equal(typeof other,'function');
  release();
  assert.equal(b.acquire(),null);
  other();
});
