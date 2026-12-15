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
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await send('Page.navigate',{url:origin+'/'});
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411),'initial list');
    assert(await evaluate(()=>document.querySelector('#player').hidden&&!document.querySelector('#mobileMatches .selected')&&!document.querySelector('#stopControl')&&!document.querySelector('#undoFavorite')),'startup is unselected, removed controls absent');
    await evaluate(()=>document.activeElement?.blur());
    const palette=await evaluate(()=>{
      const selectors=['.nav','#settingsToggle','#quizOpen','#viewSelect','#groupJump','#mobileMatches .mobile-syllable'];
      const read=s=>{const el=document.querySelector(s),c=getComputedStyle(el);return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius]};
      return selectors.map(read);
    });
    const baseStyle=['rgb(247, 249, 243)','rgb(53, 74, 57)','rgb(164, 179, 155)','1px','8px'];
    const selectedStyle=['rgb(230, 238, 220)','rgb(47, 80, 56)','rgb(115, 140, 104)','1px','8px'];
    for(const p of palette)assert.deepEqual(p,baseStyle,'shared default button style');
    await evaluate(()=>document.querySelector('#settingsToggle').click());
    const settingsStyles=await evaluate(()=>['#source','#speed','#practiceOrderMode','#print','#exportBackup','#importBackup'].map(s=>{
      const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius];
    }));
    for(const p of settingsStyles)assert.deepEqual(p,baseStyle,'shared settings control style');
    await evaluate(()=>document.querySelector('#settingsToggle').click());
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ＭＡ ３';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'typing alone does not select');
    await evaluate(()=>document.querySelector('#mobileMatches button[data-s="ma"]').click());
    await until(()=>evaluate(()=>!document.querySelector('#player').hidden&&document.querySelector('#large').textContent==='mǎ'),'first tap selects exact tone');
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')),'human clip ended',20000);
    const selectedPalette=await evaluate(()=>['#mobileMatches .selected','#toneGrid button[aria-pressed="true"]'].map(s=>{
      const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius];
    }));
    for(const p of selectedPalette)assert.deepEqual(p,selectedStyle,'shared selected button style');
    const playerStyles=await evaluate(()=>['#playControl','#playScope','#favoriteToggle','#toneGrid button[aria-pressed="false"]'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius]}));
    for(const p of playerStyles)assert.deepEqual(p,baseStyle,'shared idle player style');
    await evaluate(()=>document.querySelector('#favoriteToggle').click());
    assert(await evaluate(()=>document.querySelector('#favoriteToggle').getAttribute('aria-pressed')==='true'),'exact tone starred');
    assert.deepEqual(await evaluate(()=>{const c=getComputedStyle(document.querySelector('#favoriteToggle'));return [c.backgroundColor,c.color,c.borderTopColor,c.borderRadius]}),['rgb(230, 238, 220)','rgb(47, 80, 56)','rgb(115, 140, 104)','8px'],'star shares selected style');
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
    const matrixStyle=await evaluate(()=>{const c=getComputedStyle(document.querySelector('#chart button[data-s="ma"]'));return [c.backgroundColor,c.color,c.borderTopWidth,c.borderRadius]});
    assert.deepEqual(matrixStyle,[baseStyle[0],baseStyle[1],'1px','8px'],'matrix uses shared style with its own grid lines');
    await evaluate(()=>document.querySelector('#chart button[data-s="ma"]').click());
    await until(()=>evaluate(()=>document.querySelector('#chart button[data-s="ma"]').getAttribute('aria-pressed')==='true'),'matrix selected');
    assert.deepEqual(await evaluate(()=>{const c=getComputedStyle(document.querySelector('#chart button[data-s="ma"]'));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius]}),selectedStyle,'matrix shares selected palette');
    await evaluate(()=>document.querySelector('#quizOpen').click());
    assert(await evaluate(()=>document.querySelector('#quizDialog').open),'quiz opens');
    const quizColors=await evaluate(()=>{const c=getComputedStyle(document.querySelector('#quizClose'));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius]});
    assert.deepEqual(quizColors,baseStyle,'quiz shares button style');
    assert.deepEqual(await evaluate(()=>{const c=getComputedStyle(document.querySelector('#quizAnswers button:disabled'));return [c.backgroundColor,c.borderRadius]}),['rgb(242, 244, 240)','8px'],'disabled button keeps shared shape and muted surface');
    await evaluate(()=>document.querySelector('#quizClose').click());
    assert.deepEqual(errors,[],'uncaught browser exceptions');
    console.log('Chromium smoke: startup, search, real media ended, favorite, saved list, empty results, reload, removal, desktop matrix, shared button styles passed');
  }finally{
    socket?.close();
    if(processHandle&&!processHandle.killed)processHandle.kill();
    server.closeAllConnections();
    await new Promise(resolve=>server.close(resolve));
    await fs.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
