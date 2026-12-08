import * as React from 'react';
import type {Lesson} from '../../src/core/learning';
import {newAssessmentSeed} from './assessment-order';
import {localSpeech,type SpeechNotice} from './local-speech-engine';
import {focusSpeechTerminal} from './speech-focus';
import {bindSpeechPageLifecycle} from './speech-page-lifecycle';
import {focusClearedListeningChoice} from './listening-choice-focus';
import {answerListening,beginListening,listeningReady,listeningWord,noticeListening,skipListening,revealSkippedListening,startListening,clearListeningChoice,type ListeningRound,type ListeningDraft} from './listening-round';

const messages:Record<SpeechNotice['kind'],string>={
  playing:'Đã yêu cầu phát giọng cục bộ. Chờ kết thúc.',
  completed:'Đã kết thúc yêu cầu phát. Nếu nghe được, hãy chọn nghĩa.',
  stopped:'Đã dừng yêu cầu phát. Hãy nghe lại hoặc bỏ qua.',
  unsupported:'Trình duyệt chưa hỗ trợ giọng đọc cục bộ.',
  unavailable:'Chưa có giọng Quan thoại cục bộ phù hợp. Không dùng giọng từ xa.',
  error:'Không phát được giọng cục bộ. Không chuyển sang giọng từ xa.',
  'stop-error':'Không dừng được giọng đọc. Hãy thử dừng lại.'
};
type UIState=ListeningDraft;

/** Separate, memory-only listening activity; no StudyStore or writer. */
export class ListeningPractice extends React.Component<{lesson:Lesson;headingId?:string},UIState>{
  state:UIState={round:null,choice:null};
  private owner={};
  private stopButton=React.createRef<HTMLButtonElement>();
  private playbackStatus=React.createRef<HTMLParagraphElement>();
  private hiding=false;
  private detachLifecycle:(()=>void)|undefined;
  private focusNode:HTMLElement|null=null;
  private captureFocus=(node:HTMLElement|null)=>{this.focusNode=node;};
  componentDidMount(){this.detachLifecycle=bindSpeechPageLifecycle(window,this.hide)}
  componentWillUnmount(){this.detachLifecycle?.();localSpeech.stop(this.owner,true)}
  componentDidUpdate(_props:{lesson:Lesson},old:UIState){
    if(old.round?.task!==this.state.round?.task||old.round?.result!==this.state.round?.result||!!old.round!==!!this.state.round)this.focusNode?.focus();
  }
  private hide=()=>{
    this.hiding=true;
    try{if(localSpeech.stop(this.owner))this.setState(old=>old.round&&!old.round.result?{round:beginListening(old.round),choice:null}:null);}
    finally{this.hiding=false;}
  };
  private start=()=>{
    if(!localSpeech.stop(this.owner))return;
    this.setState(old=>({round:startListening(this.props.lesson,newAssessmentSeed(old.round?.seed)),choice:null}));
  };
  private play(round:ListeningRound,rate:1|0.75){
    if(document.visibilityState==='hidden'||this.state.round!==round||round.result||!round.task)return;
    const word=listeningWord(this.props.lesson,round);
    if(!word)return;
    this.setState(old=>old.round&&old.round.task===round.task&&!old.round.result?{round:beginListening(old.round),choice:null}:null);
    localSpeech.play(this.owner,word.hanzi,rate,notice=>{
      const current=this.state.round;
      if(!this.hiding&&document.visibilityState!=='hidden'&&current&&current.task===round.task&&!current.result)
        focusSpeechTerminal(this.stopButton.current,this.playbackStatus.current,notice.active);
      this.setState(old=>old.round&&old.round.task===round.task&&!old.round.result?{...old,round:noticeListening(old.round,notice)}:null);
    },window);
  }
  private stop=()=>{localSpeech.stop(this.owner)};
  private skip(round:ListeningRound){
    if(this.state.round!==round||round.result||!localSpeech.stop(this.owner))return;
    this.setState(old=>old.round&&old.round.task===round.task?{round:skipListening(old.round),choice:null}:null);
  }
  private revealSkipped(round:ListeningRound){
    this.setState(old=>{
      if(old.round!==round)return null;
      const revealed=revealSkippedListening(this.props.lesson,round);
      return revealed===round?null:{...old,round:revealed};
    });
  }
  private end=()=>{if(localSpeech.stop(this.owner))this.setState({round:null,choice:null})};
  private clearChoice(round:ListeningRound,button:HTMLButtonElement){
    if(!clearListeningChoice(this.state,round))return;
    // Recover only the focused clear button before disabling it.
    focusClearedListeningChoice(button);
    this.setState(old=>clearListeningChoice(old,round));
  }
  private submit(round:ListeningRound){
    this.setState(old=>old.round===round&&old.choice!==null&&listeningReady(round)?{...old,round:answerListening(round,old.choice)}:null);
  }
  render(){
    const {round,choice}=this.state,task=round?.task,word=round?listeningWord(this.props.lesson,round):undefined;
    return <section className="panel listening-practice" aria-label="Luyện nghe không ghi điểm">
      <h3 id={this.props.headingId} tabIndex={-1} data-lesson-heading="">Luyện nghe không ghi điểm</h3>
      <p>Nghe từ bằng giọng tổng hợp Quan thoại cục bộ, chọn nghĩa tiếng Việt. Không ghi tiến độ hoặc điểm HSK; sự kiện kết thúc phát không bảo đảm bạn đã nghe được. Khi ẩn trang, ứng dụng yêu cầu dừng giọng đọc và khóa lại câu chưa kiểm tra; hãy chủ động nghe lại. Nếu không nghe được, hãy bỏ qua. Sau khi bỏ qua, bạn có thể xem đáp án mẫu mà không phát âm thanh hay chấm điểm.</p>
      {!round?<button type="button" ref={this.captureFocus} onClick={this.start}>Bắt đầu luyện nghe</button>:!task||!word?<>
        <h4 tabIndex={-1} ref={this.captureFocus}>Không có câu nghe phù hợp trong bài này.</h4>
        <button type="button" onClick={this.start}>Luyện nghe lại</button>
      </>:round.result?<>
        <div role="status" tabIndex={-1} ref={this.captureFocus} data-testid="listening-result">{round.result.kind==='skipped'?<>
          <p>Đã bỏ qua. Không tính sai, không chấm điểm.</p>
          {round.result.referenceShown&&<div data-testid="listening-skip-reference"><p>Đáp án mẫu: <span lang="vi">{word.meaning}</span></p><p><span lang="zh-Hans">{word.hanzi}</span> · <span lang="zh-Latn-pinyin">{word.pinyin}</span></p></div>}
        </>:<><p>{round.result.correct?'Đúng.':'Chưa đúng.'} Đáp án: <span lang="vi">{round.result.expected}</span></p><p><span lang="zh-Hans">{word.hanzi}</span> · <span lang="zh-Latn-pinyin">{word.pinyin}</span></p></>}</div>
        {round.result.kind==='skipped'&&!round.result.referenceShown&&<button type="button" onClick={()=>this.revealSkipped(round)}>Xem đáp án câu nghe</button>}
        <button type="button" onClick={this.start}>Luyện nghe lại</button>
      </>:<>
        <h4 tabIndex={-1} ref={this.captureFocus}>Nghe và chọn nghĩa phù hợp</h4>
        <div className="study-actions">
          <button type="button" onClick={()=>this.play(round,1)}>Nghe câu hỏi</button>
          <button type="button" onClick={()=>this.play(round,0.75)}>Nghe câu hỏi chậm</button>
          <button type="button" ref={this.stopButton} disabled={!round.notice?.active} onClick={this.stop}>Dừng câu nghe</button>
        </div>
        <p role="status" aria-atomic="true" tabIndex={-1} ref={this.playbackStatus} data-testid="listening-playback">{round.notice?messages[round.notice.kind]:'Chọn Nghe câu hỏi để bắt đầu.'}</p>
        <form onSubmit={e=>{e.preventDefault();this.submit(round)}}>
          <fieldset disabled={!listeningReady(round)}><legend>Chọn nghĩa tiếng Việt</legend>
            {task.options.map((option,i)=><label className="option" key={i}><input type="radio" name="listening-meaning" value={i} checked={choice===i} onChange={()=>this.setState(old=>old.round===round&&listeningReady(round)?{...old,choice:i}:null)}/><span lang="vi">{option}</span></label>)}
            <button type="button" disabled={choice===null} onClick={e=>this.clearChoice(round,e.currentTarget)}>Bỏ chọn nghĩa</button>
          </fieldset>
          <button type="submit" disabled={!listeningReady(round)||choice===null}>Kiểm tra câu nghe</button>
        </form>
        <button type="button" onClick={()=>this.skip(round)}>Bỏ qua câu nghe</button>
      </>}
      {round&&<div className="study-actions"><button type="button" onClick={this.end}>Kết thúc luyện nghe</button></div>}
    </section>;
  }
}
