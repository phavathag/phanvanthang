'use strict';
// Keep audio previously cached; version the app shell separately.
const AUDIO_CACHE='pvt-pinyin-offline-v1';
const RELEASE='ui-181',SHELL_PREFIX='pvt-pinyin-shell-';
const SHELL_CACHE=SHELL_PREFIX+RELEASE;
const ROOT=new URL(self.registration.scope);
const asset=path=>new URL(path,ROOT).href;
const CORE=['index.html',...['style.css','data.js','transfer.js','app.js'].map(path=>path+'?v='+RELEASE)];
const VERSIONED=new Set(CORE.map(asset));
const SHELL_FILES=new Set(['style.css','data.js','transfer.js','app.js']);

async function matchesRelease(response,page=false,release=RELEASE){
  if(!response||response.status!==200||response.type==='opaque')return false;
  const type=(response.headers.get('Content-Type')||'').toLowerCase();
  if(page&&!type.includes('text/html')||!page&&type.includes('text/html'))return false;
  let content;
  try{content=await response.clone().text()}catch(_){return false}
  if(!page)return content.startsWith('/* pvt-release:'+release+' */');
  // Match complete attribute values, never a prefix (one release must never match a longer release number).
  const references=new Set(Array.from(content.matchAll(/\b(?:href|src)\s*=\s*(["'])([^"']+)\1/gi),m=>m[2]));
  return CORE.slice(1).every(path=>references.has(path.replace(RELEASE,release)));
}
const SHELL_INSTALL_TIMEOUT=30000;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const controller=new AbortController();
  let timer;
  const deadline=new Promise((_,reject)=>{
    timer=setTimeout(()=>{
      controller.abort();
      reject(Error('Pinyin shell installation timed out'));
    },SHELL_INSTALL_TIMEOUT);
  });
  try{
    const install=(async()=>{
      const cache=await caches.open(SHELL_CACHE);
      if(controller.signal.aborted)throw Error('Pinyin shell installation expired');
      await cache.addAll(CORE.map(path=>new Request(asset(path),{cache:'reload',signal:controller.signal})));
      // Activate only after every member of the new shell has been validated.
      for(const path of CORE){
        if(controller.signal.aborted||!await matchesRelease(await cache.match(asset(path)),path==='index.html'))throw Error('Pinyin shell version mismatch');
      }
    })();
    await Promise.race([install,deadline]);
  }catch(error){
    controller.abort();
    // Delete only this failed installation, not the active release or audio.
    try{await caches.delete(SHELL_CACHE)}catch(_){}
    throw error;
  }finally{clearTimeout(timer)}
  await self.skipWaiting();
})()));
function previousShells(names){
  const current=Number(RELEASE.slice(3));
  return names.filter(n=>n.startsWith(SHELL_PREFIX)&&/^ui-\d+$/.test(n.slice(SHELL_PREFIX.length)))
    .map(name=>({name,version:Number(name.slice(SHELL_PREFIX.length+3))}))
    .filter(x=>x.version<current).sort((a,b)=>b.version-a.version).map(x=>x.name);
}
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  // Cleanup is best effort. A newer worker may already be installing its own
  // shell; delete only known older versions, retaining the most recent one.
  try{
    const old=previousShells(await caches.keys());
    await Promise.all(old.slice(1).map(async name=>{try{await caches.delete(name)}catch(_){}}));
  }catch(_){}
  await self.clients.claim();
})()));

async function open(name){try{return await caches.open(name)}catch(_){return null}}
async function match(cache,key){try{return cache&&await cache.match(key)}catch(_){return null}}
async function save(cache,key,response){if(cache&&response.status===200&&response.type!=='opaque'){try{await cache.put(key,response.clone())}catch(_){}}}
function isFile(response){return response&&response.status===200&&response.type!=='opaque'&&!(response.headers.get('Content-Type')||'').toLowerCase().includes('text/html')}

async function shell(request,url,relative,page){
  const key=page?asset('index.html'):url.href;
  if(!page&&!VERSIONED.has(key)){
    const version=url.searchParams.get('v');
    if(version&&/^ui-\d+$/.test(version)){
      const name=SHELL_PREFIX+version;
      // Never manufacture an empty version cache or return a different version.
      let names=[];
      try{names=await caches.keys()}catch(_){}
      if(names.includes(name)){
        const previous=await match(await open(name),key);
        if(await matchesRelease(previous,false,version))return previous;
      }
      // GitHub Pages ignores query strings when serving files. An old tab must
      // not receive new executable code merely because its old cache was evicted.
      return downloadShell(request,{release:version});
    }else if(!url.search){
      const legacy=await match(await open(AUDIO_CACHE),asset(relative));
      if(legacy)return legacy;
    }
    return fetch(request);
  }
  const cache=await open(SHELL_CACHE),saved=await match(cache,key);
  if(saved&&request.cache!=='reload'&&request.cache!=='no-cache')return saved;
  return downloadShell(request,{page,cache,key,saved});
}
async function downloadShell(request,{page=false,release=RELEASE,cache=null,key=null,saved=null}={}){
  // One deadline covers current-shell recovery and older-tab fallback.
  // Older releases are verified but never written into the current shell.
  const controller=new AbortController();
  let timer;
  const deadline=new Promise((_,reject)=>{
    timer=setTimeout(()=>{
      controller.abort();
      reject(Error('Pinyin shell download timed out'));
    },saved?3000:12000);
  });
  try{
    const download=(async()=>{
      const options=page?{cache:'no-cache',signal:controller.signal}:{signal:controller.signal};
      const response=await fetch(request,options);
      if(controller.signal.aborted)throw Error('Pinyin shell download expired');
      if(!response.ok)return saved||response;
      const valid=await matchesRelease(response,page,release);
      if(controller.signal.aborted)throw Error('Pinyin shell download expired');
      if(!valid){
        // During a rolling deploy, retain the installed release; never mix versions.
        return saved||new Response(release===RELEASE?'Pinyin shell version mismatch':'Pinyin shell version mismatch; reload the page',{status:503});
      }
      // Keep the deadline active during the cache write as well. A timed-out
      // response must not begin a new write; any already-started write is same-release.
      if(cache)await save(cache,key,response);
      if(controller.signal.aborted)throw Error('Pinyin shell download expired');
      return response;
    })();
    return await Promise.race([download,deadline]);
  }catch(error){if(saved)return saved;throw error}
  finally{clearTimeout(timer)}
}
function byteRange(range,size){
  const m=/^bytes=(\d*)-(\d*)$/i.exec(range);
  if(!m||(!m[1]&&!m[2])||!Number.isSafeInteger(size)||size<=0)return null;
  const first=m[1]?Number(m[1]):null,last=m[2]?Number(m[2]):null;
  if(first!==null&&!Number.isSafeInteger(first)||last!==null&&!Number.isSafeInteger(last))return null;
  if(first===null&&last===0)return null;
  const start=first===null?Math.max(0,size-last):first;
  const end=first!==null&&last!==null?Math.min(last,size-1):size-1;
  return start>=0&&start<size&&end>=start?[start,end]:null;
}
async function rangeResponse(response,range){
  const bytes=await response.arrayBuffer(),size=bytes.byteLength;
  const bounds=byteRange(range,size);
  if(!bounds)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size,'Accept-Ranges':'bytes'}});
  const [start,end]=bounds;
  const headers=new Headers(response.headers);
  headers.delete('Content-Encoding');
  headers.set('Accept-Ranges','bytes');
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
  headers.set('Content-Length',String(end-start+1));
  return new Response(bytes.slice(start,end+1),{status:206,headers});
}
// A conditional range only applies to the exact strong validator.
function ifRangeMatches(response,condition){
  if(!condition)return true;
  const value=condition.trim();
  if(value.startsWith('W/'))return false;
  if(value.startsWith('"'))return response.headers.get('ETag')===value;
  const time=Date.parse(value),modified=Date.parse(response.headers.get('Last-Modified')||'');
  return Number.isFinite(time)&&time===modified;
}
function validAudioResponse(response,url){
  if(!isFile(response)||response.headers.get('Content-Range'))return false;
  const mime=(response.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase();
  if(mime==='application/octet-stream'||mime==='binary/octet-stream')return true;
  return url.pathname.endsWith('.mp3')?mime.startsWith('audio/')||mime==='application/mp3':
    /^(?:application|text)\/(?:javascript|x-javascript|ecmascript)$/.test(mime);
}
// Share only equivalent full requests, never a partially consumed response.
// A stalled network/body must not hold the shared request forever.
const audioInFlight=new Map(),AUDIO_LOAD_TIMEOUT=12000;
async function fetchFullAudio(request,url,cache,range){
  const headers=new Headers(request.headers);
  if(range){headers.delete('Range');headers.delete('If-Range')}
  const fullRequest=range?new Request(request,{headers}):request;
  const key=JSON.stringify([url.href,fullRequest.cache,fullRequest.mode,fullRequest.credentials,
    fullRequest.redirect,fullRequest.integrity,[...headers]]);
  let task=audioInFlight.get(key);
  if(!task){
    const controller=new AbortController();
    let timer;
    const deadline=new Promise((_,reject)=>{
      timer=setTimeout(()=>{
        controller.abort();
        reject(new Error('Pinyin audio download timed out'));
      },AUDIO_LOAD_TIMEOUT);
    });
    const download=(async()=>{
      const response=await fetch(fullRequest,{signal:controller.signal});
      // A transport that ignores abort must not populate the cache with a late result.
      if(controller.signal.aborted)throw Error('Pinyin audio download expired');
      if(validAudioResponse(response,url))await save(cache,url.href,response);
      if(controller.signal.aborted)throw Error('Pinyin audio download expired');
      return response;
    })();
    task=Promise.race([download,deadline]).finally(()=>clearTimeout(timer));
    audioInFlight.set(key,task);
    const clear=()=>{if(audioInFlight.get(key)===task)audioInFlight.delete(key)};
    task.then(clear,clear);
  }
  return (await task).clone();
}
async function audio(request,url,range){
  const cache=await open(AUDIO_CACHE),saved=await match(cache,url.href);
  let full=validAudioResponse(saved,url)?saved:null;
  if(!full||request.cache==='reload'||request.cache==='no-cache'){
    try{
      const response=await fetchFullAudio(request,url,cache,range);
      if(validAudioResponse(response,url))full=response;
      else if(!full)return range&&response.ok?fetch(request):response;
    }catch(error){if(!full)throw error}
  }
  return range&&ifRangeMatches(full,request.headers.get('If-Range'))?rangeResponse(full,range):full;
}
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
  const relative=url.pathname.slice(ROOT.pathname.length),page=relative===''||relative==='index.html';
  if(/^(?:audio\/[a-z]+\.js|human-audio\/cmn-[a-z0-9_-]+\.mp3)$/.test(relative)){
    if(request.cache==='no-store')return;
    const range=request.headers.get('Range');
    if(range&&(!/^human-audio\//.test(relative)||!/^bytes=(?:\d+-\d*|-\d+)$/i.test(range)))return;
    event.respondWith(audio(request,url,range));
  }else if(page||SHELL_FILES.has(relative))event.respondWith(shell(request,url,relative,page));
});
