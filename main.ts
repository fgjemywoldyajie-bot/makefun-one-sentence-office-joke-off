// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// One sentence: the open-door policy means everyone watches you pretend to work.
// Voice: the office comedian timing the compile.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "Our office has an open-door policy, which mostly means everyone can watch me pretend to work while my code compiles for the third time today.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
