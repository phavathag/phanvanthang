import {describe,it,expect,vi} from 'vitest';
import raw from '../../content/foundation.json';
import {emptyState,readCatalog,planSession} from '../../src/core/learning.ts';
import {readV3Backup,enrollWord,applyDueReview,type StateV3} from '../../src/review/state.ts';
import {reviewDue} from '../../src/review/fsrs-adapter';
import {RevisionConflict} from '../../src/review/storage.ts';
import {createStudyStore,learningProjection} from '../src/study-store';

const catalog=readCatalog(raw);
const first=catalog.lessons[0].words[0].id;
const second=catalog.lessons[0].words[1].id;
const locked=catalog.lessons[1].words[0].id;
const now=Date.parse('2026-01-01T00:00:00Z');
const envelope=(state:unknown)=>({app:'phanvanthang',state});
const blank=()=>readV3Backup(envelope(emptyState()),catalog);
const enrolled=()=>enrollWord(catalog,blank(),first,now);

describe('memory-only workspace',()=>{
  it('initializes from validated V2 empty state, keeps stable snapshots, commits and notifies',()=>{
    const store=createStudyStore(catalog);
    const initial=store.getSnapshot();
    expect(initial.revision).toBe(0);
    expect(initial.state).toEqual(blank());
    expect(store.getSnapshot()).toBe(initial);
    const listener=vi.fn();
    const unsubscribe=store.subscribe(listener);
    const saved=store.commit(initial,s=>({...s,minutes:25}));
    expect(saved.revision).toBe(1);
    expect(saved.state.minutes).toBe(25);
    expect(store.getSnapshot()).not.toBe(initial);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(initial.state.minutes).toBe(15);
    saved.state.minutes=10;
    expect(store.getSnapshot().state.minutes).toBe(25);
    unsubscribe();
    store.commit(store.getSnapshot(),s=>({...s,pinyin:false}));
    expect(listener).toHaveBeenCalledTimes(1);
    store.close();
  });
  it('isolates imported state and rejects invalid imported state',()=>{
    const source=enrolled();
    const store=createStudyStore(catalog,source);
    source.seen.push(second);
    expect(store.getSnapshot().state.seen).toEqual([first]);
    expect(()=>createStudyStore(catalog,{...blank(),minutes:999})).toThrow();
    store.close();
  });
  it('rejects stale and closed revisions without invoking transform',async()=>{
    const store=createStudyStore(catalog);
    const initial=store.getSnapshot();
    await store.update(initial,s=>({...s,minutes:20}));
    const transform=vi.fn((s:StateV3)=>s);
    expect(()=>store.commit(initial,transform)).toThrow(RevisionConflict);
    expect(transform).not.toHaveBeenCalled();
    const listener=vi.fn();
    store.subscribe(listener);
    store.close();
    await expect(store.update(store.getSnapshot(),transform)).rejects.toBeInstanceOf(RevisionConflict);
    expect(transform).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
  });
  it('rolls back throwing and invalid transactions without notifying',()=>{
    const store=createStudyStore(catalog,enrolled());
    const base=store.getSnapshot(),original=structuredClone(base);
    const listener=vi.fn();store.subscribe(listener);
    expect(()=>store.commit(base,s=>{s.seen.push(second);throw Error('aborted')})).toThrow('aborted');
    expect(()=>store.commit(base,s=>({...s,minutes:999}))).toThrow();
    expect(()=>store.commit(base,s=>({...s,schema:2} as unknown as StateV3))).toThrow('Expected V3 state');
    expect(store.getSnapshot()).toBe(base);
    expect(store.getSnapshot()).toEqual(original);
    expect(listener).not.toHaveBeenCalled();
    store.close();
  });
  it('projects actual FSRS and legacy due dates only for seen unlocked words',()=>{
    let state=enrollWord(catalog,enrolled(),second,now);
    state=applyDueReview(catalog,state,first,3,now,reviewDue);
    const extra=catalog.lessons[0].words[2].id;
    state={...state,seen:[...state.seen,locked],cards:{...state.cards,
      [locked]:{engine:'legacy-v2',stage:2,due:now},
      [extra]:{engine:'legacy-v2',stage:1,due:now}}};
    const original=structuredClone(state);
    const projected=learningProjection(catalog,state);
    expect(projected.schema).toBe(2);
    expect(projected.cards).toEqual({
      [first]:{stage:0,due:state.cards[first].due},
      [second]:{stage:0,due:now}
    });
    expect(planSession(catalog,projected,now).reviewIds).toEqual([second]);
    expect(state).toEqual(original);
  });
});
