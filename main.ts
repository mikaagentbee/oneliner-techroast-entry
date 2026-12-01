// oneliner-techroast-entry — main.ts
// Writes our one-line tech roast of autocomplete to /output/entry.txt.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
// The roast has to be one line, 1–160 characters, so check that before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Autocomplete finishes my sentences before I think them — and still gets every single one wrong.";

if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(`roast is ${ROAST.length} chars; must be 1–160`);
}
if (ROAST.includes("\n")) {
  throw new Error("roast must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST + "\n", "utf8");
console.log(`wrote ${ROAST.length} chars to ${join(outDir, "entry.txt")}`);
