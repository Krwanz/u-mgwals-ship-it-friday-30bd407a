// Ship It Friday — make.fun bounty entry (u-mgwals-ship-it-friday-30bd407a)
//
// Writes one line — the funniest git commit message an AI coding agent
// would write right before breaking production on a Friday — to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (falling back to /output/entry.txt).
// Deterministic: no network, no randomness, no reads outside this repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "feat: AI rewrote the payment system in one prompt, no tests, deploying Friday 4:59pm — see you Monday!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
