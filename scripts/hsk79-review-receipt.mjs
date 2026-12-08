import { createHash } from "node:crypto";

export function packetFingerprint(packet) {
  if (typeof packet !== "string" || !packet) throw new Error("Invalid blind packet");
  return createHash("sha256").update(packet, "utf8").digest("hex");
}

// Receipt syntax and exact-text binding only; never judge correctness or independence.
export function validatePhaseAReceipt(packet, receipt) {
  const fail = () => { throw new Error("Invalid Phase A receipt"); };
  const hasKeys = (value, keys) => value !== null && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
  const text = value => typeof value === "string" && value.trim().length > 0 && value.length <= 4000;
  if (!hasKeys(receipt, ["packetSha256", "responses"]) || receipt.packetSha256 !== packetFingerprint(packet) || !Array.isArray(receipt.responses) || receipt.responses.length !== 6) fail();
  const blocks = packet.split(/^## (PILOT-[AB])\n\n/m);
  if (blocks.length !== 5 || blocks[1] !== "PILOT-A" || blocks[3] !== "PILOT-B") fail();
  const passages = new Map([1, 3].map(i => [blocks[i], blocks[i+1].split("\n\n")[0]]));
  const seen = new Set();
  let unanswered = 0;
  for (const row of receipt.responses) {
    if (!hasKeys(row, ["pilot", "question", "answer", "evidence", "ambiguity", "distractors", "language"]) || !passages.has(row.pilot) || !Number.isInteger(row.question) || row.question < 1 || row.question > 3 || !text(row.ambiguity) || !text(row.distractors) || !text(row.language)) fail();
    const id = `${row.pilot}:${row.question}`;
    if (seen.has(id)) fail();
    seen.add(id);
    if (row.answer === null) {
      if (row.evidence !== null) fail();
      unanswered++;
    } else if (!["A", "B", "C"].includes(row.answer) || !text(row.evidence) || !passages.get(row.pilot).includes(row.evidence)) fail();
  }
  return { questions: seen.size, unanswered, status: "STRUCTURE_ONLY_NOT_APPROVED" };
}
