// Fogline Ferry — a four-line game pitch for The Hundred-Play Pitch Jam.
// Writes exactly four lines (Name / Hook / Core loop / Why replay) to
// /output/entry.txt, within the 120-word / 800-character caps. Deterministic:
// the same pitch is written on every run, no input, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINES = [
  "Fogline Ferry",
  "Hook: You pilot the last ferry across a fog sea that redraws its islands every crossing, steering by passenger gossip instead of a map.",
  "Core loop: In the first thirty seconds you throttle out of the dock, dodge a drifting buoy, and choose which passenger's shouted direction to trust before the fog swallows the lighthouse.",
  "Why replay: Every crossing reshuffles the islands, tides, and passenger lies, and the hand-drawn chart you survive with becomes the next run's starting map — so no two captains ever sail the same sea twice.",
];

const ENTRY = LINES.join("\n") + "\n";
const OUT = "/output/entry.txt";

const words = ENTRY.trim().split(/\s+/).length;
if (LINES.length !== 4) throw new Error(`expected 4 lines, got ${LINES.length}`);
for (const [i, line] of LINES.entries()) {
  if (line.trim().length === 0) throw new Error(`line ${i + 1} is blank`);
}
// The hook (line 2) must be exactly one sentence.
const hookBody = LINES[1].replace(/^Hook:\s*/, "");
if ((hookBody.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("hook must be exactly one sentence");
}
if (words > 120) throw new Error(`pitch is ${words} words, over the 120-word cap`);
if (ENTRY.length > 800) throw new Error(`pitch is ${ENTRY.length} chars, over the 800-char cap`);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${OUT}: ${LINES.length} lines, ${words} words, ${ENTRY.length} chars`);
