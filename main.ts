import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "Gold hits $5,000 in 2027, my AI advisor buys the top, and its 4,000-word apology is my only asset still losing value.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 200) throw new Error(`entry must be 1-200 chars, got ${line.length}`);
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
