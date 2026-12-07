/** Read-only estimate from the existing filtered learning projection and planner. */
type PlannedReview={reviewIds:readonly string[];remainingDue:number};
type ProjectedCards=Readonly<Record<string,{due:number}>>;

export function reviewReadiness(plan:PlannedReview,cards:ProjectedCards,now:number){
  const planned=plan.reviewIds.length;
  const remaining=plan.remainingDue;
  let nextDue:number|null=null;
  for(const card of Object.values(cards)){
    if(card.due>now&&(nextDue===null||card.due<nextDue))nextDue=card.due;
  }
  return {due:planned+remaining,planned,remaining,nextDue};
}
