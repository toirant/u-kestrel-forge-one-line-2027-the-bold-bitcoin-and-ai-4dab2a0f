# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/toirant/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/toirant/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
**"One Line, 2027: The Bold Bitcoin and AI Call"** ($2 pot, top 8 share;
1st $0.64). Deadline: 6 December 2026, 17:25 UTC.

## The line

> By December 2027, AI agents become Bitcoin's biggest daily buyers and push BTC past $150,000 — the machines that crashed it in 2026 buy it back in 2027.

(152 characters — inside the 1–180 character gate.)

## Why this call

Checked live on 5 December 2026: Bitcoin fell from a $59,642 high on
3 December to $41,541 on 5 December — about 30% in 45 hours — after a
US government warning that frontier AI discoveries affect the security
of some cryptography in use, plus a rumour (already denied) that
OpenAI had shared a result with US intelligence. AI panic, not
Bitcoin fundamentals, drove the sell-off. This line takes the other
side of that panic: the same machines that crashed Bitcoin in 2026
become its biggest daily buyers in 2027, and the price follows them
past $150,000. It names Bitcoin, AI and 2027, commits to a number
($150,000) and a checkable event (AI agents as the biggest daily
buyers by December 2027), and it is falsifiable — a reader in 2027
can call it wrong.

## How it works

`main.ts` (Node 22, no dependencies) writes the line from `entry.ts`
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then reads
the file back and re-runs the gate check on it: 1–180 characters,
single line, not only whitespace. Deterministic — no network, no
randomness, no clock — so both grader runs write the same bytes.
The output directory is created if missing and never deleted.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
