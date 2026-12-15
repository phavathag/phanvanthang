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
  let disconnected=false,blockedRequests=0;
  const downloads=new Map();
  const server=createServer(async(req,res)=>{
    if(disconnected){blockedRequests++;res.destroy();return}
    try{
      const url=new URL(req.url,'http://127.0.0.1');
      downloads.set(url.pathname,(downloads.get(url.pathname)||0)+1);
      if(url.pathname==='/human-audio/cmn-ni3.mp3')await delay(180);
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
    await send('Network.enable');
    await send('Network.setCacheDisabled',{cacheDisabled:true});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await send('Page.navigate',{url:origin+'/'});
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411),'initial list');
    await until(()=>evaluate(()=>Boolean(navigator.serviceWorker.controller)),'installed service worker controls page',30000);
    assert(await evaluate(()=>document.querySelector('#player').hidden&&!document.querySelector('#mobileMatches .selected')&&!document.querySelector('#stopControl')&&!document.querySelector('#undoFavorite')),'startup is unselected, removed controls absent');
    assert(await evaluate(()=>document.querySelector('#prevSyllable').disabled&&document.querySelector('#nextSyllable').disabled),'startup has no enabled navigation arrows');
    const styles=await evaluate(()=>{
      const read=s=>{const el=document.querySelector(s),c=getComputedStyle(el);return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]};
      return {listen:read('#playControl'),settings:read('#settingsToggle'),quiz:read('#quizOpen'),tile:read('#mobileMatches .mobile-syllable'),select:read('#viewSelect'),search:read('#query'),page:getComputedStyle(document.documentElement).backgroundColor,header:getComputedStyle(document.querySelector('#chart thead th')).backgroundColor};
    });
    // Listen is disabled before selection: use the enabled settings button as reference.
    const listenStyle=styles.settings;
    assert.equal(styles.listen[5],'none','idle hidden Listen is disabled before selection');
    assert.deepEqual(listenStyle.slice(0,5),['rgb(227, 233, 245)','rgb(52, 70, 117)','rgb(183, 195, 215)','1px','9px'],'original Listen skin');
    assert.notEqual(listenStyle[5],'none','original subtle shadow');
    assert.deepEqual(styles.settings,listenStyle,'settings matches Listen');
    assert.deepEqual(styles.quiz,listenStyle,'quiz entry matches Listen');
    assert.deepEqual(styles.tile.slice(0,4),['rgb(255, 255, 255)','rgb(38, 50, 71)','rgb(188, 198, 216)','1px'],'ordinary syllable retains UI-51 palette');
    assert.equal(styles.select[0],'rgb(255, 255, 255)','select unchanged');
    assert.equal(styles.search[0],'rgb(255, 255, 255)','search unchanged');
    assert.equal(styles.page,'rgb(248, 247, 243)','old page background');
    assert.equal(styles.header,'rgb(227, 233, 245)','old table header');
    await evaluate(()=>document.querySelector('#settingsToggle').click());
    const settingsStyles=await evaluate(()=>['#settingsClose','#print','#restoreAutoBackup','#saveLocalBackup','#exportBackup','#importBackup'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]}));
    for(const s of settingsStyles)assert.deepEqual(s,listenStyle,'settings actions match Listen');
    assert(await evaluate(()=>{
      const d=document.querySelector('#settingsPanel'),r=d.getBoundingClientRect();
      return d.matches(':modal')&&r.x===0&&r.y===0&&Math.abs(r.width-innerWidth)<2&&Math.abs(r.height-innerHeight)<2
        &&[document.elementFromPoint(4,4),document.elementFromPoint(innerWidth-4,innerHeight-4)].every(el=>d.contains(el));
    }),'mobile settings covers learning view and uses native modal');
    await evaluate(()=>{for(const [id,val] of [['source','offline'],['speed','0.65'],['practiceOrderMode','shuffle']]){const el=document.getElementById(id);el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}))}document.querySelector('#backupFiles').open=true});
    await until(()=>evaluate(()=>JSON.parse(sessionStorage.getItem('pvt-pinyin-settings-screen-v1')).filesOpen),'remember expanded JSON section');
    await until(()=>evaluate(()=>{const list=JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'));return list.length>=2&&list[0].preferences.speed==='0.65'&&list[0].state.practiceOrder==='shuffle'}),'automatic settings backup without pressing save');
    await send('Page.reload');
    await until(()=>evaluate(()=>document.querySelector('#settingsPanel').matches(':modal')&&document.querySelector('#practiceOrderMode').value==='shuffle'),'F5 preserves settings screen and order before restore');
    assert.deepEqual(await evaluate(()=>[document.querySelector('#source').value,document.querySelector('#speed').value,document.querySelector('#practiceOrderMode').value,document.querySelector('#backupFiles').open]),['offline','0.65','shuffle',true],'F5 preserves every settings choice and disclosure');
    assert(await evaluate(()=>!JSON.parse(localStorage.getItem('pvt-pinyin-preferences-v2')).restoreId),'ordinary settings need no backup import');
    assert(await evaluate(()=>!document.querySelector('#restoreAutoBackup').disabled&&document.querySelector('#autoBackupSelect').options.length>=2),'automatic backup history survives F5');
    await evaluate(()=>{for(const [id,val] of [['source','human'],['speed','1'],['practiceOrderMode','ordered']]){const el=document.getElementById(id);el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}))}document.querySelector('#backupFiles').open=false;document.querySelector('#settingsClose').click()});
    assert(await evaluate(()=>!document.querySelector('#settingsPanel').open&&document.querySelector('#settingsToggle').getAttribute('aria-expanded')==='false'),'back returns to learning');
    const filterGroup=value=>evaluate(v=>{const s=document.querySelector('#groupJump');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));return [...document.querySelectorAll('#mobileMatches .syllable-group')].map(g=>g.dataset.initial)},value);
    assert.deepEqual(await filterGroup('m'),['m'],'selecting m shows only m');
    assert(await evaluate(()=>{const s=document.querySelector('#groupJump');return s.value==='m'&&!s.hidden&&!s.disabled&&s.options[0].textContent==='Tất cả thanh mẫu'&&document.querySelector('#player').hidden}),'selected group retained, no automatic playback');
    const mItems=await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].map(b=>b.dataset.s));
    assert(mItems.length>0&&mItems.every(s=>s.startsWith('m')),'only m syllables visible');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ni';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>!document.querySelector('#empty').hidden&&!document.querySelector('#groupJump').hidden&&document.querySelector('#groupJump').value==='m'),'zero search results retain group filter');
    await evaluate(()=>document.querySelector('#clearQuery').click());
    assert.deepEqual(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].map(b=>b.dataset.s)),mItems,'clear query keeps initial group');
    assert.deepEqual(await filterGroup('zh'),['zh'],'zh is separate from z');
    assert(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].every(b=>b.dataset.s.startsWith('zh'))),'exact digraph group');
    assert.deepEqual(await filterGroup('∅'),['∅'],'no-initial group supported');
    await filterGroup('');
    assert(await evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#player').hidden),'all restores complete list');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ＭＡ ３';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'typing alone does not select');
    await evaluate(()=>document.querySelector('#mobileMatches button[data-s="ma"]').click());
    await until(()=>evaluate(()=>!document.querySelector('#player').hidden&&document.querySelector('#large').textContent==='mǎ'),'first tap selects exact tone');
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')&&document.querySelector('#player').dataset.playback==='idle'),'human clip ended',20000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='offline';source.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#toneGrid button[data-tone="3"]').click()});
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng máy')&&document.querySelector('#player').dataset.playback==='idle'),'real machine clip ended',40000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='human';source.dispatchEvent(new Event('change',{bubbles:true}))});
    const selectedStyles=await evaluate(()=>['#mobileMatches .selected','#toneGrid button[aria-pressed="true"]'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor]}));
    for(const s of selectedStyles)assert.deepEqual(s,['rgb(245, 230, 198)','rgb(101, 73, 30)','rgb(179, 147, 88)'],'selected Pinyin keeps UI-51 gold');
    const playerStyles=await evaluate(()=>['#playControl','#prevSyllable:not(:disabled),#nextSyllable:not(:disabled)'].map(s=>{const el=document.querySelector(s);if(!el)return null;const c=getComputedStyle(el);return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]}).filter(Boolean));
    for(const s of playerStyles)assert.deepEqual(s,listenStyle,'player function buttons match Listen');
    assert(await evaluate(()=>document.querySelectorAll('.function-button').length===28&&document.querySelector('#undoBackup').hidden&&document.querySelector('#restoreLocalBackup').disabled&&!document.querySelector('.tones button.function-button')&&!document.querySelector('.syllable.function-button')&&!document.querySelector('.mobile-syllable.function-button')&&!document.querySelector('select.function-button')),'only intended function buttons opted in');
    const starSurface=()=>{const b=document.querySelector('#favoriteToggle'),c=getComputedStyle(b);return [c.backgroundColor,c.borderTopWidth,c.boxShadow,c.width,c.height,getComputedStyle(b.querySelector('svg')).fill]};
    const bare=['rgba(0, 0, 0, 0)','0px','none','44px','44px'];
    assert.deepEqual((await evaluate(starSurface)).slice(0,5),bare,'unmarked star has no visible frame');
    assert.equal((await evaluate(starSurface))[5],'none','unmarked star is outline only');
    const reduced=await evaluate(()=>{const b=document.querySelector('#favoriteToggle');b.click();return {pressed:b.getAttribute('aria-pressed'),animations:b.querySelector('svg').getAnimations().length}});
    assert.deepEqual(reduced,{pressed:'true',animations:0},'reduced motion marks without animation');
    assert.deepEqual(await evaluate(starSurface),[...bare,'rgb(179, 147, 88)'],'marked star is gold with no frame');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const pop=await evaluate(()=>{
      const b=document.querySelector('#favoriteToggle'),icon=b.querySelector('svg');
      b.click();
      const a=icon.getAnimations().find(a=>a.effect?.getTiming().duration===320);
      const first=Boolean(a);
      b.click();
      const next=icon.getAnimations().filter(a=>a.effect?.getTiming().duration===320);
      return {first,second:next.length===1&&next[0]!==a,pressed:b.getAttribute('aria-pressed')};
    });
    assert.deepEqual(pop,{first:true,second:true,pressed:'true'},'each click animates; rapid repeat cancels previous bounce');
    assert.deepEqual(await evaluate(starSurface),[...bare,'rgb(179, 147, 88)'],'animation does not introduce a background or border');
    const changedTone=await evaluate(()=>{
      const b=document.querySelector('#favoriteToggle'),icon=b.querySelector('svg');
      b.click();b.click(); // Preserve the saved tone but start a fresh animation.
      const wasBouncing=icon.getAnimations().some(a=>a.effect?.getTiming().duration===320);
      document.querySelector('#toneGrid button[data-tone="4"]').click();
      return {wasBouncing,stillBouncing:icon.getAnimations().some(a=>a.effect?.getTiming().duration===320)};
    });
    assert.deepEqual(changedTone,{wasBouncing:true,stillBouncing:false},'changing tone cancels the old star bounce');
    await evaluate(()=>document.querySelector('#toneGrid button[data-tone="3"]').click());
    await until(()=>evaluate(()=>document.querySelector('#player').dataset.playback==='idle'),'return to saved tone');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await filterGroup('m');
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
    await evaluate(()=>{const v=document.querySelector('#viewSelect');v.value='list';v.dispatchEvent(new Event('change',{bubbles:true}))});
    await filterGroup('n');
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
    await evaluate(()=>{const v=document.querySelector('#viewSelect');v.value='matrix';v.dispatchEvent(new Event('change',{bubbles:true}))});
    await until(()=>evaluate(()=>!document.querySelector('#chart').hidden&&document.querySelectorAll('#chart button[data-s]').length===411),'desktop matrix');
    const matrixBefore=await evaluate(()=>{const c=getComputedStyle(document.querySelector('#chart button[data-s="ma"]'));return [c.backgroundColor,c.borderTopWidth]});
    assert(['rgb(255, 255, 255)','rgb(250, 251, 254)'].includes(matrixBefore[0])&&matrixBefore[1]==='0px','matrix cells keep the original grid');
    await evaluate(()=>document.querySelector('#quizOpen').click());
    assert(await evaluate(()=>document.querySelector('#quizDialog').open),'quiz opens');
    const dialogStyles=await evaluate(()=>['#quizClose','#quizListen'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]}));
    for(const s of dialogStyles)assert.deepEqual(s,listenStyle,'quiz actions match Listen');
    assert(await evaluate(()=>[...document.querySelectorAll('#quizAnswers button')].every(b=>b.disabled&&getComputedStyle(b).opacity==='0.55')),'unavailable answers stay disabled');
    await evaluate(()=>document.querySelector('#quizClose').click());
    // Round-trip the file chooser handler and actual browser download.
    await evaluate(()=>document.querySelector('#settingsToggle').click());
    assert(await evaluate(()=>{const d=document.querySelector('#settingsPanel'),r=d.getBoundingClientRect();return d.matches(':modal')&&r.width===innerWidth&&r.height===innerHeight&&d.contains(document.elementFromPoint(5,5))}),'desktop settings fills the viewport');
    assert(await evaluate(()=>document.querySelector('#restoreLocalBackup').disabled&&!document.querySelector('#backupFiles').open),'direct backup initially absent and JSON collapsed');
    const uploadBackup=async(doc,accept=true)=>{
      await evaluate((content,yes)=>{
        window.__backupConfirmMessage='';
        window.__originalConfirm??=window.confirm;
        window.confirm=message=>{window.__backupConfirmMessage=message;return yes};
        const input=document.querySelector('#backupFile'),dt=new DataTransfer();
        dt.items.add(new File([content],'test-backup.json',{type:'application/json'}));
        input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));
      },typeof doc==='string'?doc:JSON.stringify(doc),accept);
      await until(()=>evaluate(()=>!document.querySelector('#importBackup').disabled&&!document.querySelector('#backupStatus').hidden&&!document.querySelector('#backupStatus').textContent.includes('Đang kiểm tra')),'backup import settled');
      return evaluate(()=>({message:document.querySelector('#backupStatus').textContent,preview:window.__backupConfirmMessage,count:document.querySelector('#viewSelect').options[2].textContent,hidden:document.querySelector('#player').hidden}));
    };
    const backupV2={kind:'pvt-pinyin-backup',version:2,preferences:{source:'offline',speed:'0.65',syllable:'ma',favorites:['ma:3','ni:2','ma:3']}};
    let imported=await uploadBackup(backupV2);
    assert(imported.count==='Âm khó (2)'&&imported.hidden&&imported.preview.includes('THAY THẾ'),'v2 restore replaces and does not auto-select');
    const backupV1={kind:'pvt-pinyin-backup',version:1,preferences:{source:'human',speed:'1',syllable:'ni',favorites:['ma']}};
    imported=await uploadBackup(backupV1,false);
    assert(imported.count==='Âm khó (2)'&&imported.message.includes('hủy')&&imported.preview.includes('thanh 1'),'cancel leaves exact pairs unchanged');
    imported=await uploadBackup('{invalid');
    assert(imported.count==='Âm khó (2)'&&imported.message.includes('không hợp lệ')&&!imported.preview,'invalid file never requests confirmation');
    imported=await uploadBackup(backupV1);
    assert(imported.count==='Âm khó (1)'&&imported.hidden,'legacy import replaces previous pairs');
    const backupV3={kind:'pvt-pinyin-backup',version:3,favorites:['ni:2']};
    imported=await uploadBackup(backupV3);
    assert(imported.count==='Âm khó (1)'&&imported.preview.includes('chỉ chứa Âm khó'),'v3 replacement');
    const backupV4={kind:'pvt-pinyin-backup',version:4,preferences:{source:'offline',speed:'0.65',syllable:'ni',favorites:['ma:3','ni:2']},
      state:{selected:'ni',tone:2,view:'list',normalView:'list',manualView:true,initialFilter:'n',query:'ni',playScope:'single',practiceOrder:'shuffle',scrollTop:0,scrollLeft:0}};
    imported=await uploadBackup(backupV4);
    assert(imported.count==='Âm khó (2)'&&!imported.hidden,'v4 restores selected tone and exact favorites');
    await until(()=>evaluate(()=>JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'))[0].preferences.favorites.length===2&&JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'))[0].state.query==='ni'),'automatic snapshot captures imported workspace');
    const ui=await evaluate(()=>({source:document.querySelector('#source').value,speed:document.querySelector('#speed').value,
      query:document.querySelector('#query').value,view:document.querySelector('#viewSelect').value,filter:document.querySelector('#groupJump').value,
      playScope:document.querySelector('#playScope').value,order:document.querySelector('#practiceOrderMode').value,tone:document.querySelector('#toneGrid button.active')?.dataset.tone,
      playback:document.querySelector('#player').dataset.playback}));
    assert.deepEqual(ui,{source:'offline',speed:'0.65',query:'ni',view:'list',filter:'n',playScope:'single',order:'shuffle',tone:'2',playback:'idle'},'restores full controls without autoplay');
    await evaluate(()=>document.querySelector('#saveLocalBackup').click());
    const manualRaw=await evaluate(()=>localStorage.getItem('pvt-pinyin-manual-backup-v5'));
    assert.deepEqual(JSON.parse(manualRaw).preferences,backupV4.preferences,'direct backup captures full preferences');
    assert(await evaluate(()=>!document.querySelector('#restoreLocalBackup').disabled&&document.querySelector('#localBackupInfo').textContent.includes('2 âm khó')),'direct restore becomes available');
    imported=await uploadBackup({...backupV4,preferences:{...backupV4.preferences,favorites:[]}});
    assert(imported.count==='Âm khó (0)','empty backup clears favorites');
    await until(()=>evaluate(()=>JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'))[0].preferences.favorites.length===0),'empty workspace automatically backed up');
    await evaluate(()=>{const list=JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1')),doc=list.find(d=>d.preferences.favorites.length===2&&d.state.query==='ni');document.querySelector('#autoBackupSelect').value=doc.createdAt+'-'+doc.checksum;document.querySelector('#restoreAutoBackup').click()});
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'&&document.querySelector('#query').value==='ni'),'automatic history restores exact prior state');
    imported=await uploadBackup({...backupV4,preferences:{...backupV4.preferences,favorites:[]}});
    await evaluate(()=>document.querySelector('#restoreLocalBackup').click());
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'&&document.querySelector('#query').value==='ni'&&document.querySelector('#speed').value==='0.65'),'direct restore replaces exact snapshot without file picker');
    assert.equal(await evaluate(()=>localStorage.getItem('pvt-pinyin-manual-backup-v5')),manualRaw,'manual backup remains unchanged after restore');
    await evaluate(()=>{window.confirm=window.__originalConfirm;delete window.__originalConfirm;delete window.__backupConfirmMessage});
    const exportDir=path.join(profile,'backup-downloads');
    await fs.mkdir(exportDir,{recursive:true});
    await send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:exportDir});
    await evaluate(()=>{document.querySelector('#backupFiles').open=true;document.querySelector('#exportBackup').click()});
    const exportedName=await until(async()=>{const names=await fs.readdir(exportDir);return names.find(n=>/^pinyin-backup-.*Z\.json$/.test(n))},'timestamped JSON file downloaded');
    const exported=JSON.parse(await fs.readFile(path.join(exportDir,exportedName),'utf8'));
    await evaluate(()=>{document.querySelector('#transferSend').open=true;document.querySelector('#transferGenerate').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferOutput').value.startsWith('PVT1.')&&!document.querySelector('#transferGenerate').disabled),'generate local QR and backup code');
    const transferCheck=await evaluate(async()=>{
      const lib=window.PinyinTransfer,code=document.querySelector('#transferOutput').value,raw=await lib.decode(code),frames=lib.frames(code),r=lib.receiver();
      const canvas=document.querySelector('#transferQR'),pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);
      const actual=window.jsQR(pixels.data,canvas.width,canvas.height,{inversionAttempts:'dontInvert'});
      const rawCode=await lib.encode(raw,true);
      const manyCode=await lib.encode(raw+' '.repeat(3000),true),many=lib.frames(manyCode),manyReceiver=lib.receiver();
      let assembled=null;
      for(const f of [...many].reverse()){manyReceiver.add(f);assembled=manyReceiver.add(f).code}
      let rejected=false,mixed=false;try{await lib.decode('invalid')}catch(_){rejected=true}
      try{r.add(many[0]);r.add(frames[0])}catch(_){mixed=true}
      return {doc:JSON.parse(raw),image:actual?.data===frames[0],raw:await lib.decode(rawCode)===raw,parts:many.length,assembled:assembled===manyCode,rejected,mixed};
    });
    assert.deepEqual(transferCheck.doc.preferences,backupV4.preferences,'transfer code includes entire current preferences');
    assert.deepEqual(transferCheck.doc.state,backupV4.state,'transfer code includes full workspace');
    assert(transferCheck.image&&transferCheck.raw&&transferCheck.parts>1&&transferCheck.assembled&&transferCheck.rejected&&transferCheck.mixed,'QR image decode, raw encoding, multipart assembly, mixed and invalid rejection');
    await evaluate(()=>{document.querySelector('#transferReceive').open=true;const input=document.querySelector('#transferInput');input.value='PVT1.R.invalid';input.dispatchEvent(new Event('input'));document.querySelector('#transferImport').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferStatus').classList.contains('error')&&!document.querySelector('#transferImport').disabled),'invalid code rejected without changing data');
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'),'invalid transfer preserves favorites');
    await uploadBackup({...backupV4,preferences:{...backupV4.preferences,favorites:[]}});
    await evaluate(()=>{const input=document.querySelector('#transferInput');input.value=document.querySelector('#transferOutput').value;input.dispatchEvent(new Event('input'));window.confirm=()=>true;document.querySelector('#transferImport').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferStatus').textContent.includes('Đã phục hồi chính xác')&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'),'transfer restores exact data without file');

    assert.equal(exported.kind,'pvt-pinyin-backup');
    assert.equal(exported.version,5);
    assert(/^[0-9a-f]{8}$/.test(exported.checksum)&&Number.isFinite(Date.parse(exported.createdAt)),'v5 integrity and timestamp fields');
    assert.deepEqual(exported.preferences,backupV4.preferences,'download includes full preferences and exact pairs');
    assert.deepEqual(exported.state,backupV4.state,'download includes full study workspace');
    const corrupted={...exported,preferences:{...exported.preferences,speed:'1'}};
    imported=await uploadBackup(corrupted);
    assert(imported.count==='Âm khó (2)'&&imported.message.includes('không hợp lệ')&&!imported.preview,'tampered v5 data rejected before confirmation');
    await send('Page.reload');
    await until(()=>evaluate(()=>document.querySelector('#viewSelect').value==='list'&&document.querySelector('#query').value==='ni'&&!document.querySelector('#player').hidden&&document.querySelector('#player').dataset.playback==='idle'),'restored workspace survives reload');
    assert.deepEqual(await evaluate(()=>[document.querySelector('#source').value,document.querySelector('#speed').value,document.querySelector('#practiceOrderMode').value,document.querySelector('#toneGrid button.active')?.dataset.tone]),['offline','0.65','shuffle','2'],'reload keeps restored settings and tone');
    assert(await evaluate(()=>document.querySelector('#settingsPanel').matches(':modal')),'F5 after restore keeps settings open');
    assert(await evaluate(()=>!document.querySelector('#undoBackup').hidden&&!document.querySelector('#restoreLocalBackup').disabled),'recovery and direct backup survive reload');
    assert.equal(await evaluate(()=>localStorage.getItem('pvt-pinyin-manual-backup-v5')),manualRaw,'manual backup persists unchanged after reload');
    await evaluate(()=>{window.confirm=()=>true;document.querySelector('#undoBackup').click()});
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (0)'),'undo replaces with previous empty snapshot');
    await evaluate(()=>document.querySelector('#undoBackup').click());
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'),'undo swaps back to full snapshot');
    // Restore a neutral matrix state so the independent offline test starts unselected.
    const idle={...backupV4,preferences:{...backupV4.preferences,source:'human',speed:'1'},
      state:{...backupV4.state,selected:null,tone:1,view:'matrix',normalView:'matrix',initialFilter:'',query:'',playScope:'all',practiceOrder:'ordered'}};
    imported=await uploadBackup(idle);
    assert(imported.hidden,'neutral snapshot hides player');
    await evaluate(()=>document.querySelector('#settingsClose').click());
    // Prove that both audio sources are present in Cache Storage before cutting the network.
    const cached=await evaluate(async()=>{
      const cache=await caches.open('pvt-pinyin-offline-v1');
      const has=async p=>Boolean(await cache.match(new URL(p,location.href).href));
      const files=(await cache.keys()).map(r=>new URL(r.url).pathname);
      return {human:await has('human-audio/cmn-ma3.mp3'),index:await has('audio/index.js'),group:files.some(p=>/\/audio\/(?!index\.js$)[a-z]+\.js$/.test(p))};
    });
    assert.deepEqual(cached,{human:true,index:true,group:true},'both real audio sources cached');
    const range=await evaluate(async()=>{
      const r=await fetch('human-audio/cmn-ma3.mp3',{headers:{Range:'bytes=0-15'}});
      return {status:r.status,range:r.headers.get('Content-Range'),length:(await r.arrayBuffer()).byteLength};
    });
    assert(range.status===206&&/^bytes 0-15\//.test(range.range)&&range.length===16,'cached MP3 serves a correct 16-byte range');
    const beforeDownloads=downloads.get('/human-audio/cmn-ni3.mp3')||0;
    const concurrent=await evaluate(async()=>{
      const path='human-audio/cmn-ni3.mp3';
      const cache=await caches.open('pvt-pinyin-offline-v1');
      await cache.delete(new URL(path,location.href).href);
      const results=await Promise.all([fetch(path,{headers:{Range:'bytes=0-7'}}),fetch(path,{headers:{Range:'bytes=8-15'}}),fetch(path)]);
      return Promise.all(results.map(async r=>({status:r.status,length:(await r.arrayBuffer()).byteLength,range:r.headers.get('Content-Range')})));
    });
    assert(concurrent[0].status===206&&concurrent[0].length===8&&concurrent[1].status===206&&concurrent[1].length===8&&concurrent[2].status===200&&concurrent[2].length>16,'concurrent full and ranged audio responses are correct');
    assert.equal(downloads.get('/human-audio/cmn-ni3.mp3')-beforeDownloads,1,'equivalent concurrent audio requests fetched once');
    disconnected=true;
    // Use an unmanaged URL to prove server is unavailable, independent of shell cache policy.
    assert(await evaluate(async()=>{try{await fetch('offline-proof.txt',{cache:'no-store'});return false}catch(_){return true}}),'uncached network probe fails');
    await send('Page.navigate',{url:origin+'/?offline-smoke=1'});
    await until(()=>evaluate(()=>location.search==='?offline-smoke=1'&&document.querySelectorAll('#chart button[data-s]').length===411&&document.querySelector('#player').hidden),'offline navigation restores app shell',30000);
    assert(blockedRequests>0,'network really unavailable');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ma3';q.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#chart button[data-s="ma"]').click()});
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')&&document.querySelector('#player').dataset.playback==='idle'),'cached human audio plays without server',20000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='offline';source.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#toneGrid button[data-tone="3"]').click()});
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng máy')&&document.querySelector('#player').dataset.playback==='idle'),'cached machine audio plays without server',40000);
    assert.deepEqual(errors,[],'uncaught browser exceptions');
    await evaluate(()=>{document.querySelector('#settingsToggle').click();document.querySelector('#transferSend').open=true;document.querySelector('#transferGenerate').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferOutput').value.startsWith('PVT1.')&&!document.querySelector('#transferGenerate').disabled),'offline QR creation without any external service');
    await evaluate(()=>document.querySelector('#settingsClose').click());
    console.log('Chromium smoke: startup, search, real human and machine media ended, favorite, saved list, empty results, reload, removal, desktop matrix, UI-51 colors, selective Listen button styling and bare star animation, exact initial filtering, navigation, backup import/export, cached range, concurrent downloads and offline replay passed');
  }finally{
    socket?.close();
    if(processHandle&&!processHandle.killed)processHandle.kill();
    server.closeAllConnections();
    await new Promise(resolve=>server.close(resolve));
    await fs.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
