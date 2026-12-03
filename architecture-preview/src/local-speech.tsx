import {useEffect,useId,useRef,useState} from 'react';
import type {Lesson} from '../../src/core/learning';

// Explicit simplified-Chinese / Mandarin tags only. Never fall back to the
// browser default, generic zh, Cantonese, or a remote speech service.
const mandarinTags=new Set(['zh-cn','zh-hans','zh-hans-cn','cmn','cmn-cn','cmn-hans','cmn-hans-cn']);
type Job={engine:SpeechSynthesis;utterance:SpeechSynthesisUtterance};
function cancelActive(ref:{current:Job|null}){
  const job=ref.current;
  if(!job)return;
  ref.current=null;
  try{job.engine.cancel()}catch(e){ref.current=job;throw e}
}

/** Read only catalog Hanzi, on explicit clicks. No microphone, storage or requests. */
export function LocalSpeech({words}:{words:Lesson['words']}){
  const control=useId();
  const [wordId,setWordId]=useState(words[0]?.id??'');
  const [playing,setPlaying]=useState(false);
  const [message,setMessage]=useState('');
  const active=useRef<Job|null>(null);
  useEffect(()=>{
    function onPageHide(){
      try{cancelActive(active);setPlaying(false);setMessage('')}catch{}
    }
    window.addEventListener('pagehide',onPageHide);
    return ()=>{
      window.removeEventListener('pagehide',onPageHide);
      try{cancelActive(active)}catch{}
    };
  },[]);
  function stop(){
    try{cancelActive(active);setPlaying(false);setMessage('Đã dừng yêu cầu phát.')}
    catch{setMessage('Không dừng được giọng đọc. Hãy thử dừng lại.')}
  }
  function play(rate:number){
    try{
      cancelActive(active);setPlaying(false);
      const engine=window.speechSynthesis;
      if(!engine||typeof window.SpeechSynthesisUtterance!=='function'){
        setMessage('Trình duyệt chưa hỗ trợ giọng đọc cục bộ.');return;
      }
      // Recheck on every click; some browsers populate voices asynchronously.
      const voice=engine.getVoices().find(v=>v.localService===true&&
        mandarinTags.has(v.lang.replace(/_/g,'-').toLowerCase()));
      if(!voice){
        setMessage('Chưa có giọng Quan thoại cục bộ phù hợp. Không dùng giọng từ xa.');return;
      }
      const word=words.find(w=>w.id===wordId);
      if(!word){setMessage('Hãy chọn một mẫu từ trong bài.');return}
      const utterance=new window.SpeechSynthesisUtterance(word.hanzi);
      utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=rate;
      const job={engine,utterance};
      active.current=job;
      const finish=(text:string)=>{
        if(active.current!==job)return;
        active.current=null;setPlaying(false);setMessage(text);
      };
      utterance.onend=()=>finish('Đã kết thúc yêu cầu phát.');
      utterance.onerror=()=>finish('Không phát được giọng cục bộ. Không chuyển sang giọng từ xa.');
      setPlaying(true);setMessage('Đã yêu cầu phát giọng cục bộ.');
      engine.speak(utterance);
    }catch{
      try{cancelActive(active)}catch{}
      setPlaying(active.current!==null);
      setMessage('Không phát được giọng cục bộ. Không chuyển sang giọng từ xa.');
    }
  }
  return <section className="panel local-speech" aria-label="Nghe từ vựng">
    <h3>Nghe từ vựng</h3>
    <p>Giọng tổng hợp (TTS) do thiết bị cung cấp, chỉ dùng giọng Quan thoại được trình duyệt báo là cục bộ. Có thể thiếu giọng hoặc phát âm chưa chuẩn ngữ cảnh; không chấm nói.</p>
    <label htmlFor={control}>Từ để nghe</label>
    <select id={control} value={wordId} onChange={e=>{if(active.current)stop();else setMessage('');setWordId(e.target.value)}}>
      {words.map(w=><option key={w.id} value={w.id} lang="zh-Hans">{w.hanzi}</option>)}
    </select>
    <div className="study-actions">
      <button type="button" disabled={!wordId} onClick={()=>play(1)}>Nghe mẫu</button>
      <button type="button" disabled={!wordId} onClick={()=>play(0.75)}>Nghe chậm</button>
      <button type="button" disabled={!playing} onClick={stop}>Dừng nghe</button>
    </div>
    <p role="status">{message}</p>
  </section>;
}
