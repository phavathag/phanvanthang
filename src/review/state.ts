/** Pure V3 backup and review transactions. The actual scheduler is injected. */
import { readBackup, isUnlocked, type Catalog, type State } from '../core/learning.ts';
import { FSRS_PACKAGE_VERSION, migrateLegacyCards, readReviewCard, validTime, type ReviewCard } from './model.ts';
export type Rating = 1 | 2 | 3 | 4;
export type ReviewHistory = {
  wordId: string; engine: 'fsrs-6'; version: '5.4.2'; previousEngine: ReviewCard['engine'];
  previousDue: number; rating: Rating; state: 0 | 1 | 2 | 3; due: number; review: number;
  stability: number; difficulty: number; elapsed_days: number; last_elapsed_days: number;
  scheduled_days: number; learning_steps: number; nextDue: number;
};
export type StateV3 = Omit<State, 'schema' | 'cards'> & {schema:3; cards:Record<string,ReviewCard>; reviewLog:ReviewHistory[]};
export type ScheduleReview = (card:ReviewCard, rating:Rating, now:number)=>{card:unknown;log:unknown};
const record = (x:unknown): x is Record<string,unknown> => !!x && typeof x==='object' && !Array.isArray(x);
const integer = (x:unknown,min=0,max=Number.MAX_SAFE_INTEGER): x is number => typeof x==='number' && Number.isSafeInteger(x) && x>=min && x<=max;
const finite = (x:unknown,min:number,max:number): x is number => typeof x==='number' && Number.isFinite(x) && x>=min && x<=max;
const isRating = (x:unknown): x is Rating => x===1||x===2||x===3||x===4;
function check(ok:unknown,msg:string): asserts ok {if(!ok)throw Error(msg);}
function readHistory(input:unknown, wordIds:Set<string>):ReviewHistory {
  check(record(input)&&typeof input.wordId==='string'&&wordIds.has(input.wordId),'Unknown reviewed word');
  check(input.engine==='fsrs-6'&&input.version===FSRS_PACKAGE_VERSION&&(input.previousEngine==='legacy-v2'||input.previousEngine==='fsrs-6'),'Invalid history version');
  check(validTime(input.previousDue)&&validTime(input.due)&&validTime(input.review)&&validTime(input.nextDue)&&input.previousDue<=input.review&&input.due<=input.review&&input.nextDue>=input.review,'Invalid history time');
  check(isRating(input.rating)&&(input.state===0||input.state===1||input.state===2||input.state===3),'Invalid history rating/state');
  check(finite(input.stability,0,36500)&&finite(input.difficulty,0,10)&&integer(input.elapsed_days)&&integer(input.last_elapsed_days)&&integer(input.scheduled_days)&&integer(input.learning_steps),'Invalid history values');
  return {wordId:input.wordId,engine:'fsrs-6',version:FSRS_PACKAGE_VERSION,previousEngine:input.previousEngine,previousDue:input.previousDue,rating:input.rating,state:input.state,due:input.due,review:input.review,stability:input.stability,difficulty:input.difficulty,elapsed_days:input.elapsed_days,last_elapsed_days:input.last_elapsed_days,scheduled_days:input.scheduled_days,learning_steps:input.learning_steps,nextDue:input.nextDue};
}
const wordIds = (catalog:Catalog) => new Set(catalog.lessons.flatMap(l=>l.words.map(w=>w.id)));
/** Reads old backups without writing; V3 validation preserves the complete review chain. */
export function readV3Backup(input:unknown,catalog:Catalog):StateV3 {
  check(record(input)&&input.app==='phanvanthang'&&record(input.state),'Invalid backup envelope');
  const s=input.state;
  if(s.schema===1||s.schema===2){
    const old=readBackup(input,catalog);
    return {...old,schema:3,cards:migrateLegacyCards(old.cards),reviewLog:[]};
  }
  check(s.schema===3&&record(s.cards)&&Array.isArray(s.reviewLog),'Invalid V3 backup');
  // Delegate unchanged learning fields to the existing V2 validator, never downgrade the cards.
  const progress=readBackup({app:'phanvanthang',state:{...s,schema:2,cards:{}}},catalog);
  const ids=wordIds(catalog),cards:Record<string,ReviewCard>={};
  for(const [id,value] of Object.entries(s.cards)){
    check(ids.has(id),'Unknown review card');cards[id]=readReviewCard(value);
  }
  const reviewLog=s.reviewLog.map(x=>readHistory(x,ids));
  const tail=new Map<string,{entry:ReviewHistory;count:number}>();
  for(const entry of reviewLog){
    const prev=tail.get(entry.wordId);
    check(Object.hasOwn(cards,entry.wordId)&&cards[entry.wordId].engine==='fsrs-6','Orphan review history');
    if(prev)check(entry.previousEngine==='fsrs-6'&&entry.previousDue===prev.entry.nextDue&&entry.due===prev.entry.review&&entry.review>=prev.entry.review&&entry.state!==0,'Broken review chain');
    else check(entry.previousEngine==='legacy-v2'&&entry.state===0&&entry.due===entry.review&&entry.stability===0&&entry.difficulty===0,'Missing first genuine review');
    tail.set(entry.wordId,{entry,count:(prev?.count??0)+1});
  }
  for(const [id,card] of Object.entries(cards)){
    const last=tail.get(id);
    if(card.engine==='fsrs-6')check(last&&last.count===card.reps&&last.entry.nextDue===card.due&&last.entry.review===card.last_review,'Review history/card mismatch');
    else check(!last,'Legacy card cannot have FSRS history');
  }
  return {...progress,schema:3,cards,reviewLog};
}
/** Enroll only a word from an unlocked lesson; existing schedules never change. */
export function enrollWord(catalog:Catalog,state:StateV3,id:string,now:number):StateV3 {
  const lesson=catalog.lessons.find(l=>l.words.some(w=>w.id===id));
  check(lesson&&validTime(now),'Unknown word or invalid time');
  check(isUnlocked(catalog,{...state,schema:2,cards:{}},lesson.id),'Lesson locked');
  const seen=state.seen.includes(id)?state.seen:[...state.seen,id];
  if(Object.hasOwn(state.cards,id))return seen===state.seen?state:{...state,seen};
  return {...state,seen,cards:{...state.cards,[id]:{engine:'legacy-v2',stage:0,due:now}}};
}
/** Atomic in-memory transaction: both card and event are accepted, or neither is returned. */
export function applyDueReview(catalog:Catalog,state:StateV3,id:string,rating:Rating,now:number,schedule:ScheduleReview):StateV3 {
  const lesson=catalog.lessons.find(l=>l.words.some(w=>w.id===id));
  check(lesson&&isUnlocked(catalog,{...state,schema:2,cards:{}},lesson.id)&&state.seen.includes(id)&&Object.hasOwn(state.cards,id),'Unavailable review word');
  const old=readReviewCard(state.cards[id]);
  check(isRating(rating)&&validTime(now)&&now>=old.due,'Review is not due or rating invalid');
  const result=schedule({...old},rating,now);
  const card=readReviewCard(result.card);
  check(card.engine==='fsrs-6'&&card.last_review===now&&card.reps===(old.engine==='fsrs-6'?old.reps+1:1),'Invalid scheduler result');
  check(record(result.log),'Missing scheduler log');
  const event=readHistory({...result.log,wordId:id,nextDue:card.due},new Set([id]));
  check(event.previousEngine===old.engine&&event.previousDue===old.due&&event.rating===rating&&event.review===now,'Scheduler log mismatch');
  if(old.engine==='legacy-v2')check(event.state===0&&event.due===now&&event.stability===0&&event.difficulty===0,'Fabricated legacy history');
  else check(event.state===old.state&&event.due===old.last_review&&event.stability===old.stability&&event.difficulty===old.difficulty,'Previous card mismatch');
  return {...state,cards:{...state.cards,[id]:card},reviewLog:[...state.reviewLog,event]};
}
export function reviewStats(state:StateV3,now:number){
  check(validTime(now),'Invalid time');
  const entries=Object.entries(state.cards);
  const dueIds=entries.filter(([,c])=>c.due<=now).sort((a,b)=>a[1].due-b[1].due||a[0].localeCompare(b[0])).map(([id])=>id);
  const nextDue=entries.reduce<number|null>((next,[,c])=>c.due>now&&(next===null||c.due<next)?c.due:next,null);
  return {total:entries.length,dueIds,nextDue,legacy:entries.filter(([,c])=>c.engine==='legacy-v2').length,fsrs:entries.filter(([,c])=>c.engine==='fsrs-6').length,reviews:state.reviewLog.length};
}
