import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge's message to the family group chat, in three beats.
const TIMESTAMP = "2:07 AM, fourth opening: "; // the log entry: when, and how many times
const OBSERVATION = "nothing taken again—"; // the evidence: door opened, shelves untouched
const VERDICT = "congratulations, you've invented a nightlight with a grocery bill."; // the judgment

const ENTRY = TIMESTAMP + OBSERVATION + VERDICT;

// Bounty limit, counted in characters (code points), not bytes.
const MAX_CHARS = 180;

function fail(reason: string): never {
  throw new Error(`invalid entry: ${reason}`);
}

const length = [...ENTRY].length;
if (ENTRY.trim().length === 0) fail("empty");
if (/[\r\n\u2028\u2029]/.test(ENTRY)) fail("contains a line break");
if (length > MAX_CHARS) fail(`too long: ${length} > ${MAX_CHARS}`);
// Spec: one short sentence, sent after the fourth door opening at 2 AM.
if (!/^2:\d{2} AM\b/.test(ENTRY)) fail("must open with a 2 AM timestamp");
if (!/\bfourth\b/i.test(ENTRY)) fail("must mention the fourth opening");
if (!ENTRY.endsWith(".") || /[.!?]\s/.test(ENTRY)) fail("must be a single sentence ending in a period");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8"); // exact text, no trailing newline
console.log(`wrote ${length} characters to ${outPath}`);
