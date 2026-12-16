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
      const homePreview=url.pathname==='/site-preview/index.html';
      const file=homePreview?path.resolve(root,'../index.html'):path.resolve(root,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
      if(!homePreview&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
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
    async function reloadStudyPage(){
      // The old page may still satisfy every assertion just after Page.reload.
      await evaluate(()=>{window.__leavingStudyPage=true});
      await send('Page.reload');
      await until(()=>evaluate(()=>!window.__leavingStudyPage&&document.readyState==='complete'
        &&document.querySelectorAll('#chart button[data-s]').length===411),'new Pinyin document after reload');
    }
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Network.setCacheDisabled',{cacheDisabled:true});
    await send('Emulation.setFocusEmulationEnabled',{enabled:true});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    // Verify the actual home application across representative screen sizes before Pinyin startup.
    const screenSizes=[[320,568],[360,640],[390,844],[430,932],[667,375],[844,390],[768,1024],[1024,768],[1440,900],[1920,1080]];
    await send('Page.navigate',{url:origin+'/site-preview/index.html#/home'});
    await until(()=>evaluate(()=>document.body.dataset.section==='home'&&document.querySelectorAll('#nav a').length===5),'home app ready');
    for(const [width,height] of screenSizes){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=844});
      for(const route of ['home','path','lesson','review','exam','profile']){
        await evaluate(r=>{location.hash='/'+r},route);
        await until(()=>evaluate(r=>document.body.dataset.section===r,route),'home route '+route);
        const layout=await evaluate(()=>{
          const main=document.querySelector('#main'),nav=document.querySelector('#nav'),r=main.getBoundingClientRect();
          return {noOverflow:document.documentElement.scrollWidth<=innerWidth+1,mainFits:r.left>=-1&&r.right<=innerWidth+1,
            navFits:[...nav.querySelectorAll('a')].every(a=>a.scrollWidth<=a.clientWidth+1),
            font:parseFloat(getComputedStyle(document.documentElement).fontSize)};
        });
        assert(layout.noOverflow&&layout.mainFits&&layout.navFits&&layout.font>=16,'home responsive '+width+'x'+height+' '+route+': '+JSON.stringify(layout));
        assert(await evaluate(()=>{
          const icons=[...document.querySelectorAll('.nav-icon .local-icon,.audio .local-icon')];
          return icons.every(el=>{const r=el.getBoundingClientRect();return r.width>=17.9&&r.width<=24.1&&Math.abs(r.width-r.height)<.5})&&[...document.querySelectorAll('.nav a,.btn,.audio')].every(el=>el.getBoundingClientRect().height>=44);
        }),'home fluid icons and hit targets '+width+'x'+height+' '+route);
        assert(await evaluate(()=>{
          const fill=el=>getComputedStyle(el).backgroundColor;
          const header=document.querySelector('.header'),nav=document.querySelector('#nav');
          return getComputedStyle(document.documentElement).colorScheme==='dark'&&fill(document.body)==='rgb(16, 17, 20)'&&fill(header)==='rgb(23, 25, 29)'
            &&fill(nav)===fill(header)&&[...document.querySelectorAll('.card')].every(el=>fill(el)==='rgb(29, 32, 37)');
        }),'home workspace uses tinted surfaces '+width+'x'+height+' '+route);
        if(route==='profile'){
          const field=await evaluate(async()=>{
            const el=document.querySelector('#minutes'),r=el.getBoundingClientRect(),idle=getComputedStyle(el).backgroundColor;
            el.focus({preventScroll:true});
            // Wait for style/layout to settle, also on browsers that do not retain emulated motion settings across navigation.
            await new Promise(resolve=>setTimeout(resolve,220));
            const c=getComputedStyle(el),s=el.getBoundingClientRect();
            const state={focused:document.activeElement===el,focusMarker:el.hasAttribute('data-field-focused'),pseudo:el.matches(':focus'),documentFocus:document.hasFocus(),idle,background:c.backgroundColor,border:c.borderTopColor,image:c.backgroundImage,font:parseFloat(c.fontSize),width:r.width,height:r.height,afterWidth:s.width,afterHeight:s.height};
            el.blur();return state;
          });
          assert(field.focused&&field.focusMarker&&field.background==='rgb(69, 56, 34)'&&field.border==='rgb(253, 214, 99)'&&field.image.includes('data:image/svg+xml')&&field.font>=15.99&&Math.abs(field.width-field.afterWidth)<.5&&Math.abs(field.height-field.afterHeight)<.5&&field.height>=43.99,'home form focus stable '+width+'x'+height+': '+JSON.stringify(field));
        }
      }
    }
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await send('Page.navigate',{url:origin+'/'});
    await until(()=>evaluate(()=>document.querySelectorAll('#chart button[data-s]').length===411&&!document.querySelector('#chart').hidden),'initial mobile matrix');
    await evaluate(()=>{localStorage.setItem('pvt-pinyin-appearance-v1','dark');document.documentElement.dataset.theme='dark';document.getElementById('appearanceMode').value='dark';});
    const initialMatrix=()=>evaluate(()=>!document.querySelector('#chart').hidden&&document.querySelector('#viewSelect').value==='matrix'&&document.querySelector('#workspaceMatrixTab').getAttribute('aria-pressed')==='true'&&document.querySelector('#workspaceListTab').dataset.active==='false'&&!document.querySelector('#workspaceListOpen').hidden&&document.querySelector('#groupJump').hidden&&document.querySelector('#mobileMatches').hidden&&document.querySelector('#player').hidden&&!document.querySelector('#chart .selected'));
    assert(await initialMatrix(),'fresh mobile visit shows unselected full matrix');
    for(const [width,height] of [[844,390],[1280,800],[390,844]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=844});
      await until(()=>evaluate(w=>innerWidth===w,width),'startup viewport '+width);
      assert(await initialMatrix(),'default matrix remains active after resize '+width+'x'+height);
    }
    await until(()=>evaluate(()=>Boolean(navigator.serviceWorker.controller)),'installed service worker controls page',30000);
    const initialScroll=await evaluate(()=>{const s=document.querySelector('#scroller');s.scrollLeft=160;s.scrollTop=90;return [s.scrollLeft,s.scrollTop]});
    assert(initialScroll[0]>0,'mobile matrix scrolls horizontally');
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelectorAll('#chart button[data-s]').length===411&&!document.querySelector('#chart').hidden),'matrix reload ready');
    const restoredScroll=await evaluate(()=>{const s=document.querySelector('#scroller');return [s.scrollLeft,s.scrollTop]});
    assert(restoredScroll.every((v,i)=>Math.abs(v-initialScroll[i])<=1),'immediate F5 retains matrix scroll: '+JSON.stringify({initialScroll,restoredScroll}));
    const quizScroll=await evaluate(()=>{
      const s=document.querySelector('#scroller');s.scrollLeft=244;s.scrollTop=124;
      const position=[s.scrollLeft,s.scrollTop];
      document.querySelector('#quizOpen').click();
      if(!document.querySelector('#quizDialog').open)throw Error('Quiz did not open');
      const saved=JSON.parse(localStorage.getItem(VIEW_PREF_KEY));
      return {position,saved:[saved.scrollLeft,saved.scrollTop]};
    });
    assert.notDeepEqual(quizScroll.position,initialScroll,'new matrix position before quiz');
    assert.deepEqual(quizScroll.saved,quizScroll.position,'quiz commits scroll synchronously before debounce');
    await reloadStudyPage();
    assert.deepEqual(await evaluate(()=>{
      const s=document.querySelector('#scroller');
      return [s.scrollLeft,s.scrollTop,document.querySelector('#quizDialog').open,session===null];
    }),[...quizScroll.position,false,true],'reload during quiz returns to the chart without starting playback');
    await evaluate(()=>{const s=document.querySelector('#scroller');s.scrollLeft=0;s.scrollTop=0});
    assert(await evaluate(()=>document.querySelector('#player').hidden&&!document.querySelector('#mobileMatches .selected')&&!document.querySelector('#stopControl')&&!document.querySelector('#undoFavorite')),'startup is unselected, removed controls absent');
    const copyright=await evaluate(()=>{
      const footer=document.querySelector('.footer'),year=document.querySelector('#copyrightYear'),expected=String(new Date().getFullYear());
      const initial=year.textContent===expected&&footer.textContent.trim()==='© '+expected+' Phan Văn Thắng';
      updateCopyrightYear(new Date(2031,0,1));
      const future=year.textContent==='2031';
      window.dispatchEvent(new Event('pageshow'));
      return {initial,future,restored:year.textContent===expected,noFooterLinks:!footer.querySelector('a'),
        license:document.querySelector('#settingsPanel .settings-license a.settings-license-link')?.href.endsWith('/pinyin/human-audio/ATTRIBUTION.md')===true};
    });
    assert(Object.values(copyright).every(Boolean),'copyright uses current local year, refreshes cached pages, and preserves source in settings: '+JSON.stringify(copyright));
    assert(await evaluate(()=>!document.querySelector('#prevSyllable,#nextSyllable,.syllable-step')),'manual previous/next arrows removed');
    await evaluate(()=>document.querySelector('#workspaceListOpen').click());
    assert(await evaluate(()=>document.querySelector('#viewSelect').hidden&&document.querySelector('#workspaceListTab').dataset.active==='true'&&document.querySelector('#workspaceViews').querySelectorAll('button').length===3&&document.querySelector('#workspaceListOpen').hidden&&!document.querySelector('#groupJump').hidden&&document.querySelector('#workspaceListTab select')===document.querySelector('#groupJump')&&document.querySelector('#groupJump').value===''&&document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#player').hidden),'explicit List entry opens all initials without autoplay');
    const styles=await evaluate(()=>{
      const read=s=>{const el=document.querySelector(s),c=getComputedStyle(el);return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]};
      return {listen:read('#playControl'),settings:read('#settingsToggle'),quiz:read('#quizOpen'),tile:read('#mobileMatches .mobile-syllable'),select:read('#viewSelect'),search:read('#query'),page:getComputedStyle(document.documentElement).backgroundColor,header:getComputedStyle(document.querySelector('#chart thead th')).backgroundColor};
    });
    assert(await evaluate(async()=>{const link=document.querySelector('link[rel="icon"]');const img=new Image();img.src=link.href;await img.decode();return img.naturalWidth===64&&img.naturalHeight===64}),'embedded avatar favicon decodes at 64x64');
    const palettes={"settings":["rgb(33, 33, 33)","rgb(236, 236, 236)","rgb(66, 66, 66)","1px","11px"],"nav":["rgb(33, 33, 33)","rgb(236, 236, 236)","rgb(66, 66, 66)","1px","11px"],"transfer":["rgb(33, 33, 33)","rgb(236, 236, 236)","rgb(66, 66, 66)","1px","11px"],"exam":["rgb(33, 33, 33)","rgb(236, 236, 236)","rgb(66, 66, 66)","1px","11px"],"listen":["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(104, 104, 104)","1px","11px"]};
    const checkRole=(style,role,label,disabled=false,radius='11px')=>{
      const expected=[...palettes[role].slice(0,4),radius];
      if(disabled)expected[1]='rgb(146, 146, 146)';
      assert.deepEqual(style.slice(0,5),expected,label+' palette');
      assert.equal(style[5],'none',label+' flat button surface');
    };
    assert.deepEqual(styles.listen,['rgb(33, 33, 33)','rgb(146, 146, 146)','rgb(66, 66, 66)','1px','999px','none'],'disabled listen palette');
    checkRole(styles.settings,'settings','settings',false,'999px');
    checkRole(styles.quiz,'exam','quiz entry',false,'999px');
    assert.notEqual(styles.listen[1],styles.settings[1],'disabled action contrasts with enabled secondary controls');
    assert.equal(styles.settings[0],styles.quiz[0],'secondary controls share a neutral surface');
    assert.deepEqual(styles.tile.slice(0,4),['rgb(33, 33, 33)','rgb(236, 236, 236)','rgba(0, 0, 0, 0)','1px'],'ordinary list syllable uses a borderless black surface');
    assert.deepEqual(styles.select.slice(0,3),["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"],'neutral view selector');
    assert.equal(styles.search[0],'rgb(48, 48, 48)','neutral dark search');
    const fieldFeedback=await evaluate(async()=>{
      const el=document.querySelector('#query'),icon=document.querySelector('.search-icon'),select=document.querySelector('#viewSelect');
      const before=el.getBoundingClientRect(),idle=getComputedStyle(el).borderTopColor;
      el.focus({preventScroll:true});
      await new Promise(resolve=>setTimeout(resolve,220));
      const focused=getComputedStyle(el),after=el.getBoundingClientRect();
      const result={focusMarker:el.hasAttribute('data-field-focused'),ring:focused.boxShadow==='none'&&focused.borderTopColor==='rgb(153, 195, 255)'&&idle!==focused.borderTopColor,active:focused.backgroundColor==='rgb(48, 48, 48)',stable:before.width===after.width&&before.height===after.height,icon:getComputedStyle(icon).color===focused.borderTopColor,reduced:focused.transitionDuration==='0s',select:getComputedStyle(select).backgroundImage.includes('data:image/svg+xml'),font:parseFloat(focused.fontSize)>=16};
      el.blur();return result;
    });
    assert(Object.values(fieldFeedback).every(Boolean),'focus feedback is visible, stable, offline and reduced-motion safe: '+JSON.stringify(fieldFeedback));
    const selectRoles=await evaluate(()=>Object.fromEntries(['viewSelect','playScope','source','speed','practiceOrderMode'].map(id=>{
      const c=getComputedStyle(document.getElementById(id));return [id,[c.backgroundColor,c.color,c.borderTopColor]];
    })));
    assert.deepEqual(selectRoles,{
      viewSelect:["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"],
      playScope:["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"],
      source:["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"],
      speed:["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"],
      practiceOrderMode:["rgb(48, 48, 48)","rgb(236, 236, 236)","rgb(66, 66, 66)"]
    },'all select roles use the shared neutral field palette');
    assert.equal(await evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark','Pinyin native controls use dark color scheme');
    assert.equal(styles.page,'rgb(33, 33, 33)','charcoal workspace background');
    assert.equal(styles.header,'rgb(47, 47, 47)','blue initial header');
    assert.deepEqual(await evaluate(()=>['.topbar','.footer','.chart-toolbar','.chart-card','#workspaceViews','.group-title'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor)),
      ['rgb(23, 23, 23)','rgb(23, 23, 23)','rgb(33, 33, 33)','rgb(33, 33, 33)','rgb(23, 23, 23)','rgb(33, 33, 33)'],
      'frame, study navigation, list canvas and sticky group header use coordinated opaque surfaces');
    const paletteContrast=await evaluate(()=>{
      const linear=n=>{n/=255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4};
      const lum=color=>color.match(/\d+(?:\.\d+)?/g).slice(0,3).map(Number).reduce((v,n,i)=>v+linear(n)*[.2126,.7152,.0722][i],0);
      const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
      return ['#settingsToggle','#quizOpen','#playControl','#playScope','#workspaceListTab','#workspaceMatrixTab','.mobile-syllable','#query','.group-title','#chart thead th','#chart tbody th','.nav','.footer'].map(selector=>{
        const node=document.querySelector(selector),c=getComputedStyle(node);
        let parent=node,bg=c.backgroundColor;
        while(parent.parentElement&&bg==='rgba(0, 0, 0, 0)'){parent=parent.parentElement;bg=getComputedStyle(parent).backgroundColor}
        return {selector,ratio:contrast(c.color,bg)};
      });
    });
    assert(paletteContrast.every(c=>c.ratio>=4.5),'function and learning palette text contrast: '+JSON.stringify(paletteContrast));
    const semanticColors=await evaluate(()=>{
      const root=getComputedStyle(document.documentElement);
      const correct=document.createElement('button'),wrong=document.createElement('button'),host=document.createElement('div');
      host.className='quiz-answers';correct.className='function-button quiz-correct';wrong.className='function-button quiz-wrong';
      host.hidden=true;host.append(correct,wrong);document.body.append(host);
      try{return {accent:root.getPropertyValue('--accent').trim(),star:root.getPropertyValue('--star').trim(),correct:getComputedStyle(correct).color,wrong:getComputedStyle(wrong).color,quiz:getComputedStyle(document.querySelector('#quizOpen')).color};}
      finally{host.remove()}
    });
    assert.deepEqual(semanticColors,{accent:'#ececec',star:'#dfbd70',correct:'rgb(157, 198, 173)',wrong:'rgb(223, 163, 157)',quiz:'rgb(236, 236, 236)'},'blue actions, yellow saved state, green success, red error');
    // Exercise the delegated click feedback without opening dialogs or playing audio.
    const testFunctionPulse=async()=>evaluate(()=>{
      const a=document.querySelector('#settingsToggle'),b=document.querySelector('#quizOpen'),disabled=document.querySelector('#playControl');
      const originalA=a.onclick,originalB=b.onclick;
      const pulses=el=>el.getAnimations().filter(x=>x.id==='pvt-function-feedback');
      try{
        a.onclick=null;b.onclick=null;
        const before=[a.offsetWidth,a.offsetHeight];
        a.click();const first=pulses(a)[0];
        a.click();const second=pulses(a);
        b.click();const next=pulses(b);
        const oldCleared=pulses(a).length===0;
        const keyframes=first?.effect.getKeyframes()||[];
        const innerOnly=!first||first.effect.getTiming().duration===190&&keyframes.every(f=>!('scale' in f)&&!('transform' in f)&&/\binset\b/.test(f.boxShadow.split(/,(?![^(]*\))/)[0]));
        // Dispatch on a disabled control to verify it never starts feedback.
        disabled.dispatchEvent(new MouseEvent('click',{bubbles:true}));
        const after=[a.offsetWidth,a.offsetHeight];
        return {first:!!first,repeated:second.length===1&&second[0]!==first,next:next.length===1,
          oldCleared,innerOnly,disabled:pulses(disabled).length===0,stable:before[0]===after[0]&&before[1]===after[1]};
      }finally{a.onclick=originalA;b.onclick=originalB}
    });
    assert.deepEqual(await testFunctionPulse(),{first:false,repeated:false,next:false,oldCleared:true,innerOnly:true,disabled:true,stable:true},'function buttons respect reduced motion');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    assert.deepEqual(await testFunctionPulse(),{first:false,repeated:false,next:false,oldCleared:true,innerOnly:true,disabled:true,stable:true},'inner-only click feedback replays cleanly without scaling or changing layout');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await evaluate(()=>document.querySelector('#settingsToggle').click());
    assert.deepEqual(await evaluate(()=>['.settings-screen','.settings-header','.settings-card[aria-labelledby="settingsAudioTitle"]','#transferSection','.settings-card[aria-labelledby="settingsPrintTitle"]','.transfer-group','.transfer-qr'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor)),
      ['rgb(33, 33, 33)','rgb(23, 23, 23)','rgb(33, 33, 33)','rgb(33, 33, 33)','rgb(48, 48, 48)','rgb(33, 33, 33)','rgb(255, 255, 255)'],
      'settings palette partitions audio, transfer and printing while keeping the QR white');
    const settingsStyles=await evaluate(()=>['#settingsClose','#print','#transferGenerate','#transferCopy','#transferImport'].map(s=>{const el=document.querySelector(s),c=getComputedStyle(el);return {id:s,disabled:el.disabled,style:[c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow],opacity:c.opacity}}));
    for(const s of settingsStyles){
      if(s.id==='#transferImport') {
        assert.deepEqual(s.style,s.disabled?['rgb(56, 56, 56)','rgb(180, 180, 180)','rgb(66, 66, 66)','1px','999px','none']:['rgb(255, 255, 255)','rgb(13, 13, 13)','rgb(255, 255, 255)','1px','999px','none'],'transfer import primary action palette');
      } else checkRole(s.style,s.id==='#settingsClose'?'nav':s.id==='#print'?'settings':'transfer',s.id,s.disabled);
      if(s.disabled)assert.equal(s.opacity,'0.55','disabled action opacity '+s.id);
    }
    await evaluate(()=>{window.dispatchEvent(new Event('focus'));window.dispatchEvent(new PageTransitionEvent('pageshow'))});
    assert.deepEqual(errors,[],'focus and pageshow have no stale backup function calls');
    assert(await evaluate(()=>{
      const d=document.querySelector('#settingsPanel'),r=d.getBoundingClientRect();
      return d.matches(':modal')&&r.x===0&&r.y===0&&Math.abs(r.width-innerWidth)<2&&Math.abs(r.height-innerHeight)<2
        &&[document.elementFromPoint(4,4),document.elementFromPoint(innerWidth-4,innerHeight-4)].every(el=>d.contains(el))
        &&getComputedStyle(d.querySelector('.settings-content')).animationName==='none';
    }),'mobile settings covers learning view, native modal and reduced-motion safe');
    // The header and scrolling content are separate, including large-text and
    // short landscape layouts. Keyboard focus must not hide behind the header.
    for(const [width,height,scale] of [[320,568,1],[390,844,1.25],[667,375,1],[1280,800,1]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=844});
      await until(()=>evaluate(w=>innerWidth===w,width),'settings viewport '+width);
      const layout=await evaluate(scale=>{
        const root=document.documentElement,d=document.querySelector('#settingsPanel'),header=d.querySelector('.settings-header'),
          content=d.querySelector('.settings-content'),send=document.querySelector('#transferSend'),receive=document.querySelector('#transferReceive'),
          field=document.querySelector('#transferInput'),font=root.style.fontSize,sendOpen=send.open,receiveOpen=receive.open;
        const oldTop=content.scrollTop;
        try{
          root.style.fontSize=(scale*100)+'%';send.open=true;receive.open=true;
          content.scrollTop=0;
          const before=header.getBoundingClientRect(),cr=content.getBoundingClientRect();
          field.focus({preventScroll:true});field.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'});
          const after=header.getBoundingClientRect(),r=field.getBoundingClientRect(),sc=getComputedStyle(content);
          return {headerStable:Math.abs(before.top-after.top)<1&&Math.abs(before.bottom-after.bottom)<1,
            separate:cr.top>=before.bottom-.5&&getComputedStyle(d).overflowY==='hidden'&&sc.overflowY==='auto',
            focused:document.activeElement===field&&r.top>=after.bottom-.5&&r.top<cr.bottom,
            scrollable:content.scrollHeight<=content.clientHeight+1||content.scrollTop>0||field.getBoundingClientRect().bottom<=cr.bottom+.5,
            fits:content.scrollWidth<=content.clientWidth+1&&d.scrollWidth<=d.clientWidth+1,
            targets:[...d.querySelectorAll('.transfer-group summary')].every(el=>el.getBoundingClientRect().height>=43.99),
            font:parseFloat(getComputedStyle(field).fontSize)};
        }finally{root.style.fontSize=font;send.open=sendOpen;receive.open=receiveOpen;content.scrollTop=oldTop;document.querySelector('#settingsClose').focus({preventScroll:true})}
      },scale);
      assert(layout.headerStable&&layout.separate&&layout.focused&&layout.scrollable&&layout.fits&&layout.targets&&layout.font>=16,'settings independent scrolling and touch targets '+width+'x'+height+' @ '+scale+': '+JSON.stringify(layout));
    }
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await until(()=>evaluate(()=>innerWidth===390),'restore settings portrait viewport');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const surfaceMotion=await evaluate(()=>{
      const d=document.querySelector('#settingsPanel'),content=d.querySelector('.settings-content'),details=document.querySelector('#transferSend'),before=d.getBoundingClientRect(),wasOpen=details.open;
      try{
        details.open=true;const after=d.getBoundingClientRect(),expanded=getComputedStyle(details.querySelector('.transfer-content')),surface=getComputedStyle(content);
        return {modal:d.matches(':modal'),stable:before.x===after.x&&before.y===after.y&&before.width===after.width&&before.height===after.height,
          fade:surface.animationName==='none',expanded:expanded.animationName==='none',duration:surface.animationDuration==='0s'};
      }finally{details.open=wasOpen}
    });
    assert(Object.values(surfaceMotion).every(Boolean),'settings and transfer reveal without moving the modal: '+JSON.stringify(surfaceMotion));
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    const saveRetry=await evaluate(()=>{
      const speed=document.querySelector('#speed'),source=document.querySelector('#source'),notice=document.querySelector('#settingsSaveStatus'),original=Storage.prototype.setItem;
      try{
        const base=JSON.parse(localStorage.getItem(PREF_KEY)||'null')||currentPreferences();
        Storage.prototype.setItem=function(k,v){if(k===PREF_KEY)throw new DOMException('Test quota','QuotaExceededError');return original.call(this,k,v)};
        speed.value='0.8';speed.dispatchEvent(new Event('change',{bubbles:true}));
        const failed=notice.classList.contains('error')&&!notice.classList.contains('success')&&pendingStudySettings.has('speed');
        original.call(localStorage,PREF_KEY,JSON.stringify({...base,source:'offline',speed:'1'}));
        onStoredPracticeChange({key:PREF_KEY});
        const merged=source.value==='offline'&&speed.value==='0.8'&&notice.classList.contains('error')&&!notice.classList.contains('success');
        Storage.prototype.setItem=original;refreshStoredPractice();
        const retried=notice.classList.contains('success')&&!notice.classList.contains('error')&&JSON.parse(localStorage.getItem(PREF_KEY)).speed==='0.8'&&!pendingStudySettings.size;
        return {failed,merged,retried};
      }finally{Storage.prototype.setItem=original}
    });
    assert.deepEqual(saveRetry,{failed:true,merged:true,retried:true},'settings error remains through remote merge and clears only after successful retry');
    await evaluate(()=>{for(const [id,val] of [['source','offline'],['speed','0.65'],['practiceOrderMode','shuffle']]){const el=document.getElementById(id);el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}))}document.querySelector('#transferSend').open=true});
    await until(()=>evaluate(()=>{const list=JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'));return list.length>=2&&list[0].preferences.speed==='0.65'&&list[0].state.practiceOrder==='shuffle'}),'automatic settings backup without pressing save');
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelector('#settingsPanel').matches(':modal')&&document.querySelector('#practiceOrderMode').value==='shuffle'),'F5 preserves settings screen and order before restore');
    assert.deepEqual(await evaluate(()=>[document.querySelector('#source').value,document.querySelector('#speed').value,document.querySelector('#practiceOrderMode').value ]),['offline','0.65','shuffle'],'F5 preserves every settings choice');
    assert(await evaluate(()=>!JSON.parse(localStorage.getItem('pvt-pinyin-preferences-v2')).restoreId),'ordinary settings need no backup import');
    assert(await evaluate(()=>JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1')).length>=2),'automatic backup history survives F5');
    await evaluate(()=>{for(const [id,val] of [['source','human'],['speed','1'],['practiceOrderMode','ordered']]){const el=document.getElementById(id);el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}))}document.querySelector('#transferSend').open=false;document.querySelector('#settingsClose').click()});
    assert(await evaluate(()=>!document.querySelector('#settingsPanel').open&&document.querySelector('#settingsToggle').getAttribute('aria-expanded')==='false'),'back returns to learning');
    assert(await evaluate(()=>document.querySelector('#viewSelect').value==='list'&&document.querySelector('#groupJump').value===''&&document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#player').hidden),'ordinary reload retains explicitly selected List without autoplay');
    for(const method of ['button','escape']){
      await evaluate(()=>{const b=document.querySelector('#settingsToggle');b.focus();b.click()});
      assert(await evaluate(()=>document.activeElement===document.querySelector('#settingsClose')),'settings initial focus');
      if(method==='button')await evaluate(()=>document.querySelector('#settingsClose').click());
      else{
        await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
        await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
      }
      await until(()=>evaluate(()=>!document.querySelector('#settingsPanel').open&&document.activeElement===document.querySelector('#settingsToggle')),'settings restores opener focus: '+method);
    }
    const filterGroup=value=>evaluate(v=>{const s=document.querySelector('#groupJump');s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));return [...document.querySelectorAll('#mobileMatches .syllable-group')].map(g=>g.dataset.initial)},value);
    assert.deepEqual(await filterGroup('m'),['m'],'selecting m shows only m');
    assert(await evaluate(()=>!document.querySelector('#workspaceListTab').getAnimations().some(a=>a.id==='pvt-function-feedback')),'native filter respects reduced motion');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const navigationPulse=await evaluate(()=>{
      const matrix=document.querySelector('#workspaceMatrixTab'),tab=document.querySelector('#workspaceListTab'),picker=document.querySelector('#groupJump');
      const pulses=el=>el.getAnimations().filter(a=>a.id==='pvt-function-feedback');
      const choose=value=>{picker.value=value;picker.dispatchEvent(new Event('change',{bubbles:true}))};
      matrix.click();const first=pulses(matrix)[0];
      const opener=document.querySelector('#workspaceListOpen');
      const inactive=!opener.hidden&&!opener.disabled&&picker.hidden&&picker.disabled;
      opener.focus();opener.click();
      const entered=opener.hidden&&opener.disabled&&!picker.hidden&&!picker.disabled&&picker.value===''&&document.activeElement===picker&&document.querySelectorAll('#mobileMatches button[data-s]').length===411;
      const enterPulse=pulses(tab).length===0;
      choose('n');const second=pulses(tab)[0];
      choose('m');const latest=pulses(tab);
      return {inactive,entered,enterPulse,matrix:!first,filter:!second,repeat:latest.length===0,
        previousCleared:pulses(matrix).length===0,innerOnly:latest.length===0,
        correct:tab.dataset.active==='true'&&picker.value==='m'&&[...document.querySelectorAll('#mobileMatches .syllable-group')].every(g=>g.dataset.initial==='m')&&document.querySelector('#player').hidden};
    });
    assert(Object.values(navigationPulse).every(Boolean),'view and native group selection share one replayable inset pulse: '+JSON.stringify(navigationPulse));
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await until(()=>evaluate(()=>!document.querySelector('#workspaceListTab').getAnimations().some(a=>a.id==='pvt-function-feedback')),'changing to reduced motion cancels tab pulse');
    const activeFilter=await evaluate(()=>{
      const f=document.querySelector('#groupJump');f.blur();const c=getComputedStyle(document.querySelector('#workspaceListTab'));
      return {active:f.dataset.filtered,fill:c.backgroundColor,ink:c.color,edge:c.borderTopColor,caption:document.querySelector('#workspaceListGroup').textContent};
    });
    assert(activeFilter.active==='true'&&activeFilter.fill==='rgb(48, 48, 48)'&&activeFilter.ink==='rgb(236, 236, 236)'&&activeFilter.edge==='rgb(66, 66, 66)'&&/^m \(\d+\)$/.test(activeFilter.caption),'active combined tab displays blue selection and group count');
    assert(await evaluate(()=>{const s=document.querySelector('#groupJump');return s.closest('#workspaceListTab')&&s.value==='m'&&!s.hidden&&!s.disabled&&s.options[0].textContent==='Tất cả thanh mẫu'&&document.querySelector('#player').hidden}),'filter belongs to list toolbar; selected group retained, no automatic playback');
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
    await until(()=>evaluate(()=>!matchMedia('(max-width:760px), (max-width:1000px) and (pointer:coarse)').matches),'desktop viewport entered');
    assert(await evaluate(()=>document.querySelector('#workspaceListTab').dataset.active==='true'&&document.querySelector('#groupJump').value==='m'&&[...document.querySelectorAll('#mobileMatches .syllable-group')].map(g=>g.dataset.initial).join()==='m'),'explicit group selection survives desktop resize');
    const integratedFilter=async (label,stress=false)=>{
      const results=await evaluate(stress=>{
        const rect=el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
        const tab=document.querySelector('#workspaceListTab'),picker=document.querySelector('#groupJump'),caption=document.querySelector('#workspaceListGroup'),favorite=document.querySelector('#workspaceFavoriteTab');
        const original={text:caption.textContent,hidden:caption.hidden,active:tab.dataset.active,favorite:favorite.textContent,x:scrollX,y:scrollY};
        const check=(name)=>{
          // On short stacked landscape, scroll the real control into the viewport.
          let r=rect(tab);
          if(r.top<0||r.bottom>innerHeight)tab.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
          const control=picker.hidden?document.querySelector('#workspaceListOpen'):picker;
          r=rect(tab);const p=rect(control),q=rect(document.querySelector('#quizOpen'));
          const fills=control.parentElement===tab&&['left','right','top','bottom'].every(k=>Math.abs(r[k]-p[k])<=1)&&p.height>=43.99&&r.height>=43.99;
          const noOverlap=q.left>=r.right-1&&q.left>=p.right-1;
          const points=[[r.left+2,r.top+2],[r.right-2,r.top+2],[r.left+2,r.bottom-2],[r.right-2,r.bottom-2],[(r.left+r.right)/2,(r.top+r.bottom)/2]];
          const hitTargets=points.map(([x,y])=>{
            const el=document.elementFromPoint(x,y);
            return {x,y,target:el?.id||el?.tagName||null,ok:el===control};
          });
          const fit=[...document.querySelectorAll('.workspace-tab')].every(b=>b.scrollWidth<=b.clientWidth+2&&b.getBoundingClientRect().height>=43.99);
          const hit=hitTargets.every(t=>t.ok);
          return {name,ok:fills&&noOverlap&&hit&&fit,fills,noOverlap,fit,hit,tab:r,picker:p,quiz:q,viewport:[innerWidth,innerHeight],hitTargets};
        };
        try{
          const result=[check('actual')];
          if(stress){
            favorite.textContent='Âm khó (1644)';tab.dataset.active='true';
            for(const text of ['', 'zh (21)', 'm (0)', '∅ (12)']){
              caption.textContent=text;caption.hidden=!text;result.push(check(text||'all groups'));
            }
          }
          return result;
        }finally{caption.textContent=original.text;caption.hidden=original.hidden;tab.dataset.active=original.active;favorite.textContent=original.favorite;window.scrollTo(original.x,original.y)}
      },stress);
      assert(results.every(r=>r.ok),label+': '+JSON.stringify(results.filter(r=>!r.ok)));
    };
    await integratedFilter('desktop native picker fills the single list tab');
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await until(()=>evaluate(()=>innerWidth===390),'portrait viewport restored');
    await integratedFilter('mobile native picker remains inside list tab without a separate row');
    assert(await evaluate(()=>document.querySelector('#groupJump').value==='m'),'mobile retains group selection');
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelector('#viewSelect').value==='list'&&document.querySelector('#groupJump').value==='m'&&document.querySelectorAll('#mobileMatches .syllable-group').length===1),'reload remembers last group');
    assert(await evaluate(()=>document.querySelector('#mobileMatches .syllable-group').dataset.initial==='m'&&document.querySelector('#player').hidden),'filtered List returns without selection or playback');
    const mItems=await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].map(b=>b.dataset.s));
    assert(mItems.length>0&&mItems.every(s=>s.startsWith('m')),'only m syllables visible');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ni';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>!document.querySelector('#empty').hidden&&!document.querySelector('#groupJump').hidden&&document.querySelector('#groupJump').value==='m'),'zero search results retain group filter');
    const noticeStyles=await evaluate(()=>{
      const node=document.querySelector('#status'),empty=document.querySelector('#empty'),old={text:node.textContent,hidden:node.hidden,cls:node.className};
      const read=el=>{const c=getComputedStyle(el),r=el.getBoundingClientRect();return {fill:c.backgroundColor,ink:c.color,edge:c.borderInlineStartColor,stripe:c.borderInlineStartWidth,fit:r.left>=-1&&r.right<=document.documentElement.clientWidth+1&&el.scrollWidth<=el.clientWidth+1}};
      try{
        const warning=read(empty);
        node.hidden=false;node.textContent='Thông báo kiểm thử '+('âm tiết '.repeat(24))+'PVT'+('x'.repeat(150));
        node.className='status';const info=read(node);
        node.className='status success';const success=read(node);
        node.className='status success error';const error=read(node);
        node.textContent='';node.className='status';const emptyQuiet=getComputedStyle(node).paddingTop==='0px'&&getComputedStyle(node).borderTopWidth==='0px';
        node.hidden=true;const hidden=node.getBoundingClientRect().height===0;
        return {info,success,error,warning,emptyQuiet,hidden,live:node.getAttribute('aria-live')==='polite'&&node.getAttribute('aria-atomic')==='true'&&empty.getAttribute('role')==='status'};
      }finally{node.textContent=old.text;node.hidden=old.hidden;node.className=old.cls}
    });
    const noticePalette={info:['rgb(23, 23, 23)','rgb(180, 180, 180)','rgb(85, 85, 85)'],success:['rgb(23, 23, 23)','rgb(168, 213, 186)','rgb(99, 139, 115)'],error:['rgb(23, 23, 23)','rgb(223, 163, 157)','rgb(163, 110, 105)'],warning:['rgb(23, 23, 23)','rgb(214, 189, 136)','rgb(155, 132, 88)']};
    for(const [kind,colors] of Object.entries(noticePalette)){
      const n=noticeStyles[kind];
      assert.deepEqual([n.fill,n.ink,n.edge],colors,'notice palette '+kind);
      assert.equal(n.stripe,'2px','notice accent width '+kind);
      assert(n.fit,'notice wraps without horizontal overflow '+kind);
    }
    assert(noticeStyles.emptyQuiet&&noticeStyles.hidden&&noticeStyles.live,'empty and hidden notices remain quiet; live region is preserved');
    const noticeLifecycle=await evaluate(()=>{
      const n=document.querySelector('#status');
      try{
        status('Đã lưu thử',false,false,'success');const green=n.classList.contains('success')&&studyNoticeTimer!==null;
        status('Lỗi kiểm thử',true);const red=n.classList.contains('error')&&!n.classList.contains('success')&&studyNoticeTimer===null;
        status('Âm thanh thường',false,true);const preserved=!n.hidden&&n.textContent==='Lỗi kiểm thử';
        clearStudyNotice();status('Thanh nhẹ chưa có mẫu.',false,false,'warning');
        const warning=n.classList.contains('warning')&&getComputedStyle(n).color==='rgb(214, 189, 136)'&&studyNoticeTimer===null;
        clearStudyNotice();status('Thông tin kiểm thử');
        const info=!n.classList.contains('warning')&&studyNoticeTimer!==null;
        clearStudyNotice();status('Âm thanh thường',false,true);
        const quiet=n.hidden&&n.textContent==='Âm thanh thường'&&studyNoticeTimer===null;
        status('Hoàn thành lượt luyện: đã nghe 4/4 lượt.',false,true,'success');
        const completed=!n.hidden&&n.classList.contains('success')&&studyNoticeTimer!==null;
        status('Đã đánh dấu mǎ.',false,false,'success');status('Hoàn thành lượt luyện: đã nghe 4/4 lượt.',false,true,'success');
        const markPreserved=n.textContent==='Đã đánh dấu mǎ.';
        return {green,red,preserved,warning,info,quiet,completed,markPreserved};
      }finally{clearStudyNotice()}
    });
    assert(Object.values(noticeLifecycle).every(Boolean),'actual notices distinguish warnings, errors, transient feedback and quiet audio: '+JSON.stringify(noticeLifecycle));
    const filterCounts=await evaluate(()=>{const f=document.querySelector('#groupJump');return {m:[...f.options].find(o=>o.value==='m').text,n:[...f.options].find(o=>o.value==='n').text,length:f.options.length}});
    assert(filterCounts.m==='m (0)'&&/^n \([1-9]\d*\)$/.test(filterCounts.n)&&filterCounts.length>20,'group labels show counts matching search, including zero');
    assert.deepEqual(await filterGroup('n'),['n'],'switching to a matching group immediately shows results');
    assert(await evaluate(()=>document.querySelector('#query').value==='ni'&&document.querySelector('#player').hidden&&document.querySelector('#empty').hidden&&[...document.querySelectorAll('#mobileMatches button[data-s]')].every(b=>b.dataset.s.startsWith('n')&&b.dataset.s.includes('ni'))),'query stays applied without auto playback');
    assert.deepEqual(await filterGroup('m'),[],'switch back to an empty group without losing query');
    await evaluate(()=>document.querySelector('#clearQuery').click());
    assert.deepEqual(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].map(b=>b.dataset.s)),mItems,'clear query keeps initial group');
    assert.equal(await evaluate(()=>[...document.querySelector('#groupJump').options].find(o=>o.value==='m').text),'m ('+mItems.length+')','clearing search restores full count');
    assert.deepEqual(await filterGroup('zh'),['zh'],'zh is separate from z');
    assert(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-s]')].every(b=>b.dataset.s.startsWith('zh'))),'exact digraph group');
    assert.deepEqual(await filterGroup('∅'),['∅'],'no-initial group supported');
    await filterGroup('');
    assert(await evaluate(()=>document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#player').hidden),'all restores complete list');
    const clearedFilter=await evaluate(()=>{
      const f=document.querySelector('#groupJump');f.blur();const c=getComputedStyle(document.querySelector('#workspaceListTab'));
      return {active:f.dataset.filtered,fill:c.backgroundColor,ink:c.color,edge:c.borderTopColor,captionHidden:document.querySelector('#workspaceListGroup').hidden};
    });
    assert.deepEqual(clearedFilter,{active:'false',fill:'rgb(48, 48, 48)',ink:'rgb(236, 236, 236)',edge:'rgb(66, 66, 66)',captionHidden:true},'all groups retain active list tab without group caption');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ＭＡ ３';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'typing alone does not select');
    const pastedSearch=await evaluate(()=>{
      const q=document.querySelector('#query'),before=document.querySelector('#mobileMatches button[data-s="ma"]');
      q.value='\u2066m\u200bǎ\u2069';q.dispatchEvent(new Event('input',{bubbles:true}));
      return {sameNode:before===document.querySelector('#mobileMatches button[data-s="ma"]'),tone:parseQuery(q.value).tone,hidden:document.querySelector('#player').hidden};
    });
    assert.deepEqual(pastedSearch,{sameNode:true,tone:3,hidden:true},'copied Pinyin matches equivalent search without rebuilding or autoplay');
    const firstStar=await evaluate(()=>{
      document.querySelector('#mobileMatches button[data-s="ma"]').click();
      const star=document.querySelector('#favoriteToggle'),notice=document.querySelector('#status');
      const playing=Boolean(session);
      star.click();
      const added=star.getAttribute('aria-pressed')==='true'&&!notice.hidden&&notice.classList.contains('success')&&notice.textContent.includes('Đã đánh dấu mǎ');
      status('Routine playback',false,true);
      const preserved=!notice.hidden&&notice.textContent.includes('Đã đánh dấu mǎ');
      star.click();
      const removed=star.getAttribute('aria-pressed')==='false'&&!notice.hidden&&notice.classList.contains('success')&&notice.textContent.includes('Đã bỏ đánh dấu mǎ');
      clearStudyNotice();
      return {playing,added,preserved,removed};
    });
    assert.deepEqual(firstStar,{playing:true,added:true,preserved:true,removed:true},'first mark and unmark confirm immediately during pronunciation; quiet audio preserves notice');
    await until(()=>evaluate(()=>!document.querySelector('#player').hidden&&document.querySelector('#large').textContent==='mǎ'),'first tap selects exact tone');
    assert(await evaluate(()=>document.querySelector('#status').hidden),'normal playback does not add a text row');
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')&&document.querySelector('#player').dataset.playback==='idle'&&document.querySelector('#status').hidden&&document.querySelector('#status').getBoundingClientRect().height===0),'human clip ended',20000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='offline';source.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#toneGrid button[data-tone="3"]').click()});
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng máy')&&document.querySelector('#player').dataset.playback==='idle'&&document.querySelector('#status').hidden&&document.querySelector('#status').getBoundingClientRect().height===0),'real machine clip ended',40000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='human';source.dispatchEvent(new Event('change',{bubbles:true}))});
    const blockedScript=await evaluate(async()=>{
      const path='audio/ui-123-test-missing.js',original=document.head.appendChild;
      try{
        document.head.appendChild=function(node){if(node.src.endsWith(path))throw Error('Test script append blocked');return original.call(this,node)};
        let rejected=false;try{await loadScript(path,()=>false)}catch(_){rejected=true}
        return {rejected,cleared:!audioLoads.has(path),detached:!document.querySelector('script[src$="ui-123-test-missing.js"]')};
      }finally{document.head.appendChild=original}
    });
    assert.deepEqual(blockedScript,{rejected:true,cleared:true,detached:true},'blocked audio script releases its in-flight entry and DOM node');
    const retainedTones=await evaluate(()=>{
      const grid=document.querySelector('#toneGrid'),buttons=[...grid.querySelectorAll('button')],old=selected,oldTone=tone,query=document.querySelector('#query'),oldQuery=query.value;
      // Keep the focus on a real tone control while switching to another visible syllable.
      query.value='';render();buttons[2].focus();
      selected='ni';tone=3;updateDetail();
      const current=[...grid.querySelectorAll('button')],result={same:current.every((button,i)=>button===buttons[i]),focus:document.activeElement===buttons[2],label:buttons[2].querySelector('strong').textContent,aria:buttons[2].getAttribute('aria-label')};
      selected=old;tone=oldTone;query.value=oldQuery;render(true);query.blur();buttons[2].blur();
      return result;
    });
    assert.deepEqual(retainedTones,{same:true,focus:true,label:'nǐ',aria:'Nghe nǐ (thanh 3)'},'switching syllables preserves four tone controls, focus and labels');
    const selectedStyles=await evaluate(()=>['#mobileMatches .selected','#toneGrid button[aria-pressed="true"]'].map(s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor]}));
    assert.deepEqual(selectedStyles[0],['rgb(48, 59, 73)','rgb(190, 214, 250)','rgba(0, 0, 0, 0)'],'list selection uses dark blue');
    assert.deepEqual(selectedStyles[1],['rgb(41, 41, 41)','rgb(190, 214, 250)','rgba(0, 0, 0, 0)'],'tone selection uses pale blue ink');
    assert(await evaluate(()=>getComputedStyle(document.querySelector('#toneGrid button[aria-pressed="true"]')).transitionDuration==='0s'),'tone label respects reduced motion');
    const playerStyles=await evaluate(()=>['#playControl'].map(s=>{const el=document.querySelector(s);if(!el)return null;const c=getComputedStyle(el);return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]}).filter(Boolean));
    playerStyles.forEach(s=>assert.deepEqual(s,['rgb(255, 255, 255)','rgb(13, 13, 13)','rgb(255, 255, 255)','1px','999px','none'],'primary player control'));
    assert(await evaluate(()=>document.querySelectorAll('.function-button').length===20&&!document.querySelector('#settingsBackupTitle')&&!document.querySelector('.tones button.function-button')&&!document.querySelector('.syllable.function-button')&&!document.querySelector('.mobile-syllable.function-button')&&!document.querySelector('select.function-button')),'only intended function buttons opted in');
    const compactCurrent=()=>evaluate(()=>{
      const current=document.querySelector('.current'),text=document.querySelector('.current-text'),star=document.querySelector('#favoriteToggle');
      const t=text.getBoundingClientRect(),s=star.getBoundingClientRect(),c=current.getBoundingClientRect(),style=getComputedStyle(current);
      const center=c.left+parseFloat(style.borderLeftWidth)+parseFloat(style.paddingLeft)+(current.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight))/2;
      return !document.querySelector('#prevSyllable,#nextSyllable,.selection-meta')&&star.parentElement===current
        &&Math.abs(center-(t.left+s.right)/2)<2&&Math.abs((s.top+s.bottom-t.top-t.bottom)/2)<2
        &&s.left>=t.right-.5&&s.width===44&&s.height===44&&c.height<=Math.max(t.height,s.height)+2;
    });
    assert(await compactCurrent(),'centered compact syllable-and-star row without arrows');
    const iconSizes=()=>evaluate(()=>{
      const player=document.querySelector('#player'),button=document.querySelector('#toneGrid button[aria-pressed="true"]'),previous=player.dataset.playback;
      const center=(a,b)=>Math.abs(a-b)<1.1;
      const rectMid=r=>(r.top+r.bottom)/2;
      try{
        const label=button.querySelector('strong'),icon=button.querySelector('.tone-playback-icon'),rects=[],tileRects=[];
        const speaker=['idle','playing','paused'].map(state=>{
          player.dataset.playback=state;
          const c=getComputedStyle(icon),r=label.getBoundingClientRect(),i=icon.getBoundingClientRect(),b=button.getBoundingClientRect();
          rects.push([r.x,r.y,r.width,r.height]);tileRects.push([b.x,b.y,b.width,b.height]);
          const horizontal=center((r.left+r.right)/2,(b.left+b.right)/2);
          const balanced=center(rectMid(r),rectMid(b))&&(state==='idle'||(i.top>=b.top&&i.right<=b.right+.5&&i.bottom<=r.top+.5));
          const others=[...document.querySelectorAll('#toneGrid button')].filter(x=>x!==button);
          const othersCentered=others.every(x=>center(rectMid(x.querySelector('strong').getBoundingClientRect()),rectMid(x.getBoundingClientRect())));
          return [c.width,c.height,c.visibility,horizontal,balanced,othersCentered];
        });
        const star=getComputedStyle(document.querySelector('#favoriteToggle svg'));
        const stable=tileRects.every(r=>r.every((v,i)=>Math.abs(v-tileRects[0][i])<.1));
        const labelStable=rects.every(r=>r.every((v,i)=>Math.abs(v-rects[0][i])<.1));
        return {speaker,stable,labelStable,star:[star.width,star.height]};
      }finally{player.dataset.playback=previous}
    });
    const checkIcons=(value,label)=>{
      const size=parseFloat(value.speaker[0][0]),star=parseFloat(value.star[0]);
      assert(size>=11.9&&size<=16.1&&star>=17.9&&star<=24.1&&star>size,label+' responsive icon dimensions');
      assert.deepEqual(value.speaker,['hidden','visible','visible'].map(v=>[value.speaker[0][0],value.speaker[0][0],v,true,true,true]),label+' speaker placement');
      assert.deepEqual(value.star,[value.star[0],value.star[0]],label+' square star');
      assert(value.stable&&value.labelStable,label+' stable tile and centered label');
      return {size,star};
    };
    const mobileIcons=checkIcons(await iconSizes(),'mobile');
    const starSurface=()=>{const b=document.querySelector('#favoriteToggle'),c=getComputedStyle(b);return [c.backgroundColor,c.borderTopWidth,c.boxShadow,c.width,c.height,getComputedStyle(b.querySelector('svg')).fill]};
    const bare=['rgba(0, 0, 0, 0)','0px','none','44px','44px'];
    assert.deepEqual((await evaluate(starSurface)).slice(0,5),bare,'unmarked star has no visible frame');
    assert.equal((await evaluate(starSurface))[5],'none','unmarked star is outline only');
    const reduced=await evaluate(()=>{const b=document.querySelector('#favoriteToggle');b.click();return {pressed:b.getAttribute('aria-pressed'),animations:b.querySelector('svg').getAnimations().length}});
    assert.deepEqual(reduced,{pressed:'true',animations:0},'reduced motion marks without animation');
    assert.deepEqual(await evaluate(starSurface),[...bare,'rgb(223, 189, 112)'],'marked star is yellow with no frame');
    assert.equal(await evaluate(()=>getComputedStyle(document.querySelector('#favoriteToggle svg')).stroke),'rgb(179, 156, 103)','yellow star has a readable icon outline, not an outer frame');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const speakerMotion=await evaluate(()=>{
      const player=document.querySelector('#player'),icon=document.querySelector('#toneGrid button[aria-pressed="true"] .tone-playback-icon'),previous=player.dataset.playback;
      try{return ['idle','playing','paused'].map(state=>{player.dataset.playback=state;const s=getComputedStyle(icon);return [s.visibility,s.animationName,s.animationDuration]})}
      finally{player.dataset.playback=previous}
    });
    assert.deepEqual(speakerMotion,[['hidden','none','0s'],['visible','tone-speaker-waves','0.9s'],['visible','none','0s']],'only the audible speaker animates; idle is hidden and pause is static');
    const pop=await evaluate(()=>{
      const b=document.querySelector('#favoriteToggle'),icon=b.querySelector('svg');
      b.click();
      const a=icon.getAnimations().find(a=>a.effect?.getTiming().duration===320);
      const first=Boolean(a);
      b.click();
      const next=icon.getAnimations().filter(a=>a.effect?.getTiming().duration===320);
      return {first,second:next.length===1&&next[0]!==a,pressed:b.getAttribute('aria-pressed')};
    });
    assert.deepEqual(pop,{first:false,second:false,pressed:'true'},'rapid star toggles update saved state without bounce');
    assert.deepEqual(await evaluate(starSurface),[...bare,'rgb(223, 189, 112)'],'star toggle does not introduce a background or border');
    // Switch motion preference after rapid star toggles.
    await evaluate(()=>{const b=document.querySelector('#favoriteToggle');b.click();b.click()});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await until(()=>evaluate(()=>!document.querySelector('#favoriteToggle svg').getAnimations().some(a=>a.effect?.getTiming().duration===320)),'star remains static in reduced motion');
    assert.equal(await evaluate(()=>document.querySelector('#favoriteToggle').getAttribute('aria-pressed')),'true','motion preference leaves saved state intact');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const changedTone=await evaluate(()=>{
      const b=document.querySelector('#favoriteToggle'),icon=b.querySelector('svg');
      b.click();b.click(); // Preserve the saved tone after rapid toggles.
      const wasBouncing=icon.getAnimations().some(a=>a.effect?.getTiming().duration===320);
      document.querySelector('#toneGrid button[data-tone="4"]').click();
      return {wasBouncing,stillBouncing:icon.getAnimations().some(a=>a.effect?.getTiming().duration===320)};
    });
    assert.deepEqual(changedTone,{wasBouncing:false,stillBouncing:false},'changing tone leaves star motion-free');
    const tonePulse=await evaluate(()=>{
      const b=document.querySelector('#toneGrid button[data-tone="4"]');
      const pulses=el=>el.getAnimations().filter(a=>a.id==='pvt-learning-feedback');
      const first=pulses(b)[0];
      b.click();const repeat=pulses(b),second=repeat[0];
      const next=document.querySelector('#toneGrid button[data-tone="3"]');
      next.click();
      return {first:!!first,repeat:repeat.length===1&&second!==first,oldCleared:pulses(b).length===0,
        nextRing:pulses(next).length===1,noBounce:pulses(next.querySelector('strong')).length===0,
        duration:pulses(next)[0]?.effect.getTiming().duration};
    });
    assert.deepEqual(tonePulse,{first:false,repeat:false,oldCleared:true,nextRing:false,noBounce:true},'tone changes selection without pulse or bounce');
    await until(()=>evaluate(()=>document.querySelector('#player').dataset.playback==='idle'),'return to saved tone');
    const listPulse=await evaluate(()=>{
      const b=document.querySelector('#mobileMatches button[data-s="ma"]');
      const pulse=el=>el.getAnimations().filter(a=>a.id==='pvt-learning-feedback');
      const before=[b.offsetWidth,b.offsetHeight];
      b.click();const first=pulse(b)[0];
      b.click();const next=pulse(b);
      const frames=next[0]?.effect.getKeyframes()||[];
      return {first:!!first,repeated:next.length===1&&next[0]!==first,
        duration:next[0]?.effect.getTiming().duration,inner:frames.length===3&&frames.every(f=>/\binset\b/.test(f.boxShadow)),
        stable:b.offsetWidth===before[0]&&b.offsetHeight===before[1]};
    });
    assert.deepEqual(listPulse,{first:false,repeated:false,inner:false,stable:true},'list selection updates without pulse or layout movement');
    await until(()=>evaluate(()=>document.querySelector('#player').dataset.playback==='idle'),'list pulse playback ended');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await filterGroup('m');
    await evaluate(()=>document.querySelector('#workspaceFavoriteTab').click());
    assert(await evaluate(()=>document.querySelector('#workspaceFavoriteTab').getAttribute('aria-pressed')==='true'&&document.querySelector('#viewSelect').value==='favorites'&&document.querySelector('#workspaceFavoriteTab').textContent===document.querySelector('#viewSelect').options[2].textContent),'favorite tab synchronizes mode and saved count');
    assert.deepEqual(await evaluate(()=>[...document.querySelectorAll('#mobileMatches button[data-key]')].map(b=>b.dataset.key)),['ma:3']);
    await evaluate(()=>{const q=document.querySelector('#query');q.value='ma3';q.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#mobileMatches button[data-key="ma:3"]').click()});
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelector('#viewSelect').value==='favorites'&&document.querySelector('#query').value==='ma3'&&document.querySelector('#mobileMatches button[data-key="ma:3"]').getAttribute('aria-pressed')==='true'&&document.querySelector('#toneGrid button.active')?.dataset.tone==='3'&&!document.querySelector('#player').hidden&&document.querySelector('#player').dataset.playback==='idle'),'immediate F5 retains selected saved tone and query without autoplay');
    assert(await evaluate(()=>session===null),'no media session is restored');
    assert(await evaluate(()=>{const f=document.querySelector('#groupJump'),o=document.querySelector('#workspaceListOpen');return f.hidden&&f.disabled&&f.value===''&&!o.hidden&&!o.disabled&&document.querySelector('#workspaceListGroup').hidden}),'saved mode exposes a direct all-initials List button instead of the picker');
    await evaluate(()=>{const q=document.querySelector('#query');q.value='zzzzz';q.dispatchEvent(new Event('input',{bubbles:true}))});
    assert(await evaluate(()=>document.querySelector('#player').hidden),'empty results hide player');
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelector('#viewSelect').value==='favorites'&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (1)'&&document.querySelector('#query').value==='zzzzz'&&!document.querySelector('#empty').hidden),'reload remembers saved-only view and empty search');
    assert(await evaluate(()=>document.querySelector('#player').hidden&&document.querySelector('#groupJump').hidden),'empty saved search remains empty after F5');
    await evaluate(()=>document.querySelector('#clearQuery').click());
    assert(await evaluate(()=>document.querySelector('#player').hidden),'reload hides player');
    await evaluate(()=>document.querySelector('#workspaceFavoriteTab').click());
    assert(await evaluate(()=>document.querySelector('#workspaceFavoriteTab').getAttribute('aria-pressed')==='true'&&document.querySelector('#viewSelect').value==='favorites'&&document.querySelector('#workspaceFavoriteTab').textContent===document.querySelector('#viewSelect').options[2].textContent),'favorite tab synchronizes mode and saved count');
    await until(()=>evaluate(()=>document.querySelectorAll('#mobileMatches button[data-key="ma:3"]').length===1),'saved tone survives reload');
    await evaluate(()=>document.querySelector('#mobileMatches button[data-key="ma:3"]').click());
    assert.deepEqual(await evaluate(()=>{
      const c=getComputedStyle(document.querySelector('#mobileMatches button[data-key="ma:3"]'));
      return [c.backgroundColor,c.color,c.borderTopColor];
    }),['rgb(48, 59, 73)','rgb(190, 214, 250)','rgba(0, 0, 0, 0)'],'saved review selection matches blue tone palette');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    assert(await evaluate(()=>{
      const b=document.querySelector('#mobileMatches button[data-key="ma:3"]');b.click();
      return !b.getAnimations().some(a=>a.id==='pvt-learning-feedback');
    }),'saved review selection has no pulse');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await evaluate(()=>document.querySelector('#favoriteToggle').click());
    await until(()=>evaluate(()=>document.querySelector('#player').hidden&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (0)'&&document.querySelectorAll('#mobileMatches button[data-key]').length===0&&!document.querySelector('#undoFavorite')),'remove last saved tone without undo');
    await evaluate(()=>document.querySelector('#workspaceListOpen').click());
    assert(await evaluate(()=>document.querySelector('#workspaceListTab').dataset.active==='true'&&document.querySelector('#viewSelect').value==='list'&&document.querySelector('#groupJump').value===''&&document.querySelectorAll('#mobileMatches button[data-s]').length===411&&document.querySelector('#workspaceFavoriteTab').textContent==='Âm khó (0)'),'one click from favorites opens all 411 syllables after clearing last favorite');
    await filterGroup('n');
    const focusContinuity=await evaluate(()=>{
      const list=document.querySelector('#mobileMatches'),query=document.querySelector('#query');
      const focus=list.querySelector('button[data-key="ni"]');focus.focus();
      const old=focus;
      // Rebuild with a narrower search while a list item still owns keyboard focus.
      query.value='ni';render();
      const retained=document.activeElement===list.querySelector('button[data-key="ni"]')&&document.activeElement!==old;
      query.value='zzzzz';render();const fallback=document.activeElement===query;
      query.value='';render();const noSteal=document.activeElement===query;
      return {retained,fallback,noSteal};
    });
    assert.deepEqual(focusContinuity,{retained:true,fallback:true,noSteal:true},'list rebuild retains keyboard focus and empty results return to search');
    await evaluate(()=>{window.__listOption=document.querySelector('#groupJump option[value="n"]')});
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
    await evaluate(()=>document.querySelector('#workspaceMatrixTab').click());
    assert(await evaluate(()=>document.querySelector('#groupJump option[value="n"]')===window.__listOption),'switching views preserves native option nodes');
    assert(await evaluate(()=>document.querySelector('#viewSelect').value==='matrix'&&document.querySelector('#workspaceMatrixTab').getAttribute('aria-pressed')==='true'&&document.querySelector('#workspaceListTab').dataset.active==='false'),'matrix tab selects existing view');
    await until(()=>evaluate(()=>!document.querySelector('#chart').hidden&&document.querySelectorAll('#chart button[data-s]').length===411),'desktop matrix');
    const fromMatrix=await evaluate(()=>{
      const opener=document.querySelector('#workspaceListOpen'),picker=document.querySelector('#groupJump'),q=document.querySelector('#query');
      const inactive=!opener.hidden&&picker.hidden&&picker.disabled;
      // A stale synthetic change from the inactive picker cannot switch views.
      picker.value='zh';picker.dispatchEvent(new Event('change',{bubbles:true}));
      const ignored=document.querySelector('#viewSelect').value==='matrix';
      opener.click();
      const full=picker.value===''&&document.querySelectorAll('#mobileMatches button[data-s]').length===411;
      document.querySelector('#workspaceMatrixTab').click();q.value='ni';q.dispatchEvent(new Event('input',{bubbles:true}));
      opener.click();
      const searchKept=picker.value===''&&q.value==='ni'&&[...document.querySelectorAll('#mobileMatches button[data-s]')].every(el=>el.dataset.s.includes('ni'))&&document.querySelector('#empty').hidden;
      q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));
      return {inactive,ignored,full,searchKept};
    });
    assert(Object.values(fromMatrix).every(Boolean),'direct list entry resets group, ignores stale picker changes and retains search: '+JSON.stringify(fromMatrix));
    assert.deepEqual(await filterGroup('zh'),['zh'],'active picker filters zh after direct list entry');
    assert(await evaluate(()=>document.querySelector('#workspaceListTab').dataset.active==='true'&&document.querySelector('#groupJump').value==='zh'&&document.querySelector('#groupJump option[value="n"]')===window.__listOption),'combined tab synchronizes list state without rebuilding native options');
    await evaluate(()=>{delete window.__listOption});
    await evaluate(()=>document.querySelector('#workspaceMatrixTab').click());
    const focusInsets=await evaluate(()=>{const matrix=getComputedStyle(document.querySelector('#chart button[data-s="ma"]'));return {top:matrix.scrollMarginTop,left:matrix.scrollMarginLeft}});
    assert.deepEqual(focusInsets,{top:'50px',left:'94px'},'keyboard matrix navigation reserves space for sticky headers');
    const matrixPalette=await evaluate(()=>{
      const fill=el=>getComputedStyle(el).backgroundColor;
      const regular=[...document.querySelectorAll('#chart td[data-cell]:not(.hit):not(.dim):not(.selected)')];
      const stripe=new Set(regular.map(fill));
      const striped=stripe.size===1&&stripe.has('rgb(33, 33, 33)');
      const blanks=[...document.querySelectorAll('#chart td.blank')].every(el=>fill(el)==='rgb(33, 33, 33)');
      const initialColors=[...document.querySelectorAll('#chart thead th')].every((el,i)=>fill(el)==='rgb(47, 47, 47)'&&getComputedStyle(el).color===(i===0?'rgb(180, 180, 180)':'rgb(236, 236, 236)'));
      const finalColors=[...document.querySelectorAll('#chart tbody th')].every(el=>fill(el)==='rgb(47, 47, 47)'&&getComputedStyle(el).color==='rgb(236, 236, 236)');
      const cell=document.querySelector('#chart td[data-cell="ma"]'),original=cell.className,button=cell.querySelector('.syllable');
      try{
        const states=['','hit','dim','search-target','selected'].map(state=>{
          cell.className=state;
          return {fill:fill(cell),matches:fill(cell)===fill(button)};
        });
        const selected=getComputedStyle(button),selectedEdge=selected.boxShadow==='none',selectedInk=selected.color==='rgb(190, 214, 250)',reducedMotion=selected.transitionDuration==='0s',noDoubleBorder=selected.borderTopWidth==='0px';
        return {striped,blanks,initialColors,finalColors,states,selectedEdge,selectedInk,reducedMotion,noDoubleBorder};
      }finally{cell.className=original}
    });
    assert(matrixPalette.striped&&matrixPalette.blanks&&matrixPalette.initialColors&&matrixPalette.finalColors
      &&matrixPalette.selectedEdge&&matrixPalette.selectedInk&&matrixPalette.reducedMotion&&matrixPalette.noDoubleBorder,
      'matrix neutral rows, blank cells, neutral headers and stable selection: '+JSON.stringify(matrixPalette));
    assert(matrixPalette.states.every(s=>s.matches)&&matrixPalette.states[0].fill==='rgb(33, 33, 33)','matrix buttons inherit their row surface');
    assert.deepEqual(matrixPalette.states.map(s=>s.fill).slice(1),['rgb(33, 33, 33)','rgb(33, 33, 33)',matrixPalette.states[0].fill,'rgb(48, 59, 73)'],'search, dim and selected matrix surfaces remain distinct');
    await send('Emulation.setEmulatedMedia',{features:[{name:'forced-colors',value:'active'},{name:'prefers-reduced-motion',value:'reduce'}]});
    const contrastSelection=await evaluate(()=>{
      const cell=document.querySelector('#chart td[data-cell="ma"]'),button=cell.querySelector('button'),old=cell.className;
      try{cell.className='selected';document.querySelector('#query').focus();const s=getComputedStyle(button);return {width:s.outlineWidth,style:s.outlineStyle,offset:s.outlineOffset}}
      finally{cell.className=old;document.querySelector('#query').blur()}
    });
    assert.deepEqual(contrastSelection,{width:'2px',style:'solid',offset:'-3px'},'matrix selection retains visible inset outline in forced colors');
    await send('Emulation.setEmulatedMedia',{features:[{name:'forced-colors',value:'none'},{name:'prefers-reduced-motion',value:'reduce'}]});
    const keyboardFocus=await evaluate(()=>{
      const button=document.querySelector('#chart button[data-s="ma"]');
      const before=button.getBoundingClientRect();
      document.querySelector('#query').focus();
      button.focus();
      const s=getComputedStyle(button),after=button.getBoundingClientRect();
      const result={visible:button.matches(':focus-visible'),width:s.outlineWidth,color:s.outlineColor,stable:before.width===after.width&&before.height===after.height};
      button.blur();
      return result;
    });
    assert.deepEqual(keyboardFocus,{visible:true,width:'2px',color:'rgb(153, 195, 255)',stable:true},'keyboard focus remains visible without resizing syllable');
    const noPulse=await evaluate(()=>{
      const b=document.querySelector('#chart button[data-s="ma"]');
      b.click();
      return b.getAnimations().every(a=>a.id!=='pvt-learning-feedback');
    });
    assert(noPulse,'reduced motion skips matrix pulse');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const matrixPulse=await evaluate(()=>{
      const a=document.querySelector('#chart button[data-s="ma"]'),b=document.querySelector('#chart button[data-s="ni"]');
      const pulses=el=>el.getAnimations().filter(x=>x.id==='pvt-learning-feedback');
      const before=a.getBoundingClientRect();
      a.click();const first=pulses(a)[0];
      a.click();const repeated=pulses(a),second=repeated[0];
      const after=a.getBoundingClientRect();
      b.click();
      return {first:!!first,repeated:repeated.length===1&&second!==first,
        oldCleared:pulses(a).length===0,next:pulses(b).length===1,
        selectedSurface:getComputedStyle(b.closest('td')).backgroundColor==='rgb(48, 59, 73)',
        stable:before.width===after.width&&before.height===after.height};
    });
    assert.deepEqual(matrixPulse,{first:false,repeated:false,oldCleared:true,next:false,selectedSurface:true,stable:true},'matrix selection remains motion-free, keeps tint and preserves cell size');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    const desktopIcons=checkIcons(await iconSizes(),'desktop');
    assert(desktopIcons.size>mobileIcons.size&&desktopIcons.star>mobileIcons.star,'speaker and star grow on wide screens');
    const processedProgress=await evaluate(()=>{
      const old=session;
      const progress=document.querySelector('#practiceProgress');
      try{
        session={kind:'group',state:'paused',total:5,completed:3,failed:2};updatePlaybackButtons();
        return {visible:!progress.hidden,max:progress.max,value:progress.value,detail:progress.getAttribute('aria-valuetext')};
      }finally{session=old;updatePlaybackButtons()}
    });
    assert.deepEqual(processedProgress,{visible:true,max:5,value:5,detail:'Đã xử lý 5/5 lượt; nghe được 3, lỗi 2.'},'group progress counts processed clips and announces failures separately');
    const pageLifecycle=await evaluate(()=>{
      const prior=session;let pauses=0,cancels=0;
      try{
        session={kind:'group',state:'playing',audible:true,completed:2,failed:0,total:4,position:3,waiters:[],clip:{pause(){pauses++},cancel(){cancels++}}};
        const group=session;
        window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
        const paused=group===session&&session.state==='paused'&&session.completed===2&&document.querySelector('#player').dataset.playback==='paused';
        window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
        const once=pauses===1;
        window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}));
        const noAutoplay=session===group&&session.state==='paused';
        session={kind:'quiz',state:'playing',waiters:[],clip:{cancel(){cancels++}}};
        window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
        return {paused,once,noAutoplay,quizCanceled:session===null&&cancels===1};
      }finally{session=prior;updatePlaybackButtons();clearStudyNotice()}
    });
    assert.deepEqual(pageLifecycle,{paused:true,once:true,noAutoplay:true,quizCanceled:true},'pagehide pauses practice and cancels quiz; pageshow does not autoplay');
    // Test selected player on varied viewports, including small landscape and intermediate widths.
    // The matrix scrolls horizontally only inside its own container; short pages may scroll vertically.
    const pinyinSizes=[...screenSizes,[375,667],[568,320],[640,360],[1024,600],[1366,768]];
    for(const [width,height] of pinyinSizes){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<=844});
      const layout=await evaluate(()=>{
        const main=document.querySelector('main'),player=document.querySelector('#player');
        const fits=el=>{const r=el.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1};
        const tiles=[...document.querySelectorAll('#toneGrid button')],old=tiles.map(b=>[b.querySelector('strong').textContent,b.style.getPropertyValue('--tone-label-units')]);
        const savedPlayback=player.dataset.playback;
        const large=document.querySelector('#large'),oldLarge=large.textContent;
        try{
          large.textContent='zhuāng';
          // Stress all four six-letter labels without changing the app's actual selection or audio.
          tiles.forEach((b,i)=>{b.querySelector('strong').textContent=['zhuāng','zhuáng','zhuǎng','zhuàng'][i];b.style.setProperty('--tone-label-units','4.60')});
          player.dataset.playback='playing';
          const aligned=tiles.every(b=>{
            const l=b.querySelector('strong').getBoundingClientRect(),i=b.querySelector('.tone-playback-icon').getBoundingClientRect(),r=b.getBoundingClientRect();
            const active=b.getAttribute('aria-pressed')==='true';
            const vertical=Math.abs((l.top+l.bottom-r.top-r.bottom)/2)<1.1&&(!active||i.left>=r.left&&i.right<=r.right+.5&&i.top>=r.top&&i.bottom<=l.top+.5);
            return vertical&&Math.abs((l.left+l.right-r.left-r.right)/2)<1.1&&l.left>=r.left-1&&l.right<=r.right+1;
          });
          return {page:document.documentElement.scrollWidth<=innerWidth+1,main:fits(main),player:fits(player),
            tiles:tiles.length===4&&tiles.every(b=>fits(b)&&b.scrollWidth<=b.clientWidth+2&&b.offsetHeight>=44),
            aligned,currentFits:large.scrollWidth<=large.clientWidth+1,search:fits(document.querySelector('#query'))};
        }finally{large.textContent=oldLarge;tiles.forEach((b,i)=>{b.querySelector('strong').textContent=old[i][0];b.style.setProperty('--tone-label-units',old[i][1])});player.dataset.playback=savedPlayback}
      });
      assert(Object.values(layout).every(Boolean),'Pinyin responsive '+width+'x'+height+': '+JSON.stringify(layout));
      const bars=await evaluate(()=>{
        const header=document.querySelector('.topbar'),main=document.querySelector('.workspace-shell'),footer=document.querySelector('.footer'),chart=document.querySelector('.chart-card'),copyright=footer.querySelector('.footer-copyright');
        const rect=el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
        const h=rect(header),m=rect(main),f=rect(footer),c=rect(chart),a=rect(copyright),doc=document.documentElement;
        const structure=header.parentElement===document.body&&main.parentElement===document.body&&footer.parentElement===document.body&&main.nextElementSibling===footer;
        // clientWidth excludes the classic vertical scrollbar; innerWidth includes it.
        const fullWidth=[h,f].every(r=>Math.abs(r.left)<=1&&Math.abs(r.right-doc.clientWidth)<=1);
        const noHorizontalOverflow=doc.scrollWidth<=doc.clientWidth+1;
        const separated=h.bottom<=m.top+1&&c.bottom<=f.top+1&&m.bottom<=f.top+1;
        const bottom=Math.abs(f.bottom+scrollY-doc.scrollHeight)<=2&&f.bottom+scrollY>=innerHeight-2;
        const visible=f.height>=36&&a.height>0&&a.left>=f.left&&a.right<=f.right&&a.top>=f.top&&a.bottom<=f.bottom+1&&copyright.scrollWidth<=copyright.clientWidth+1;
        const hc=getComputedStyle(header),fc=getComputedStyle(footer);
        const elevation=hc.borderBottomWidth==='1px'&&fc.borderTopWidth==='1px'&&hc.borderBottomColor==='rgb(66, 66, 66)'&&fc.borderTopColor===hc.borderBottomColor&&hc.boxShadow==='none'&&fc.boxShadow==='none';
        return {ok:structure&&fullWidth&&noHorizontalOverflow&&separated&&bottom&&visible&&elevation,structure,fullWidth,noHorizontalOverflow,separated,bottom,visible,elevation,headerShadow:hc.boxShadow,footerShadow:fc.boxShadow,header:h,main:m,footer:f,chart:c,copyright:a,viewport:[innerWidth,innerHeight],clientWidth:doc.clientWidth,documentHeight:doc.scrollHeight,scrollY};
      });
      assert(bars.ok,'full-width header/footer frame the workspace without overlap '+width+'x'+height+': '+JSON.stringify(bars));
      assert(await compactCurrent(),'compact syllable and star remain balanced '+width+'x'+height);
      assert(await evaluate(()=>{
        const elements=[...document.querySelectorAll('.function-button svg,.search-icon,.favorite-toggle svg')].filter(el=>el.getClientRects().length);
        const icons=elements.every(el=>{const r=el.getBoundingClientRect();return r.width>=15.9&&r.width<=24.1&&Math.abs(r.width-r.height)<.5});
        const controls=[...document.querySelectorAll('.search,.view-select,.group-jump,.play-scope,.settings-toggle,.actions button')].filter(el=>el.getClientRects().length);
        return icons&&controls.every(el=>{const r=el.getBoundingClientRect(),style=getComputedStyle(el);return r.height>=43.99&&parseFloat(style.fontSize)>=13.99&&(el.matches('input,select')||el.scrollWidth<=el.clientWidth+2)});
      }),'responsive input and button icons '+width+'x'+height);
      const selectFit=await evaluate(()=>{
        const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),el=document.querySelector('#playScope'),c=getComputedStyle(el);
        ctx.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
        const needed=Math.max(...['Thanh hiện tại','Thanh đã lưu','Luyện kết quả'].map(s=>ctx.measureText(s).width)),room=el.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);
        return {needed,room,height:el.getBoundingClientRect().height,fit:needed<=room+2};
      });
      assert(selectFit.fit&&selectFit.height>=43.99,'play scope labels fit '+width+'x'+height+': '+JSON.stringify(selectFit));
      await integratedFilter('combined list picker fills tab '+width+'x'+height,true);
      assert(await evaluate(()=>{
        const main=document.querySelector('.workspace-shell'),split=innerWidth>=640&&innerWidth<=1000&&innerHeight<=500&&innerWidth>innerHeight;
        const mode=getComputedStyle(main).display;
        if(innerWidth<640&&innerHeight<=500&&innerWidth>innerHeight)return mode==='flex';
        return !split||mode==='grid'&&document.querySelector('.chart-card').getBoundingClientRect().width>=280;
      }),'landscape uses two panes only when wide enough '+width+'x'+height);
      assert(await evaluate(()=>{
        const chart=document.querySelector('.chart-card').getBoundingClientRect(),wrap=document.querySelector('#scroller').getBoundingClientRect();
        const toolbar=document.querySelector('.chart-toolbar'),tr=toolbar.getBoundingClientRect();
        const visible=[...toolbar.children].filter(el=>!el.hidden).map(el=>el.getBoundingClientRect());
        const within=visible.every(r=>r.left>=tr.left-1&&r.right<=tr.right+1&&r.top>=tr.top-1&&r.bottom<=tr.bottom+1&&r.height>=44);
        const separated=visible.every((r,i)=>visible.slice(i+1).every(s=>r.right<=s.left+1||s.right<=r.left+1||r.bottom<=s.top+1||s.bottom<=r.top+1));
        const tabs=[...document.querySelectorAll('.workspace-tab')],favorite=document.querySelector('#workspaceFavoriteTab'),label=favorite.textContent;
        const quiz=document.querySelector('#quizOpen').getBoundingClientRect();
        try{
          favorite.textContent='Âm khó (1644)';
          const tabFits=tabs.length===3&&tabs.every(b=>b.getBoundingClientRect().height>=44&&b.scrollWidth<=b.clientWidth+2);
          const selected=tabs.filter(b=>b.getAttribute('aria-pressed')==='true'||b.dataset.active==='true');
          return within&&separated&&wrap.height>0&&wrap.top>=tr.bottom-1&&wrap.bottom<=chart.bottom+1&&
            quiz.right>=tr.right-16&&tabFits&&selected.length===1&&selected[0].dataset.view===document.querySelector('#viewSelect').value;
        }finally{favorite.textContent=label}
      }),'toolbar stays compact and chart uses remaining space '+width+'x'+height);
      assert(await evaluate(()=>{
        const s=document.querySelector('#playScope').getBoundingClientRect(),b=document.querySelector('#playControl').getBoundingClientRect();
        const stacked=innerWidth>=761&&innerHeight>=501;
        return s.height>=44&&b.height>=44&&(stacked?s.bottom<=b.top+1&&Math.abs(s.left-b.left)<1&&Math.abs(s.right-b.right)<1:Math.abs(s.top-b.top)<1&&Math.abs(s.bottom-b.bottom)<1&&s.right<=b.left+1);
      }),'playback controls aligned '+width+'x'+height);
      const panelLayout=await evaluate(()=>{
        const rect=selector=>{const r=document.querySelector(selector).getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}};
        const e=rect('.explore-panel'),s=rect('.study-stage'),a=rect('.action-panel'),p=rect('#player');
        const wide=innerWidth>=1100&&innerHeight>=501,compact=innerWidth<=760||innerWidth<=1000&&innerHeight<=500;
        const separate=(r,t)=>r.right<=t.left+1||t.right<=r.left+1||r.bottom<=t.top+1||t.bottom<=r.top+1;
        const independent=separate(e,s)&&separate(e,a)&&separate(s,a);
        const aligned=!wide||e.right<=s.left+1&&s.right<=a.left+1&&Math.abs((e.top+e.bottom-s.top-s.bottom)/2)<2&&Math.abs((s.top+s.bottom-a.top-a.bottom)/2)<2;
        const outer=rect('.workspace-top'),outerStyle=getComputedStyle(document.querySelector('.workspace-top'));
        const combined=outerStyle.borderTopWidth==='1px'&&getComputedStyle(document.querySelector('#player')).borderTopWidth==='0px'&&getComputedStyle(document.querySelector('.study-stage')).borderTopWidth==='0px'&&[e,s,a].every(r=>r.left>=outer.left-1&&r.right<=outer.right+1)&&(!compact||s.top>=p.top&&a.bottom<=p.bottom+1);
        return {ok:independent&&aligned&&combined,independent,aligned,combined,explore:e,study:s,action:a,player:p};
      });
      assert(panelLayout.ok,'workspace panels align and compact correctly '+width+'x'+height+': '+JSON.stringify(panelLayout));
    }
    await send('Emulation.setDeviceMetricsOverride',{width:1280,height:800,deviceScaleFactor:1,mobile:false});
    for(const method of ['button','escape']){
      await evaluate(()=>{const b=document.querySelector('#quizOpen');b.focus();b.click()});
      assert(await evaluate(()=>document.activeElement===document.querySelector('#quizListen')),'quiz initial focus');
      if(method==='button')await evaluate(()=>document.querySelector('#quizClose').click());
      else{
        await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
        await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
      }
      await until(()=>evaluate(()=>!document.querySelector('#quizDialog').open&&document.activeElement===document.querySelector('#quizOpen')&&quiz===null),'quiz restores opener focus: '+method);
    }
    await evaluate(()=>document.querySelector('#quizOpen').click());
    assert(await evaluate(()=>document.querySelector('#quizDialog').open),'quiz opens');
    assert(await evaluate(()=>getComputedStyle(document.querySelector('#quizDialog')).backgroundColor==='rgb(47, 47, 47)'),'quiz dialog uses an opaque graphite surface');
    const dialogStyles=await evaluate(()=>{
      const read=s=>{const c=getComputedStyle(document.querySelector(s));return [c.backgroundColor,c.color,c.borderTopColor,c.borderTopWidth,c.borderRadius,c.boxShadow]};
      const close=document.querySelector('#quizClose');
      return {close:read('#quizClose'),listen:read('#quizListen'),next:read('#quizNext'),
        closeIcon:!!close.querySelector('svg')&&!!close.getAttribute('aria-label'),
        backdrop:getComputedStyle(document.querySelector('#quizDialog'),'::backdrop').backgroundColor};
    });
    assert.deepEqual(dialogStyles.close,['rgba(0, 0, 0, 0)','rgb(236, 236, 236)','rgba(0, 0, 0, 0)','1px','50%','none'],'icon-only quiz close palette');
    assert.deepEqual(dialogStyles.listen,['rgb(21, 22, 23)','rgb(236, 236, 236)','rgb(100, 102, 106)','1px','10px','none'],'quiz listen palette');
    assert.deepEqual(dialogStyles.next,['rgb(66, 67, 70)','rgb(180, 180, 180)','rgb(89, 90, 94)','1px','999px','none'],'disabled next palette');
    assert(dialogStyles.closeIcon&&dialogStyles.backdrop==='rgba(0, 0, 0, 0.76)','visible close icon and dark backdrop');
    for(const [width,height] of [[320,568],[390,844],[667,375],[768,1024],[1280,800]]){
      await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
      const layout=await evaluate(()=>{
        const d=document.querySelector('#quizDialog'),r=d.getBoundingClientRect(),x=document.querySelector('#quizClose'),answers=[...document.querySelectorAll('#quizAnswers button')];
        const touch=[x,document.querySelector('#quizListen'),...answers,document.querySelector('#quizNext')].every(b=>b.getBoundingClientRect().height>=44);
        return {fit:r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,scroll:d.scrollWidth<=d.clientWidth,touch,balanced:Math.abs(answers[0].offsetWidth-answers[1].offsetWidth)<=1};
      });
      assert(Object.values(layout).every(Boolean),'quiz dialog fits and preserves touch targets '+width+'x'+height+': '+JSON.stringify(layout));
    }
    await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9,modifiers:8});
    await send('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9,modifiers:8});
    const quizRing=await evaluate(()=>{const b=document.activeElement,c=getComputedStyle(b);return document.querySelector('#quizDialog').contains(b)&&c.outlineColor==='rgb(153, 195, 255)'&&c.outlineWidth==='2px'});
    assert(quizRing,'quiz keyboard interaction has a visible blue focus ring');
    assert(await evaluate(()=>[...document.querySelectorAll('#quizAnswers button')].every(b=>b.disabled&&getComputedStyle(b).opacity==='0.55')),'unavailable answers stay disabled');
    assert(await evaluate(()=>getComputedStyle(document.querySelector('#quizDialog')).animationName==='none'),'quiz opening respects reduced motion');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    const quizMotion=await evaluate(()=>{
      const dialog=document.querySelector('#quizDialog'),answers=[...document.querySelectorAll('#quizAnswers button')].slice(0,2),before=dialog.getBoundingClientRect();
      // Inspect presentation only; do not change the quiz score or enabled state.
      try{
        answers[0].classList.add('quiz-correct');answers[1].classList.add('quiz-wrong');
        const styles=answers.map(b=>getComputedStyle(b)),after=dialog.getBoundingClientRect();
        return {modal:dialog.matches(':modal'),fade:getComputedStyle(dialog).animationName==='none',
          stable:before.x===after.x&&before.y===after.y&&before.width===after.width&&before.height===after.height,
          confirm:styles.every(s=>s.animationName==='none'&&s.animationDuration==='0s'),
          semantic:styles[0].color==='rgb(179, 223, 196)'&&styles[1].color==='rgb(241, 179, 176)'&&answers.every(b=>b.disabled)};
      }finally{answers[0].classList.remove('quiz-correct');answers[1].classList.remove('quiz-wrong')}
    });
    assert(Object.values(quizMotion).every(Boolean),'quiz opening and answer feedback retain semantics and modal geometry: '+JSON.stringify(quizMotion));
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    assert(await evaluate(()=>getComputedStyle(document.body).overflow==='hidden'&&getComputedStyle(document.querySelector('#quizDialog')).overscrollBehaviorY==='contain'),'quiz prevents background and chained scrolling');
    // A real listened question must move focus through the keyboard workflow.
    await evaluate(()=>{const listen=document.querySelector('#quizListen');listen.focus();listen.click()});
    await until(()=>evaluate(()=>quiz?.heard&&!quiz.busy),'quiz audio completed',20000);
    const quizFocus=await evaluate(()=>{
      const answer=document.querySelector('#quizAnswers button[data-answer]'),next=document.querySelector('#quizNext'),listen=document.querySelector('#quizListen');
      const heard=document.activeElement===answer;
      answer.focus();answer.click();const advanced=document.activeElement===next;
      next.click();const subsequent=quiz.index<quiz.items.length?document.activeElement===listen:document.activeElement===(quiz.missed.size?document.querySelector('#quizSaveMissed'):document.querySelector('#quizClose'));
      return {heard,advanced,subsequent};
    });
    assert.deepEqual(quizFocus,{heard:true,advanced:true,subsequent:true},'quiz keyboard focus follows listen, answer and next');
    // Exercise a failed real storage write, then retry without closing the quiz.
    const quizRetry=await evaluate(()=>{
      const original=Storage.prototype.setItem,b=document.querySelector('#quizSaveMissed'),notice=document.querySelector('#quizAudioStatus');
      const key=quiz.items.map(([s,t])=>favoriteKey(s,t)).find(k=>!favorites.has(k));
      if(!key)throw Error('Need one unsaved quiz item');
      quiz.index=quiz.items.length;quiz.missed.add(key);renderQuiz();
      try{
        Storage.prototype.setItem=function(k,v){if(k===PREF_KEY)throw new DOMException('Test quota','QuotaExceededError');return original.call(this,k,v)};
        b.click();
        const failed=!quiz.savedMissed&&!b.hidden&&!b.disabled&&b.textContent.includes('Thử lưu lại')&&notice.classList.contains('error')&&pendingFavorites.has(key);
        Storage.prototype.setItem=original;
        b.click();
        const saved=quiz.savedMissed&&b.hidden&&notice.classList.contains('success')&&JSON.parse(localStorage.getItem(PREF_KEY)).favorites.includes(key);
        favorites.delete(key);pendingFavorites.set(key,false);savePreferences();refreshFavoriteDisplay();
        return {failed,saved};
      }finally{Storage.prototype.setItem=original}
    });
    assert.deepEqual(quizRetry,{failed:true,saved:true},'quiz storage failure offers retry and successful retry persists exact tone');
    // Closing a quiz and immediately opening settings must work in the same JS task.
    const settingsLayout=await evaluate(()=>{
      document.querySelector('#quizClose').click();
      document.querySelector('#settingsToggle').click();
      const d=document.querySelector('#settingsPanel'),r=d.getBoundingClientRect();
      const modal=d.matches(':modal'),quizClosed=!document.querySelector('#quizDialog').open,
        fills=Math.abs(r.x)<1&&Math.abs(r.y)<1&&Math.abs(r.width-innerWidth)<1&&Math.abs(r.height-innerHeight)<1,
        covers=[document.elementFromPoint(5,5),document.elementFromPoint(innerWidth-5,innerHeight-5)].every(el=>d.contains(el));
      return {modal,quizClosed,fills,covers,rect:{x:r.x,y:r.y,width:r.width,height:r.height},viewport:[innerWidth,innerHeight]};
    });
    assert(settingsLayout.modal&&settingsLayout.quizClosed&&settingsLayout.fills&&settingsLayout.covers,'desktop settings immediately follows closed quiz and fills viewport: '+JSON.stringify(settingsLayout));
    const settingsReopen=await evaluate(()=>{
      const d=document.querySelector('#settingsPanel'),input=document.querySelector('#transferInput'),output=document.querySelector('#transferOutput'),toggle=document.querySelector('#settingsToggle');
      input.value='PVT1.R.old';output.value='PVT1.R.private';
      setSettingsOpen(false);
      const cleared=!input.value&&!output.value&&!d.open&&toggle.getAttribute('aria-expanded')==='false';
      const original=d.showModal;
      let failed;
      try{d.showModal=()=>{throw new DOMException('Test dialog blocked','InvalidStateError')};setSettingsOpen(true);
        failed=!d.open&&toggle.getAttribute('aria-expanded')==='false'&&document.querySelector('#status').classList.contains('error')&&readSettingsScreen().open===false;
      }finally{d.showModal=original}
      setSettingsOpen(true);input.value='PVT1.R.fresh';input.dispatchEvent(new Event('input'));
      d.dispatchEvent(new Event('close'));
      const preserved=d.open&&input.value==='PVT1.R.fresh'&&toggle.getAttribute('aria-expanded')==='true';
      input.value='';input.dispatchEvent(new Event('input'));clearStudyNotice();
      return {cleared,failed,preserved};
    });
    assert.deepEqual(settingsReopen,{cleared:true,failed:true,preserved:true},'settings clears old transfer immediately, handles modal failure and ignores a stale close after reopen');
    // Device transfer is now the only user-facing restore mechanism.
    assert(await evaluate(()=>!document.querySelector('#settingsBackupTitle,#autoBackupSelect,#backupFile,#exportBackup,#importBackup,#undoBackup')&&!!document.querySelector('#transferSection')),'no backup or JSON controls remain');
    const uploadBackup=async(doc,accept=true)=>{
      await evaluate(async(content,yes)=>{
        window.confirm=()=>yes;
        const input=document.querySelector('#transferInput');
        const full=buildBackupDocument(content.preferences,content.state,byS);
        input.value=await window.PinyinTransfer.encode(JSON.stringify(full),true);
        input.dispatchEvent(new Event('input'));document.querySelector('#transferReceive').open=true;
        document.querySelector('#transferImport').click();
      },doc,accept);
      await until(()=>evaluate(()=>!document.querySelector('#transferGenerate').disabled),'transfer settled');
      return evaluate(()=>({message:document.querySelector('#transferStatus').textContent,count:document.querySelector('#viewSelect').options[2].textContent,hidden:document.querySelector('#player').hidden}));
    };
    const backupV4={kind:'pvt-pinyin-backup',version:4,preferences:{source:'offline',speed:'0.65',syllable:'ni',favorites:['ma:3','ni:2']},
      state:{selected:'ni',tone:2,view:'list',normalView:'list',manualView:true,initialFilter:'n',query:'ni',playScope:'single',practiceOrder:'shuffle',scrollTop:0,scrollLeft:0}};
    let imported=await uploadBackup(backupV4);
    assert(imported.count==='Âm khó (2)'&&!imported.hidden,'transfer restores selected tone and exact favorites');
    await until(()=>evaluate(()=>JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'))[0].preferences.favorites.length===2&&JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1'))[0].state.query==='ni'),'automatic snapshot captures transferred workspace');
    const ui=await evaluate(()=>({source:document.querySelector('#source').value,speed:document.querySelector('#speed').value,
      query:document.querySelector('#query').value,view:document.querySelector('#viewSelect').value,filter:document.querySelector('#groupJump').value,
      playScope:document.querySelector('#playScope').value,order:document.querySelector('#practiceOrderMode').value,tone:document.querySelector('#toneGrid button.active')?.dataset.tone,
      playback:document.querySelector('#player').dataset.playback}));
    assert.deepEqual(ui,{source:'offline',speed:'0.65',query:'ni',view:'list',filter:'n',playScope:'single',order:'shuffle',tone:'2',playback:'idle'},'restores full controls without autoplay');
    const manualRaw='existing manual snapshot';
    await evaluate(v=>localStorage.setItem('pvt-pinyin-manual-backup-v5',v),manualRaw);
    imported=await uploadBackup({...backupV4,preferences:{...backupV4.preferences,favorites:[]}},false);
    assert(imported.count==='Âm khó (2)'&&imported.message.includes('hủy'),'cancel transfer preserves state');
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
    const cameraDenied=await evaluate(async()=>{
      const details=document.querySelector('#transferReceive'),input=document.querySelector('#transferInput'),camera=document.querySelector('#transferCamera'),notice=document.querySelector('#transferStatus');
      details.open=true;input.value=document.querySelector('#transferOutput').value;input.dispatchEvent(new Event('input'));
      const code=input.value,devices=navigator.mediaDevices,original=devices.getUserMedia;
      try{
        devices.getUserMedia=()=>Promise.reject(new DOMException('Test denied','NotAllowedError'));
        await camera.onclick();
        return {preserved:input.value===code,editable:!input.disabled,importable:!document.querySelector('#transferImport').disabled,error:notice.classList.contains('error'),hidden:document.querySelector('#transferVideo').hidden};
      }finally{devices.getUserMedia=original}
    });
    assert.deepEqual(cameraDenied,{preserved:true,editable:true,importable:true,error:true,hidden:true},'camera permission rejection does not erase pasted backup code');
    await evaluate(()=>{document.querySelector('#transferReceive').open=true;const input=document.querySelector('#transferInput');input.value='PVT1.R.invalid';input.dispatchEvent(new Event('input'));document.querySelector('#transferImport').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferStatus').classList.contains('error')&&!document.querySelector('#transferImport').disabled),'invalid code rejected without changing data');
    assert(await evaluate(()=>{const n=document.querySelector('#transferStatus');return !n.classList.contains('success')&&getComputedStyle(n).color==='rgb(223, 163, 157)'}),'invalid transfer has red notice without stale success');
    assert(await evaluate(()=>document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'),'invalid transfer preserves favorites');
    await uploadBackup({...backupV4,preferences:{...backupV4.preferences,favorites:[]}});
    await evaluate(()=>{const input=document.querySelector('#transferInput');input.value=document.querySelector('#transferOutput').value;input.dispatchEvent(new Event('input'));window.confirm=()=>true;document.querySelector('#transferImport').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferStatus').textContent.includes('Đã phục hồi chính xác')&&document.querySelector('#viewSelect').options[2].textContent==='Âm khó (2)'),'transfer restores exact data without file');
    const transferSuccess=await evaluate(()=>{const n=document.querySelector('#transferStatus');return {success:n.classList.contains('success'),error:n.classList.contains('error'),ink:getComputedStyle(n).color}});
    assert.deepEqual(transferSuccess,{success:true,error:false,ink:'rgb(168, 213, 186)'},'confirmed transfer shows green success notice');

    assert.equal(transferCheck.doc.kind,'pvt-pinyin-backup');
    assert.equal(transferCheck.doc.version,5);
    assert(/^[0-9a-f]{8}$/.test(transferCheck.doc.checksum),'v5 integrity field');
    await evaluate(async(doc)=>{
      const input=document.querySelector('#transferInput');
      input.value=await window.PinyinTransfer.encode(JSON.stringify({...doc,preferences:{...doc.preferences,speed:'1'}}),true);
      input.dispatchEvent(new Event('input'));document.querySelector('#transferImport').click();
    },transferCheck.doc);
    await until(()=>evaluate(()=>document.querySelector('#transferStatus').classList.contains('error')&&!document.querySelector('#transferGenerate').disabled),'tampered transfer rejected');
    assert(await evaluate(()=>!document.querySelector('#transferStatus').classList.contains('success')),'new error clears prior successful transfer tone');
    assert(await evaluate(()=>document.querySelector('#speed').value==='0.65'),'corrupt transfer leaves settings unchanged');
    await reloadStudyPage();
    await until(()=>evaluate(()=>document.querySelector('#viewSelect').value==='list'&&document.querySelector('#query').value==='ni'&&!document.querySelector('#player').hidden&&document.querySelector('#player').dataset.playback==='idle'),'restored workspace survives reload');
    assert.deepEqual(await evaluate(()=>[document.querySelector('#source').value,document.querySelector('#speed').value,document.querySelector('#practiceOrderMode').value,document.querySelector('#toneGrid button.active')?.dataset.tone]),['offline','0.65','shuffle','2'],'reload keeps restored settings and tone');
    assert(await evaluate(()=>document.querySelector('#settingsPanel').matches(':modal')),'F5 after restore keeps settings open');
    assert(await evaluate(()=>JSON.parse(localStorage.getItem('pvt-pinyin-auto-backups-v1')).length>=2&&!!JSON.parse(localStorage.getItem('pvt-pinyin-preferences-v2')).recovery),'automatic history and internal safety snapshot survive reload');
    assert.equal(await evaluate(()=>localStorage.getItem('pvt-pinyin-manual-backup-v5')),manualRaw,'old manual backup is not deleted');
    // The printed chart must ignore the current filtered list and hide every control.
    await send('Emulation.setEmulatedMedia',{media:'print',features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    try{
      const layout=await evaluate(()=>{
        const hidden=s=>getComputedStyle(document.querySelector(s)).display==='none';
        const table=document.querySelector('#chart'),cells=[...table.querySelectorAll('.print-syllable')];
        return {visible:getComputedStyle(table).display==='table',count:cells.length,
          allVisible:cells.every(c=>getComputedStyle(c).display==='block'),
          whiteCells:[...table.querySelectorAll('td')].every(c=>getComputedStyle(c).backgroundColor==='rgb(255, 255, 255)'),
          initialColors:[...table.querySelectorAll('thead th')].every(c=>getComputedStyle(c).backgroundColor==='rgb(213, 238, 244)'),
          finalColors:[...table.querySelectorAll('tbody th')].every(c=>getComputedStyle(c).backgroundColor==='rgb(237, 243, 228)'),
          rows:table.tBodies[0].rows.length,controlsHidden:['.nav','#settingsToggle','.practice','.chart-toolbar','.syllable-list','.footer','#settingsPanel','#quizDialog'].every(hidden),
          noNote:!document.querySelector('.print-note'),barClean:getComputedStyle(document.querySelector('.topbar')).boxShadow==='none'&&getComputedStyle(document.querySelector('.topbar')).borderBottomWidth==='0px'};
      });
      assert.deepEqual(layout,{visible:true,count:411,allVisible:true,whiteCells:true,initialColors:true,finalColors:true,rows:38,controlsHidden:true,noNote:true,barClean:true},'print exposes complete chart and hides all non-print content');
      const printed=await send('Page.printToPDF',{preferCSSPageSize:true,printBackground:true,displayHeaderFooter:false});
      const pages=Buffer.from(printed.data,'base64').toString('latin1').match(/\/Type\s*\/Page\b/g)||[];
      assert.equal(pages.length,1,'complete chart fits on one A4 landscape PDF page');
    }finally{
      await send('Emulation.setEmulatedMedia',{media:'screen',features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    }
    assert(await evaluate(()=>document.querySelector('#settingsPanel').matches(':modal')&&document.querySelector('#query').value==='ni'&&document.querySelector('#viewSelect').value==='list'),'printing leaves current workspace unchanged');
    // Two same-origin documents share localStorage but have distinct learning views.
    await evaluate(async()=>{
      document.querySelector('#settingsClose').click();
      document.querySelector('#workspaceFavoriteTab').click();
      const peer=document.createElement('iframe');peer.id='studyPeer';
      peer.style.cssText='position:fixed;left:-1500px;top:0;width:390px;height:844px';
      peer.src='/?study-peer=1';
      await new Promise((resolve,reject)=>{peer.onload=resolve;peer.onerror=reject;document.body.append(peer)});
      const active=peer.contentDocument.querySelector('#mobileMatches button[aria-pressed="true"]');
      if(active?.dataset.key!=='ni:2')throw Error('Restored peer did not open the chosen saved tone');
      document.querySelector('#workspaceMatrixTab').click();
      const q=document.querySelector('#query');q.value='ni2';q.dispatchEvent(new Event('input',{bubbles:true}));
      document.querySelector('#favoriteToggle').click();
    });
    await until(()=>evaluate(()=>{
      const peer=document.querySelector('#studyPeer').contentDocument;
      return peer.querySelector('#mobileMatches button[aria-pressed="true"]')?.dataset.key==='ma:3'
        &&peer.querySelectorAll('#mobileMatches button[data-s]').length===1;
    }),'other document receives the shared star removal and updates its own selection');
    const focusAfterClose=await evaluate(()=>{
      const peer=document.querySelector('#studyPeer');
      peer.contentWindow.dispatchEvent(new Event('pagehide'));peer.remove();
      const r=JSON.parse(localStorage.getItem(PREF_KEY));
      return [r.workspace.view,r.workspace.query,r.workspace.selected,r.workspace.tone,r.favorites,!!r.recovery];
    });
    assert.deepEqual(focusAfterClose,['matrix','ni2','ni',2,['ma:3'],true],'syncing stars and closing an old restored tab preserves current progress');
    await reloadStudyPage();
    assert(await evaluate(()=>document.querySelector('#query').value==='ni2'&&document.querySelector('#viewSelect').value==='matrix'
      &&document.querySelector('#toneGrid button.active')?.dataset.tone==='2'&&session===null),'fresh page resumes current document after peer closes');
    await evaluate(()=>document.querySelector('#settingsToggle').click());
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
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng người thật')&&document.querySelector('#player').dataset.playback==='idle'&&document.querySelector('#status').hidden&&document.querySelector('#status').getBoundingClientRect().height===0),'cached human audio plays without server',20000);
    await evaluate(()=>{const source=document.querySelector('#source');source.value='offline';source.dispatchEvent(new Event('change',{bubbles:true}));document.querySelector('#toneGrid button[data-tone="3"]').click()});
    await until(()=>evaluate(()=>document.querySelector('#status').textContent.includes('Đã phát giọng máy')&&document.querySelector('#player').dataset.playback==='idle'&&document.querySelector('#status').hidden&&document.querySelector('#status').getBoundingClientRect().height===0),'cached machine audio plays without server',40000);
    assert.deepEqual(errors,[],'uncaught browser exceptions');
    await evaluate(()=>{document.querySelector('#settingsToggle').click();document.querySelector('#transferSend').open=true;document.querySelector('#transferGenerate').click()});
    await until(()=>evaluate(()=>document.querySelector('#transferOutput').value.startsWith('PVT1.')&&!document.querySelector('#transferGenerate').disabled),'offline QR creation without any external service');
    await evaluate(()=>document.querySelector('#settingsClose').click());
    await until(()=>evaluate(()=>!document.querySelector('#transferOutput').value&&document.querySelector('#transferSendResult').hidden),'closing settings clears transient transfer code');
    assert.deepEqual(errors,[],'no uncaught exceptions after offline transfer');
    console.log('Chromium smoke: startup, search, audio, favorites, F5, shared restored tabs, quiz checkpoints, filters, navigation, automatic backups, QR/code transfer, one-page A4 print, cached range, concurrent downloads and offline replay passed');
  }finally{
    socket?.close();
    if(processHandle&&!processHandle.killed)processHandle.kill();
    server.closeAllConnections();
    await new Promise(resolve=>server.close(resolve));
    await fs.rm(profile,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
