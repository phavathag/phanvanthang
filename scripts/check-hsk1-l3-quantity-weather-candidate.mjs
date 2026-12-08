// QA-only comparison. No runtime use, scoring, or gate promotion.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
function graph(part,tokens){
 const ids=part.bank.map(b=>b.id),edgesFor=i=>ids.filter(id=>i.turns.some(t=>t.text.zh.includes(tokens[id])));
 const reserved=edgesFor(part.example);
 if(reserved.length!==1||reserved[0]!==part.example.correctDisplayId)throw Error("demo not unique");
 const edges=part.items.map(i=>edgesFor(i).filter(id=>!reserved.includes(id))),matches=[];
 function visit(i,used){if(i===edges.length){matches.push(used);return}for(const id of edges[i])if(!used.includes(id))visit(i+1,[...used,id]);}
 visit(0,[]);
 if(!matches.some(m=>m.every((id,i)=>id===part.items[i].correctDisplayId)))throw Error("intended assignment missing");
 return {assignments:matches.length,forcedSlots:part.items.filter((i,n)=>matches.every(m=>m[n]===i.correctDisplayId)).map(i=>i.slot),edges:part.items.map((i,n)=>({slot:i.slot,choices:edges[n]}))};
}
function derive(source,prior,asset,pins){
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x)),part=source.parts.find(p=>p.part===3);
 const req=(ok,m)=>{if(!ok)throw Error(m)};
 req(source.approval==="NOT IMPORTED / NOT APPROVED"&&prior.approval===source.approval&&prior.status==="draft-operator-only"&&Object.keys(source.gates).length===10&&Object.values(source.gates).every(v=>v==="pending")&&eq(prior.gates,source.gates)&&prior.audio==="NOT RUN","blocked status");
 req(part.bank.map(b=>b.id).join("")==="ABCDEF"&&part.items.map(i=>i.slot).join(",")==="11,12,13,14,15"&&part.items.map(i=>i.correctDisplayId).join("")==="DABFC"&&[part.example,...part.items].every(i=>i.audio===null&&i.sourceAnswerId===i.correctDisplayId),"source structure");
 req(prior.sourcePins.composed===pins.composed&&prior.overlay.bankC.gitBlob===pins.singleDog&&prior.overlay.bankC.bytes===asset.length&&/^[\x00-\x7f]+$/.test(asset)&&asset.includes('viewBox="0 0 240 200"'),"prior single dog");
 req(prior.overlay.slot15.id===part.items[4].id&&prior.overlay.slot12.id===part.items[1].id,"prior lineage");
 const c=clone(part),d=clone(part),b=prior.overlay;
 c.bank[2]=clone(b.bankC);c.items[1].feedbackVi=b.slot12.feedbackVi;c.items[4].turns=clone(b.slot15.turns);c.items[4].feedbackVi=b.slot15.feedbackVi;
 d.bank[5]={...b.bankC,id:"F",path:"docs/hsk1-listening-l3-quantity-weather-candidate/f.svg"};
 d.items[1].feedbackVi=b.slot12.feedbackVi;d.items[3].turns=clone(b.slot15.turns);d.items[3].feedbackVi=b.slot15.feedbackVi;
 req(eq(d.items[4],part.items[4])&&eq(d.bank[2],part.bank[2])&&eq(d.example,part.example)&&eq(d.items.map(i=>[i.id,i.slot,i.sourceAnswerId,i.correctDisplayId,i.audio]),part.items.map(i=>[i.id,i.slot,i.sourceAnswerId,i.correctDisplayId,i.audio])),"preserve weather and IDs");
 const words={A:"狗",B:"书",C:"下雨",D:"手机",E:"米饭",F:"飞机"},before=graph(part,words),dropWeather=graph(c,{...words,C:"狗"}),keepWeather=graph(d,{...words,F:"狗"});
 req(eq(before.forcedSlots,[12,14,15])&&eq(dropWeather.forcedSlots,[14])&&eq(keepWeather.forcedSlots,[15])&&before.assignments===2&&dropWeather.assignments===4&&keepWeather.assignments===4,"literal model");
 const queue=source.spokenQueue.filter(i=>i.slot!==null);
 req(eq(queue.map(i=>i.slot),Array.from({length:20},(_,n)=>n+1))&&queue.every(i=>i.segments.length>0&&i.segments.every(s=>typeof s.zh==="string")),"20 scored scripts");
 const terms={weather:["天气","下雨","雨","冷","热","雪","晴","阴","风"],vehicle:["车","飞机"],aircraft:["飞机"]};
 const inventory=(replacementSlot,replacementTurns)=>{
  const q=queue.map(i=>({slot:i.slot,zh:i.slot===replacementSlot?replacementTurns.map(t=>t.text.zh):i.segments.map(s=>s.zh)}));
  return Object.fromEntries(Object.entries(terms).map(([k,t])=>[k,q.filter(i=>i.zh.some(z=>t.some(w=>z.includes(w)))).map(i=>i.slot)]));
 };
 const coverage={scope:"20 scored spoken scripts only; literal term groups, not topics or official coverage; exclude demos and written choices",terms,original:inventory(-1,[]),dropWeather:inventory(15,b.slot15.turns),keepWeather:inventory(14,b.slot15.turns)};
 req(eq(coverage.original.weather,[15])&&eq(coverage.dropWeather.weather,[])&&eq(coverage.keepWeather.weather,[15])&&eq(coverage.original.vehicle,[14])&&eq(coverage.dropWeather.vehicle,[14])&&eq(coverage.keepWeather.vehicle,[])&&eq(coverage.original.aircraft,[14])&&eq(coverage.keepWeather.aircraft,[]),"coverage changed");
 const travel=source.parts.find(p=>p.part===2).items.find(i=>i.slot===6),written=travel.choices.find(i=>i.displayId===travel.correctDisplayId)?.option?.text?.zh;
 req(travel.script.zh==="你怎么去医院？"&&written==="我坐车去医院。","travel written response");
 return {format:"pvt-hsk1-l3-quantity-weather-candidate-v1",status:"draft-operator-only",approval:source.approval,gates:clone(source.gates),audio:"NOT RUN",sourcePins:{...pins,originalF:part.bank[5].gitBlob},overlay:{bankF:d.bank[5],slot12:clone(b.slot12),slot14:{id:part.items[3].id,turns:clone(b.slot15.turns),feedbackVi:b.slot15.feedbackVi}},diagnostic:{model:"literal matching only, demo reserved, one-use; no psychometric or recognition claim",original:before,dropWeather,keepWeather,spokenCoverage:coverage,retainedTravelResponse:{slot:6,spoken:travel.script.zh,correctWrittenResponse:written}},decision:"retain original pending independent review; compare only two isolated alternatives; neither approved; preserving weather removes spoken vehicle/aircraft terms, so no claim of overall superiority"};
}
function validate(source,prior,asset,pins,actual){
 const expected=derive(source,prior,asset,pins);
 if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error("candidate differs from exact derivation");
 return expected;
}
const pins={"composed":"66b561c53b0269e61bb0e42d7e07b087601c44d20e1fd62b0aa0bbf28ba5cbf2","priorCandidate":"acb996c65eab38ff87cb346473154eb85161892069b0958a427f40643ecbf4cb","singleDog":"5cec33931e479526f69fc56c1400a4348ac911f31510adadec3b66558b3b2c8f"};
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const hash=b=>createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex');
const inputs=["docs/HSK1_LISTENING_COMPOSED_QA.json","docs/HSK1_L3_QUANTITY_CANDIDATE.json","docs/hsk1-listening-l3-quantity-candidate/c.svg","docs/hsk1-listening-l3-quantity-weather-candidate/f.svg"].map(read);
if(inputs.map(hash).join(',')!==[pins.composed,pins.priorCandidate,pins.singleDog,pins.singleDog].join(',')||!inputs[2].equals(inputs[3]))throw Error('stale or changed input');
const data=validate(JSON.parse(inputs[0]),JSON.parse(inputs[1]),inputs[2].toString('utf8'),pins,JSON.parse(read("docs/HSK1_L3_QUANTITY_WEATHER_CANDIDATE.json")));
console.log('L3 weather-preserving candidate integrity PASS; both alternatives have four literal assignments; all gates pending', JSON.stringify(data.diagnostic.spokenCoverage));
