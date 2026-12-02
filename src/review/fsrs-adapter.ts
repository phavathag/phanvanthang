/** Adapter around official, pinned ts-fsrs 5.4.2 (FSRS-6). */
import { createEmptyCard, fsrs, Rating, type Card, type Grade } from '../../vendor/ts-fsrs/src/index';
import { FSRS_PACKAGE_VERSION, readReviewCard, validTime, type FsrsReviewCard, type ReviewCard } from './model';
export const REVIEW_RATINGS = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as const;
export const FSRS_SETTINGS = Object.freeze({request_retention:0.9, maximum_interval:36500, enable_fuzz:false, enable_short_term:true});
const scheduler = fsrs(FSRS_SETTINGS);
function originalCard(card: ReviewCard, now: number): Card {
  if (card.engine === 'legacy-v2') return createEmptyCard(new Date(now));
  const {due,last_review,stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state}=card;
  return {due:new Date(due),last_review:new Date(last_review),stability,difficulty,elapsed_days,scheduled_days,learning_steps,reps,lapses,state};
}
function eligible(input: unknown, now: number): ReviewCard {
  const card=readReviewCard(input);
  if(!validTime(now)||now<card.due||(card.engine==='fsrs-6'&&now<card.last_review))throw Error('Card is not due or clock is invalid');
  return card;
}
/** Only a real rated due review converts a legacy card. */
export function reviewDue(input: unknown, grade: number, now: number) {
  const old=eligible(input,now);
  if(!REVIEW_RATINGS.includes(grade as Grade))throw Error('Invalid review rating');
  const result=scheduler.next(originalCard(old,now),new Date(now),grade as Grade);
  const c=result.card, l=result.log;
  const card=readReviewCard({engine:'fsrs-6',version:FSRS_PACKAGE_VERSION,due:c.due.getTime(),
    last_review:c.last_review?.getTime(),stability:c.stability,difficulty:c.difficulty,
    elapsed_days:c.elapsed_days,scheduled_days:c.scheduled_days,learning_steps:c.learning_steps,
    reps:c.reps,lapses:c.lapses,state:c.state}) as FsrsReviewCard;
  return {card,log:{engine:'fsrs-6' as const,version:FSRS_PACKAGE_VERSION,
    previousEngine:old.engine,previousDue:old.due,rating:l.rating,state:l.state,
    due:l.due.getTime(),review:l.review.getTime(),stability:l.stability,difficulty:l.difficulty,
    elapsed_days:l.elapsed_days,last_elapsed_days:l.last_elapsed_days,scheduled_days:l.scheduled_days,learning_steps:l.learning_steps}};
}
export function previewDue(input: unknown, now: number) {
  return REVIEW_RATINGS.map(rating=>({rating,due:reviewDue(input,rating,now).card.due}));
}
