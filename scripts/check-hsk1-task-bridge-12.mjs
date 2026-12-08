// CT14: reuse answer sentences for listening/intro; draft structural checker.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const DATA_SHA="5849b4f0efdb0849c21b532d928c49a329badf4d0b8f65812cd5799c7ced0935";
const need=(x,m)=>{if(!x)throw Error(m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),clone=x=>JSON.parse(JSON.stringify(x));
function packet(x){return {format:"pvt-hsk1-ct14-neutral-review-v1",activityId:"CT14",status:"draft-not-approved-no-score",scenarioVi:x.scenarioVi,modesVi:x.modesVi,audio:null,instructionsVi:x.instructionsVi,questions:x.questions.map((q,i)=>({id:"Q"+(i+1),text:q.zh})),cards:x.cards.map(c=>({id:c.id,lines:c.fields.map(l=>l.zh),modelLines:c.responses.map(l=>l.zh)}))}}
function validate(x){
 need(x.format==="pvt-hsk1-task-bridge-12-v1"&&x.activityId==="CT14"&&x.status==="draft-not-imported"&&x.approved===false&&x.scorePolicy==="none"&&x.audio===null,"draft boundary");
 need(x.source.taskGroup===14&&eq(x.source.targets,["T14.1","T14.2","T14.3"])&&x.source.pins.length===8,"source boundary");
 const v=new Map(x.vocabulary.map(w=>[w.hanzi,w.pinyin]));need(v.size===22&&x.vocabulary.length===22&&new Set(x.vocabulary.map(w=>w.officialSerial)).size===22&&x.vocabulary.every(w=>Number.isInteger(w.officialSerial)&&w.officialSerial>=1&&w.officialSerial<=300&&w.cedictLine>0&&w.cedictReading&&w.meaningVi.trim()),"lexical roster");
 let lines=0,tokens=0;const used=new Set(),keys=["job","place","time","preference"];
 function check(l,field,zh){need(l.field===field&&l.zh===zh&&l.meaningVi.trim()&&Array.isArray(l.tokens)&&l.tokens.length>0,"line/field");const end=zh.endsWith("？")?"？":zh.endsWith("。")?"。":"";const py=l.tokens.map(t=>{need(v.has(t),"unknown token");used.add(t);return v.get(t)}).join(" ");need(zh===l.tokens.join("")+end&&l.pinyin===py[0].toUpperCase()+py.slice(1)+(end==="？"?"?":end==="。" ? ".":""),"line reconstruction");lines++;tokens+=l.tokens.length}
 const expectedQ=["你做什么工作？","你在哪儿工作？","你几点上班？","你喜欢你的工作吗？"];need(x.questions.length===4,"questions");x.questions.forEach((q,i)=>check(q,keys[i],expectedQ[i]));
 need(x.cards.length===8,"cards");for(let i=0;i<8;i++){const c=x.cards[i],job=i<4?"老师":"医生",place=i<4?"学校":"医院",hour=i%4<2?8:9,likes=i%2===0,time="上午"+(hour===8?"八":"九")+"点",pref=likes?"喜欢":"不喜欢";
 need(c.id==="ABCDEFGH"[i]&&c.job===job&&c.place===place&&c.period==="上午"&&c.hour===hour&&c.likes===likes&&c.fields.length===4&&c.responses.length===4,"card roster");
 [job,place,time,pref].forEach((zh,j)=>check(c.fields[j],keys[j],zh));
 ["我是"+job+"。","我在"+place+"工作。","我"+time+"上班。","我"+pref+"我的工作。"].forEach((zh,j)=>check(c.responses[j],keys[j],zh));}
 need(lines===68&&used.size===22,"coverage");
 const p=packet(x);need(eq(p.cards.map(c=>c.lines),x.cards.map(c=>c.fields.map(l=>l.zh)))&&eq(p.cards.map(c=>c.modelLines),x.cards.map(c=>c.responses.map(l=>l.zh))),"packet projection");
 for(const k of ["pinyin","meaningVi","source","vocabulary","job","place","hour","likes","tokens","officialSerial","cedictLine"])need(!JSON.stringify(p).includes('"'+k+'":'),"neutral field leak");
 return {entries:v.size,questionLines:4,cards:8,cardFields:32,responseLines:32,introductionSequences:8,reconstructedLines:lines,tokenOccurrences:tokens,actualAudio:0};
}
function selfTest(x){const mutations=[z=>z.approved=true,z=>z.status="published",z=>z.scorePolicy="numeric",z=>z.audio="fake",z=>z.source.taskGroup=2,z=>z.source.targets.pop(),z=>z.vocabulary.pop(),z=>z.vocabulary[0].officialSerial=472,z=>z.questions.pop(),z=>z.questions[2].zh="你几点下班？",z=>z.questions[0].pinyin="Nǐ.",z=>z.cards.pop(),z=>z.cards[1]=clone(z.cards[0]),z=>z.cards[0].hour=9,z=>z.cards[0].likes=false,z=>z.cards[0].fields[1].zh="医院",z=>z.cards[0].responses[2].tokens=["我","上班"],z=>z.cards[0].responses[3].zh="我不喜欢我的工作。",z=>z.cards[0].responses[0].meaningVi="",z=>z.cards[4].place="学校"];let n=0;for(const mutate of mutations){let y=clone(x);mutate(y);let rejected=false;try{validate(y)}catch{rejected=true}need(rejected,"mutation accepted");n++}need(eq(packet(x),packet(clone(x))),"determinism");return n}
function read(path){return readFileSync(new URL("../"+path,import.meta.url))}
function hash(b){return createHash("sha256").update("blob "+b.length+"\0").update(b).digest("hex")}
function main(){
 const args=process.argv.slice(2);need(args.length===1&&["--report","--self-test","--packet"].includes(args[0]),"use --report | --self-test | --packet");
 const b=read("docs/HSK1_TASK_BRIDGE_12.json");need(hash(b)===DATA_SHA,"exact draft blob");
 const d=JSON.parse(b.toString("utf8"));for(const p of d.source.pins){need(hash(read(p.path))===p.gitBlob,"source pin "+p.path)}
 const r=validate(d);if(args[0]==="--packet")process.stdout.write(JSON.stringify(packet(d),null,2)+"\n");else console.log(JSON.stringify({...r,pins:d.source.pins.length,negativeControls:args[0]==="--self-test"?selfTest(d):null,status:"draft-not-approved-no-score"},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1;}
