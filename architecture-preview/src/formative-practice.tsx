import * as React from 'react';
import type {Lesson} from '../../src/core/learning';
import {newAssessmentSeed} from './assessment-order';
import {answerFormative,appendOrder,chooseMatch,matchReady,nextFormative,orderReady,startFormative,skipFormative,revealSkippedFormative,formativeSummary,type FormativeRound} from './formative-round';

import {emptyFormativeDraft,resumeFormativeDraft,parkFormativeDraft,clearFormativePinyinChoice,clearFormativeMatching,clearFormativeTyped,type FormativeDraft,type FormativeUIState} from './formative-draft';

type UIState=FormativeUIState<FormativeRound>;
type Props={lesson:Lesson;headingId?:string;draft:{current:FormativeDraft<FormativeRound>}};
const empty=():UIState=>resumeFormativeDraft(emptyFormativeDraft<FormativeRound>());

/** The draft ref belongs to this keyed StudyLesson; no StudyStore or writer. */
export class FormativePractice extends React.Component<Props,UIState>{
  state: UIState=resumeFormativeDraft(this.props.draft.current);
  componentWillUnmount(){this.props.draft.current=parkFormativeDraft(this.state);}
  private focusNode:HTMLElement|null=null;
  private captureFocus=(node:HTMLElement|null)=>{this.focusNode=node;};
  componentDidUpdate(_previousProps:Props,previous:UIState){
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
      if(!task||(task.kind==='type'&&old.compositionBase!==null))return null;
      if(task.kind==='match'&&!matchReady(task,old.matching))return null;
      if(task.kind==='order'&&!orderReady(task,old.ordering))return null;
      const response=task.kind==='match'?old.matching:task.kind==='order'?old.ordering:task.kind==='pinyin'?old.choice:old.typed;
      if(response===null)return null;
      try{return {...old,round:answerFormative(round,response),error:''};}
      catch{return {...old,error:'Hãy nhập hoặc chọn một đáp án hợp lệ.'};}
    });
  }
  private clearTyped(round:FormativeRound,button:HTMLButtonElement){
    if(!clearFormativeTyped(this.state,round))return;
    button.closest('form')?.querySelector<HTMLInputElement>('input.formative-input:not(:disabled)')?.focus();
    this.setState(old=>clearFormativeTyped(old,round));
  }
  private clearMatching(round:FormativeRound,button:HTMLButtonElement){
    if(!clearFormativeMatching(this.state,round))return;
    button.closest('fieldset')?.querySelector<HTMLSelectElement>('select:not(:disabled)')?.focus();
    this.setState(old=>clearFormativeMatching(old,round));
  }
  private clearPinyin(round:FormativeRound,button:HTMLButtonElement){
    if(!clearFormativePinyinChoice(this.state,round))return;
    // Return keyboard focus before clearing disables the button.
    button.closest('fieldset')?.querySelector<HTMLInputElement>('input[type="radio"]:not(:disabled)')?.focus();
    this.setState(old=>clearFormativePinyinChoice(old,round));
  }
  private skip(round:FormativeRound){
    this.setState(old=>{
      if(old.round!==round||old.compositionBase!==null)return null;
      const skipped=skipFormative(round);
      return skipped===round?null:{...empty(),round:skipped};
    });
  }
  private revealSkipped(round:FormativeRound){
    this.setState(old=>{
      if(old.round!==round)return null;
      const revealed=revealSkippedFormative(round);
      return revealed===round?null:{...old,round:revealed};
    });
  }
  private advance(round:FormativeRound){
    this.setState(old=>old.round===round&&round.feedback?{...empty(),round:nextFormative(round)}:null);
  }
  render(){
    const {round,choice,matching,ordering,typed,compositionBase,error}=this.state;
    const composing=compositionBase!==null;
    const task=round?.tasks[round.index];
    return <section className="panel formative-practice" aria-label="Luyện tập không ghi điểm">
      <h3 id={this.props.headingId} tabIndex={-1} data-lesson-heading="">Luyện tập không ghi điểm</h3>
      <p>Luyện ghép chữ Hán với nghĩa, Pinyin, gõ chữ Hán và sắp xếp câu theo mẫu khi có dữ liệu. Kết quả chỉ dùng tự luyện, không ghi vào tiến độ, điểm kiểm tra hay lịch FSRS. Luyện nghe nằm ở khu vực riêng. Nếu chưa biết đáp án, bạn có thể bỏ qua câu; câu bỏ qua được thống kê riêng, không tính sai. Bạn có thể xem đáp án mẫu sau khi bỏ qua hoặc chuyển ngay sang câu tiếp theo.</p>
      <p>Bản nháp luyện tập giữ trong RAM khi chuyển chức năng cùng bài; phần đang ghép chữ bằng bộ gõ chưa xác nhận sẽ không được giữ. Đổi bài, luyện lại từ sổ tay lỗi sai, rời màn hình hoặc tải lại sẽ bỏ bản nháp.</p>
      {!this.props.lesson.practiceSentences?.length&&<p>Bài này chưa có câu mẫu sắp xếp.</p>}
      {!round?<button type="button" ref={this.captureFocus} onClick={this.start}>Bắt đầu luyện tập</button>:!task?<>
        <h4 tabIndex={-1} ref={this.captureFocus} data-testid="formative-summary">{formativeSummary(round)}</h4>
        <button type="button" onClick={this.start}>Luyện lại</button>
      </>:<>
        <p>Câu {round.index+1}/{round.tasks.length}</p>
        <h4 tabIndex={-1} ref={round.feedback?undefined:this.captureFocus}>{task.kind==='match'?'Ghép chữ Hán với nghĩa':<>{task.kind==='order'?'Sắp xếp câu theo mẫu':task.kind==='pinyin'?'Chọn Pinyin phù hợp':'Gõ chữ Hán phù hợp'}: <span data-testid="formative-prompt" lang={task.kind==='pinyin'?'zh-Hans':'vi'}>{task.prompt}</span></>}</h4>
        <form onSubmit={e=>{e.preventDefault();if(task.kind!=='type')this.submit(round)}}>
          {task.kind==='match'?<fieldset disabled={!!round.feedback}>
            <legend>Chọn một nghĩa cho mỗi chữ Hán. Mỗi nghĩa chỉ dùng một lần.</legend>
            {task.pairs.map((pair,row)=><label className="formative-match-row" key={row}><span lang="zh-Hans">{pair.hanzi}</span><select lang="vi" value={matching[row]??-1} onChange={e=>{const value=Number(e.currentTarget.value);this.setState(old=>old.round===round&&!round.feedback?{...old,matching:chooseMatch(task,old.matching,row,value),error:''}:null)}}>
              <option value={-1}>Chọn nghĩa</option>
              {task.options.map((option,i)=><option key={i} value={i} disabled={matching.some((x,j)=>j!==row&&x===i)}>{option}</option>)}
            </select></label>)}
            {!round.feedback&&<button type="button" disabled={composing||!matching.some(value=>value>=0)} onClick={e=>this.clearMatching(round,e.currentTarget)}>Xóa lựa chọn ghép nghĩa</button>}
          </fieldset>:task.kind==='order'?<fieldset disabled={!!round.feedback}>
            <legend>Chọn các từ theo thứ tự. Mỗi từ chỉ dùng một lần.</legend>
            <p>Đây là bài luyện theo câu mẫu trong bài học, không đánh giá mọi cách diễn đạt có thể đúng.</p>
            <p aria-live="polite" data-testid="formative-order-draft">Đã chọn {ordering.length}/{task.tokens.length}: <span lang="zh-Hans">{ordering.map(i=>task.tokens[i]).join(' ')}</span></p>
            <div className="formative-order-tokens">
              {task.tokens.map((token,i)=><button type="button" key={i} lang="zh-Hans" aria-disabled={ordering.includes(i)} onClick={()=>this.setState(old=>old.round===round&&!round.feedback?{...old,ordering:appendOrder(task,old.ordering,i),error:''}:null)}>{token}</button>)}
            </div>
            <div className="study-actions">
              <button type="button" aria-disabled={!ordering.length} onClick={()=>this.setState(old=>old.round===round&&!round.feedback&&old.ordering.length?{...old,ordering:old.ordering.slice(0,-1),error:''}:null)}>Bỏ từ cuối</button>
              <button type="button" aria-disabled={!ordering.length} onClick={()=>this.setState(old=>old.round===round&&!round.feedback&&old.ordering.length?{...old,ordering:[],error:''}:null)}>Xóa thứ tự</button>
            </div>
          </fieldset>:task.kind==='pinyin'?<fieldset disabled={!!round.feedback}>
            <legend>Chọn một đáp án</legend>
            {task.options.map((option,i)=><label className="option" key={i}><input type="radio" name="formative-pinyin" value={i} checked={choice===i} onChange={()=>this.setState(old=>old.round===round&&!round.feedback?{...old,choice:i,error:''}:null)}/><span lang="zh-Latn-pinyin">{option}</span></label>)}
            {!round.feedback&&<button type="button" disabled={choice===null} onClick={e=>this.clearPinyin(round,e.currentTarget)}>Bỏ chọn Pinyin</button>}
          </fieldset>:<><p>Chọn chữ bằng bộ gõ, sau đó dùng nút Kiểm tra đáp án.</p><label>Chữ Hán của bạn <input className="formative-input" type="text" lang="zh-Hans" value={typed} maxLength={200} disabled={!!round.feedback} autoComplete="off" spellCheck={false} onCompositionStart={()=>this.setState(old=>old.round===round&&!round.feedback?{...old,compositionBase:old.compositionBase??old.typed,error:''}:null)} onCompositionEnd={e=>{const value=e.currentTarget.value;this.setState(old=>old.round===round&&!round.feedback?{...old,compositionBase:null,typed:value,error:''}:null)}} onChange={e=>{const value=e.target.value;this.setState(old=>old.round===round&&!round.feedback?{...old,typed:value,error:''}:null)}}/></label>{!round.feedback&&<button type="button" disabled={composing||typed.length===0} onClick={e=>this.clearTyped(round,e.currentTarget)}>Xóa chữ đã nhập</button>}</>}
          <button type={task.kind==='type'?'button':'submit'} onClick={task.kind==='type'?()=>this.submit(round):undefined} disabled={!!round.feedback||(task.kind==='match'?!matchReady(task,matching):task.kind==='order'?!orderReady(task,ordering):task.kind==='pinyin'?choice===null:composing||!typed.trim())}>Kiểm tra đáp án</button>
        </form>
        {!round.feedback&&<button type="button" disabled={composing} onClick={()=>this.skip(round)}>Bỏ qua câu luyện tập</button>}
        {error&&<p role="alert">{error}</p>}
        {round.feedback&&<>{'skipped' in round.feedback?<div role="status" tabIndex={-1} ref={this.captureFocus}>
          <p>Đã bỏ qua. Không tính là câu sai.</p>
          {round.feedback.reference!==undefined&&<div data-testid="formative-skip-reference">
            {task.kind==='match'?<><p>Đáp án mẫu:</p><ul>{task.pairs.map((pair,i)=><li key={i}><span lang="zh-Hans">{pair.hanzi}</span> = <span lang="vi">{pair.meaning}</span></li>)}</ul></>:task.kind==='order'?<><p>Câu mẫu: <span lang="zh-Hans">{round.feedback.reference}</span></p><p>{this.props.lesson.practiceSentences?.find(s=>`${this.props.lesson.id}-${s.id}`===task.id)?.explanation}</p></>:<p>Đáp án mẫu: <span lang={task.kind==='pinyin'?'zh-Latn-pinyin':'zh-Hans'}>{round.feedback.reference}</span></p>}
          </div>}
        </div>:task.kind==='match'?<div role="status" tabIndex={-1} ref={this.captureFocus}><p>{round.feedback.correct?'Đúng.':'Chưa đúng.'} Đáp án:</p><ul>{task.pairs.map((pair,i)=><li key={i}><span lang="zh-Hans">{pair.hanzi}</span> = <span lang="vi">{pair.meaning}</span> ({task.options[matching[i]]===pair.meaning?'Đúng':'Chưa đúng'})</li>)}</ul></div>:task.kind==='order'?<div role="status" tabIndex={-1} ref={this.captureFocus}><p>{round.feedback.correct?'Khớp mẫu.':'Chưa khớp mẫu.'} Câu mẫu: <span lang="zh-Hans">{round.feedback.expected}</span></p><p>{this.props.lesson.practiceSentences?.find(s=>`${this.props.lesson.id}-${s.id}`===task.id)?.explanation}</p></div>:<p role="status" tabIndex={-1} ref={this.captureFocus}>{round.feedback.correct?'Đúng.':'Chưa đúng.'} Đáp án: <span lang={task.kind==='pinyin'?'zh-Latn-pinyin':'zh-Hans'}>{round.feedback.expected}</span></p>}{'skipped' in round.feedback&&round.feedback.reference===undefined&&<button type="button" onClick={()=>this.revealSkipped(round)}>Xem đáp án mẫu</button>}<button type="button" onClick={()=>this.advance(round)}>Câu tiếp theo</button></>}
      </>}
      {round&&<div className="study-actions"><button type="button" onClick={()=>this.setState(empty())}>Kết thúc luyện tập</button></div>}
    </section>;
  }
}
