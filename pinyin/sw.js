'use strict';
// Keep audio previously cached; version the app shell separately.
const AUDIO_CACHE='pvt-pinyin-offline-v1';
const SHELL_CACHE='pvt-pinyin-shell-ui-46';
const ROOT=new URL(self.registration.scope);
const asset=path=>new URL(path,ROOT).href;
const CORE=['index.html','style.css?v=ui-46','data.js?v=ui-46','app.js?v=ui-46'];
const VERSIONED=new Set(CORE.map(asset));
const SHELL_FILES=new Set(['style.css','data.js','app.js']);

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(SHELL_CACHE);
  await cache.addAll(CORE.map(path=>new Request(asset(path),{cache:'reload'})));
  // During a Pages rollout, do not activate a shell with HTML from a different release.
  const page=await cache.match(asset('index.html'));
  const appFile=await cache.match(asset('app.js?v=ui-46'));
  const styleFile=await cache.match(asset('style.css?v=ui-46'));
  if(!page||!(await page.text()).includes('app.js?v=ui-46')
    ||!appFile||!(await appFile.text()).startsWith('/* pvt-release:ui-46 */')
    ||!styleFile||!(await styleFile.text()).startsWith('/* pvt-release:ui-46 */')){
    await caches.delete(SHELL_CACHE);
    throw new Error('Pinyin shell version mismatch');
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Remove old app-shell versions only; keep the audio cache and unrelated caches.
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith('pvt-pinyin-shell-')&&n!==SHELL_CACHE).map(n=>caches.delete(n)));
  await self.clients.claim();
})()));

async function open(name){try{return await caches.open(name)}catch(_){return null}}
async function match(cache,key){try{return cache&&await cache.match(key)}catch(_){return null}}
async function save(cache,key,response){if(cache&&response.status===200&&response.type!=='opaque'){try{await cache.put(key,response.clone())}catch(_){}}}
function isFile(response){return response&&response.status===200&&response.type!=='opaque'&&!(response.headers.get('Content-Type')||'').includes('text/html')}

async function shell(request,url,relative,page){
  const cache=await open(SHELL_CACHE),key=page?asset('index.html'):url.href;
  const saved=await match(cache,key);
  if(!page&&VERSIONED.has(key)&&saved&&request.cache!=='reload')return saved;
  const legacy=!page&&!url.search&&!VERSIONED.has(key)?await match(await open(AUDIO_CACHE),asset(relative)):null;
  try{
    const response=await fetch(request,page?{cache:'no-cache'}:undefined);
    if(!response.ok)return saved||legacy||response;
    if(page){
      // Never replace an offline shell with HTML that refers to a different version.
      if((await response.clone().text()).includes('app.js?v=ui-46'))await save(cache,key,response);
    }else if(VERSIONED.has(key)&&isFile(response)){
      if(relative==='app.js'||relative==='style.css'){
        const content=await response.clone().text();
        if(!content.startsWith('/* pvt-release:ui-46 */')){
          if(saved)return saved;
          return new Response('Pinyin shell version mismatch',{status:503});
        }
      }
      await save(cache,key,response);
    }
    return response;
  }catch(error){if(saved||legacy)return saved||legacy;throw error}
}
async function rangeResponse(response,range){
  const m=/^bytes=(\d*)-(\d*)$/i.exec(range);
  const bytes=await response.arrayBuffer(),size=bytes.byteLength;
  if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
  const end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||end<start||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  const headers=new Headers(response.headers);
  headers.delete('Content-Encoding');
  headers.set('Accept-Ranges','bytes');
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
  headers.set('Content-Length',String(end-start+1));
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
async function audio(request,url,range){
  const cache=await open(AUDIO_CACHE),saved=await match(cache,url.href);
  let full=isFile(saved)?saved:null;
  if(!full||request.cache==='reload'){
    try{
      const headers=new Headers(request.headers);
      headers.delete('Range');headers.delete('If-Range');
      const response=await fetch(range?new Request(request,{headers}):request);
      if(isFile(response)){full=response;await save(cache,url.href,response)}
      else if(!full)return range?fetch(request):response;
    }catch(error){if(!full)throw error}
  }
  return range?rangeResponse(full,range):full;
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
  const relative=url.pathname.slice(ROOT.pathname.length),page=relative===''||relative==='index.html';
  if(/^(?:audio\/[a-z]+\.js|human-audio\/cmn-[a-z0-9_-]+\.mp3)$/.test(relative)){
    const range=request.headers.get('Range');
    if(range&&(!/^human-audio\//.test(relative)||!/^bytes=(?:\d+-\d*|-\d+)$/i.test(range)))return;
    event.respondWith(audio(request,url,range));
  }else if(page||SHELL_FILES.has(relative))event.respondWith(shell(request,url,relative,page));
});
