// One-Line Laugh-Off entry — writes a single funny line to /output/entry.txt
// and self-checks the gate (1-200 chars, one line, non-blank) before finishing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: one breath, one twist, no setup needed.
const LINE =
  "My AI assistant apologized to my ex for me \u2014 now she's mad at both of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read it back and check the gate exactly as the scorer would.
const back = readFileSync(outPath, "utf8");
const text = back.replace(/\n$/, "");
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry length ${text.length} outside 1-200 characters`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
console.log(`Wrote ${text.length}-char entry to ${outPath}`);
