import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,readFileSync,symlinkSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {parseReviewText,parseReviewJson,readLocalReviewJson} from '../scripts/local-review-input.mjs';
function textCases(){
 const req=b=>{if(!b)throw Error("assertion failed")},reject=(text,message)=>{let err;try{parseReviewText(text)}catch(e){err=e}req(err?.message===message)};
 return [
 ["valid Chinese and Vietnamese",()=>req(parseReviewText('{"汉字":"您好","meaning":"xin chào"}')["汉字"]==="您好")],
 ["same keys in separate objects",()=>req(parseReviewText('{"a":{"x":1},"b":[{"x":2},{"x":3}]}').b[1].x===3)],
 ["strings with escaped syntax",()=>{const o={note:'text {"x":1,"x":2} \\" }, [',b:1};req(parseReviewText(JSON.stringify(o)).note===o.note)}],
 ["duplicate root",()=>reject('{"a":1,"a":2}',"Duplicate JSON key")],
 ["duplicate nested",()=>reject('{"rows":[{"verdict":"pending","verdict":"retain"}]}',"Duplicate JSON key")],
 ["escaped equivalent key",()=>reject('{"note":1,"n\\u006fte":2}',"Duplicate JSON key")],
 ["unicode equivalent escape",()=>reject('{"字":1,"\\u5b57":2}',"Duplicate JSON key")],
 ["surrogate pair equivalent escape",()=>reject('{"😀":1,"\\ud83d\\ude00":2}',"Duplicate JSON key")],
 ["prototype key duplication",()=>reject('{"__proto__":1,"__proto__":2}',"Duplicate JSON key")],
 ["nonduplicate prototype key remains own property",()=>{const x=parseReviewText('{"__proto__":{"a":1}}');req(Object.hasOwn(x,"__proto__")&&Object.getPrototypeOf(x)===Object.prototype&&x.a===undefined)}],
 ["empty input",()=>reject("","Invalid JSON syntax")],
 ["malformed JSON hides content",()=>reject("PRIVATE_TEST_MARKER","Invalid JSON syntax")],
 ["trailing content",()=>reject('{"x":1}{"x":2}',"Invalid JSON syntax")],
 ["non-string input",()=>reject(null,"Invalid JSON text")],
 ["array root and scalars",()=>{req(parseReviewText('[{"a":1},{"a":2},true,null]')[2]===true);req(parseReviewText("null")===null)}],
 ["nested duplicate after array",()=>reject('{"a":[{"b":1}],"a":2}',"Duplicate JSON key")]
 ];
}
for(const [name,run] of textCases())test(name,run);

test('strict UTF-8 and byte size',()=>{assert.equal(parseReviewJson(Buffer.from('"你好"')),'你好');assert.throws(()=>parseReviewJson(Uint8Array.from([0x7b,0xff,0x7d])),/Invalid UTF-8/);assert.deepEqual(parseReviewJson(Buffer.from('{}'),2),{});assert.throws(()=>parseReviewJson(Buffer.from('{}'),1));assert.throws(()=>parseReviewJson(new Uint8Array()));assert.throws(()=>parseReviewJson('{}'));assert.throws(()=>parseReviewJson(Buffer.from('{}'),8000001));});
test('private source larger than response cap but below source cap',()=>{const bytes=Buffer.from(JSON.stringify({items:'x'.repeat(1000000)}));assert.throws(()=>parseReviewJson(bytes));assert.equal(parseReviewJson(bytes,8000000).items.length,1000000)});
const withTemp=fn=>{const dir=mkdtempSync(join(tmpdir(),'pvt-review-'));try{fn(dir)}finally{rmSync(dir,{recursive:true,force:true})}};
test('bounded file read preserves bytes and raw digest',()=>withTemp(dir=>{const path=join(dir,'response.json'),raw=Buffer.from(' { "a": 1 }\n');writeFileSync(path,raw);const r=readLocalReviewJson(path);assert.deepEqual(r.data,{a:1});assert.equal(r.digest,createHash('sha256').update(raw).digest('hex'));assert.deepEqual(readFileSync(path),raw)}));
test('reject duplicate, directory, oversized and missing file',()=>withTemp(dir=>{const path=join(dir,'response.json');writeFileSync(path,'{"x":1,"x":2}');assert.throws(()=>readLocalReviewJson(path));assert.throws(()=>readLocalReviewJson(path,1));assert.throws(()=>readLocalReviewJson(dir));assert.throws(()=>readLocalReviewJson(join(dir,'missing')))}));
test('reject symlink input', {skip:process.platform==='win32'},()=>withTemp(dir=>{const path=join(dir,'response.json'),link=join(dir,'link.json');writeFileSync(path,'{}');symlinkSync(path,link);assert.throws(()=>readLocalReviewJson(link))}));
const root=fileURLToPath(new URL('../',import.meta.url));
const cli=(script,args)=>{const r=spawnSync(process.execPath,['scripts/'+script,...args],{cwd:root,encoding:'utf8',timeout:30000});assert.ifError(r.error);return r};
const good=(script,args)=>{const r=cli(script,args);assert.equal(r.status,0,r.stderr);assert.equal(r.stderr,'');return JSON.parse(r.stdout)};
const bad=(script,args)=>{const r=cli(script,args);assert.equal(r.status,2);assert.equal(r.stdout,'');assert.equal(r.stderr.trim(),'FAIL: invalid arguments, local input or review integrity; no approval.')};
const gloss='check-hsk1-gloss-review.mjs',overlay='check-hsk1-gloss-editorial-overlay.mjs',supplement='check-hsk1-grammar-supplement-review-packet.mjs';
for(const [script,option] of [[gloss,'--check-response'],[gloss,'--match-ids'],[overlay,'--phase-c'],[supplement,'--check-response']])test(script+' '+option+' invalid input does not leak',()=>withTemp(dir=>{const path=join(dir,'PRIVATE_PATH_MARKER.json');for(const input of ['PRIVATE_CONTENT_MARKER','{"x":1,"x":2}']){writeFileSync(path,input);bad(script,[option,path]);assert.equal(readFileSync(path,'utf8'),input)}}));
for(const script of [gloss,supplement])test(script+' valid blank template and duplicate rejection',()=>withTemp(dir=>{const template=good(script,['--template']),path=join(dir,'response.json'),raw=JSON.stringify(template);writeFileSync(path,raw);const report=good(script,['--check-response',path]);assert.equal(report.approval,'NOT IMPORTED / NOT APPROVED');assert.equal(readFileSync(path,'utf8'),raw);writeFileSync(path,raw.replace(/^\{/,'{"format":"stale",'));bad(script,['--check-response',path])}));
test('C digest binding and privacy, synthetic responses only',()=>withTemp(dir=>{const template=good(gloss,['--template']);for(const r of template.records){r.phaseA={proposedGlossVi:'synthetic',noteVi:'PRIVATE_NOTE_MARKER',evidence:['synthetic']};r.phaseB={verdict:'retain',noteVi:'PRIVATE_NOTE_MARKER',evidence:['synthetic']}}const ab=join(dir,'ab.json'),c=join(dir,'c.json'),raw=JSON.stringify(template);writeFileSync(ab,raw);const packet=good(overlay,['--phase-c',ab]);assert.equal(packet.abDigest,createHash('sha256').update(raw).digest('hex'));assert.ok(!JSON.stringify(packet).includes('PRIVATE_NOTE_MARKER'));writeFileSync(c,JSON.stringify(packet.template));const report=good(overlay,['--check-c',ab,c]);assert.equal(report.recordState,'EMPTY');assert.equal(report.integration,'BLOCKED');assert.equal(report.approval,'NOT IMPORTED / NOT APPROVED');writeFileSync(ab,raw+'\n');bad(overlay,['--check-c',ab,c]);writeFileSync(ab,raw);writeFileSync(c,'PRIVATE_CONTENT_MARKER');bad(overlay,['--check-c',ab,c]);assert.equal(readFileSync(ab,'utf8'),raw);assert.equal(readFileSync(c,'utf8'),'PRIVATE_CONTENT_MARKER')}));
