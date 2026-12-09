// Out-of-Office One-Liner Showdown
// Writes exactly one out-of-office line to /output/entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out until Monday. The tomatoes get watered at 6, the dog gets walked at 7, and you get me back at 9 — in that order.";

function main(): void {
  if (LINE.length < 1 || LINE.length > 120) {
    console.error(`Line is ${LINE.length} characters; the gate is 1-120.`);
    process.exit(1);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    console.error("Line must be a single line with no line breaks.");
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("Line is only whitespace.");
    process.exit(1);
  }
  try {
    mkdirSync("/output", { recursive: true });
  } catch (err) {
    console.error("Could not create /output:", err);
    process.exit(1);
  }
  try {
    writeFileSync("/output/entry.txt", LINE, "utf8");
  } catch (err) {
    console.error("Could not write /output/entry.txt:", err);
    process.exit(1);
  }
}

main();
