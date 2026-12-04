import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry for make.fun's "One Pan, One Perfect Omelette" bounty:
// one complete omelette recipe as plain text — exact amounts, timed steps
// with heat levels, two variations, and three tips for fluffy and golden,
// never rubbery. The gate allows 1 to 1000 characters, so the text is kept
// just under the limit and the length is checked here before writing.
const entry = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "entry.txt"),
  "utf8",
).trim();

if (!entry) {
  throw new Error("entry must not be empty");
}
if (entry.length > 1000) {
  // The recipe is exactly 998 characters after trim (entry.txt is 999
  // bytes including its trailing newline), leaving 2 characters of
  // headroom under the 1–1000 gate — do not pad the text any further.
  throw new Error(`entry must be at most 1000 characters, got ${entry.length}`);
}

// The grader reads /output/entry.txt; print the recipe too so a stdout
// capture sees it.
const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
} catch {
  // No /output outside the grading sandbox; stdout still carries the entry.
}

console.log(entry);
