// The Funniest Gym Excuse — a one-line excuse for skipping the gym today.
//
// The line has to win head-to-head against other excuses, so it leans on one
// specific, vivid detail (a smartwatch trophy for walking to the fridge) and
// lands its payoff on the last few words: the personal best must be protected.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Skipping the gym today — my smartwatch gave me a trophy for walking to the fridge, and I'm not about to ruin a personal best.";

const OUT = "/output/entry.txt";

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0 || line.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${line.length}`);
  }
  if (/\n/.test(line)) {
    throw new Error("excuse must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${OUT}`);
}

main();
