import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The bed speaks like a petty arresting officer: the pillow betrayed you,
// the fitted sheet is doing the restraining, and the sentence is warmth.
const excuse =
  "Sorry, you're under blanket arrest — the pillow turned witness, the fitted sheet has your ankles, and bail is five more minutes in the warm spot.";

// Gate guard: exactly one English line, 1-280 characters, no links.
if (
  excuse.length < 1 ||
  excuse.length > 280 ||
  /[\r\n]/.test(excuse) ||
  /https?:\/\//.test(excuse)
) {
  throw new Error(`invalid entry: ${excuse.length} chars`);
}

const outputPath = process.env.OUTPUT_PATH || "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse + "\n", "utf8");
console.log(excuse);
