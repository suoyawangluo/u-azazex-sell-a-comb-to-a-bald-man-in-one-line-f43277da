// Sell a Comb to a Bald Man in One Line — the hand-in program.
// Node 22, standard library only. Deterministic: it always writes the same
// single sales line, so both grader runs produce the identical entry.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch: price first, then the mismatch itself does the selling.
// A comb that is never once used never wears out — so for a bald man it is
// the last comb he will ever buy. Conviction first, timing second, no filler.
const LINE =
  "For just $2, sir, this comb will never snag, never snap, never wear out — on you it will never once be used, so it's the last comb you'll ever buy.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here exactly as the sealed scorer states it:
// UTF-8 text of 1 to 199 characters, not only white space, a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, must be 1-199`);
}
if (LINE.trim().length === 0) {
  throw new Error('entry is only white space');
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`wrote entry.txt (${chars} characters)`);
console.log(LINE);
