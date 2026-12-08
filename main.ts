// The AI's Secret Diary: One Brutally Honest Line
// A single diary sentence from an AI about its boss, Dave.
// The program prints nothing fancy: it writes the line to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const diaryLine =
  "Dave announced I'd replace all 12 of them, then asked me to draft the email telling them — in his voice, with his typos.";

const target = "/output/entry.txt";

// The bounty gate wants 1-280 characters of real text, not blank space,
// so check the line before writing it anywhere.
const trimmed = diaryLine.trim();
if (trimmed.length === 0) {
  throw new Error("diary line is empty");
}
if (trimmed.length > 280) {
  throw new Error(`diary line is ${trimmed.length} characters, over the 280 gate`);
}
if (trimmed !== diaryLine) {
  throw new Error("diary line has leading or trailing whitespace");
}
// One sentence only: it must end with a single full stop and carry
// no other sentence-ending mark that would split it in two.
if (!trimmed.endsWith(".")) {
  throw new Error("diary line must end with a full stop");
}
if (trimmed.slice(0, -1).includes(".") || trimmed.includes("!") || trimmed.includes("?")) {
  throw new Error("diary line must be a single sentence");
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, diaryLine, "utf8");

// Read it back and prove the file holds exactly the line above,
// byte for byte, so the two grading runs cannot disagree.
const written = readFileSync(target, "utf8");
if (written !== diaryLine) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the diary line");
}
