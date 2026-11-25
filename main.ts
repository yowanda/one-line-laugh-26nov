import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I finally organized my life into folders, then spent three hours looking for the folder called 'My Life'.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} fails the 1-140 character gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Deterministic byte-exact write: exactly the entry text, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), Buffer.from(LINE, "utf8"));
