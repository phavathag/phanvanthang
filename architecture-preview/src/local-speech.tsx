import {useEffect,useId,useRef,useState} from 'react';
import type {Lesson} from '../../src/core/learning';
import {localSpeech,type SpeechNotice} from './local-speech-engine';
import {focusSpeechTerminal} from './speech-focus';
import {bindSpeechPageLifecycle} from './speech-page-lifecycle';

const messages:Record<SpeechNotice['kind'],string>={
  playing:'Đã yêu cầu phát giọng cục bộ.',
  completed:'Đã kết thúc yêu cầu phát.',
  stopped:'Đã dừng yêu cầu phát.',
  unsupported:'Trình duyệt chưa hỗ trợ giọng đọc cục bộ.',
  unavailable:'Chưa có giọng Quan thoại cục bộ phù hợp. Không dùng giọng từ xa.',
  error:'Không phát được giọng cục bộ. Không chuyển sang giọng từ xa.',
  'stop-error':'Không dừng được giọng đọc. Hãy thử dừng lại.'
};

/** Read only catalog Hanzi, on explicit clicks. No microphone, storage or requests. */
export function LocalSpeech({words}:{words:Lesson['words']}){
  const control=useId();
  const [wordId,setWordId]=useState(words[0]?.id??'');
  const [playing,setPlaying]=useState(false);
  const [message,setMessage]=useState('');
  const owner=useRef({});
  const stopButton=useRef<HTMLButtonElement>(null);
  const playbackStatus=useRef<HTMLParagraphElement>(null);
  const hiding=useRef(false);
  useEffect(()=>{
    const token=owner.current;
    function onPageHide(){
      hiding.current=true;
      try{if(localSpeech.stop(token)){setPlaying(false);setMessage('')}}
      finally{hiding.current=false;}
    }
    const detach=bindSpeechPageLifecycle(window,onPageHide);
    return ()=>{
      detach();
      localSpeech.stop(token,true);
    };
  },[]);
  function stop(){
    if(localSpeech.stop(owner.current)){
      focusSpeechTerminal(stopButton.current,playbackStatus.current,false);
      setPlaying(false);setMessage(messages.stopped);return true;
    }
    return false;
  }
  function play(rate:1|0.75){
    if(document.visibilityState==='hidden')return;
    const word=words.find(w=>w.id===wordId);
    if(!word){setMessage('Hãy chọn một mẫu từ trong bài.');return}
    localSpeech.play(owner.current,word.hanzi,rate,notice=>{
      if(!hiding.current&&document.visibilityState!=='hidden')focusSpeechTerminal(stopButton.current,playbackStatus.current,notice.active);
      setPlaying(notice.active);setMessage(messages[notice.kind]);
    },window);
  }
  return <section className="panel local-speech" aria-label="Nghe từ vựng">
    <h3>Nghe từ vựng</h3>
    <p>Giọng tổng hợp (TTS) do thiết bị cung cấp, chỉ dùng giọng Quan thoại được trình duyệt báo là cục bộ. Có thể thiếu giọng hoặc phát âm chưa chuẩn ngữ cảnh; không chấm nói. Khi ẩn trang, ứng dụng yêu cầu dừng giọng đọc; quay lại không tự phát.</p>
    <label htmlFor={control}>Từ để nghe</label>
    <select id={control} value={wordId} onChange={e=>{const value=e.currentTarget.value;if(!localSpeech.stop(owner.current))return;setPlaying(false);setWordId(value);setMessage('')}}>
      {words.map(w=><option key={w.id} value={w.id} lang="zh-Hans">{w.hanzi}</option>)}
    </select>
    <div className="study-actions">
      <button type="button" disabled={!wordId} onClick={()=>play(1)}>Nghe mẫu</button>
      <button type="button" disabled={!wordId} onClick={()=>play(0.75)}>Nghe chậm</button>
      <button type="button" ref={stopButton} disabled={!playing} onClick={stop}>Dừng nghe</button>
    </div>
    <p role="status" aria-atomic="true" tabIndex={-1} ref={playbackStatus}>{message}</p>
  </section>;
}
