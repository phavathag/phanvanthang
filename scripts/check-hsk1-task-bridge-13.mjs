// CT15 compact reference-based draft checker; not linguistic approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const DATA_SHA="45fef17b30a6402f0f4c596eb024b61a747fe3b6046979f6a34b205ba4f5adee";
const need=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function packet(x){return {format:"pvt-hsk1-ct15-neutral-review-v1",activityId:"CT15",status:"draft-not-approved-no-score",scenarioVi:x.scenarioVi,practiceVi:x.practiceVi,audio:null,instructionsVi:x.instructionsVi,options:x.options.map(o=>({id:o.id,fact:o.fact.zh,model:o.model.zh})),cards:x.cards.map(c=>({id:c.id,optionIds:c.optionIds}))}}
function validate(x){
 need(x.format==="pvt-hsk1-task-bridge-13-v1"&&x.activityId==="CT15"&&x.status==="draft-not-imported"&&x.approved===false&&x.scorePolicy==="none"&&x.audio===null,"draft boundary");
 need(x.source.taskGroup===7&&eq(x.source.targets,["T07.3"])&&x.source.pins.length===9,"source boundary");
 const v=new Map(x.vocabulary.map(w=>[w.hanzi,w.pinyin]));need(v.size===15&&x.vocabulary.length===15&&new Set(x.vocabulary.map(w=>w.officialSerial)).size===15&&x.vocabulary.every(w=>Number.isInteger(w.officialSerial)&&w.officialSerial>=1&&w.officialSerial<=300&&w.cedictLine>0&&w.cedictReading&&w.meaningVi.trim()),"lexical roster");
 let lines=0,tokens=0;const used=new Set();
 function check(l,zh){need(l.zh===zh&&l.meaningVi.trim()&&Array.isArray(l.tokens)&&l.tokens.length>0,"line");const end=zh.endsWith("。")?"。":"";const py=l.tokens.map(t=>{if(t==="：")return ":";need(v.has(t),"unknown token");used.add(t);tokens++;return v.get(t)}).join(" ").replace(/ :/g,":");need(zh===l.tokens.join("")+end&&l.pinyin===py[0].toUpperCase()+py.slice(1)+(end?".":""),"line reconstruction");lines++}
 const rows=[["B1","breakfast","早饭：包子","我早饭吃包子。"],["B2","breakfast","早饭：鸡蛋","我早饭吃鸡蛋。"],["L1","lunch","午饭：米饭","我午饭吃米饭。"],["L2","lunch","午饭：面条儿","我午饭吃面条儿。"],["D1","dinner","晚饭：米饭","我晚饭吃米饭。"],["D2","dinner","晚饭：面条儿","我晚饭吃面条儿。"],["P1","preference","喜欢吃：苹果","我喜欢吃苹果。"],["P2","preference","喜欢吃：饺子","我喜欢吃饺子。"],["C1","cooking","会做饭","我会做饭。"],["C2","cooking","不会做饭","我不会做饭。"]];
 need(x.options.length===10,"option roster");x.options.forEach((o,i)=>{const [id,f,fact,model]=rows[i];need(o.id===id&&o.field===f,"option identity");check(o.fact,fact);check(o.model,model)});
 need(lines===20&&used.size===15,"unique lines");const by=new Map(x.options.map(o=>[o.id,o])),seen=new Set();need(x.cards.length===16,"cards");
 for(let i=0;i<16;i++){const c=x.cards[i],b=1+Math.floor(i/8),l=1+Math.floor(i/4)%2,p=1+Math.floor(i/2)%2,k=1+i%2,ids=["B"+b,"L"+l,"D"+(3-l),"P"+p,"C"+k];need(eq(Object.keys(c),["id","optionIds"])&&c.id==="ABCDEFGHIJKLMNOP"[i]&&eq(c.optionIds,ids)&&ids.every(id=>by.has(id)),"card projection");seen.add(c.optionIds.join("/"))}
 need(seen.size===16,"combination uniqueness");const p=packet(x);need(eq(p.options,x.options.map(o=>({id:o.id,fact:o.fact.zh,model:o.model.zh})))&&eq(p.cards,x.cards),"packet projection");
 for(const k of ["pinyin","meaningVi","source","vocabulary","tokens","officialSerial","cedictLine","field"])need(!JSON.stringify(p).includes('"'+k+'":'),"packet metadata leak");
 return {officialEntries:v.size,uniqueFactModelPairs:x.options.length,uniqueReconstructedLines:lines,uniqueLexicalTokenOccurrences:tokens,cards:x.cards.length,projectedFacts:x.cards.length*5,projectedModelOccurrences:x.cards.length*5,independentBinaryDimensions:4,actualAudio:0};
}
function selfTest(x){const cases=[z=>z.approved=true,z=>z.status="published",z=>z.scorePolicy="numeric",z=>z.audio="fake",z=>z.source.taskGroup=15,z=>z.source.targets.pop(),z=>z.vocabulary.pop(),z=>z.vocabulary[0].officialSerial=472,z=>z.options.pop(),z=>z.options[0].id="B2",z=>z.options[0].fact.zh="早饭：鸡蛋",z=>z.options[2].model.zh="我晚饭吃米饭。",z=>z.options[9].model.zh="我会做饭。",z=>z.options[9].model.pinyin="Wǒ bú huì zuò fàn.",z=>z.options[0].model.tokens=["我","吃","包子"],z=>z.options[0].model.meaningVi="",z=>z.cards.pop(),z=>z.cards[1]=clone(z.cards[0]),z=>z.cards[0].optionIds[2]="D1",z=>z.cards[0].optionIds[4]="C2",z=>z.cards[0].optionIds.push("P2"),z=>z.cards[0].modelLines=[]];let n=0;for(const m of cases){let z=clone(x);m(z);let rejected=false;try{validate(z)}catch{rejected=true}need(rejected,"invalid mutation accepted");n++}need(eq(packet(x),packet(clone(x))),"packet determinism");return n}
function read(path){return readFileSync(new URL("../"+path,import.meta.url))}
function hash(b){return createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&["--report","--self-test","--packet"].includes(args[0]),"use --report | --self-test | --packet");
 const b=read("docs/HSK1_TASK_BRIDGE_13.json");need(hash(b)===DATA_SHA,"exact draft blob");
 const d=JSON.parse(b.toString("utf8"));for(const p of d.source.pins)need(hash(read(p.path))===p.gitBlob,"source pin "+p.path);
 const r=validate(d);if(args[0]==="--packet")process.stdout.write(JSON.stringify(packet(d),null,2)+"\n");else console.log(JSON.stringify({...r,pins:d.source.pins.length,negativeControls:args[0]==="--self-test"?selfTest(d):null,status:"draft-not-approved-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
