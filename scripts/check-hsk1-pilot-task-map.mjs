// Read-only editorial mapping audit. No grading, import, or approval.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const EXPECTED={
  "manifestPin": {
    "path": "docs/HSK1_DRAFT_REVIEW_MANIFEST.json",
    "gitBlob": "f93913c4e9c722e0b7a0e7c07a471ee332a2247a1cbf8703933a1f092e01a23d"
  },
  "entryPin": {
    "path": "docs/HSK1_ENTRY_COMMUNICATIVE_TASK_MAP.md",
    "gitBlob": "a8600ce20bee1a8ea7bb51fbe2561ea97864655568696915c235f855fe61ed40"
  },
  "pins": [
    {
      "path": "docs/HSK1_READING_PILOT_01.json",
      "gitBlob": "65a680f41b99ff9dd4243e65b1092cc55abb129a06b0d12ecd51ffb0fe620173"
    },
    {
      "path": "docs/HSK1_READING_PILOT_02.json",
      "gitBlob": "8da94e84366a3f3b879fbb3e7648f0ea0ef07a78e4136b75ba74bf940713c468"
    },
    {
      "path": "docs/HSK1_READING_PILOT_03.json",
      "gitBlob": "4fad866af7227723d50c005e4445a77f0029e094bfcb20d32934da67ecde09be"
    },
    {
      "path": "docs/HSK1_LISTENING_PILOT_01.json",
      "gitBlob": "5fe12fff3a1313e8ed3185868f4f9bd80c55f9d2237c9a1b929505456166fabb"
    },
    {
      "path": "docs/HSK1_LISTENING_PILOT_02.json",
      "gitBlob": "8bcb184ef67bd09d673a826a62153facb91287aec6b4cf97e75c2804d1a46385"
    },
    {
      "path": "docs/HSK1_LISTENING_PILOT_03.json",
      "gitBlob": "6a0fe1f4d90b7fe8faabbacd837cb35323c35c2a0e1f3b6d3c058371d9964d75"
    },
    {
      "path": "docs/HSK1_LISTENING_PILOT_04.json",
      "gitBlob": "1988f5bbaba102e9332be0d66f827e6908df214609cebd9028be6f5136cb7333"
    }
  ],
  "syllabusSha256": "d8b6646599bc9a0c9616a4cb06d4b37461f8792f70a3171016d00fcd8eda09ad",
  "groups": [
    {
      "id": 1,
      "titleVi": "Thông tin cá nhân",
      "pdfPages": [
        5
      ],
      "bulletCount": 4,
      "entryDesign": "F"
    },
    {
      "id": 2,
      "titleVi": "Thông tin sự kiện",
      "pdfPages": [
        5
      ],
      "bulletCount": 4,
      "entryDesign": "D"
    },
    {
      "id": 3,
      "titleVi": "Thông tin đồ vật",
      "pdfPages": [
        5
      ],
      "bulletCount": 4,
      "entryDesign": "D"
    },
    {
      "id": 4,
      "titleVi": "Thời tiết",
      "pdfPages": [
        5,
        6
      ],
      "bulletCount": 4,
      "entryDesign": "N"
    },
    {
      "id": 5,
      "titleVi": "Thông tin môi trường/nơi chốn",
      "pdfPages": [
        6
      ],
      "bulletCount": 4,
      "entryDesign": "S"
    },
    {
      "id": 6,
      "titleVi": "Giao tiếp lời nói hằng ngày",
      "pdfPages": [
        6
      ],
      "bulletCount": 4,
      "entryDesign": "F"
    },
    {
      "id": 7,
      "titleVi": "Sở thích ăn uống",
      "pdfPages": [
        6
      ],
      "bulletCount": 4,
      "entryDesign": "N"
    },
    {
      "id": 8,
      "titleVi": "Thông tin đi lại",
      "pdfPages": [
        6,
        7
      ],
      "bulletCount": 5,
      "entryDesign": "N"
    },
    {
      "id": 9,
      "titleVi": "Thông tin hàng hóa",
      "pdfPages": [
        7
      ],
      "bulletCount": 4,
      "entryDesign": "N"
    },
    {
      "id": 10,
      "titleVi": "Báo bị bệnh/thăm bệnh",
      "pdfPages": [
        7
      ],
      "bulletCount": 3,
      "entryDesign": "N"
    },
    {
      "id": 11,
      "titleVi": "Hoạt động giải trí",
      "pdfPages": [
        7
      ],
      "bulletCount": 4,
      "entryDesign": "N"
    },
    {
      "id": 12,
      "titleVi": "Tình hình học tập",
      "pdfPages": [
        7,
        8
      ],
      "bulletCount": 4,
      "entryDesign": "D"
    },
    {
      "id": 13,
      "titleVi": "Trường học/hoạt động sau giờ học",
      "pdfPages": [
        8
      ],
      "bulletCount": 4,
      "entryDesign": "S"
    },
    {
      "id": 14,
      "titleVi": "Thông tin công việc",
      "pdfPages": [
        8
      ],
      "bulletCount": 4,
      "entryDesign": "S"
    },
    {
      "id": 15,
      "titleVi": "Ẩm thực truyền thống Trung Quốc",
      "pdfPages": [
        8
      ],
      "bulletCount": 3,
      "entryDesign": "N"
    }
  ]
};
function validateTaskMap(m,manifest,banks,expected){
  const req=(ok,msg)=>{if(!ok)throw Error("HSK1 task map: "+msg)};
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const exact=(o,keys)=>o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join("|")===keys.split("|").sort().join("|");
  const blocked="NOT IMPORTED / NOT APPROVED";
  req(exact(m,"format|status|approval|scorePolicy|scope|manifestPin|entryPin|sourcePins|syllabusSha256|groups|entries")&&m.format==="pvt-hsk1-pilot-task-map-v1"&&m.status==="draft-not-approved"&&m.approval===blocked&&m.scorePolicy==="none"&&m.scope==="editorial-topic-alignment-not-competence","boundary");
  req(eq(m.manifestPin,expected.manifestPin)&&eq(m.entryPin,expected.entryPin)&&eq(m.sourcePins,expected.pins)&&m.syllabusSha256===expected.syllabusSha256,"pinned lineage");
  req(manifest.approval===blocked&&manifest.status==="draft"&&manifest.audioPlan?.acceptedListeningItems===0&&manifest.audioPlan?.renderedAudio===false,"source review boundary");
  req(eq(manifest.sourcePins.filter(p=>/_PILOT_/.test(p.path)),expected.pins)&&banks.length===7,"pilot pins");
  req(Array.isArray(m.groups)&&m.groups.length===15,"group count");
  for(let i=0;i<15;i++){
    const g=m.groups[i],v=expected.groups[i];
    req(exact(g,"id|titleVi|pdfPages|bulletCount|entryDesign")&&eq(g,v),"group identity "+(i+1));
  }
  req(m.groups.reduce((s,g)=>s+g.bulletCount,0)===59,"bullet total");
  const source=new Map(),parts=new Set();
  for(let i=0;i<banks.length;i++){
    const bank=banks[i],prefix=expected.pins[i].path.includes("_LISTENING_")?"L":"R";
    req(bank.status==="draft"&&bank.approval===blocked,"pilot draft boundary");
    for(const p of bank.parts??[bank.part]){
      const part=prefix+p.part;req(!parts.has(part),"duplicate part");parts.add(part);
      for(const it of [...(p.example?[p.example]:[]),...p.items]){
        const slot=p.example===it?null:it.slot;
        req(typeof it.id==="string"&&!source.has(it.id),"duplicate source ID");
        if(prefix==="L")req(it.audio===null,"unexpected audio");
        source.set(it.id,{part,slot});
      }
    }
  }
  const roster=manifest.review.flatMap(p=>p.items.map(it=>({id:it.id,part:p.part,slot:it.slot})));
  req(parts.size===8&&source.size===47&&roster.length===47&&new Set(roster.map(x=>x.id)).size===47,"source roster");
  for(const x of roster)req(eq(source.get(x.id),{part:x.part,slot:x.slot}),"manifest/source mismatch");
  req(Array.isArray(m.entries)&&m.entries.length===47,"mapping count");
  const seen=new Set(),slots=new Set(),demos=new Set();
  const summary=m.groups.map(g=>({group:g.id,entryDesign:g.entryDesign,L:{focus:0,support:0},R:{focus:0,support:0},demos:0}));
  for(const e of m.entries){
    req(exact(e,"part|id|slot|group|relation|reasonVi")&&typeof e.id==="string"&&!seen.has(e.id),"mapping identity");
    seen.add(e.id);
    req(eq(source.get(e.id),{part:e.part,slot:e.slot}),"mapping/source mismatch");
    req(Number.isInteger(e.group)&&e.group>=1&&e.group<=15&&["focus","support"].includes(e.relation)&&typeof e.reasonVi==="string"&&e.reasonVi.trim().length>=12&&e.reasonVi.length<=500,"mapping classification");
    const row=summary[e.group-1],kind=e.part[0];
    if(e.slot===null){req(!demos.has(e.part),"duplicate demo");demos.add(e.part);row.demos++}
    else{
      req(Number.isInteger(e.slot)&&e.slot>=1&&e.slot<=40&&!slots.has(e.slot)&&kind===(e.slot<=20?"L":"R"),"slot identity");
      slots.add(e.slot);row[kind][e.relation]++;
    }
  }
  req(slots.size===40&&demos.size===7,"slot/demo partition");
  const total=summary.reduce((a,r)=>({focus:a.focus+r.L.focus+r.R.focus,support:a.support+r.L.support+r.R.support}),{focus:0,support:0});
  req(total.focus+total.support===40,"summary total");
  return {status:blocked,sourceFiles:7,parts:8,slots:40,demos:7,acceptedListeningItems:0,focus:total.focus,support:total.support,groupsWithFocus:summary.filter(r=>r.L.focus+r.R.focus>0).map(r=>r.group),supportOnly:summary.filter(r=>r.L.focus+r.R.focus===0&&r.L.support+r.R.support>0).map(r=>r.group),noPrimarySlot:summary.filter(r=>r.L.focus+r.R.focus+r.L.support+r.R.support===0).map(r=>r.group),summary};
}
function controls(m,manifest,banks,expected){
  const clone=x=>JSON.parse(JSON.stringify(x));
  const mutations=[
    x=>x.approval="APPROVED",x=>x.scorePolicy="points",
    x=>x.entries.pop(),x=>x.entries[1]=clone(x.entries[0]),
    x=>x.entries[0].id="unknown",x=>x.entries[0].part="R4",
    x=>x.entries[0].slot=1,x=>x.entries[0].group=16,
    x=>x.entries[0].relation="accepted",x=>x.groups[0].bulletCount=99,
    x=>x.sourcePins[0].gitBlob="0".repeat(64),x=>x.entries[0].approved=true
  ];
  for(const mutate of mutations){const copy=clone(m);mutate(copy);let rejected=false;try{validateTaskMap(copy,manifest,banks,expected)}catch{rejected=true}if(!rejected)throw Error("negative control accepted");}
  const base=validateTaskMap(m,manifest,banks,expected);
  if(JSON.stringify(base)!==JSON.stringify(validateTaskMap(clone(m),clone(manifest),clone(banks),clone(expected))))throw Error("nondeterministic");
  return mutations.length;
}
function bytes(p){
  const b=readFileSync(new URL('../'+p.path,import.meta.url));
  if(createHash('sha256').update('blob '+b.length+'\0').update(b).digest('hex')!==p.gitBlob)throw Error('pin mismatch: '+p.path);
  return b;
}
function read(p){return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes(p)))}
try{
  const args=process.argv.slice(2);
  if(args.length!==1||!['--report','--self-test'].includes(args[0]))throw Error('usage: --report or --self-test');
  bytes(EXPECTED.entryPin);
  const manifest=read(EXPECTED.manifestPin),banks=EXPECTED.pins.map(read);
  const map=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(readFileSync(new URL('../docs/HSK1_PILOT_TASK_MAP.json',import.meta.url))));
  const report=validateTaskMap(map,manifest,banks,EXPECTED);
  console.log(JSON.stringify(args[0]==='--self-test'?{...report,negativeControls:controls(map,manifest,banks,EXPECTED)}:report,null,2));
}catch(e){console.error('FAIL: '+e.message+'; no approval.');process.exitCode=2}
