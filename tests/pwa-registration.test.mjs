import test from 'node:test';
import assert from 'node:assert/strict';
import {ownsPreviewRegistration,acceptsPreviewController,canCheckPreviewUpdate} from '../architecture-preview/src/pwa-registration.ts';

const scope='http://127.0.0.1:1234/dist-pwa/';
const worker=scope+'pvt-architecture-sw.js';
const owned={scriptURL:worker};
const foreign={scriptURL:scope+'foreign.js'};
const reg=patch=>({scope,active:owned,waiting:null,installing:null,...patch});
const owns=value=>ownsPreviewRegistration(value,scope,worker);
const can=(value,controller=owned)=>canCheckPreviewUpdate(value,controller,scope,worker);

test('owned active, installing, waiting and same-script combinations are allowed',()=>{
  for(const value of [reg(),reg({active:null,installing:owned}),reg({active:null,waiting:owned}),reg({waiting:owned}),reg({installing:owned})])assert.equal(owns(value),true);
});
test('missing registration, empty worker set and different scope fail closed',()=>{
  for(const value of [undefined,null,reg({active:null}),reg({scope:'http://127.0.0.1:1234/'}),reg({scope:scope+'nested/'})])assert.equal(owns(value),false);
});
test('every occupied worker slot must match, not just one',()=>{
  for(const value of [reg({active:foreign,waiting:owned}),reg({waiting:foreign}),reg({installing:foreign}),reg({active:foreign,installing:owned}),reg({active:null,waiting:foreign,installing:owned})])assert.equal(owns(value),false);
});
test('script URL comparison is exact, including query and origin',()=>{
  for(const scriptURL of [worker+'?other=1',worker.replace('127.0.0.1','localhost'),worker.replace('1234','1235')])assert.equal(owns(reg({active:{scriptURL}})),false);
});
test('no controller is acceptable during setup; a foreign controller is never accepted',()=>{
  assert.equal(acceptsPreviewController(null,worker),true);
  assert.equal(acceptsPreviewController(owned,worker),true);
  assert.equal(acceptsPreviewController(foreign,worker),false);
});
test('manual update requires owned active controller and no waiting worker',()=>{
  assert.equal(can(reg()),true);
  assert.equal(can(reg({installing:owned})),true);
  for(const value of [null,reg({waiting:owned}),reg({installing:foreign}),reg({active:null,installing:owned})])assert.equal(can(value),false);
  assert.equal(can(reg(),null),false);
  assert.equal(can(reg(),foreign),false);
});
