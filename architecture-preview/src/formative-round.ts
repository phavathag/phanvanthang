import {gradePractice,practiceTasks,type Lesson,type PracticeTask} from '../../src/core/learning.ts';
import type {FormativeUIState} from './formative-draft.ts';

// React formative practice exposes matching, Pinyin, typing and sentence ordering.
// Listening needs its own gated audio lifecycle; no result is persisted here.
export type FormativeTask = (Extract<PracticeTask,{kind:'pinyin'|'listen'}>&{kind:'pinyin'}) | Extract<PracticeTask,{kind:'type'|'match'|'order'}>;
export type FormativeRound = {
  seed:number;tasks:readonly FormativeTask[];index:number;correct:number;skipped:number;
  feedback:ReturnType<typeof gradePractice>|{skipped:true;reference?:string}|null;
};
export function startFormative(lesson:Lesson,seed:number):FormativeRound {
  const tasks=practiceTasks(lesson,seed).filter((task):task is FormativeTask=>task.kind==='match'||task.kind==='pinyin'||task.kind==='type'||task.kind==='order');
  return {seed,tasks,index:0,correct:0,skipped:0,feedback:null};
}
export function answerFormative(round:FormativeRound,response:number|string|number[]):FormativeRound {
  const task=round.tasks[round.index];
  if(!task||round.feedback)return round;
  const feedback=gradePractice(task,response);
  return {...round,feedback,correct:round.correct+Number(feedback.correct)};
}
export function skipFormative(round:FormativeRound):FormativeRound {
  if(!round.tasks[round.index]||round.feedback)return round;
  return {...round,feedback:{skipped:true},skipped:round.skipped+1};
}
/** A skipped question may reveal its canonical reference without grading. */
export function revealSkippedFormative(round:FormativeRound):FormativeRound {
  const task=round.tasks[round.index],feedback=round.feedback;
  if(!task||!feedback||!('skipped' in feedback)||feedback.reference!==undefined)return round;
  const reference=task.kind==='match'?task.pairs.map(p=>p.hanzi+' = '+p.meaning).join('; '):
    task.kind==='order'?task.expected.join(''):task.kind==='type'?task.expected:task.options[task.answer];
  return {...round,feedback:{skipped:true,reference}};
}
export function nextFormative(round:FormativeRound):FormativeRound {
  if(!round.feedback||round.index>=round.tasks.length)return round;
  return {...round,index:round.index+1,feedback:null};
}

export function formativeSummary(round:FormativeRound):string {
  const total=round.tasks.length;
  if(!total)return 'Không có câu luyện phù hợp trong bài này.';
  if(!round.skipped)return `Hoàn thành lượt luyện: ${round.correct}/${total}`;
  const answered=total-round.skipped;
  const score=answered?`${round.correct}/${answered} câu đã trả lời đúng`:'Không trả lời câu nào';
  return `Hoàn thành lượt luyện: ${score} · Bỏ qua ${round.skipped}/${total} câu`;
}

// Sparse draft choices belong only to the current question. A meaning may be
// used once; clearing a row makes that choice available again.
export function chooseMatch(task:Extract<FormativeTask,{kind:'match'}>,draft:readonly number[],row:number,value:number):number[] {
  if(!Number.isInteger(row)||row<0||row>=task.pairs.length||!Number.isInteger(value)||value< -1||value>=task.options.length)return [...draft];
  if(value!==-1&&draft.some((x,i)=>i!==row&&x===value))return [...draft];
  return Array.from({length:task.pairs.length},(_,i)=>i===row?value:draft[i]??-1);
}
export function matchReady(task:Extract<FormativeTask,{kind:'match'}>,draft:readonly number[]):boolean {
  return draft.length===task.pairs.length&&new Set(draft).size===draft.length&&Array.from(draft).every(x=>Number.isInteger(x)&&x>=0&&x<task.options.length);
}

// A draft is an ordered list of distinct token indices, never token text.
export function orderDraftValid(task:Extract<FormativeTask,{kind:'order'}>,draft:readonly number[]):boolean {
  return draft.length<=task.tokens.length&&new Set(draft).size===draft.length&&Array.from(draft).every(i=>Number.isInteger(i)&&i>=0&&i<task.tokens.length);
}
export function appendOrder(task:Extract<FormativeTask,{kind:'order'}>,draft:readonly number[],index:number):number[] {
  const next=[...draft,index];
  return orderDraftValid(task,next)?next:[...draft];
}
export function orderReady(task:Extract<FormativeTask,{kind:'order'}>,draft:readonly number[]):boolean {
  return draft.length===task.tokens.length&&orderDraftValid(task,draft);
}

export type FormativeOrderAction={kind:'append';index:number}|{kind:'undo'}|{kind:'clear'};
/** Edit only the unresolved sentence draft. Unavailable controls are true no-ops. */
export function editFormativeOrdering(state:FormativeUIState<FormativeRound>,round:FormativeRound,action:FormativeOrderAction):FormativeUIState<FormativeRound>|null {
  const task=round.tasks[round.index];
  if(state.round!==round||round.feedback!==null||state.compositionBase!==null||task?.kind!=='order'||!orderDraftValid(task,state.ordering))return null;
  let ordering:number[];
  if(action.kind==='append'){
    ordering=appendOrder(task,state.ordering,action.index);
    if(ordering.length!==state.ordering.length+1)return null;
  }else if(action.kind==='undo'||action.kind==='clear'){
    if(!state.ordering.length)return null;
    ordering=action.kind==='undo'?state.ordering.slice(0,-1):[];
  }else return null;
  return {...state,ordering,error:''};
}
