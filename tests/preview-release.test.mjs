import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {createPreviewRelease,PREVIEW_VERSION} from '../scripts/preview-release.mjs';
const assets=()=>({'index.html':'<html>version one</html>','review-runtime.js':'globalThis.PVT=1;','manifest.webmanifest':'{}','assets/app-icon.svg':'<svg/>'});
const sha=b=>createHash('sha256').update(b).digest('base64');
function simulate(release,network,shared=new Map(),scope='https://example.test/preview/'){
 const events={},calls={installed:[],removed:[],claimed:0,network:0};
 const sandbox={URL,Request,Response,caches:{
  async open(name){if(!shared.has(name))shared.set(name,new Map());const cache=shared.get(name);return {
   async addAll(requests){const batch=[];for(const req of requests){calls.network++;assert.equal(req.cache,'reload');const bytes=network[new URL(req.url).pathname.slice(new URL(scope).pathname.length)];if(bytes===undefined||req.integrity!=='sha256-'+sha(bytes))throw Error('Integrity mismatch');batch.push([req.url,bytes]);}for(const [url,bytes] of batch)cache.set(url,bytes);calls.installed.push(...requests.map(r=>r.url));},
   async put(url,response){cache.set(url,await response.text());},
   async match(url){const x=cache.get(url);return x===undefined?undefined:new Response(x);}
  };},async keys(){return [...shared.keys()]},async delete(k){calls.removed.push(k);return shared.delete(k);}},
 self:{registration:{scope},clients:{claim:async()=>{calls.claimed++}},addEventListener:(name,handler)=>{events[name]=handler}},async fetch(req){calls.network++;const bytes=network[new URL(req.url).pathname.slice(new URL(scope).pathname.length)];if(bytes===undefined||req.integrity!=='sha256-'+sha(bytes))throw Error('Integrity mismatch');return new Response(bytes)}};
 vm.runInNewContext(release.worker,sandbox);
 const name='pvt-v3-preview:'+new URL(scope).pathname+':'+release.manifest.revision;
 return {name,calls,shared,async event(type){let result;events[type]({waitUntil:p=>{result=p}});await result},request(url,mode='navigate',method='GET'){let result;events.fetch({request:{url,mode,method},respondWith:p=>{result=p}});return result}};
}
test('release is reproducible, tracks exact bytes and changes on content change',()=>{
 const a=assets(),r=createPreviewRelease(a);assert.equal(r.manifest.version,PREVIEW_VERSION);assert.deepEqual(r,createPreviewRelease(a));
 assert.equal(r.manifest.assets.length,4);for(const e of r.manifest.assets){assert.equal(e.bytes,Buffer.byteLength(a[e.path]));assert.equal(e.integrity,'sha256-'+sha(a[e.path]));assert.equal(e.sha256,createHash('sha256').update(a[e.path]).digest('hex'));}
 assert.notEqual(r.manifest.revision,createPreviewRelease({...a,'review-runtime.js':'changed'}).manifest.revision);
 assert.equal(r.manifest.serviceWorker.sha256,createHash('sha256').update(r.worker).digest('hex'));
});
test('invalid and missing release inputs fail before generation',()=>{
 const a=assets();assert.throws(()=>createPreviewRelease({...a,extra:'unexpected'}));assert.throws(()=>createPreviewRelease({...a,'index.html':''}));assert.throws(()=>createPreviewRelease({...a,'index.html':null}));delete a['review-runtime.js'];assert.throws(()=>createPreviewRelease(a));
});
test('install precaches all four files with integrity and refuses a mixed upload',async()=>{
 const a=assets(),r=createPreviewRelease(a),w=simulate(r,a);await w.event('install');assert.equal(w.calls.installed.length,4);assert.equal(w.shared.get(w.name).size,4);
 const bad=simulate(r,{...a,'review-runtime.js':'not expected'});await assert.rejects(bad.event('install'),/Integrity mismatch/);assert.equal(bad.shared.get(bad.name).size,0);
});
test('active worker serves only its matching cached HTML and runtime during an update',async()=>{
 const a=assets(),old=createPreviewRelease(a),network={...a},w=simulate(old,network);await w.event('install');await w.event('activate');
 network['index.html']='<html>version two</html>';network['review-runtime.js']='globalThis.PVT=2;';const newer=createPreviewRelease(network),next=simulate(newer,network,w.shared);await next.event('install');
 assert.equal(await (await w.request('https://example.test/preview/?refresh=1')).text(),a['index.html']);assert.equal(await (await w.request('https://example.test/preview/review-runtime.js','cors')).text(),a['review-runtime.js']);assert.equal(w.calls.network,4);
 assert.equal(await (await next.request('https://example.test/preview/')).text(),network['index.html']);
});
test('activation removes only older V3 caches in the same scope',async()=>{
 const w=simulate(createPreviewRelease(assets()),assets());for(const name of ['pvt-v3-preview:/preview/:old','pvt-v3-preview:/other/:old','pvt-alpha:/preview/:old','unrelated'])w.shared.set(name,new Map());await w.event('install');await w.event('activate');assert.deepEqual(w.calls.removed,['pvt-v3-preview:/preview/:old']);assert.equal(w.calls.claimed,1);assert.equal(w.shared.size,4);
});
test('missing cached asset can be repaired only by the original verified bytes',async()=>{
 const a=assets(),network={...a},w=simulate(createPreviewRelease(a),network);await w.event('install');const url='https://example.test/preview/review-runtime.js';w.shared.get(w.name).delete(url);network['review-runtime.js']='mixed version';const bad=await w.request(url,'cors');assert.equal(bad.status,503);assert.equal(bad.headers.get('cache-control'),'no-store');assert.equal(w.shared.get(w.name).has(url),false);
 network['review-runtime.js']=a['review-runtime.js'];const good=await w.request(url,'cors');assert.equal(await good.text(),a['review-runtime.js']);assert.equal(w.shared.get(w.name).get(url),a['review-runtime.js']);assert.equal(w.calls.network,6);
});
test('other origins, unknown files and write requests remain untouched',async()=>{
 const w=simulate(createPreviewRelease(assets()),assets());await w.event('install');assert.equal(w.request('https://example.test/other/'),undefined);assert.equal(w.request('https://else.test/preview/'),undefined);assert.equal(w.request('https://example.test/preview/unknown.html'),undefined);assert.equal(w.request('https://example.test/preview/','navigate','POST'),undefined);
});
