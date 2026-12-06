import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pwaBuildId} from '../architecture-preview/pwa/build-id.mjs';
import {PREVIEW_BUILD_ID} from '../architecture-preview/src/content-feedback.ts';

const declaration=id=>`export const PREVIEW_BUILD_ID='${id}';`;

test('normal and update variants derive from the same declaration, including future versions',()=>{
  for(const id of ['dev.20.53','dev.20.54','dev.21.0','dev.100.123']){
    assert.equal(pwaBuildId(declaration(id)),id);
    assert.equal(pwaBuildId(declaration(id),'1'),id+'-update-qa');
  }
  assert.equal(pwaBuildId('// comment\r\n  export const PREVIEW_BUILD_ID = "dev.20.54"; \r\n'),'dev.20.54');
});

test('unknown variants and invalid or ambiguous declarations fail closed',()=>{
  const valid=declaration('dev.20.54');
  for(const variant of ['', '0', 'true', 1, null])assert.throws(()=>pwaBuildId(valid,variant),/Unknown PWA QA variant/);
  for(const source of ['', '// '+valid, valid+'\n'+valid, valid+'\nexport const PREVIEW_BUILD_ID = getId();',
    declaration('dev.20.54-update-qa'),declaration('dev.20'),declaration('normal'),
    valid.replace("';",'";'),valid.replace(';',''),valid+' // stale']){
    for(const variant of [undefined,'1'])assert.throws(()=>pwaBuildId(source,variant),/PREVIEW_BUILD_ID/);
  }
});

test('checked-out PWA build ID matches the application constant for both variants',()=>{
  const source=readFileSync(new URL('../architecture-preview/src/content-feedback.ts',import.meta.url),'utf8');
  assert.equal(pwaBuildId(source),PREVIEW_BUILD_ID);
  assert.equal(pwaBuildId(source,'1'),PREVIEW_BUILD_ID+'-update-qa');
});
