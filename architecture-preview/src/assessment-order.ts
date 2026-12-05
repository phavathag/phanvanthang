/** Memory-only formative assessment order; canonical answers never change. */
export function optionOrder(lessonId:string,questionId:string,count:number,seed:number):number[]{
 const validId=(x:unknown)=>typeof x==="string"&&/^[a-z][a-z0-9-]*$/.test(x);
 if(!validId(lessonId)||!validId(questionId)||!Number.isSafeInteger(count)||count<2||count>64||!Number.isInteger(seed)||seed<0||seed>0xffffffff)throw Error("invalid order input");
 let state=(2166136261^seed)>>>0;
 for(const c of `${lessonId}/${questionId}`)state=Math.imul(state^c.charCodeAt(0),16777619)>>>0;
 const next=()=>{state=(state+0x6D2B79F5)>>>0;let t=state;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
 const order=Array.from({length:count},(_,i)=>i);
 for(let i=count-1;i>0;i--){let j=Math.floor(next()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 return order;
}
export function canonicalIndex(order:readonly number[],displayIndex:number):number{
 if(!Array.isArray(order)||order.length<2||order.length>64||new Set(order).size!==order.length||!Array.from(order).every(n=>Number.isInteger(n)&&n>=0&&n<order.length)||!Number.isInteger(displayIndex)||displayIndex<0||displayIndex>=order.length)throw Error("invalid display mapping");
 return order[displayIndex];
}
export function newAssessmentSeed(previous?:number,random:()=>number=Math.random):number{
 if(previous!==undefined&&(!Number.isInteger(previous)||previous<0||previous>0xffffffff))throw Error("invalid previous seed");
 const value=random();
 if(!Number.isFinite(value)||value<0||value>=1)throw Error("invalid seed source");
 const seed=Math.floor(value*4294967296);
 return seed===previous?(seed+1)>>>0:seed;
}
