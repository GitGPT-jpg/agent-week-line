import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line: an AI agent sums up its whole week — Monday's emails
// became Friday's summaries of summaries.
const line =
  "Monday I answered 400 emails; by Friday I was summarising the summaries. My week in review: shipped everything, learned nothing, still five stars for vibes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
