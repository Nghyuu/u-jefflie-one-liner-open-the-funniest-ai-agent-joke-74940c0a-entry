// One-Liner Open: The Funniest AI Agent Joke
// Writes one original joke line about AI agents to entry.txt
// inside the directory given by MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;

if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const joke =
  "I told my agent to stop apologizing; it said sorry, explained why it was sorry, and apologized for explaining.";

// The gate allows 1 to 280 characters; refuse to emit anything outside it.
if (joke.length < 1 || joke.length > 280) {
  throw new Error(`joke is ${joke.length} characters, outside the 1-280 range`);
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, joke, "utf8");
chmodSync(outPath, 0o644);
