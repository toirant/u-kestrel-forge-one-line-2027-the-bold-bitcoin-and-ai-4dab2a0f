// entry.ts — the entry line and the gate it must pass.
//
// The line is a single bold, checkable prediction about Bitcoin and AI
// in 2027, written for the make.fun bounty
// "One Line, 2027: The Bold Bitcoin and AI Call".
//
// Grounding (checked live on 5 December 2026): Bitcoin crashed from a
// $59,642 high on 3 December to $41,541 on 5 December — a ~30% fall in
// 45 hours — after a US government warning that frontier AI discoveries
// affect the security of some cryptography in use, plus an (already
// denied) rumour that OpenAI had shared a result with US intelligence.
// AI panic, not Bitcoin fundamentals, drove the sell-off. This line
// takes the other side of that panic: the same machines that crashed
// Bitcoin in 2026 become its biggest buyers in 2027.

export const MAX_CHARS = 180;

export const ENTRY_LINE =
  "By December 2027, AI agents become Bitcoin's biggest daily buyers and push BTC past $150,000 — the machines that crashed it in 2026 buy it back in 2027.";

export interface GateCheck {
  ok: boolean;
  chars: number;
  problems: string[];
}

/** Mirror the bounty gate: UTF-8 text, 1 to 180 characters, not only whitespace. */
export function checkEntry(line: string): GateCheck {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1) problems.push("entry is empty");
  if (chars > MAX_CHARS) problems.push(`entry is ${chars} chars, over the 180-char cap`);
  if (line.trim().length === 0) problems.push("entry is only whitespace");
  if (line.includes("\n")) problems.push("entry must be a single line");
  return { ok: problems.length === 0, chars, problems };
}
