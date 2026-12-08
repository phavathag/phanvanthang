// CT16 compact reference-based draft checker; not linguistic approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const DATA_SHA="3fb4c332eeda9f48a1baa395cb97653319ac10cb8bc7c36c20f4ac4c5c352243";
const need=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function packet(x){return {format:"pvt-hsk1-ct16-neutral-review-v1",activityId:"CT16",status:"draft-not-approved-no-score",scenarioVi:x.scenarioVi,practiceVi:x.practiceVi,audio:null,instructionsVi:x.instructionsVi,options:x.options.map(o=>({id:o.id,fact:o.fact.zh,model:o.model.zh})),cards:x.cards.map(c=>({id:c.id,optionIds:c.optionIds}))}}
function validate(x){
 need(x.format==="pvt-hsk1-task-bridge-14-v1"&&x.activityId==="CT16"&&x.status==="draft-not-imported"&&x.approved===false&&x.scorePolicy==="none"&&x.audio===null,"draft boundary");
 need(x.source.taskGroup===13&&eq(x.source.targets,["T13.3"])&&x.source.pins.length===10,"source boundary");
 const v=new Map(x.vocabulary.map(w=>[w.hanzi,w.pinyin]));need(v.size===21&&x.vocabulary.length===21&&new Set(x.vocabulary.map(w=>w.officialSerial)).size===21&&x.vocabulary.every(w=>Number.isInteger(w.officialSerial)&&w.officialSerial>=1&&w.officialSerial<=300&&w.cedictLine>0&&w.cedictReading&&w.meaningVi.trim()),"lexical roster");
 let lines=0,tokens=0;const used=new Set();
 function check(l,zh){need(l.zh===zh&&l.meaningVi.trim()&&Array.isArray(l.tokens)&&l.tokens.length>0,"line");const end=zh.endsWith("。")?"。":"";const py=l.tokens.map(t=>{if(t==="：")return ":";need(v.has(t),"unknown token");used.add(t);tokens++;return v.get(t)}).join(" ").replace(/ :/g,":");need(zh===l.tokens.join("")+end&&l.pinyin===py[0].toUpperCase()+py.slice(1)+(end?".":""),"line reconstruction");lines++}
 const expected=[["S1","school","学校：很大","我的学校很大。"],["S2","school","学校：很小","我的学校很小。"],["T1","teacher","老师：三十岁","我的老师三十岁。"],["T2","teacher","老师：四十岁","我的老师四十岁。"],["C1","classmates","同学：三个","我有三个同学。"],["C2","classmates","同学：四个","我有四个同学。"],["A1","afterClass","下课后：想和同学看书","我下课后想和同学看书。"],["A2","afterClass","下课后：想和同学看电影","我下课后想和同学看电影。"]];
 need(x.options.length===8,"option roster");x.options.forEach((o,i)=>{const [id,f,fact,model]=expected[i];need(o.id===id&&o.field===f,"option identity");check(o.fact,fact);check(o.model,model)});
 need(lines===16&&used.size===21,"unique lines");const by=new Map(x.options.map(o=>[o.id,o])),seen=new Set();need(x.cards.length===16,"cards");
 for(let i=0;i<16;i++){const c=x.cards[i],s=1+Math.floor(i/8),t=1+Math.floor(i/4)%2,k=1+Math.floor(i/2)%2,a=1+i%2,ids=["S"+s,"T"+t,"C"+k,"A"+a];need(eq(Object.keys(c),["id","optionIds"])&&c.id==="ABCDEFGHIJKLMNOP"[i]&&eq(c.optionIds,ids)&&ids.every(id=>by.has(id)),"card projection");seen.add(c.optionIds.join("/"))}
 need(seen.size===16,"combination uniqueness");const p=packet(x);need(eq(p.options,x.options.map(o=>({id:o.id,fact:o.fact.zh,model:o.model.zh})))&&eq(p.cards,x.cards),"packet projection");
 for(const k of ["pinyin","meaningVi","source","vocabulary","tokens","officialSerial","cedictLine","field"])need(!JSON.stringify(p).includes('"'+k+'":'),"packet metadata leak");
 return {officialEntries:v.size,uniqueFactModelPairs:x.options.length,uniqueReconstructedLines:lines,uniqueLexicalTokenOccurrences:tokens,cards:x.cards.length,projectedFacts:x.cards.length*4,projectedModelOccurrences:x.cards.length*4,binaryDimensions:4,actualAudio:0};
}
function selfTest(x){const cases=[z=>z.approved=true,z=>z.status="published",z=>z.scorePolicy="numeric",z=>z.audio="fake",z=>z.source.taskGroup=12,z=>z.source.targets.pop(),z=>z.vocabulary.pop(),z=>z.vocabulary[0].officialSerial=472,z=>z.options.pop(),z=>z.options[0].id="S2",z=>z.options[0].fact.zh="学校：很小",z=>z.options[2].model.zh="我的老师四十岁。",z=>z.options[4].model.zh="我有四个同学。",z=>z.options[6].model.zh="我下课后和同学看书。",z=>z.options[7].model.pinyin="Wǒ.",z=>z.options[0].model.tokens=["我","学校","大"],z=>z.options[0].model.meaningVi="",z=>z.cards.pop(),z=>z.cards[1]=clone(z.cards[0]),z=>z.cards[0].optionIds[2]="C2",z=>z.cards[0].optionIds.push("A2"),z=>z.cards[0].modelLines=[]];let n=0;for(const m of cases){let z=clone(x);m(z);let rejected=false;try{validate(z)}catch{rejected=true}need(rejected,"invalid mutation accepted");n++}need(eq(packet(x),packet(clone(x))),"packet determinism");return n}
function read(path){return readFileSync(new URL("../"+path,import.meta.url))}
function hash(b){return createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&["--report","--self-test","--packet"].includes(args[0]),"use --report | --self-test | --packet");
 const b=read("docs/HSK1_TASK_BRIDGE_14.json");need(hash(b)===DATA_SHA,"exact draft blob");
 const d=JSON.parse(b.toString("utf8"));for(const p of d.source.pins)need(hash(read(p.path))===p.gitBlob,"source pin "+p.path);
 const r=validate(d);if(args[0]==="--packet")process.stdout.write(JSON.stringify(packet(d),null,2)+"\n");else console.log(JSON.stringify({...r,pins:d.source.pins.length,negativeControls:args[0]==="--self-test"?selfTest(d):null,status:"draft-not-approved-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
