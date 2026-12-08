// One coordinator per page: speechSynthesis.cancel() affects the whole queue.
// Only explicit local Mandarin voices are eligible; never use a default voice.
const mandarinTags=new Set(['zh-cn','zh-hans','zh-hans-cn','cmn','cmn-cn','cmn-hans','cmn-hans-cn']);
export type SpeechNotice={kind:'playing'|'completed'|'stopped'|'unsupported'|'unavailable'|'error'|'stop-error';active:boolean};
type Environment={speechSynthesis?:SpeechSynthesis;SpeechSynthesisUtterance?:typeof SpeechSynthesisUtterance};
type Job={owner:object;engine:SpeechSynthesis;utterance:SpeechSynthesisUtterance;notify:(notice:SpeechNotice)=>void;invalidated:boolean};

/** No browser globals until play; injectable for deterministic tests. */
export function createSpeechCoordinator(){
  let active:Job|null=null;
  function cancel(job:Job,silent=false):boolean {
    // Invalidate before cancel: native cancel may synchronously fire onerror.
    job.invalidated=true;
    if(silent)job.notify=()=>{};
    active=null;
    try{job.engine.cancel()}
    catch{active=job;job.notify({kind:'stop-error',active:true});return false}
    job.notify({kind:'stopped',active:false});return true;
  }
  function stop(owner:object,silent=false):boolean {
    return !active||active.owner!==owner||cancel(active,silent);
  }
  function play(owner:object,text:string,rate:1|0.75,notify:(notice:SpeechNotice)=>void,env:Environment){
    if(active&&!cancel(active)){
      // A failed cancellation leaves the old job owned and blocks new speech.
      notify({kind:'error',active:active?.owner===owner});return;
    }
    let job:Job|null=null;
    try{
      const engine=env.speechSynthesis,Utterance=env.SpeechSynthesisUtterance;
      if(!engine||typeof Utterance!=='function'){notify({kind:'unsupported',active:false});return}
      const voice=engine.getVoices().find(v=>v.localService===true&&
        mandarinTags.has(v.lang.replace(/_/g,'-').toLowerCase()));
      if(!voice){notify({kind:'unavailable',active:false});return}
      if(!text.trim()||(rate!==1&&rate!==0.75)){notify({kind:'error',active:false});return}
      const utterance=new Utterance(text);
      utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=rate;
      const current:Job={owner,engine,utterance,notify,invalidated:false};
      job=current;active=current;
      let submitting=false;
      let deferredTerminal:'completed'|'error'|null=null;
      function finish(kind:'completed'|'error'){
        if(active!==current)return;
        // Never grant completion while the native request can still throw.
        if(submitting){deferredTerminal??=kind;return}
        active=null;
        current.notify({kind:current.invalidated?'error':kind,active:false});
      }
      utterance.onend=()=>finish('completed');
      utterance.onerror=()=>finish('error');
      notify({kind:'playing',active:true});
      submitting=true;
      try{engine.speak(utterance)}finally{submitting=false}
      if(deferredTerminal!==null)finish(deferredTerminal);
    }catch{
      // A thrown speak is not a completed playback, even if a late event fires.
      if(job&&active===job)cancel(job);
      notify({kind:'error',active:active?.owner===owner});
    }
  }
  return {play,stop};
}
export const localSpeech=createSpeechCoordinator();
