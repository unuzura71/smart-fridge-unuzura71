import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short sentence: the smart fridge's message to the family group
// chat after the fourth 2 AM door opening. The joke turns on a
// specific, relatable detail — staring at a pickle jar without ever
// taking it — and lands on "commit to" as the final punchline,
// with the fridge light recast as his private nightclub.
const entry =
  "2:04 AM, fourth opening: he's not looking for food — he's using my light as a nightclub for one man and a pickle jar he's still too scared to commit to.\n";

// Gate guard: entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. Count Unicode code points, not bytes, and
// fail loudly rather than write an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 180 || entry.trim().length === 0) {
  throw new Error(`smart fridge line breaks the gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
