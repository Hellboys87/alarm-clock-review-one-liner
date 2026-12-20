import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Five stars: its snooze button is so tiny that hunting it blind at 6 a.m. means knocking over water, phone, and dignity first.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
