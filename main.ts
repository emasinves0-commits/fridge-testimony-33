import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge overheard the brother's affair through the kitchen wall and,
// being a cold-storage appliance with a long memory, is keeping the
// secret at 33 degrees until somebody asks it to testify.
const entry =
  "Heard your brother's affair through the wall. Storing it at 33° for testimony.";

const limit = 139;
if (entry.trim().length === 0 || entry.length > limit) {
  throw new Error(`entry must be 1-${limit} characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must stay on one line");
}
// Two short beats: what the fridge overheard, then the cold-storage
// punchline. Both sentence marks must be present and nothing may trail
// after the testimony.
const beats = entry.split(". ");
if (beats.length !== 2 || !entry.endsWith("for testimony.")) {
  throw new Error("entry must keep its two-beat complaint shape");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
