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


// Guard the active continuation paths, not historical candidate versions or CI evidence.
function assertHandoffContinuation(body,expected) {
  const current=body.match(/^- Current milestone — [^\r\n]+/gm)??[];
  const runtime=body.match(/^- Runtime DEV hiện tại[^\r\n]*/gm)??[];
  const next=body.match(/^1\. Kiểm HEAD\/PR #2 và CI[^\r\n]*/gm)??[];
  if(current.length!==1||runtime.length!==1||next.length!==1)throw Error('Expected one current milestone, runtime pointer and next CI step');
  const runtimeMilestone=/^- Current milestone — (dev\.\d+\.\d+):/i.exec(current[0]);
  if(runtimeMilestone&&runtimeMilestone[1].toLowerCase()!==expected)throw Error('Current runtime milestone does not match PREVIEW_BUILD_ID');
  for(const line of [runtime[0],next[0]]){
    if(/\bdev\.\d+\.\d+\b/i.test(line)||!line.includes('mục 1')||!line.includes('PREVIEW_BUILD_ID'))throw Error('Continuation must refer to section 1 and source build ID, not a copied runtime version');
  }
}

test('HANDOFF current runtime and continuation pointers follow the checked-out source',()=>{
  const handoff=readFileSync(new URL('../docs/HANDOFF.md',import.meta.url),'utf8');
  assertHandoffContinuation(handoff,PREVIEW_BUILD_ID);
});

test('HANDOFF permits a content-only checkpoint while retaining source-derived runtime',()=>{
  const fixture=(id="Dev.20.79")=>`- Current milestone — ${id}: runtime milestone\n- Runtime DEV hiện tại: PREVIEW_BUILD_ID, mục 1\n1. Kiểm HEAD/PR #2 và CI theo mục 1, PREVIEW_BUILD_ID\n`;
  const expected='dev.20.79';
  assert.doesNotThrow(()=>assertHandoffContinuation(fixture(),expected));
  assert.doesNotThrow(()=>assertHandoffContinuation(fixture().replace('Dev.20.79: runtime milestone','HSK content-only checkpoint: runtime unchanged'),expected));
});

test('HANDOFF rejects stale copied runtime versions and missing or duplicate continuation pointers',()=>{
  const fixture=(id="Dev.20.79")=>`- Current milestone — ${id}: runtime milestone\n- Runtime DEV hiện tại: PREVIEW_BUILD_ID, mục 1\n1. Kiểm HEAD/PR #2 và CI theo mục 1, PREVIEW_BUILD_ID\n`;
  const good=fixture();
  for(const source of [fixture('Dev.20.66'),good.replace('PREVIEW_BUILD_ID, mục 1','dev.20.66, PREVIEW_BUILD_ID, mục 1'),
    good.replace('CI theo mục 1','CI Dev.20.66 theo mục 1'),
    good.replace('- Runtime DEV hiện tại: PREVIEW_BUILD_ID, mục 1\n',''),good+good,
    good.replace('mục 1, PREVIEW_BUILD_ID','mục 1'),good.replace('PREVIEW_BUILD_ID, mục 1','PREVIEW_BUILD_ID')]){
    assert.throws(()=>assertHandoffContinuation(source,'dev.20.79'));
  }
});
