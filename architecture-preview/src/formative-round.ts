import {gradePractice,practiceTasks,type Lesson,type PracticeTask} from '../../src/core/learning.ts';

// The first React practice pilot intentionally exposes only Pinyin and typing.
// Listening needs its own gated audio lifecycle; no result is persisted here.
export type FormativeTask = (Extract<PracticeTask,{kind:'pinyin'|'listen'}>&{kind:'pinyin'}) | Extract<PracticeTask,{kind:'type'}>;
export type FormativeRound = {
  seed:number;tasks:readonly FormativeTask[];index:number;correct:number;
  feedback:ReturnType<typeof gradePractice>|null;
};
export function startFormative(lesson:Lesson,seed:number):FormativeRound {
  const tasks=practiceTasks(lesson,seed).filter((task):task is FormativeTask=>task.kind==='pinyin'||task.kind==='type');
  return {seed,tasks,index:0,correct:0,feedback:null};
}
export function answerFormative(round:FormativeRound,response:number|string):FormativeRound {
  const task=round.tasks[round.index];
  if(!task||round.feedback)return round;
  const feedback=gradePractice(task,response);
  return {...round,feedback,correct:round.correct+Number(feedback.correct)};
}
export function nextFormative(round:FormativeRound):FormativeRound {
  if(!round.feedback||round.index>=round.tasks.length)return round;
  return {...round,index:round.index+1,feedback:null};
}
