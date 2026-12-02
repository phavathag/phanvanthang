/** Smart Review session controller: real FSRS, explicit reveal, atomic commit before advance. */
import { isUnlocked, type Catalog } from '../core/learning.ts';
import { previewDue, reviewDue } from './fsrs-adapter';
import { applyDueReview, readV3Backup, type Rating, type StateV3 } from './state.ts';
import { validTime } from './model.ts';
import type { Snapshot } from './storage.ts';
type Mode = 'due' | 'free';
type Writer = { update(base: Snapshot, transform: (state: StateV3)=>StateV3): Promise<Snapshot> };
const checkedTime = (now:number) => {if(!validTime(now))throw Error('Invalid clock');return now;};
export function createReviewSession(catalog: Catalog, base: Snapshot, writer: Writer, mode: Mode, now: ()=>number = Date.now) {
  if(mode!=='due'&&mode!=='free')throw Error('Invalid review mode');
  if(!Number.isSafeInteger(base.revision)||base.revision<0)throw Error('Invalid revision');
  let snapshot:Snapshot={revision:base.revision,state:readV3Backup({app:'phanvanthang',state:base.state},catalog)};
  const started=checkedTime(now());
  const words=catalog.lessons.filter(l=>isUnlocked(catalog,{...snapshot.state,schema:2,cards:{}},l.id)).flatMap(l=>l.words);
  const seen=new Set(snapshot.state.seen);
  const available=words.filter(w=>seen.has(w.id));
  const ids=(mode==='free'?available:available.filter(w=>Object.hasOwn(snapshot.state.cards,w.id)&&snapshot.state.cards[w.id].due<=started).sort((a,b)=>snapshot.state.cards[a.id].due-snapshot.state.cards[b.id].due||a.id.localeCompare(b.id)).slice(0,snapshot.state.minutes*2)).map(w=>w.id);
  let index=0,revealed=false,busy=false,conflict=false;
  const results:{wordId:string;rating:Rating;nextDue:number}[]=[];
  function view(){
    const id=ids[index];const word=words.find(w=>w.id===id);
    return {mode,index,total:ids.length,done:index===ids.length,revealed,busy,conflict,word:word?{id:word.id,hanzi:word.hanzi,...(revealed?{pinyin:word.pinyin,meaning:word.meaning,note:word.note}:{})}:null,results:structuredClone(results)};
  }
  function ready(){if(busy||conflict||index>=ids.length)throw Error('Review unavailable');}
  function advance(){index++;revealed=false;}
  return {
    view,
    snapshot:()=>structuredClone(snapshot),
    reveal(){ready();revealed=true;return view();},
    preview(){ready();if(!revealed||mode!=='due')throw Error('No rated review available');return previewDue(snapshot.state.cards[ids[index]],checkedTime(now()));},
    nextFree(){ready();if(mode!=='free'||!revealed)throw Error('Reveal before continuing free review');advance();return view();},
    async rate(rating:Rating){
      ready();if(mode!=='due'||!revealed||![1,2,3,4].includes(rating))throw Error('Reveal and select a valid rating');
      const id=ids[index],at=checkedTime(now());busy=true;
      try{
        const saved=await writer.update(snapshot,current=>applyDueReview(catalog,current,id,rating,at,reviewDue));
        snapshot=saved;results.push({wordId:id,rating,nextDue:saved.state.cards[id].due});advance();
      }catch(error){if(error instanceof Error&&error.name==='RevisionConflict')conflict=true;throw error;}
      finally{busy=false;}
      return view();
    }
  };
}
