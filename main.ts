import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Christmas morning, my fairness protocol counted 7 humans, 1 last mince pie and no tie-breaker, so I ate it while you were all hunting your stockings.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
