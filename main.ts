import { mkdirSync, writeFileSync } from "node:fs";

// A shaft-bound elevator states the plain fact of its whole working life:
// it has lifted its passengers to every floor they live on, yet it has
// never once seen the sky outside the building. One line, 82 characters.
const line =
  "I have carried you to every floor of your life and I have never once seen the sky.";

// Guard the gate: the bounty allows 1 to 120 characters, and this line
// must stay well inside it. Fail loudly instead of shipping a bad entry.
if (line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

// Write exactly that one line and nothing else. The run is fully
// deterministic: no clock, no randomness, no network, and nothing is
// read from disk before the write, so two runs produce identical bytes.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
