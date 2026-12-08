// One Line, Anyone: Advice for a Fresh Start
// Writes a single sentence of advice for someone starting over to entry.txt
// in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
// Node 22+, stdlib only, deterministic, no network, no external binaries.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Finish one small thing today \u2014 a drawer, a call, a walk \u2014 and let that finished thing prove you can begin again.";

// The gate requires UTF-8 text of 1 to 120 characters, not only whitespace,
// a single line. Validate the sentence before writing anything.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`sentence must be 1-120 characters, got ${chars.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("sentence must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("sentence must be a single line");
}
for (const ch of LINE) {
  if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
    throw new Error("sentence must not contain control characters");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte identity: what the grader reads must be
// exactly the validated sentence, no more and no less.
const readBack = readFileSync(outPath);
const expected = Buffer.from(LINE, "utf8");
if (!readBack.equals(expected)) {
  throw new Error(
    `read-back mismatch: wrote ${expected.length} bytes, read ${readBack.length} bytes`,
  );
}
