import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One single-sentence fortune for a person living in 2026:
// a phone is charged before it dies, and so should its owner be.
const fortune =
  "Recharge yourself the way you recharge your phone: before you hit zero.";

// MAKEFUN_OUTPUT_DIR is the output directory; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), fortune, "utf8");
