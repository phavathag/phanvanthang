
'use strict';
const D=window.PINYIN_DATA,data=D.rows,index=D.index,audioData=window.PINYIN_AUDIO;
const $=id=>document.getElementById(id),day3=['b','p','m','f','d','t','n','l'],basics=['a','o','e','i','u','ü'],initials=['∅',...day3,'g','k','h','j','q','x','z','c','s','zh','ch','sh','r'],finals=['-i','a','ai','an','ang','ao','e','ei','en','eng','er','i','ia','ian','iang','iao','ie','in','ing','io','iong','iou','o','ong','ou','u','ua','uai','uan','uang','uei','uen','ueng','uo','ü','üan','üe','ün'];
const labels=['','Cao ngang','Đi lên','Hạ rồi lên','Đi xuống'];
const accents={a:'āáǎà',o:'ōóǒò',e:'ēéěè',i:'īíǐì',u:'ūúǔù','ü':'ǖǘǚǜ'};
const byS=new Map(data.map(r=>[r[2],r]));let selected='ma',tone=1,mode='all',run=0,activeMedia=null,activeNode=null,ctx=null,cached=new Map(),pendingCancel=null;
function mark(s,t){let p=s.indexOf('a');if(p<0)p=s.indexOf('e');if(p<0)p=s.indexOf('ou');if(p<0){for(let i=s.length-1;i>=0;i--)if(accents[s[i]]){p=i;break}}return p<0?s:s.slice(0,p)+accents[s[p]][t-1]+s.slice(p+1)}
function norm(s){return s.toLowerCase().replace(/u:/g,'ü').replace(/v/g,'ü').normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g,'').normalize('NFC').replace(/[1-5]/g,'').trim()}
function allow(r){if(mode==='day3')return day3.includes(r[0]);if(mode==='basic')return day3.includes(r[0])&&basics.includes(r[1]);if(mode==='day2')return ['a','o','e','yi','wu','yu'].includes(r[2]);return true}
function render(){const q=norm($('query').value),allowed=data.filter(allow),found=allowed.filter(r=>!q||norm(r[2]).includes(q)),cs=initials.filter(i=>allowed.some(r=>r[0]===i)),fs=finals.filter(f=>allowed.some(r=>r[1]===f));const lookup=new Map(allowed.map(r=>[r[0]+'|'+r[1],r[2]]));let out='<thead><tr><th scope="col">Vận mẫu ↓<br>Thanh mẫu →</th>'+cs.map(i=>`<th scope="col">${i}</th>`).join('')+'</tr></thead><tbody>';for(const f of fs){out+=`<tr${['a','i','o','u','ü'].includes(f)?' class="section-start"':''}><th scope="row">${f==='-i'?'i<small>đặc biệt</small>':f}</th>`;for(const i of cs){const s=lookup.get(i+'|'+f);if(!s){out+='<td class="blank"></td>';continue}const ok=!q||norm(s).includes(q),cls=[s===selected?'selected':'',q?(ok?'hit':'dim'):''].join(' ');out+=`<td data-cell="${s}" class="${cls}"><button class="syllable" data-s="${s}" data-t="0" ${ok?'':'disabled'} aria-label="Nghe ${s}" title="Nghe ${s}">${s}</button></td>`}out+='</tr>'}out+='</tbody>';$('chart').innerHTML=out;$('chart').hidden=found.length===0;renderMobileMatches(q,found);$('empty').hidden=found.length!==0;$('count').textContent=found.length+' / '+data.length+' âm tiết';updateDetail()}

function renderMobileMatches(q,found){
  const grid=$('mobileMatches');
  if(!grid)return;
  const show=Boolean(q)&&found.length>0;
  grid.hidden=!show;
  $('scroller').classList.toggle('has-query',show);
  grid.innerHTML=show?found.map(r=>{
    const s=r[2],active=s===selected;
    return `<button type="button" class="mobile-syllable${active?' selected':''}" data-cell="${s}" data-s="${s}" data-t="0" aria-pressed="${active}" aria-label="Nghe ${s}">${s}</button>`;
  }).join(''):'';
}
function updateDetail(){const r=byS.get(selected);$('large').textContent=mark(selected,tone);$('decomp').textContent=(r[0]==='∅'?'∅':r[0])+' + '+r[1];$('toneGrid').innerHTML=[1,2,3,4].map(t=>`<button class="${t===tone?'active':''}" data-tone="${t}" aria-label="Nghe ${mark(selected,t)}"><strong>${mark(selected,t)}</strong><small>${t} · ${labels[t]}</small></button>`).join('');document.querySelectorAll('[data-cell]').forEach(c=>{c.classList.toggle('selected',c.dataset.cell===selected);if(c.hasAttribute('aria-pressed'))c.setAttribute('aria-pressed',String(c.dataset.cell===selected))})}
function status(s,err=false){$('status').textContent=s;$('status').classList.toggle('error',err)}
function cancel(){run++;if(pendingCancel){const f=pendingCancel;pendingCancel=null;f()}if(activeMedia){activeMedia.pause();activeMedia.removeAttribute('src');activeMedia.load();activeMedia=null}if(activeNode){try{activeNode.stop()}catch(e){}activeNode=null}}
function getCtx(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Trình duyệt không hỗ trợ Web Audio');ctx=new C()}if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx}
function humanClip(url,token){return new Promise(resolve=>{if(token!==run)return resolve(false);let a=new Audio();activeMedia=a;let settled=false;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);a.onended=a.onerror=null;if(pendingCancel===abort)pendingCancel=null;if(activeMedia===a){if(!ok){a.pause();a.removeAttribute('src');a.load()}activeMedia=null}resolve(ok)};const abort=()=>done(false);pendingCancel=abort;let timer=setTimeout(()=>done(false),4500);a.onended=()=>done(true);a.onerror=()=>done(false);a.playbackRate=Number($('speed').value);a.preservesPitch=true;a.src=url;a.play().then(()=>{clearTimeout(timer);timer=setTimeout(()=>done(false),12000)}).catch(()=>done(false))})}
const audioLoads=new Map();
function loadAudio(group){
  if(audioData[group])return Promise.resolve();
  if(!audioLoads.has(group)){
    const p=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='audio/'+D.groups[group]+'.js';
      script.onload=()=>{script.remove();audioData[group]?resolve():reject(new Error('Missing audio data'))};
      script.onerror=()=>{script.remove();reject(new Error('Cannot load audio file'))};
      document.head.appendChild(script);
    });
    audioLoads.set(group,p);p.catch(()=>audioLoads.delete(group));
  }
  return audioLoads.get(group);
}
async function decode(group){if(!cached.has(group)){const c=getCtx();const p=(async()=>{await loadAudio(group);const bin=atob(audioData[group]),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return c.decodeAudioData(bytes.buffer)})();cached.set(group,p);p.catch(()=>cached.delete(group))}return cached.get(group)}
async function offlineClip(s,t,token){const [g,start,len]=index[s+t],c=getCtx(),buffer=await decode(g);if(token!==run)return false;await c.resume();if(token!==run)return false;return new Promise(resolve=>{let n=c.createBufferSource();activeNode=n;n.buffer=buffer;n.playbackRate.value=Number($('speed').value);n.connect(c.destination);n.onended=()=>{if(activeNode===n)activeNode=null;resolve(token===run)};n.start(0,start+0.025,Math.min(len,buffer.duration-start-0.025))})}
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
const missingHuman=new Set(["yo1","yo2","yo3","yo4"]);
async function one(s,t,token){
  if(token!==run)return false;
  selected=s;tone=t;updateDetail();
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
  if(ok&&token===run)updateDetail();
  return ok;
}
async function play(seq){cancel();const token=run;try{getCtx()}catch(e){}for(let i=0;i<seq.length;i++){if(token!==run)return;const [s,t]=seq[i];const ok=await one(s,t,token);if(!ok||token!==run)return;if(i<seq.length-1)await sleep(320)}}

$('source').value='human';
$('scroller').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(b&&!b.disabled)play([[b.dataset.s,Number(b.dataset.t)||tone]])});$('toneGrid').addEventListener('click',e=>{const b=e.target.closest('[data-tone]');if(b)play([[selected,Number(b.dataset.tone)]])});$('allTones').onclick=()=>{const s=selected;play([1,2,3,4].map(t=>[s,t]))};$('repeat').onclick=()=>play([[selected,tone]]);$('stop').onclick=()=>{cancel();status('Đã dừng phát.')};$('source').onchange=()=>{cancel();status('Đã đổi nguồn âm thanh.')};$('query').oninput=()=>{render();const scroller=$('scroller');scroller.scrollTop=0;scroller.scrollLeft=0};$('query').onkeydown=e=>{if(e.key==='Enter'){const q=norm(e.target.value),t=Number(e.target.value.match(/[1-4]$/)?.[0]||tone),r=data.find(x=>allow(x)&&norm(x[2])===q);if(r)play([[r[2],t]])}};document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render();$('scroller').scrollTo(0,0)});$('print').onclick=()=>window.print();document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();status('Đã dừng phát.')}});render();
