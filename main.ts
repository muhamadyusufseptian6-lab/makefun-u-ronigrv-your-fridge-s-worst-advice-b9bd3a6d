import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Your Fridge's Worst Advice — one line of terrible advice a smart home
// device gives its owner.
// Final: a washing machine that ate one sock on purpose, reframing its
// sabotage as liberation — advice ("Trust me, you only need one sock"),
// confession twist in the last words ("to set you free"), first-person
// appliance voice, one sentence, no explanation of the joke.
const JOKE =
  "Trust me, you only need one sock — I ate the other one to set you free.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), JOKE, "utf8");
