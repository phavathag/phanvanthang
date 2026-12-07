import test from "node:test";
import assert from "node:assert/strict";
import { packetFingerprint, validatePhaseAReceipt } from "../scripts/hsk79-review-receipt.mjs";

const packet = "# Test only\n\n## PILOT-A\n\nAlpha passage.\n\n1. Question?\n\n## PILOT-B\n\nBeta passage.\n\n1. Question?\n";
const fixture = () => ({packetSha256:packetFingerprint(packet), responses:["PILOT-A","PILOT-B"].flatMap(pilot=>[1,2,3].map(question=>({pilot,question,answer:"B",evidence:pilot === "PILOT-A" ? "Alpha" : "Beta",ambiguity:"No finding",distractors:"Review text",language:"Review text"})))});

test("SHA-256 known vector and exact-byte sensitivity",()=>{
  assert.equal(packetFingerprint("abc"),"ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  assert.notEqual(packetFingerprint(packet),packetFingerprint(packet+"\n"));
  assert.throws(()=>packetFingerprint(""));
});

test("complete receipt does not claim approval or answer correctness",()=>{
  const r=fixture(); const before=JSON.stringify(r);
  assert.deepEqual(validatePhaseAReceipt(packet,r),{questions:6,unanswered:0,status:"STRUCTURE_ONLY_NOT_APPROVED"});
  assert.equal(JSON.stringify(r),before);
  r.responses.reverse(); assert.equal(validatePhaseAReceipt(packet,r).questions,6);
});

test("unanswered question remains explicit",()=>{
  const r=fixture(); r.responses[0].answer=null; r.responses[0].evidence=null;
  assert.equal(validatePhaseAReceipt(packet,r).unanswered,1);
  r.responses[0].evidence="Alpha"; assert.throws(()=>validatePhaseAReceipt(packet,r));
});

test("reject stale packet, malformed receipt, extra keys, duplicate or missing questions and invalid evidence",()=>{
  assert.throws(()=>validatePhaseAReceipt(packet+"\n",fixture()));
  const mutations=[
    r=>r.packetSha256="wrong", r=>r.approved=true, r=>r.responses.pop(),
    r=>r.responses[0].question=4, r=>r.responses[0].question=2,
    r=>r.responses[0].pilot="PILOT-C", r=>r.responses[0].answer="D",
    r=>r.responses[0].evidence="Beta", r=>r.responses[0].evidence="Question?",
    r=>r.responses[0].ambiguity=" ", r=>r.responses[0].distractors=null,
    r=>r.responses[0].language="a".repeat(4001), r=>r.responses[0].key="B",
    r=>r.responses[0]=null, r=>r.responses[0].evidence=""
  ];
  for(const mutate of mutations){const r=fixture();mutate(r);assert.throws(()=>validatePhaseAReceipt(packet,r),/Invalid Phase A receipt/);}
});
