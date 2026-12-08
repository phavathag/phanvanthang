/** Generate only unmodified licensed glyphs required by Foundation. */
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,copyFileSync,existsSync,mkdirSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const output=fileURLToPath(new URL('../public/hanzi/',import.meta.url));
const data=fileURLToPath(new URL('./node_modules/hanzi-writer-data/',import.meta.url));
const lib=fileURLToPath(new URL('./node_modules/hanzi-writer/',import.meta.url));
const catalog=JSON.parse(readFileSync(new URL('../../content/foundation.json',import.meta.url),'utf8'));
const characters=[...new Set(catalog.lessons.flatMap(l=>l.words.flatMap(w=>Array.from(w.hanzi).filter(c=>/^\p{Script=Han}$/u.test(c)))))].sort((a,b)=>a.codePointAt(0)-b.codePointAt(0));
assert.ok(characters.length>0&&characters.length<=200,'Unexpected glyph count');
assert.equal(JSON.parse(readFileSync(join(lib,'package.json'),'utf8')).version,'3.7.3');
assert.equal(JSON.parse(readFileSync(join(data,'package.json'),'utf8')).version,'2.0.1');
const mit=['LICENSE','LICENSE.md','LICENSE.txt'].map(x=>join(lib,x)).find(existsSync);
assert.ok(mit,'Missing MIT license');
const arphic=join(data,'ARPHICPL.TXT');
assert.ok(existsSync(arphic),'Missing ARPHICPL.TXT');
const script=join(lib,'dist/hanzi-writer.min.js');
assert.ok(existsSync(script),'Missing upstream browser distribution');
const rows=characters.map(character=>{
  const raw=readFileSync(join(data,character+'.json'));
  const glyph=JSON.parse(raw.toString('utf8'));
  assert.ok(raw.length>0&&raw.length<=128*1024,'Invalid glyph size');
  assert.ok(Array.isArray(glyph.strokes)&&glyph.strokes.length>0&&glyph.strokes.length<=64&&glyph.strokes.every(p=>typeof p==='string'&&p.trim()),'Invalid paths: '+character);
  assert.ok(Array.isArray(glyph.medians)&&glyph.medians.length===glyph.strokes.length&&glyph.medians.every(m=>Array.isArray(m)&&m.length>=2&&m.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))),'Invalid medians: '+character);
  return {character,code:character.codePointAt(0).toString(16),strokes:glyph.strokes.length,bytes:raw.length,sha256:createHash('sha256').update(raw).digest('hex'),raw};
});
assert.ok(rows.reduce((n,r)=>n+r.bytes,0)<=2*1024*1024,'Foundation data exceeds 2 MiB');
rmSync(output,{recursive:true,force:true});
mkdirSync(output,{recursive:true});
for(const {code,raw} of rows)writeFileSync(join(output,code+'.json'),raw);
const index=Buffer.from(JSON.stringify({format:'pvt-hanzi-v1',library:'3.7.3',data:'2.0.1',characters:rows.map(({raw,...row})=>row)},null,2)+'\n','utf8');
writeFileSync(join(output,'index.json'),index);
const indexHash=createHash('sha256').update(index).digest('hex');
// Tie the generated practice script to this exact catalog index. A stale or
// damaged index (including a mixed PWA version) must fail before rendering.
const marker='__PVT_HANZI_INDEX_SHA256__';
const template=readFileSync(new URL('./practice.js',import.meta.url),'utf8');
assert.equal(template.split(marker).length,2,'Missing or repeated index hash marker');
writeFileSync(join(output,'practice.js'),template.replace(marker,indexHash));
for(const name of ['practice.html','practice.css','NOTICE.txt'])copyFileSync(new URL('./'+name,import.meta.url),join(output,name));
copyFileSync(script,join(output,'hanzi-writer.min.js'));
copyFileSync(mit,join(output,'MIT.txt'));
copyFileSync(arphic,join(output,'ARPHICPL.TXT'));
console.log('PASS Hanzi assets',rows.length,'glyphs',rows.reduce((n,r)=>n+r.bytes,0),'unmodified bytes');
