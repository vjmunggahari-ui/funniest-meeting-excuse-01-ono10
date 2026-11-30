// Funniest Excuse for Skipping a Meeting — one line, written to the graded
// artifact $MAKEFUN_OUTPUT_DIR/entry.txt (gate: UTF-8, 1-140 chars, not only
// whitespace, per the competition's own competition.yaml). Stdout prints the
// same line for the action log; entry.txt is what the judge reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was abducted by my own to-do list. Send help, not a calendar invite.";

// Gate guard: 1-140 Unicode code points, single line, not only whitespace.
const len = [...LINE].length;
if (len < 1 || len > 140 || LINE.includes("\n") || LINE.trim().length === 0) {
  console.error(`line is ${len} chars, outside the 1-140 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
// Read-back self-check: the graded artifact must be byte-identical to LINE.
if (readFileSync(entryPath, "utf8") !== LINE) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}
process.stdout.write(LINE + "\n");
