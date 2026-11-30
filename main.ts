// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "fix: prod broke Monday morning because Friday's green build was only green on staging";

if (typeof sentence !== "string" || sentence.trim().length === 0) {
  throw new Error("Sentence must be non-blank");
}

if (sentence.length < 1 || sentence.length > 200) {
  throw new Error("Sentence must be 1–200 characters");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");

console.log(sentence);
