/** Summarize committed round results only; never infer mastery or reschedule. */
type RatedResult={rating:1|2|3|4;nextDue:number};
type RatedRound={mode:'due'|'free';results:readonly RatedResult[]};

export function reviewRatingSummary(view:RatedRound){
  if(view.mode!=='due'||view.results.length===0)return null;
  const counts={1:0,2:0,3:0,4:0};
  let earliestDue=view.results[0].nextDue;
  for(const result of view.results){
    counts[result.rating]++;
    earliestDue=Math.min(earliestDue,result.nextDue);
  }
  return {counts,earliestDue};
}
