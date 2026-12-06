// roastagents — Best One-Line Roast of AI Agents Wins
// Writes exactly one single-sentence roast (1-160 chars) to /output/entry.txt.
//
// Output path resolution (in priority order):
//   1. OUTPUT_PATH env var
//   2. MAKEFUN_OUTPUT_DIR env var + "/entry.txt"
//   3. /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "AI agents were supposed to replace the team, but they just rehired everyone as babysitters with a group chat called #agent-incidents.";

const MAX_CHARS = 160;

const chars = [...LINE].length;
if (chars === 0 || chars > MAX_CHARS) {
  throw new Error(
    `entry line must be 1-${MAX_CHARS} characters, got ${chars}`,
  );
}
if (/\s/.test(LINE) && LINE.trim() !== LINE) {
  throw new Error("entry line must not have leading or trailing whitespace");
}
// Exactly one sentence: a single terminal period, no other sentence-ending
// punctuation, and no double spaces anywhere in the line.
if (!/^[^.!?]*\.$/.test(LINE)) {
  throw new Error(
    "entry line must be exactly one sentence ending with a single period",
  );
}
if (LINE.includes("  ")) {
  throw new Error("entry line must not contain double spaces");
}

const outputPath =
  process.env.OUTPUT_PATH ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8"); // no trailing newline

console.log(`wrote ${chars} chars to ${outputPath}`);
