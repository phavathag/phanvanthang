import {afterEach,describe,it,expect,vi} from 'vitest';
import raw from '../../content/foundation.json';
import {emptyState,readCatalog} from '../../src/core/learning.ts';
import {enrollWord,readV3Backup,type Rating,type StateV3} from '../../src/review/state.ts';
import {createReviewSession} from '../../src/review/session';
import {RevisionConflict,type Snapshot} from '../../src/review/storage.ts';
import {createStudyStore} from '../src/study-store';

const catalog=readCatalog(raw);
const first=catalog.lessons[0].words[0].id;
const second=catalog.lessons[0].words[1].id;
const now=Date.parse('2026-01-01T00:00:00Z');
const blank=()=>readV3Backup({app:'phanvanthang',state:emptyState()},catalog);
const one=()=>enrollWord(catalog,blank(),first,now);
const clock=()=>now;
const setup=()=>createStudyStore(catalog,one());
afterEach(()=>vi.useRealTimers());

describe('real FSRS session orchestration',()=>{
  it('empty sessions are done, invalid modes, revisions and clocks rejected',()=>{
    const store=createStudyStore(catalog);
    const base=store.getSnapshot();
    const session=createReviewSession(catalog,base,store,'due',clock);
    expect(session.view()).toMatchObject({done:true,total:0,word:null});
    expect(()=>session.reveal()).toThrow('Review unavailable');
    expect(()=>createReviewSession(catalog,base,store,'bad' as 'due',clock)).toThrow('Invalid review mode');
    expect(()=>createReviewSession(catalog,{...base,revision:-1},store,'due',clock)).toThrow('Invalid revision');
    expect(()=>createReviewSession(catalog,base,store,'due',()=>NaN)).toThrow('Invalid clock');
    store.close();
  });
  it('orders due cards deterministically, excludes future due cards, uses default clock',()=>{
    vi.useFakeTimers();vi.setSystemTime(now);
    const third=catalog.lessons[0].words[2].id;
    let state=enrollWord(catalog,one(),second,now-1000);
    state=enrollWord(catalog,state,third,now+1000);
    const store=createStudyStore(catalog,state);
    const session=createReviewSession(catalog,store.getSnapshot(),store,'due');
    expect(session.view()).toMatchObject({total:2,index:0,word:{id:second},revealed:false});
    expect(session.view().word).not.toHaveProperty('meaning');
    expect(session.reveal().word).toHaveProperty('meaning');
    store.close();
  });
  it('uses stable word ID order for cards with the same due timestamp',async()=>{
    const state=enrollWord(catalog,one(),second,now);
    expect(state.cards[first].due).toBe(state.cards[second].due);
    const store=createStudyStore(catalog,state);
    const session=createReviewSession(catalog,store.getSnapshot(),store,'due',clock);
    const ids=[first,second].sort((a,b)=>a.localeCompare(b));
    expect(session.view()).toMatchObject({total:2,index:0,word:{id:ids[0]}});
    session.reveal();
    const next=await session.rate(3);
    expect(next).toMatchObject({total:2,index:1,word:{id:ids[1]},revealed:false});
    session.reveal();
    expect((await session.rate(3)).done).toBe(true);
    expect(store.getSnapshot().state.reviewLog.map(row=>row.wordId)).toEqual(ids);
    store.close();
  });
  it.each([1,2,3,4] as const)('rating %i commits exactly the real previewed schedule and one log',async rating=>{
    const store=setup();
    const base=store.getSnapshot();
    const session=createReviewSession(catalog,base,store,'due',clock);
    expect(()=>session.preview()).toThrow('No rated review available');
    await expect(session.rate(rating)).rejects.toThrow('Reveal and select');
    session.reveal();
    const options=session.preview();
    expect(options.map(x=>x.rating)).toEqual([1,2,3,4]);
    expect(store.getSnapshot()).toBe(base);
    await expect(session.rate(0 as Rating)).rejects.toThrow('Reveal and select');
    const expected=options.find(x=>x.rating===rating)!.due;
    const result=await session.rate(rating);
    const saved=store.getSnapshot();
    expect(result).toMatchObject({done:true,index:1,revealed:false,busy:false,results:[{wordId:first,rating,nextDue:expected}]});
    expect(saved.revision).toBe(1);
    expect(saved.state.cards[first]).toMatchObject({engine:'fsrs-6',version:'5.4.2',reps:1,due:expected});
    expect(saved.state.reviewLog).toHaveLength(1);
    expect(saved.state.reviewLog[0]).toMatchObject({wordId:first,rating,nextDue:expected,previousEngine:'legacy-v2'});
    const copy=session.snapshot();copy.state.reviewLog.length=0;
    expect(session.snapshot().state.reviewLog).toHaveLength(1);
    expect(readV3Backup(JSON.parse(JSON.stringify({app:'phanvanthang',state:saved.state})),catalog)).toEqual(saved.state);
    store.close();
  });
  it('blocks duplicate ratings while a real commit is in flight',async()=>{
    const store=setup();
    let release!:()=>void;
    const gate=new Promise<void>(resolve=>{release=resolve});
    const update=vi.fn(async (base:Snapshot,transform:(s:StateV3)=>StateV3)=>{
      await gate;return store.update(base,transform);
    });
    const session=createReviewSession(catalog,store.getSnapshot(),{update},'due',clock);
    session.reveal();
    const pending=session.rate(3);
    try{
      expect(session.view()).toMatchObject({busy:true,index:0,done:false});
      expect(store.getSnapshot().revision).toBe(0);
      await expect(session.rate(4)).rejects.toThrow('Review unavailable');
      expect(()=>session.reveal()).toThrow('Review unavailable');
      expect(update).toHaveBeenCalledTimes(1);
    }finally{release();await pending;}
    expect(store.getSnapshot().state.reviewLog).toHaveLength(1);
    expect(session.view()).toMatchObject({busy:false,done:true});
    store.close();
  });
  it('a failed write retains the revealed card and allows explicit retry',async()=>{
    const store=setup(),base=store.getSnapshot();
    const update=vi.fn(async (b:Snapshot,fn:(s:StateV3)=>StateV3)=>store.update(b,fn));
    update.mockRejectedValueOnce(Error('write failed'));
    const session=createReviewSession(catalog,base,{update},'due',clock);
    session.reveal();
    await expect(session.rate(3)).rejects.toThrow('write failed');
    expect(session.view()).toMatchObject({busy:false,conflict:false,revealed:true,index:0,results:[]});
    expect(store.getSnapshot()).toBe(base);
    await session.rate(3);
    expect(store.getSnapshot().revision).toBe(1);
    expect(store.getSnapshot().state.reviewLog).toHaveLength(1);
    store.close();
  });
  it('stale revision conflict stops session, never silently rebases',async()=>{
    const store=setup(),base=store.getSnapshot();
    const session=createReviewSession(catalog,base,store,'due',clock);
    session.reveal();
    store.commit(base,s=>({...s,minutes:25}));
    await expect(session.rate(3)).rejects.toBeInstanceOf(RevisionConflict);
    expect(session.view()).toMatchObject({conflict:true,busy:false,index:0,results:[]});
    expect(store.getSnapshot().state.reviewLog).toHaveLength(0);
    expect(store.getSnapshot().state.minutes).toBe(25);
    await expect(session.rate(3)).rejects.toThrow('Review unavailable');
    store.close();
  });
  it('free review requires reveal and never invokes the writer',async()=>{
    const store=setup(),base=store.getSnapshot(),update=vi.fn(store.update);
    const session=createReviewSession(catalog,base,{update},'free',clock);
    expect(()=>session.nextFree()).toThrow('Reveal before continuing');
    session.reveal();
    expect(()=>session.preview()).toThrow('No rated review available');
    await expect(session.rate(3)).rejects.toThrow('Reveal and select');
    expect(session.nextFree().done).toBe(true);
    expect(update).not.toHaveBeenCalled();
    expect(store.getSnapshot()).toBe(base);
    store.close();
  });
});
