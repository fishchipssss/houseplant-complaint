import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Do enjoy day seven — my soil has cracked into a charming little map of everywhere you weren't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
