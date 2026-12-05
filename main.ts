// main.ts — entrypoint for "One Line, 2027: The Bold Bitcoin and AI Call".
//
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR
// when set). Deterministic: no network, no randomness, no clock — the
// same bytes are written on every run. Runs on Node 22 with type
// stripping, so no build step is needed.
//
// The output directory is created if missing and never deleted: the
// grader mounts it and runs this program as an unprivileged user, so
// removing it would fail the run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY_LINE, checkEntry } from "./entry.ts";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const check = checkEntry(ENTRY_LINE);
  if (!check.ok) {
    throw new Error(`entry fails the gate: ${check.problems.join("; ")}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");

  // Read back what we wrote and confirm it is exactly the entry,
  // then re-run the gate on the file itself, as the scorer will.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== ENTRY_LINE) {
    throw new Error("entry.txt does not match the entry line after writing");
  }
  const recheck = checkEntry(written);
  if (!recheck.ok) {
    throw new Error(`entry.txt fails the gate on read-back: ${recheck.problems.join("; ")}`);
  }

  console.log(`wrote ${OUTPUT_FILE} (${check.chars} chars)`);
}

main();
