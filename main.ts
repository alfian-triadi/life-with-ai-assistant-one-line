// One-liner entry: daily life with an AI assistant.
// The whole joke lives in a single string; the rest is just plumbing
// to get it onto disk (for the grader) and onto stdout (for humans).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_LINE =
  "My AI assistant knows my calendar, my passwords, and my secrets, yet still asks, 'How can I help?' like we just met.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_LENGTH = 140;

function checkLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_LENGTH) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_LENGTH} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
}

function persist(line: string): void {
  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    writeFileSync(OUTPUT_FILE, line + "\n", "utf8");
  } catch (err) {
    // Running locally without permission to create /output is expected
    // and stays quiet; anything else is worth a warning on stderr,
    // since in the grading environment a failed write means no entry.
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "EACCES" && code !== "EPERM" && code !== "EROFS") {
      console.error(`warning: could not write ${OUTPUT_FILE}: ${String(err)}`);
    }
  }
}

checkLine(ENTRY_LINE);
persist(ENTRY_LINE);
console.log(ENTRY_LINE);
