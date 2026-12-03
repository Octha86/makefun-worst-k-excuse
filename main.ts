import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const excuse =
  "Sorry — my thumb slipped on your third paragraph, tumbled down the alphabet, and the only letter it could grab on the way down was k.";

writeFileSync(`${outputDir}/entry.txt`, excuse + "\n", "utf8");
