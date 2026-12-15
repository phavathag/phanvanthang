
'use strict';
const D=window.PINYIN_DATA,data=D.rows,audioData=window.PINYIN_AUDIO;
const $=id=>document.getElementById(id),initials=['∅','b','p','m','f','d','t','n','l','g','k','h','j','q','x','z','c','s','zh','ch','sh','r'],finals=['-i','a','ai','an','ang','ao','e','ei','en','eng','er','i','ia','ian','iang','iao','ie','in','ing','io','iong','iou','o','ong','ou','u','ua','uai','uan','uang','uei','uen','ueng','uo','ü','üan','üe','ün'];
const accents={a:'āáǎà',o:'ōóǒò',e:'ēéěè',i:'īíǐì',u:'ūúǔù','ü':'ǖǘǚǜ'};
const byS=new Map(data.map(r=>[r[2],r]));let selected='ma',tone=1,run=0,activeMedia=null,activeNode=null,ctx=null,cached=new Map(),pendingCancel=null;
function mark(s,t){let p=s.indexOf('a');if(p<0)p=s.indexOf('e');if(p<0)p=s.indexOf('ou');if(p<0){for(let i=s.length-1;i>=0;i--)if(accents[s[i]]){p=i;break}}return p<0?s:s.slice(0,p)+accents[s[p]][t-1]+s.slice(p+1)}
function norm(s){return s.toLowerCase().replace(/u:/g,'ü').replace(/v/g,'ü').normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').replace(/[1-5]/g,'').trim()}
// Build the full matrix once; search changes classes, not table markup.
const normalized = new Map(data.map(r=>[r[2],norm(r[2])]));
const lookup = new Map(data.map(r=>[r[0]+'|'+r[1],r[2]]));
function buildChart(){
  const cs=initials.filter(i=>data.some(r=>r[0]===i)),fs=finals.filter(f=>data.some(r=>r[1]===f));
  let out='<thead><tr><th scope="col">Vận mẫu ↓<br>Thanh mẫu →</th>'+cs.map(i=>'<th scope="col">'+i+'</th>').join('')+'</tr></thead><tbody>';
  for(const f of fs){
    out+='<tr'+(['a','i','o','u','ü'].includes(f)?' class="section-start"':'')+'><th scope="row">'+(f==='-i'?'i<small>đặc biệt</small>':f)+'</th>';
    for(const i of cs){
      const s=lookup.get(i+'|'+f);
      out+=s?'<td data-cell="'+s+'"><button type="button" class="syllable" data-s="'+s+'" aria-label="Nghe '+s+'" title="Nghe '+s+'">'+s+'</button></td>':'<td class="blank"></td>';
    }
    out+='</tr>';
  }
  $('chart').innerHTML=out+'</tbody>';
  return Array.from($('chart').querySelectorAll('[data-cell]'),cell=>({cell,button:cell.querySelector('button'),key:normalized.get(cell.dataset.cell)}));
}
const cells=buildChart();
const compactScreen = window.matchMedia('(max-width:760px), (max-width:1000px) and (pointer:coarse)');
let view = compactScreen.matches ? 'list' : 'matrix', manualView = false;
let lastQuery = null, foundRows = data;

function updateView(){
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  $('chartHint').textContent=view==='matrix'?'Cuộn ngang, dọc':'Chạm để nghe';
  $('chart').hidden=view!=='matrix'||foundRows.length===0;
  const list=$('mobileMatches');
  list.hidden=view!=='list'||foundRows.length===0;
  $('empty').hidden=foundRows.length!==0;
  if(view==='list'){
    const groups=new Map();
    for(const r of foundRows){
      if(!groups.has(r[0]))groups.set(r[0],[]);
      groups.get(r[0]).push(r[2]);
    }
    list.innerHTML=initials.filter(i=>groups.has(i)).map(i=>{
      const title=i==='∅'?'Không thanh mẫu':i;
      return '<section class="syllable-group"><h2 class="group-title">'+title+'</h2><div class="group-grid">'+groups.get(i).map(s=>
        '<button type="button" class="mobile-syllable'+(s===selected?' selected':'')+'" data-cell="'+s+'" data-s="'+s+'" aria-pressed="'+(s===selected)+'" aria-label="Nghe '+s+'">'+s+'</button>'
      ).join('')+'</div></section>';
    }).join('');
  }else list.innerHTML='';
  $('scroller').scrollTop=0;
  $('scroller').scrollLeft=0;
}
function setView(next,explicit=false){
  if(explicit)manualView=true;
  if(view===next)return;
  view=next;
  updateView();
}
function render(){
  const value=$('query').value,q=norm(value);
  $('clearQuery').hidden=value.length===0;
  if(q===lastQuery)return;
  lastQuery=q;
  foundRows=data.filter(r=>!q||normalized.get(r[2]).includes(q));
  for(const {cell,button,key} of cells){
    const hit=!q||key.includes(q);
    cell.classList.toggle('hit',Boolean(q)&&hit);
    cell.classList.toggle('dim',Boolean(q)&&!hit);
    button.disabled=!hit;
  }
  updateView();
}

function updateDetail(){
  const r=byS.get(selected);
  $('large').textContent=mark(selected,tone);
  $('decomp').textContent=r[0]+' + '+r[1];
  $('toneGrid').innerHTML=[1,2,3,4].map(t=>{
    const s=mark(selected,t);
    return '<button type="button" class="'+(t===tone?'active':'')+'" data-tone="'+t+'" aria-pressed="'+(t===tone)+'" aria-label="Nghe '+s+'"><strong>'+s+'</strong></button>';
  }).join('');
  document.querySelectorAll('[data-cell]').forEach(c=>{
    c.classList.toggle('selected',c.dataset.cell===selected);
    if(c.hasAttribute('aria-pressed'))c.setAttribute('aria-pressed',String(c.dataset.cell===selected));
  });
}
function status(s,err=false){$('status').textContent=s;$('status').classList.toggle('error',err)}
function cancel(){run++;if(pendingCancel){const f=pendingCancel;pendingCancel=null;f()}if(activeMedia){activeMedia.pause();activeMedia.removeAttribute('src');activeMedia.load();activeMedia=null}if(activeNode){try{activeNode.stop()}catch(e){}activeNode=null}}
function getCtx(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Trình duyệt không hỗ trợ Web Audio');ctx=new C()}if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx}
function humanClip(url,token){return new Promise(resolve=>{if(token!==run)return resolve(false);let a=new Audio();activeMedia=a;let settled=false;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);a.onended=a.onerror=null;if(pendingCancel===abort)pendingCancel=null;if(activeMedia===a){if(!ok){a.pause();a.removeAttribute('src');a.load()}activeMedia=null}resolve(ok)};const abort=()=>done(false);pendingCancel=abort;let timer=setTimeout(()=>done(false),4500);a.onended=()=>done(true);a.onerror=()=>done(false);a.playbackRate=Number($('speed').value);a.preservesPitch=true;a.src=url;a.play().then(()=>{if(settled)return;clearTimeout(timer);timer=setTimeout(()=>done(false),12000)}).catch(()=>done(false))})}
// Load machine index and groups only on demand.
const audioLoads=new Map();
function loadScript(path,ready){
  if(ready())return Promise.resolve();
  if(!audioLoads.has(path)){
    const task=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=path;
      script.onload=()=>{script.remove();ready()?resolve():reject(new Error('Missing '+path))};
      script.onerror=()=>{script.remove();reject(new Error('Cannot load '+path))};
      document.head.appendChild(script);
    });
    audioLoads.set(path,task);
    task.then(()=>audioLoads.delete(path),()=>audioLoads.delete(path));
  }
  return audioLoads.get(path);
}
async function getMachine(){
  if(!window.PINYIN_MACHINE&&D.index)window.PINYIN_MACHINE={index:D.index,groups:D.groups};
  await loadScript('audio/index.js',()=>Boolean(window.PINYIN_MACHINE));
  return window.PINYIN_MACHINE;
}
function decode(group,groups){
  if(cached.has(group)){
    const task=cached.get(group);
    cached.delete(group);cached.set(group,task);
    return task;
  }
  const c=getCtx();
  const task=(async()=>{
    await loadScript('audio/'+groups[group]+'.js',()=>Boolean(audioData[group]));
    const bin=atob(audioData[group]),bytes=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
    return c.decodeAudioData(bytes.buffer);
  })();
  cached.set(group,task);
  if(cached.size>4)cached.delete(cached.keys().next().value);
  task.catch(()=>{if(cached.get(group)===task)cached.delete(group)});
  return task;
}
async function offlineClip(s,t,token){const c=getCtx(),{index,groups}=await getMachine();if(token!==run)return false;const [g,start,len]=index[s+t],buffer=await decode(g,groups);if(token!==run)return false;await c.resume();if(token!==run)return false;return new Promise(resolve=>{let n=c.createBufferSource();activeNode=n;n.buffer=buffer;n.playbackRate.value=Number($('speed').value);n.connect(c.destination);n.onended=()=>{if(activeNode===n)activeNode=null;resolve(token===run)};n.start(0,start+0.025,Math.min(len,buffer.duration-start-0.025))})}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
const missingHuman=new Set(["yo1","yo2","yo3","yo4"]);
async function one(s,t,token){
  if(token!==run)return false;
  if(selected!==s||tone!==t){selected=s;tone=t;updateDetail()}
  const display=mark(s,t),key=s.replace(/ü/g,'v')+t;
  const human=$('source').value==='human';let ok=false;
  if(human&&!missingHuman.has(key)){
    status('Đang phát giọng người thật: '+display+' …');
    ok=await humanClip('human-audio/cmn-'+key+'.mp3',token);
    if(ok&&token===run)status('Đã phát giọng người thật: '+display+' · Audio-CMN');
  }
  if(token!==run)return false;
  if(!ok){
    status((human?(missingHuman.has(key)?'Chưa có bản thu người thật · ':'Không phát được bản thu người thật · '):'')+'Đang phát giọng máy: '+display);
    try{ok=await offlineClip(s,t,token)}catch(e){if(token===run)status('Không phát được âm thanh. Kiểm tra kết nối tới website hoặc thử Chrome/Edge.',true);return false}
    if(ok&&token===run)status('Đã phát giọng máy: '+display+' · không phải giọng bản ngữ');
  }
  
  return ok;
}
async function play(seq){cancel();const token=run;try{getCtx()}catch(e){}for(let i=0;i<seq.length;i++){if(token!==run)return;const [s,t]=seq[i];const ok=await one(s,t,token);if(!ok||token!==run)return;if(i<seq.length-1)await sleep(320)}}

$('source').value='human';
$('scroller').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(b&&!b.disabled)play([[b.dataset.s,tone]])});$('toneGrid').addEventListener('click',e=>{const b=e.target.closest('[data-tone]');if(b)play([[selected,Number(b.dataset.tone)]])});$('allTones').onclick=()=>{const s=selected;play([1,2,3,4].map(t=>[s,t]))};$('repeat').onclick=()=>play([[selected,tone]]);$('stop').onclick=()=>{cancel();status('Đã dừng phát.')};$('source').onchange=()=>{cancel();status('Đã đổi nguồn âm thanh.')};$('query').oninput=render;
$('clearQuery').onclick=()=>{$('query').value='';render();$('query').focus()};
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view,true));
const onScreenChange=()=>{if(!manualView)setView(compactScreen.matches?'list':'matrix')};
if(compactScreen.addEventListener)compactScreen.addEventListener('change',onScreenChange);
else if(compactScreen.addListener)compactScreen.addListener(onScreenChange);
$('query').onkeydown=e=>{if(e.key==='Enter'){const q=norm(e.target.value),t=Number(e.target.value.match(/[1-4]$/)?.[0]||tone),r=data.find(x=>norm(x[2])===q);if(r)play([[r[2],t]])}};$('print').onclick=()=>window.print();document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();status('Đã dừng phát.')}});render();updateDetail();

// The worker owns caching. No duplicate app-shell downloads or download panel.
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
