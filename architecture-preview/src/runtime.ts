/** Structural boundary for the already-tested browser runtime. No second scheduler. */
import './generated/review-runtime.js';
import type {Catalog} from '../../src/core/learning';
import type {Snapshot} from '../../src/review/storage';
import type {Rating,StateV3} from '../../src/review/state';
export type ReviewView = {
  mode:'due'|'free';index:number;total:number;done:boolean;revealed:boolean;busy:boolean;conflict:boolean;
  word:{id:string;hanzi:string;pinyin?:string;meaning?:string;note?:string}|null;
  results:{wordId:string;rating:Rating;nextDue:number}[];
};
type ReviewSession = {
  view():ReviewView;
  snapshot():Snapshot;
  reveal():ReviewView;
  preview():{rating:Rating;due:number}[];
  nextFree():ReviewView;
  rate(rating:Rating):Promise<ReviewView>;
};
type Runtime = {
  version:string;
  createReviewSession(catalog:Catalog,base:Snapshot,writer:{update(base:Snapshot,transform:(state:StateV3)=>StateV3):Promise<Snapshot>},mode:'due'|'free'):ReviewSession;
};
const runtime=(globalThis as typeof globalThis & {PVTReviewRuntime?:Runtime}).PVTReviewRuntime;
if(runtime?.version!=='5.4.2'||typeof runtime.createReviewSession!=='function')throw Error('Verified FSRS runtime unavailable');
export const createSession=runtime.createReviewSession;
