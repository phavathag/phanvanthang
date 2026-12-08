// Operator-only counts from an already validated phase B receipt summary.
const kinds={
 'hsk1-l3':{expected:7,questions:6,keys:['firstPassMissing','secondPassMissing','firstPassNoMatch','secondPassNoMatch','firstPassAmbiguous','secondPassAmbiguous','changedChoiceSets','secondPassRepeatedSingletons']},
 'hsk2-gap':{expected:29,questions:29,keys:['missing','noMatch','single','multiple']}
};
export function reviewChoiceDiagnostics(key,row){
 const kind=Object.hasOwn(kinds,key)?kinds[key]:null;
 const fail=()=>{throw Error('Invalid choice diagnostics')};
 if(!kind||!row||row.phase!=='B'||row.expected!==kind.expected)fail();
 const result={phase:'B',expectedQuestionRecords:kind.questions,counts:null};
 if(row.state==='MISSING'&&row.records===0&&!Object.hasOwn(row,'choiceDiagnostics'))return result;
 if(row.state!=='RECEIPT_INTEGRITY_ONLY'||row.records!==kind.expected)fail();
 const d=row.choiceDiagnostics,n=kind.questions;
 if(!d||typeof d!=='object'||Array.isArray(d)||Object.keys(d).length!==kind.keys.length||kind.keys.some(k=>!Object.hasOwn(d,k)||!Number.isSafeInteger(d[k])||d[k]<0||d[k]>n))fail();
 const counts=Object.fromEntries(kind.keys.map(k=>[k,d[k]]));
 if(key==='hsk2-gap'){
  if(Object.values(counts).reduce((a,b)=>a+b,0)!==n)fail();
 }else{
  for(const pass of ['firstPass','secondPass']){
   const single=n-d[pass+'Missing']-d[pass+'NoMatch']-d[pass+'Ambiguous'];
   if(single<0)fail();
   counts[pass+'Single']=single;
  }
  if(d.firstPassMissing>d.secondPassMissing||d.changedChoiceSets>n-d.secondPassMissing||d.secondPassRepeatedSingletons>Math.max(0,counts.secondPassSingle-1))fail();
 }
 return {...result,counts};
}
