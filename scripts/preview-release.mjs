/** Immutable V3 preview cache. Generated assets are a single verified release. */
import { createHash } from 'node:crypto';

export const PREVIEW_VERSION = 'v0.2.0-dev.12-preview';
const paths = ['index.html','review-runtime.js','manifest.webmanifest','assets/app-icon.svg'];
const digest = (bytes,encoding='hex') => createHash('sha256').update(bytes).digest(encoding);

function makeWorker(entries,revision) {
  return `/* Generated V3 preview worker; do not edit. */
'use strict';
const scope = new URL(self.registration.scope);
const prefix = 'pvt-v3-preview:' + scope.pathname + ':';
const cacheName = prefix + ${JSON.stringify(revision)};
const app = new URL('index.html',scope).href;
const entries = ${JSON.stringify(entries)};
const files = entries.map(e => ({url:new URL(e.path,scope).href,integrity:e.integrity}));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(f=>new Request(f.url,{cache:'reload',integrity:f.integrity})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url),key=url.origin+url.pathname;
  if(url.origin!==scope.origin)return;
  const navigation=request.mode==='navigate'&&(key===scope.href||key===app);
  const file=files.find(f=>f.url===(navigation?app:key));
  if(!file)return;
  // An active worker serves one release, even while a newer release is installing.
  // Cache eviction may be repaired only with bytes of this exact release.
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const saved=await cache.match(file.url);
    if(saved)return saved;
    try{
      const response=await fetch(new Request(file.url,{cache:'reload',integrity:file.integrity}));
      if(response.ok){await cache.put(file.url,response.clone());return response;}
    }catch{ /* offline or integrity mismatch */ }
    return new Response('Application cache is incomplete. Reconnect or update the app.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
  })());
});
`;
}

export function createPreviewRelease(assets) {
  if(!assets||Object.keys(assets).length!==paths.length||paths.some(p=>!Object.hasOwn(assets,p)))throw Error('Expected exactly four preview assets');
  const entries=paths.map(path=>{
    const input=assets[path];
    if(typeof input!=='string'&&!Buffer.isBuffer(input))throw Error('Invalid asset: '+path);
    const bytes=Buffer.from(input);
    if(!bytes.length)throw Error('Empty asset: '+path);
    return {path,bytes:bytes.length,sha256:digest(bytes),integrity:'sha256-'+digest(bytes,'base64')};
  });
  const revision=digest(JSON.stringify({version:PREVIEW_VERSION,entries,worker:makeWorker.toString()}));
  const worker=makeWorker(entries,revision);
  const manifest={version:PREVIEW_VERSION,revision,assets:entries,serviceWorker:{path:'sw.js',bytes:Buffer.byteLength(worker),sha256:digest(worker)}};
  return {worker,manifest};
}
