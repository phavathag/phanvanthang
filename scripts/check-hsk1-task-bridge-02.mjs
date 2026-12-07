// Read-only draft activity validator. No learner grading, state writes, import, or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const EXPECTED={
  "idPolicy": "editorial activity and question IDs only; PDF numbers are source locators, not learner IDs",
  "sourcePins": [
    {
      "path": "content/foundation.json",
      "gitBlob": "d73c52f43da26d5cf320cf1a330d7c2ad2f83770e34fddc428d3e878f7922529"
    },
    {
      "path": "docs/HSK1_DRAFT_BATCH_01.md",
      "gitBlob": "20413cda93c57aab7f439143b676c18bf56eedae5371224d400a0d94cfe27258"
    },
    {
      "path": "docs/HSK1_DRAFT_BATCH_02.md",
      "gitBlob": "2bfa79217c70ffc7451d8c58afbe59166671bbafd34f5e183df9555be1f1febd"
    },
    {
      "path": "docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md",
      "gitBlob": "a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40"
    },
    {
      "path": "docs/HSK1_PILOT_TASK_MAP.md",
      "gitBlob": "d6677ce0a74b4125145d05640ecf3331d81ca5d933b0d773194e10b4f43f7a83"
    }
  ],
  "syllabusSha256": "d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad",
  "cedictSha256": "0bebc525e59022a5992b0c99c70585c75b71620ac0e3c2875fd188a21937872c",
  "vocabulary": [
    {
      "hanzi": "上午",
      "pinyin": "shàngwǔ",
      "officialNumber": 178,
      "pdfPage": 84,
      "baseLevel": 1,
      "pos": "名",
      "cedictLine": 1621,
      "readingRaw": "shang4 wu3",
      "meaningVi": "Buổi sáng, phần trước trưa trong lịch học."
    },
    {
      "hanzi": "下午",
      "pinyin": "xiàwǔ",
      "officialNumber": 229,
      "pdfPage": 85,
      "baseLevel": 1,
      "pos": "名",
      "cedictLine": 1930,
      "readingRaw": "xia4 wu3",
      "meaningVi": "Buổi chiều, dùng với giờ trong lịch học."
    },
    {
      "hanzi": "点",
      "pinyin": "diǎn",
      "officialNumber": 33,
      "pdfPage": 80,
      "baseLevel": 1,
      "pos": "量（名 ở cấp 3）",
      "cedictLine": 124758,
      "readingRaw": "dian3",
      "meaningVi": "Giờ trên đồng hồ, sau số; không dạy nghĩa điểm/chấm."
    },
    {
      "hanzi": "课",
      "pinyin": "kè",
      "officialNumber": 103,
      "pdfPage": 82,
      "baseLevel": 1,
      "pos": "名",
      "cedictLine": 101746,
      "readingRaw": "ke4",
      "meaningVi": "Tiết/buổi học hoặc môn học; trong 汉语课 là giờ học tiếng Trung."
    },
    {
      "hanzi": "上课",
      "pinyin": "shàngkè",
      "officialNumber": 177,
      "pdfPage": 84,
      "baseLevel": 1,
      "pos": "动",
      "cedictLine": 1840,
      "readingRaw": "shang4 ke4",
      "meaningVi": "Vào học/học trên lớp; có thể chỉ giáo viên dạy trong ngữ cảnh khác. Đề cương liệt kê là từ ly hợp."
    },
    {
      "hanzi": "书店",
      "pinyin": "shūdiàn",
      "officialNumber": 191,
      "pdfPage": 84,
      "baseLevel": 1,
      "pos": "名",
      "cedictLine": 54599,
      "readingRaw": "shu1 dian4",
      "meaningVi": "Hiệu sách."
    },
    {
      "hanzi": "在",
      "pinyin": "zài",
      "officialNumber": 272,
      "pdfPage": 86,
      "baseLevel": 1,
      "pos": "动、介、副",
      "cedictLine": 24966,
      "readingRaw": "zai4",
      "meaningVi": "Trong bài này là động từ chỉ vị trí của người/vật/nơi; không đồng nhất với giới từ hay phó từ tiếp diễn."
    },
    {
      "hanzi": "哪儿",
      "pinyin": "nǎr",
      "officialNumber": 134,
      "pdfPage": 83,
      "baseLevel": 1,
      "pos": "代",
      "cedictLine": 21863,
      "readingRaw": "na3 r5",
      "meaningVi": "Ở đâu; hỏi vị trí, không thêm 吗 chỉ để tạo câu hỏi."
    },
    {
      "hanzi": "这儿",
      "pinyin": "zhèr",
      "officialNumber": 283,
      "pdfPage": 87,
      "baseLevel": 1,
      "pos": "代",
      "cedictLine": 107969,
      "readingRaw": "zhe4 r5",
      "meaningVi": "Chỗ này, vị trí gần điểm quy chiếu chung."
    },
    {
      "hanzi": "那儿",
      "pinyin": "nàr",
      "officialNumber": 140,
      "pdfPage": 83,
      "baseLevel": 1,
      "pos": "代",
      "cedictLine": 109863,
      "readingRaw": "na4 r5",
      "meaningVi": "Chỗ kia, vị trí xa điểm quy chiếu chung trong tình huống."
    },
    {
      "hanzi": "大",
      "pinyin": "dà",
      "officialNumber": 25,
      "pdfPage": 80,
      "baseLevel": 1,
      "pos": "形",
      "cedictLine": 27728,
      "readingRaw": "da4",
      "meaningVi": "Lớn, về kích thước nơi chốn trong bài."
    },
    {
      "hanzi": "小",
      "pinyin": "xiǎo",
      "officialNumber": 234,
      "pdfPage": 85,
      "baseLevel": 1,
      "pos": "形、前缀",
      "cedictLine": 34457,
      "readingRaw": "xiao3",
      "meaningVi": "Nhỏ, về kích thước nơi chốn; không dạy chức năng tiền tố."
    },
    {
      "hanzi": "很",
      "pinyin": "hěn",
      "officialNumber": 79,
      "pdfPage": 81,
      "baseLevel": 1,
      "pos": "副",
      "cedictLine": 40074,
      "readingRaw": "hen3",
      "meaningVi": "Phó từ mức độ; trong lời mô tả trung tính có thể không nhấn mạnh 'rất'. Không phải hệ từ."
    }
  ],
  "activities": [
    {
      "id": "CT03B",
      "extends": "CT03",
      "taskGroup": 12,
      "taskPages": [
        7,
        8
      ],
      "grammarPages": [
        386,
        387,
        388
      ],
      "titleVi": "Đọc thời khóa biểu và hỏi giờ học",
      "prerequisites": [
        "foundation-03",
        "foundation-04",
        "hsk1-draft-01",
        "hsk1-draft-02",
        "hsk1-draft-03",
        "hsk1-draft-04"
      ],
      "introducedWords": [
        "上午",
        "下午",
        "点",
        "课",
        "上课"
      ],
      "questions": [
        {
          "id": "CT03B-Q1",
          "kind": "time",
          "day": 1,
          "line": {
            "zh": "星期一几点上课？",
            "tokens": [
              "星期",
              "一",
              "几",
              "点",
              "上课"
            ],
            "pinyin": "Xīngqīyī jǐ diǎn shàngkè?",
            "meaningVi": "Thứ Hai học lúc mấy giờ?"
          }
        },
        {
          "id": "CT03B-Q2",
          "kind": "time",
          "day": 2,
          "line": {
            "zh": "星期二几点上课？",
            "tokens": [
              "星期",
              "二",
              "几",
              "点",
              "上课"
            ],
            "pinyin": "Xīngqī'èr jǐ diǎn shàngkè?",
            "meaningVi": "Thứ Ba học lúc mấy giờ?"
          }
        },
        {
          "id": "CT03B-Q3",
          "kind": "has-morning",
          "day": 2,
          "line": {
            "zh": "星期二上午有课吗？",
            "tokens": [
              "星期",
              "二",
              "上午",
              "有",
              "课",
              "吗"
            ],
            "pinyin": "Xīngqī'èr shàngwǔ yǒu kè ma?",
            "meaningVi": "Sáng thứ Ba có tiết học không?"
          }
        },
        {
          "id": "CT03B-Q4",
          "kind": "course",
          "day": 1,
          "line": {
            "zh": "星期一有什么课？",
            "tokens": [
              "星期",
              "一",
              "有",
              "什么",
              "课"
            ],
            "pinyin": "Xīngqīyī yǒu shénme kè?",
            "meaningVi": "Thứ Hai có môn học gì?"
          }
        }
      ],
      "scenarioRuleVi": "Thẻ là toàn bộ lịch của lớp giả định trong hai ngày thứ Hai và thứ Ba; mỗi ngày đúng một tiết tiếng Trung vào giờ ghi trên thẻ, không có tiết khác trong hai ngày này. Không suy ra giờ kết thúc hoặc lịch ngày khác."
    },
    {
      "id": "CT04",
      "extends": null,
      "taskGroup": 5,
      "taskPages": [
        6
      ],
      "grammarPages": [
        386,
        387
      ],
      "titleVi": "Hỏi vị trí và kích thước nơi chốn",
      "prerequisites": [
        "hsk1-draft-01",
        "hsk1-draft-02"
      ],
      "introducedWords": [
        "书店",
        "在",
        "哪儿",
        "这儿",
        "那儿",
        "大",
        "小",
        "很"
      ],
      "questions": [
        {
          "id": "CT04-Q1",
          "kind": "location",
          "place": "学校",
          "line": {
            "zh": "学校在哪儿？",
            "tokens": [
              "学校",
              "在",
              "哪儿"
            ],
            "pinyin": "Xuéxiào zài nǎr?",
            "meaningVi": "Trường học ở đâu?"
          }
        },
        {
          "id": "CT04-Q2",
          "kind": "location",
          "place": "书店",
          "line": {
            "zh": "书店在哪儿？",
            "tokens": [
              "书店",
              "在",
              "哪儿"
            ],
            "pinyin": "Shūdiàn zài nǎr?",
            "meaningVi": "Hiệu sách ở đâu?"
          }
        },
        {
          "id": "CT04-Q3",
          "kind": "size",
          "place": "学校",
          "line": {
            "zh": "学校大吗？",
            "tokens": [
              "学校",
              "大",
              "吗"
            ],
            "pinyin": "Xuéxiào dà ma?",
            "meaningVi": "Trường học có lớn không?"
          }
        },
        {
          "id": "CT04-Q4",
          "kind": "size",
          "place": "书店",
          "line": {
            "zh": "书店大吗？",
            "tokens": [
              "书店",
              "大",
              "吗"
            ],
            "pinyin": "Shūdiàn dà ma?",
            "meaningVi": "Hiệu sách có lớn không?"
          }
        }
      ],
      "scenarioRuleVi": "Hai ô gần/xa là điểm quy chiếu chung của hai vai; kích thước là thông tin riêng trên thẻ, không được suy từ vị trí gần/xa hoặc tên nơi."
    }
  ]
};
const nums={"1":["一","yī","Hai"],"2":["二","èr","Ba"],"3":["三","sān"],"8":["八","bā"],"9":["九","jiǔ"]},dayP={"1":"xīngqīyī","2":"xīngqī'èr"},periodP={"上午":"shàngwǔ","下午":"xiàwǔ"},periodV={"上午":"sáng","下午":"chiều"},placeP={"学校":"xuéxiào","书店":"shūdiàn"},placeV={"学校":"Trường học","书店":"Hiệu sách"},markerP={"这儿":"zhèr","那儿":"nàr"},markerV={"这儿":"ở đây","那儿":"ở kia"},sizeP={"大":"dà","小":"xiǎo"},sizeV={"大":"lớn","小":"nhỏ"};
const cap=s=>s[0].toUpperCase()+s.slice(1);
// Editorial choice for beginner clock hours, not a ban on all uses of 二点.
function clockNumber(hour){return hour===2?["两","liǎng"]:nums[hour]}
function renderLine(tokens,pinyin,meaningVi,punct="。",zh=null){return {zh:zh??tokens.join("")+punct,tokens,pinyin,meaningVi}}
function scheduleRow(day,period,hour){let n=nums[day][0],h=clockNumber(hour)[0];return {day,period,hour,course:"汉语",line:renderLine(["星期",n,period,h,"点","汉语","课"],cap(dayP[day])+" | "+periodP[period]+" "+clockNumber(hour)[1]+" diǎn | Hànyǔ kè","Thứ "+nums[day][2]+", "+hour+" giờ "+periodV[period]+", tiết tiếng Trung.","",`星期${n}｜${period}${h}点｜汉语课`)}}
function locationRow(marker,place,size){return {marker,place,size,line:renderLine([marker,place,size],cap(markerP[marker])+" | "+placeP[place]+" | "+sizeP[size],(marker==="这儿"?"Chỗ này":"Chỗ kia")+" — "+placeV[place].toLowerCase()+" — "+sizeV[size]+".","",`${marker}｜${place}｜${size}`)}}
function modelResponse(q,rows){
if(q.kind==="time"||q.kind==="has-morning"||q.kind==="course"){
 const r=rows.find(x=>x.day===q.day);if(!r)throw Error("missing schedule row");
 if(q.kind==="time")return {questionId:q.id,fact:{day:r.day,period:r.period,hour:r.hour},line:renderLine(["星期",nums[r.day][0],r.period,clockNumber(r.hour)[0],"点","上课"],cap(dayP[r.day])+" "+periodP[r.period]+" "+clockNumber(r.hour)[1]+" diǎn shàngkè.","Thứ "+nums[r.day][2]+" học lúc "+r.hour+" giờ "+periodV[r.period]+".")};
 if(q.kind==="has-morning"){const yes=r.period==="上午";return {questionId:q.id,fact:{day:r.day,hasMorning:yes},line:renderLine(["星期",nums[r.day][0],"上午",yes?"有":"没有","课"],cap(dayP[r.day])+" shàngwǔ "+(yes?"yǒu":"méiyǒu")+" kè.","Sáng thứ "+nums[r.day][2]+" "+(yes?"có":"không có")+" tiết học.")}}
 return {questionId:q.id,fact:{day:r.day,course:r.course},line:renderLine([r.course,"课"],"Hànyǔ kè.","Tiết tiếng Trung.")};
}
const r=rows.find(x=>x.place===q.place);if(!r)throw Error("missing place row");
if(q.kind==="location")return {questionId:q.id,fact:{place:r.place,marker:r.marker},line:renderLine([r.place,"在",r.marker],cap(placeP[r.place])+" zài "+markerP[r.marker]+".",placeV[r.place]+" "+markerV[r.marker]+".")};
if(q.kind==="size")return {questionId:q.id,fact:{place:r.place,size:r.size},line:renderLine([r.place,"很",r.size],cap(placeP[r.place])+" hěn "+sizeP[r.size]+".",placeV[r.place]+" "+sizeV[r.size]+".")};
throw Error("unknown question");
}
function baselineWords(texts){
 const m=new Map();
 function add(w,id,lesson,pinyin){if(m.has(w))throw Error("duplicate baseline word "+w);m.set(w,{id,lesson,pinyin})}
 const catalog=JSON.parse(texts[0]);
 for(const l of catalog.lessons)for(const w of l.words)add(w.hanzi,w.id,l.id,w.pinyin);
 for(let i=1;i<=2;i++)for(const x of texts[i].matchAll(/^\| (hsk1-draft-0[1-4]-[a-z]+) \| ([^\s·|]+) · ([^|]+)\|/gm))add(x[2],x[1],x[1].split("-").slice(0,3).join("-"),x[3].trim());
 if(m.size!==60)throw Error("baseline scope changed");
 return m;
}
// Derive lexical Pinyin from pinned lesson entries and this draft's 13 lexical
// evidence entries, independently of the schedule/location text generators.
// This is deliberately scoped to these 56 lines; it is not a general segmenter.
function projectedPinyin(line,readings){
 const end=line.zh.endsWith("？")?"?":line.zh.endsWith("。")?".":"";
 const segments=(end?line.zh.slice(0,-1):line.zh).split("｜");
 let index=0;
 const result=segments.map(segment=>{
   const words=[];let remain=segment;
   while(remain.length){
     const token=line.tokens[index++];
     if(!token||!remain.startsWith(token))throw Error("token/segment mismatch");
     remain=remain.slice(token.length);
     const p=readings.get(token);
     if(typeof p!=="string"||!p.trim())throw Error("missing lexical Pinyin "+token);
     if(token==="星期"&&["一","二"].includes(line.tokens[index])){
       const n=line.tokens[index++];
       if(!remain.startsWith(n))throw Error("weekday boundary");
       remain=remain.slice(n.length);
       words.push(p+(n==="二"?"'":"")+readings.get(n));
     }else words.push(p);
   }
   return words.join(" ");
 });
 if(index!==line.tokens.length)throw Error("unused Pinyin token");
 return cap(result.join(" | "))+end;
}
function validate(d,texts,expected){
 const req=(ok,m)=>{if(!ok)throw Error("bridge02: "+m)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const exact=(o,k)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===k.split("|").sort().join("|");
 req(exact(d,"format|status|approved|scorePolicy|idPolicy|syllabusSha256|cedictSha256|sourcePins|vocabulary|activities")&&d.format==="pvt-hsk1-task-bridge-02-v2"&&d.status==="draft-not-imported"&&d.approved===false&&d.scorePolicy==="none"&&d.idPolicy===expected.idPolicy,"boundary");
 req(eq(d.sourcePins,expected.sourcePins)&&d.syllabusSha256===expected.syllabusSha256&&d.cedictSha256===expected.cedictSha256,"source pins");
 req(eq(d.vocabulary,expected.vocabulary),"vocabulary evidence changed");
 const baseline=baselineWords(texts);
 const readings=new Map([...baseline].map(([w,v])=>[w,v.pinyin]));
 for(const w of d.vocabulary)readings.set(w.hanzi,w.pinyin);
 const allNew=new Set(d.vocabulary.map(w=>w.hanzi));
 req(allNew.size===13&&[...allNew].every(w=>!baseline.has(w)),"new terms relative to first 10");
 req(Array.isArray(d.activities)&&d.activities.length===2,"activity count");
 const used=new Set(),questionIds=new Set(),summary=[];
 for(let i=0;i<2;i++){
 const a=d.activities[i],e=expected.activities[i];
 req(exact(a,"id|extends|taskGroup|taskPages|grammarPages|titleVi|prerequisites|introducedWords|questions|variants|scenarioRuleVi"),"activity shape");
 for(const k of ["id","extends","taskGroup","taskPages","grammarPages","titleVi","prerequisites","introducedWords","scenarioRuleVi"])req(eq(a[k],e[k]),"activity metadata "+k);
 const own=new Set(a.introducedWords),allow=new Set([...baseline].filter(([,v])=>a.prerequisites.includes(v.lesson)).map(([w])=>w).concat(a.introducedWords));
 let lines=0,tokens=0;const seen=new Set(),oldUsed=new Set();
 function checkLine(l){
  req(exact(l,"zh|tokens|pinyin|meaningVi")&&typeof l.zh==="string"&&typeof l.pinyin==="string"&&l.pinyin.trim().length>0&&typeof l.meaningVi==="string"&&l.meaningVi.trim().length>0&&Array.isArray(l.tokens)&&l.tokens.length>0,"line shape");
  req(l.zh.replace(/[。？｜]/gu,"")===l.tokens.join(""),"line reconstruction");
  for(const w of l.tokens){req(allow.has(w),"undeclared word "+w);if(own.has(w)){seen.add(w);used.add(w)}else oldUsed.add(w)}
  req(l.pinyin===projectedPinyin(l,readings),"lexical Pinyin projection");
  lines++;tokens+=l.tokens.length;
 }
 req(Array.isArray(a.questions)&&a.questions.length===4,"question count");
 for(const q of a.questions){req(!questionIds.has(q.id),"duplicate question ID");questionIds.add(q.id);checkLine(q.line)}
 req(eq(a.questions,e.questions),"question identity/intent");
 req(Array.isArray(a.variants)&&a.variants.length===4&&a.variants.map(v=>v.id).join("")==="ABCD","variant identity");
 for(const v of a.variants){
  req(exact(v,"id|rows|models")&&Array.isArray(v.rows)&&v.rows.length===2&&Array.isArray(v.models)&&v.models.length===4,"variant shape");
  if(i===0){
   req(v.rows.map(r=>r.day).join(",")==="1,2"&&new Set(v.rows.map(r=>r.period)).size===2,"schedule days/one morning and one afternoon");
   for(const r of v.rows){req(exact(r,"day|period|hour|course|line")&&((r.period==="上午"&&[8,9].includes(r.hour))||(r.period==="下午"&&[2,3].includes(r.hour)))&&r.course==="汉语","schedule values");checkLine(r.line);req(eq(r,scheduleRow(r.day,r.period,r.hour)),"schedule row facts/text")}
  }else{
   req(v.rows.map(r=>r.marker).join(",")==="这儿,那儿"&&new Set(v.rows.map(r=>r.place)).size===2&&new Set(v.rows.map(r=>r.size)).size===2,"location markers/places/sizes");
   for(const r of v.rows){req(exact(r,"marker|place|size|line")&&["学校","书店"].includes(r.place)&&["大","小"].includes(r.size),"location values");checkLine(r.line);req(eq(r,locationRow(r.marker,r.place,r.size)),"location row facts/text")}
  }
  for(let j=0;j<4;j++){const m=v.models[j];checkLine(m.line);req(eq(m,modelResponse(a.questions[j],v.rows)),"model/card fact mismatch")}
 }
 // A/B still differ as before, but four cards must span the full designed combinations.
 const changed=a.variants[0].models.filter((m,j)=>!eq(m.fact,a.variants[1].models[j].fact)).length;
 req(changed===(i===0?3:4),"original A/B variant change coverage");
 const byTarget=i===0?[1,2].map(day=>a.variants.map(v=>v.rows.find(r=>r.day===day)).map(r=>r.period+":"+r.hour)):
   ["学校","书店"].map(place=>a.variants.map(v=>v.rows.find(r=>r.place===place)).map(r=>r.marker+":"+r.size));
 const design=i===0?["上午:8","上午:9","下午:2","下午:3"]:["这儿:大","这儿:小","那儿:大","那儿:小"];
 for(const combos of byTarget)req(eq([...combos].sort(),[...design].sort()),"full cross-combination coverage");
 req(seen.size===own.size,"unexercised introduced word");
 summary.push({activity:a.id,lines,tokens,introducedWords:own.size,prerequisiteWords:oldUsed.size,variants:4,questions:4,modelCases:16,changedFactsAB:changed,distinctCombinationsPerTarget:byTarget.map(x=>new Set(x).size)});
 }
 req(used.size===13&&questionIds.size===8,"totals");
 return {status:"NOT IMPORTED / NOT APPROVED / NO SCORE",baselineWords:baseline.size,introducedWords:used.size,activities:2,variants:8,cardRows:16,questions:8,modelCases:32,lexicalPinyinLines:summary.reduce((n,s)=>n+s.lines,0),lines:summary.reduce((n,s)=>n+s.lines,0),tokens:summary.reduce((n,s)=>n+s.tokens,0),summary};
}
function controls(d,texts,e){const clone=x=>JSON.parse(JSON.stringify(x));const muts=[
 x=>x.approved=true,x=>x.scorePolicy="points",x=>x.sourcePins[0].gitBlob="0".repeat(64),x=>x.vocabulary[0].officialNumber=999,x=>x.activities[0].questions[0].line.tokens[0]="英语",x=>x.activities[0].variants[0].models[0].fact.hour=3,x=>x.activities[0].variants[0].rows.pop(),x=>x.activities[0].questions[1]=clone(x.activities[0].questions[0]),x=>x.activities[0].variants[1]=clone(x.activities[0].variants[0]),x=>x.activities[1].variants[0].models[0].line.zh="学校在那儿。",x=>x.activities[1].introducedWords.pop(),x=>x.activities[1].variants[0].rows[1].place="学校",
 x=>{const a=x.activities[0],v=a.variants[0];v.rows=v.rows.map(r=>scheduleRow(r.day,r.period,r.period==="上午"?3:9));v.models=a.questions.map(q=>modelResponse(q,v.rows))},
 x=>{const a=x.activities[0];for(let i=2;i<4;i++){const v=a.variants[i];v.rows=v.rows.map(r=>scheduleRow(r.day,r.period,r.period==="上午"?9:3));v.models=a.questions.map(q=>modelResponse(q,v.rows))}},
 x=>{const a=x.activities[1];for(const v of a.variants){v.rows=v.rows.map(r=>locationRow(r.marker,r.place,r.marker==="这儿"?"大":"小"));v.models=a.questions.map(q=>modelResponse(q,v.rows))}},
 x=>x.activities[0].scenarioRuleVi="Lịch có thể chưa đầy đủ.",
 x=>x.activities[1].titleVi="Đã phê duyệt",
 x=>{const a=x.activities[0],v=a.variants[2];v.rows=[scheduleRow(1,"上午",8),scheduleRow(2,"上午",9)];v.models=a.questions.map(q=>modelResponse(q,v.rows))},
 // Synchronized old rendering remains valid Mandarin in some usage; reject it
 // only as a regression of this draft's chosen beginner presentation.
 x=>{const a=x.activities[0];for(const v of a.variants)for(const l of [...v.rows.map(r=>r.line),...v.models.map(m=>m.line)]){if(l.zh.includes("两点")){l.zh=l.zh.replace("两点","二点");const j=l.tokens.indexOf("两");l.tokens[j]="二";l.pinyin=l.pinyin.replace("liǎng diǎn","èr diǎn")}}},
 x=>x.activities[0].questions[1].line.pinyin="Xīngqīèr jǐ diǎn shàngkè?",
 x=>{const l=x.activities[0].variants[2].rows[1].line;l.pinyin=l.pinyin.replace("liǎng diǎn","liáng diǎn")},
 x=>{const l=x.activities[0].variants[0].models[0].line;l.pinyin=l.pinyin.replace("jiǔ diǎn","jiǔdiǎn")},
 x=>{const l=x.activities[0].questions[1].line;l.zh=l.zh.replace("星期二","星期两");l.tokens[1]="两";l.pinyin=l.pinyin.replace("Xīngqī'èr","Xīngqīliǎng")}
 ];for(const mutate of muts){let x=clone(d);mutate(x);let rejected=false;try{validate(x,texts,e)}catch{rejected=true}if(!rejected)throw Error("mutation accepted")}
 if(JSON.stringify(validate(d,texts,e))!==JSON.stringify(validate(clone(d),[...texts],clone(e))))throw Error("nondeterministic");
 return muts.length;
}
function readPinned(p){const b=readFileSync(new URL('../'+p.path,import.meta.url));if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==p.gitBlob)throw Error('pin mismatch: '+p.path);return new TextDecoder('utf-8',{fatal:true}).decode(b)}
try{const args=process.argv.slice(2);if(args.length!==1||!['--report','--self-test'].includes(args[0]))throw Error('usage: --report or --self-test');const texts=EXPECTED.sourcePins.map(readPinned),d=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../docs/HSK1_TASK_BRIDGE_02.json',import.meta.url)))),r=validate(d,texts,EXPECTED);console.log(JSON.stringify(args[0]==='--self-test'?{...r,negativeControls:controls(d,texts,EXPECTED)}:r,null,2))}
catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2}
