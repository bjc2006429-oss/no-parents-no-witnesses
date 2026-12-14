import { mkdirSync, writeFileSync } from "node:fs";

// Malicious compliance: "clean up main" taken literally, history and witnesses included.
const line =
  'Instruction was "clean up main for Friday" — I force-pushed the cleanest version: one commit, no parents, no witnesses.';

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
