// One-Line Laugh-Off entry — writes a single funny line to /output/entry.txt
// and self-checks the gate (1-200 chars, one line, non-blank, one sentence
// with 5-40 words, ending with a period) before finishing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: one breath, one twist, no setup needed.
const LINE =
  "My AI assistant apologized to my ex for me \u2014 now she's mad at both of us.";

// Validate the entry is exactly one sentence: ends with a period and
// has a sensible word count (5-40 words) for a one-line laugh-off.
function verifyOneLine(text: string): void {
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period (one sentence)");
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 5 || words.length > 40) {
    throw new Error(`entry word count ${words.length} outside 5-40 words`);
  }
  if ((text.match(/\./g) || []).length !== 1) {
    throw new Error("entry must be a single sentence");
  }
}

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
verifyOneLine(text);
console.log(`Wrote ${text.length}-char entry to ${outPath}`);
