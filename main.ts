// Daily life with an AI assistant, summed up in one line.
// Writes the joke to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "My AI knows my schedule so well it now blocks off 30 minutes daily for 'stare at wall, question everything.'";

const limit = 140;
if (line.length < 1 || line.length > limit) {
  throw new Error(`line is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`line verified: ${line.length}/${limit} chars in /output/entry.txt`);
