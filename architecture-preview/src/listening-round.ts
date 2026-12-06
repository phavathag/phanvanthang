import {gradePractice,practiceTasks,type Lesson,type PracticeTask} from '../../src/core/learning.ts';
import type {SpeechNotice} from './local-speech-engine.ts';

type ListeningTask=Extract<PracticeTask,{kind:'pinyin'|'listen'}>&{kind:'listen';audioWordId:string};
export type ListeningRound={
  seed:number;task:ListeningTask|null;notice:SpeechNotice|null;
  result:({kind:'graded'}&ReturnType<typeof gradePractice>)|{kind:'skipped';referenceShown?:true}|null;
};
export function startListening(lesson:Lesson,seed:number):ListeningRound {
  const task=practiceTasks(lesson,seed).find((t):t is ListeningTask=>t.kind==='listen'&&typeof t.audioWordId==='string')??null;
  return {seed,task,notice:null,result:null};
}
export function listeningWord(lesson:Lesson,round:ListeningRound){
  const task=round.task;
  return task?lesson.words.find(w=>w.id===task.audioWordId&&w.meaning===task.options[task.answer]):undefined;
}
export function beginListening(round:ListeningRound):ListeningRound {
  if(!round.task||round.result)return round;
  // Clear prior permission before every replay. Keep active until the engine
  // reports cancellation, a new job, or a terminal event.
  return {...round,notice:round.notice?.active?{kind:'stopped',active:true}:null};
}
export function noticeListening(round:ListeningRound,notice:SpeechNotice):ListeningRound {
  if(!round.task||round.result)return round;
  if(notice.kind==='completed'&&(notice.active||round.notice?.kind!=='playing'||!round.notice.active))return round;
  return {...round,notice};
}
export function listeningReady(round:ListeningRound):boolean {
  return !!round.task&&!round.result&&round.notice?.kind==='completed'&&!round.notice.active;
}
export function answerListening(round:ListeningRound,response:number):ListeningRound {
  if(!round.task||!listeningReady(round))return round;
  return {...round,result:{kind:'graded',...gradePractice(round.task,response)}};
}
export function skipListening(round:ListeningRound):ListeningRound {
  if(!round.task||round.result||round.notice?.active)return round;
  return {...round,result:{kind:'skipped'}};
}
/** Show the existing catalog reference only after an explicit, inactive skip. */
export function revealSkippedListening(lesson:Lesson,round:ListeningRound):ListeningRound {
  if(round.result?.kind!=='skipped'||round.result.referenceShown||round.notice?.active||!listeningWord(lesson,round))return round;
  return {...round,result:{kind:'skipped',referenceShown:true}};
}

/** Clear an ungraded choice without replaying or changing the current round. */
export type ListeningDraft={round:ListeningRound|null;choice:number|null};
export function clearListeningChoice(state:ListeningDraft,round:ListeningRound):ListeningDraft|null {
  if(state.round!==round||state.choice===null||!listeningReady(round))return null;
  return {...state,choice:null};
}
