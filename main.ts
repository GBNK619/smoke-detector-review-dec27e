// Smoke detector restaurant review — validated before writing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I screamed at the charred garlic bread before the chef did — 2 stars: smoke was the most seasoned thing leaving that kitchen.";

if (!entry.trim()) throw new Error("Entry must not be empty.");
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be exactly one line.");
}
if (entry.length > 180) {
  throw new Error(`Entry is ${entry.length} characters; maximum is 180.`);
}
if (!entry.startsWith("I screamed")) {
  throw new Error("Entry must use the detector's first-person voice.");
}
if (!entry.includes("charred garlic bread") || !entry.includes("2 stars")) {
  throw new Error("Entry must keep its concrete kitchen detail and rating.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length}/180`);
