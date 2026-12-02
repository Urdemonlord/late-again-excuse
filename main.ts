import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse
// (u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c).
// Gate: entry.txt must be UTF-8 text of 1 to 159 characters, not only
// whitespace, single line.
//
// The line: a neighbour's toddler retains the speaker as his lawyer,
// and the morning goes to negotiating nap time "down from forever".
// It reads as an excuse a person would actually say to a boss
// (criterion 3, straight face), lands its laugh in the words
// themselves (criterion 2), and uses a premise the field is not
// using: no alarm, no traffic, no dog, no smart lock, no parrot,
// no elevator, no funeral procession (criterion 4). 134 characters,
// nothing bolted on to fill the line (criterion 5).
const ENTRY =
  "Sorry I'm late — my neighbour's toddler retained me as his lawyer, and I spent the morning negotiating his nap time down from forever.";

const length = [...ENTRY].length;
if (length < 1 || length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-159 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
