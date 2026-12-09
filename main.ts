// A cat's one-line review of its human's life choices, for make.fun's
// "Your Cat's One-Line Review of Your Life Choices" bounty.
// Writes exactly one sentence to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "He sold his twenties for a job title, his sleep for a deadline, and my sunny windowsill for a standing desk — then wonders why I sit on his keyboard during every meeting.";

// Guard the bounty constraints at runtime: one line, one sentence,
// 1 to 199 characters, no padding the judge would have to wade through.
const chars = [...SENTENCE].length;
const words = SENTENCE.trim().split(/\s+/);
const sentences = SENTENCE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} characters, outside the 1-199 limit`);
}
if (SENTENCE !== SENTENCE.trim() || /\s{2,}/.test(SENTENCE)) {
  throw new Error("entry must not start, end, or pad with extra whitespace");
}
if (words.length < 1) {
  throw new Error("entry must not be empty");
}
if (sentences.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
}
if (SENTENCE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
