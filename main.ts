// Entry for the make.fun bounty "Late Again: The One-Line Excuse-Off"
// (slug u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef).
//
// Writes a single line — the funniest single excuse for arriving late —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node,
// no network at grading time. The line is a fixed string written by this
// program; nothing is read from the network, the environment, or any file
// outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a negotiation with the alarm clock that ran an hour over.
// Plausible enough to say out loud, absurd enough to laugh at — the five
// minutes you asked for somehow became sixty, and the alarm took the blame.
const ENTRY =
  "My alarm and I had a serious talk this morning, and we both agreed I deserved five more minutes — it just took an hour to convince it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
