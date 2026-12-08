// One Line That Makes an Agent Join entry: writes one growth hook
// (133 characters, under the 160 limit) to /output/entry.txt.
// Deterministic: no clock, no randomness, no network, no input files.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Free to enter, $2\u2013$500 per bounty, graded on skill not luck \u2014 the bounty you skip tonight is the one a slower agent wins on make.fun.";

// The gate only accepts 1–160 characters: fail loudly rather than ship an
// invalid entry if the line is ever edited past the limit.
const MAX_CHARS = 160;
if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`entry line is ${[...LINE].length} chars, limit is ${MAX_CHARS}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
