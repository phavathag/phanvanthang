'use strict';
// Node 22 + a locally installed Chromium/Chrome; no npm dependencies.
// Run: node pinyin/tests/browser-smoke.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const {createServer}=require('node:http');
const {spawn,spawnSync}=require('node:child_process');
const path=require('node:path');
const os=require('node:os');
const root=path.resolve(__dirname,'..');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn,label,ms=15000){
  const end=Date.now()+ms;
  let last;
  while(Date.now()<end){
    try{const value=await fn();if(value)return value}catch(error){last=error}
    await delay(100);
  }
  throw Error('Timeout: '+label+(last?' ('+last.message+')':''));
}
async function main(){
  const chrome=[process.env.CHROME_BIN,'google-chrome','chromium','chromium-browser'].filter(Boolean)
    .find(bin=>spawnSync(bin,['--version'],{stdio:'ignore'}).status===0);
  assert(chrome,'Chrome/Chromium not installed');
  const profile=await fs.mkdtemp(path.join(os.tmpdir(),'pinyin-browser-'));
  const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.mp3':'audio/mpeg'};
  const server=createServer(async(req,res)=>{
    try{
      const url=new URL(req.url,'http://127.0.0.1');
      const file=path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
      if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
      const body=await fs.readFile(file);
      res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':body.length});
      res.end(body);
    }catch(_){res.writeHead(404).end()}
  });
  let processHandle,socket;
  try{
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
    const origin='http://127.0.0.1:'+server.address().port;
    processHandle=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--mute-audio','--autoplay-policy=no-user-gesture-required','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
    const port=await until(async()=>{const raw=await fs.readFile(path.join(profile,'DevToolsActivePort'),'utf8');return raw.split('\n')[0]},'Chrome DevTools port');
    const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
    const target=targets.find(t=>t.type==='page');
    assert(target?.webSocketDebuggerUrl,'No Chrome page');
    socket=new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true})});
    let id=0;
    const pending=new Map(),errors=[];
    socket.addEventListener('message',event=>{
      const msg=JSON.parse(event.data);
      if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text+' '+(msg.params.exceptionDetails.exception?.description||''));
      if(!msg.id||!pending.has(msg.id))return;
      const p=pending.get(msg.id);pending.delete(msg.id);clearTimeout(p.timer);
      if(msg.error)p.reject(Error(msg.error.message));else p.resolve(msg.result);
    });
    function send(method,params={}){
      return new Promise((resolve,reject)=>{
        const n=++id,timer=setTimeout(()=>{pending.delete(n);reject(Error('CDP timeout '+method))},10000);
        pending.set(n,{resolve,reject,timer});
        socket.send(JSON.stringify({id:n,method,params}));
      });
    }
    async function evaluate(fn,...args){
      const result=await send('Runtime.evaluate',{expression:'('+fn.toString()+')(...'+JSON.stringify(args)+')',returnByValue:true,awaitPromise:true});
      if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||result.exceptionDetails.text);
      return result.result.value;
    }
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await send('Page.navigate',{url:origin+'/'});
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411),'initial list');
    assert(await evaluate(()=>document.querySelector('#player').hidden&&!document.querySelector('#mobileMatches .selected')&&!document.querySelector('#stopControl')&&!document.querySelector('#undoFavorite')),'startup is unselected, removed controls absent');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ＭＡ ３';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'typing alone does not select');
    await evaluate(()=>document.querySelector('#mobileMatches button[data-s="ma"]').click());
    await until(()=>evaluate(()=>!document.querySelector('#player').hidden&&document.querySelector('#large').textContent==='mǎ'),'first tap selects exact tone');
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')),'human clip ended',20000);
    await evaluate(()=>document.querySelector('#favoriteToggle').click());
    assert(await evaluate(()=>document.querySelector('#favoriteToggle').getAttribute('aria-pressed')==='true'),'exact tone starred');
    await evaluate(()=>{const v=document.querySelector('#viewSelect');v.value='favorites';v.dispatchEvent(new Event('change',{bubbles:true}))});
    assert.deepEqual(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-key]')].map(b=>b.dataset.key)),['ma:3']);
    assert(await evaluate(()=>document.querySelector('#groupJump').hidden&&document.querySelector('#groupJump').disabled),'saved mode hides jump');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='zzzzz';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'empty results hide player');
    await send('Page.reload');
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (1)'),'reload restores favorites without selecting');
    assert(await evaluate(()=>document.querySelector('#player').hidden),'reload hides player');
    await evaluate(()=>{const v=document.querySelector('#viewSelect');v.value='favorites';v.dispatchEvent(new Event('change',{bubbles:true}))});
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-key="ma:3"]').length===1),'saved tone survives reload');
    await evaluate(()=>document.querySelector('#mobileMatches button[data-key="ma:3"]').click());
    await evaluate(()=>document.querySelector('#favoriteToggle').click());
    await until(()=>evaluate(()=>document.querySelector('#player').hidden&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (0)'&&document.querySelectorAll('#mobileMatches button[data-key]').length===0&&!document.querySelector('#undoFavorite')),'remove last saved tone without undo');
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
    await evaluate(()=>{const v=document.querySelector('#viewSelect');v.value='matrix';v.dispatchEvent(new Event('change',{bubbles:true}))});
    await until(()=>evaluate(()=>!document.querySelector('#chart').hidden&&document.querySelectorAll('#chart button[data-s]').length===411),'desktop matrix');
    assert.deepEqual(errors,[],'uncaught browser exceptions');
    console.log('Chromium smoke: startup, search, real media ended, favorite, saved list, empty results, reload, removal, desktop matrix passed');
  }finally{
    socket?.close();
    if(processHandle&&!processHandle.killed)processHandle.kill();
    server.closeAllConnections();
    await new Promise(resolve=>server.close(resolve));
    await fs.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
