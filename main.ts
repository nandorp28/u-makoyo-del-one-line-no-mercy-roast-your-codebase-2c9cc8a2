import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I pushed a one-line typo fix Friday at 5 p.m., and by 5:04 my checkout page was apologizing to 40,000 customers in a language I don't speak.";

// The gate: /output/entry.txt must be UTF-8 text of 1-180 chars, not
// only whitespace. Fail loudly here instead of shipping an invalid entry.
if (line.length < 1 || line.length > 180 || !line.trim()) {
  throw new Error(`entry is ${line.length} chars, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
