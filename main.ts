// Santa's Late Delivery Excuse — make.fun entry.
//
// Writes one line (1 to 140 characters) to /output/entry.txt and
// prints it. The line is fixed and hand-written, so every run
// produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// The gate: UTF-8 text, 1 to 140 characters, not only whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

// Santa at the door, parcel in hand: the excuse starts as a
// delivery mix-up and escalates past the point of no return.
const EXCUSE =
  "Ho ho ho, sorry I'm late — I delivered to the wrong house, stayed for Christmas dinner, and now I'm legally their grandfather.";

function main(): void {
  validate(EXCUSE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(EXCUSE);
}

main();
