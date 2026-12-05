import * as React from 'react';
import type {Lesson} from '../../src/core/learning';
import {newAssessmentSeed} from './assessment-order';
import {answerFormative,nextFormative,startFormative,type FormativeRound} from './formative-round';

type UIState={round:FormativeRound|null;choice:number|null;typed:string;composing:boolean;error:string};
const empty=():UIState=>({round:null,choice:null,typed:'',composing:false,error:''});

/** Local component state only: deliberately receives no StudyStore or writer. */
export class FormativePractice extends React.Component<{lesson:Lesson},UIState>{
  state=empty();
  private focusNode:HTMLElement|null=null;
  private captureFocus=(node:HTMLElement|null)=>{this.focusNode=node;};
  componentDidUpdate(_previousProps:{lesson:Lesson},previous:UIState){
    if(previous.round!==this.state.round)this.focusNode?.focus();
  }
  private start=()=>{
    const seed=newAssessmentSeed(this.state.round?.seed);
    this.setState({...empty(),round:startFormative(this.props.lesson,seed)});
  };
  private submit(round:FormativeRound){
    this.setState(old=>{
      if(old.round!==round||round.feedback)return null;
      const task=round.tasks[round.index];
      if(!task||(task.kind==='type'&&old.composing))return null;
      const response=task.kind==='pinyin'?old.choice:old.typed;
      if(response===null)return null;
      try{return {...old,round:answerFormative(round,response),error:''};}
      catch{return {...old,error:'Hãy nhập hoặc chọn một đáp án hợp lệ.'};}
    });
  }
  private advance(round:FormativeRound){
    this.setState(old=>old.round===round&&round.feedback?{...empty(),round:nextFormative(round)}:null);
  }
  render(){
    const {round,choice,typed,composing,error}=this.state;
    const task=round?.tasks[round.index];
    return <section className="panel formative-practice" aria-label="Luyện tập không ghi điểm">
      <h3>Luyện tập không ghi điểm</h3>
      <p>Luyện Pinyin và gõ chữ Hán. Kết quả chỉ dùng tự luyện, không ghi vào tiến độ, điểm kiểm tra hay lịch FSRS. Chưa có luyện nghe, ghép nghĩa hoặc sắp xếp câu trong phần React này.</p>
      {!round?<button type="button" ref={this.captureFocus} onClick={this.start}>Bắt đầu luyện tập</button>:!task?<>
        <h4 tabIndex={-1} ref={this.captureFocus} data-testid="formative-summary">{round.tasks.length?`Hoàn thành lượt luyện: ${round.correct}/${round.tasks.length}`:'Không có câu luyện phù hợp trong bài này.'}</h4>
        <button type="button" onClick={this.start}>Luyện lại</button>
      </>:<>
        <p>Câu {round.index+1}/{round.tasks.length}</p>
        <h4 tabIndex={-1} ref={round.feedback?undefined:this.captureFocus}>{task.kind==='pinyin'?'Chọn Pinyin phù hợp':'Gõ chữ Hán phù hợp'}: <span data-testid="formative-prompt" lang={task.kind==='pinyin'?'zh-Hans':'vi'}>{task.prompt}</span></h4>
        <form onSubmit={e=>{e.preventDefault();if(task.kind==='pinyin')this.submit(round)}}>
          {task.kind==='pinyin'?<fieldset disabled={!!round.feedback}>
            <legend>Chọn một đáp án</legend>
            {task.options.map((option,i)=><label className="option" key={i}><input type="radio" name="formative-pinyin" value={i} checked={choice===i} onChange={()=>this.setState(old=>old.round===round&&!round.feedback?{...old,choice:i,error:''}:null)}/><span lang="zh-Latn-pinyin">{option}</span></label>)}
          </fieldset>:<><p>Chọn chữ bằng bộ gõ, sau đó dùng nút Kiểm tra đáp án.</p><label>Chữ Hán của bạn <input className="formative-input" type="text" lang="zh-Hans" value={typed} maxLength={200} disabled={!!round.feedback} autoComplete="off" spellCheck={false} onCompositionStart={()=>this.setState(old=>old.round===round&&!round.feedback?{...old,composing:true,error:''}:null)} onCompositionEnd={e=>{const value=e.currentTarget.value;this.setState(old=>old.round===round&&!round.feedback?{...old,composing:false,typed:value,error:''}:null)}} onChange={e=>{const value=e.target.value;this.setState(old=>old.round===round&&!round.feedback?{...old,typed:value,error:''}:null)}}/></label></>}
          <button type={task.kind==='pinyin'?'submit':'button'} onClick={task.kind==='type'?()=>this.submit(round):undefined} disabled={!!round.feedback||(task.kind==='pinyin'?choice===null:composing||!typed.trim())}>Kiểm tra đáp án</button>
        </form>
        {error&&<p role="alert">{error}</p>}
        {round.feedback&&<><p role="status" tabIndex={-1} ref={this.captureFocus}>{round.feedback.correct?'Đúng.':'Chưa đúng.'} Đáp án: <span lang={task.kind==='pinyin'?'zh-Latn-pinyin':'zh-Hans'}>{round.feedback.expected}</span></p><button type="button" onClick={()=>this.advance(round)}>Câu tiếp theo</button></>}
      </>}
      {round&&<div className="study-actions"><button type="button" onClick={()=>this.setState(empty())}>Kết thúc luyện tập</button></div>}
    </section>;
  }
}
