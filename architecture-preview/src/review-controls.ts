/** UI guard only: an active round must be explicitly stopped before restart. */
export function reviewStartBlocked(view:{done:boolean}|null,stopped:boolean,busy:boolean):boolean {
  return busy||!!(view&&!view.done&&!stopped);
}

/** Never rebase an unfinished round after another study action changes RAM. */
export function reviewRoundStale(view:{done:boolean}|null,stopped:boolean,busy:boolean,roundRevision:number|null,currentRevision:number):boolean {
  return !!(view&&!view.done&&!stopped&&!busy&&roundRevision!==currentRevision);
}

export type ReviewPrediction={rating:1|2|3|4;due:number};
type PredictionView={mode:'due'|'free';done:boolean;revealed:boolean;conflict:boolean};
/** Predictions are presentation-only; do not offer ratings for incomplete data. */
export function reviewPredictionAllowed(view:PredictionView|null,stopped:boolean,busy:boolean,stale:boolean):boolean {
  return !!(view&&view.mode==='due'&&view.revealed&&!view.done&&!view.conflict&&!stopped&&!busy&&!stale);
}
export function readReviewPredictions(input:unknown):ReviewPrediction[] {
  if(!Array.isArray(input)||input.length!==4)throw Error('Incomplete review predictions');
  const seen=new Set<number>();
  return Array.from(input,item=>{
    const rating=item?.rating,due=item?.due;
    if((rating!==1&&rating!==2&&rating!==3&&rating!==4)||seen.has(rating)||
      !Number.isSafeInteger(due)||due<0||due>8640000000000000)throw Error('Invalid review prediction');
    seen.add(rating);
    return {rating,due};
  });
}
