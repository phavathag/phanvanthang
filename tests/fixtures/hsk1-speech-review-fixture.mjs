// QA-only deterministic simulation. Do not import into application runtime.
function selectLocalVoice(voices,identity=null){
 const tags=new Set(["zh-cn","zh-hans","zh-hans-cn","cmn","cmn-cn","cmn-hans","cmn-hans-cn"]);
 const lang=v=>typeof v?.lang==="string"?v.lang.replace(/_/g,"-").toLowerCase():"";
 if(!Array.isArray(voices))return null;
 return voices.find(v=>v&&v.localService===true&&typeof v.voiceURI==="string"&&v.voiceURI.length>0&&tags.has(lang(v))&&(!identity||(v.voiceURI===identity.voiceURI&&lang(v)===identity.lang)))??null;
}
function createSpeechReviewFixture(queue,port){
 // Test-only injected port. No browser globals, timers, network, storage or actual audio.
 const exact=(v,k)=>v&&typeof v==="object"&&!Array.isArray(v)&&Object.keys(v).sort().join("|")===k.split("|").sort().join("|");
 const req=(v,m)=>{if(!v)throw Error("Speech fixture: "+m)};
 req(Array.isArray(queue)&&queue.length>0&&queue.length<=24,"queue size");
 const ids=new Set();
 const entries=new Map(queue.map(x=>{
  req(exact(x,"itemId|example|segments")&&typeof x.itemId==="string"&&x.itemId.length>0&&!ids.has(x.itemId)&&typeof x.example==="boolean"&&Array.isArray(x.segments),"item");
  const roles=x.segments.map(s=>s?.role).join("|");
  req(["prompt","speaker1|speaker2","narration|question"].includes(roles)&&x.segments.every(s=>exact(s,"role|zh")&&typeof s.zh==="string"&&s.zh.length>0&&s.zh.length<=200&&/^[\p{Script=Han}，。！？、；：]+$/u.test(s.zh)),"spoken segments");
  ids.add(x.itemId);
  return [x.itemId,{itemId:x.itemId,example:x.example,segments:x.segments.map(s=>({...s}))}];
 }));
 let active=null,blocked=false,phase="idle",reason=null,completedSegments=0;
 const snapshot=()=>({phase,reason,itemId:active?.item.itemId??null,segmentIndex:active?.index??null,completedSegments,blocked});
 const available=()=>port&&["getVoices","createUtterance","speak","cancel"].every(k=>typeof port[k]==="function");
 function halt(next,why){
  // Invalidate first, including callbacks fired synchronously by cancel().
  const mustCancel=active!==null||blocked;
  active=null;
  if(mustCancel){
   try{port.cancel();blocked=false}catch{blocked=true;phase="blocked";reason="cancel-failed";return false}
  }
  phase=next;reason=why;return true;
 }
 function step(job){
  if(active!==job)return;
  try{
   // Recheck on every segment; do not substitute a different voice mid-item.
   const voice=selectLocalVoice(port.getVoices(),job.voiceIdentity);
   if(!voice){halt("error","local-voice-unavailable");return}
   const segment=job.item.segments[job.index];
   const utterance=port.createUtterance(segment.zh);
   utterance.voice=voice;utterance.lang=voice.lang;
   job.current=utterance;
   const current=()=>active===job&&job.current===utterance;
   utterance.onend=()=>{
    if(!current())return;
    job.current=null;completedSegments++;job.index++;
    if(job.index===job.item.segments.length){active=null;phase="completed";reason=null}
    else step(job);
   };
   utterance.onerror=()=>{if(current())halt("error","utterance-error")};
   port.speak(utterance);
  }catch{if(active===job)halt("error","port-error")}
 }
 function start(itemId){
  if(active||blocked)return false;
  if(!entries.has(itemId)){phase="error";reason="unknown-item";return false}
  completedSegments=0;
  if(!available()){phase="unsupported";reason="speech-port-unavailable";return false}
  let voice;
  try{voice=selectLocalVoice(port.getVoices())}catch{phase="error";reason="voice-list-error";return false}
  if(!voice){phase="unsupported";reason="local-voice-unavailable";return false}
  const job={item:entries.get(itemId),index:0,current:null,voiceIdentity:{voiceURI:voice.voiceURI,lang:voice.lang.replace(/_/g,"-").toLowerCase()}};
  active=job;phase="playing";reason=null;step(job);
  return phase==="playing"||phase==="completed";
 }
 function stop(){return halt("stopped","user-stop")}
 function pageHide(){return halt("stopped","page-hide")}
 // Explicit QA interruption only. No guessed official timeout/replay interval.
 function simulateStall(){if(!active)return false;return halt("error","simulated-stall")}
 return {start,stop,pageHide,simulateStall,snapshot};
}
function makeFakePort(initialVoices){
 let voices=initialVoices.slice(),spoken=[],cancelCount=0,voiceError=false,createError=false,speakError=false,cancelError=false,cancelCallback=null,autoEnd=false;
 const port={
  getVoices(){if(voiceError)throw Error("voice list");return voices.slice()},
  createUtterance(zh){if(createError)throw Error("create");return {text:zh,voice:null,lang:null,onend:null,onerror:null}},
  speak(u){if(speakError)throw Error("speak");spoken.push(u);if(autoEnd)u.onend()},
  cancel(){cancelCount++;if(cancelCallback)cancelCallback();if(cancelError)throw Error("cancel")}
 };
 return {port,spoken,setVoices(v){voices=v.slice()},setVoiceError(v){voiceError=v},setCreateError(v){createError=v},setSpeakError(v){speakError=v},setCancelError(v){cancelError=v},setCancelCallback(v){cancelCallback=v},setAutoEnd(v){autoEnd=v},getCancelCount(){return cancelCount}};
}
export {selectLocalVoice,createSpeechReviewFixture,makeFakePort};
