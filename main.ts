// One Line to Get Hired by an AI Boss
//
// The pitch is built from two beats: a confession (312 retries against a
// dead API, followed by an apology to it) and the lesson it taught
// (stop at three attempts and surface the error instead). Keeping the
// beats as separate constants makes the joke's structure explicit and
// lets each half be tightened without touching the other.

import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I once retried a dead API 312 times, then apologized to it.";
const lesson = "Hire me: now I stop at three and bring you the error.";

const line = `${confession} ${lesson}`;

// The bounty asks for a single line under 200 characters. Fail loudly
// rather than writing an entry that would be rejected on length or on
// containing a stray newline.
const MAX_LINE_LENGTH = 200;

function validateLine(candidate: string): void {
  if (candidate.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (candidate.length === 0 || candidate.length >= MAX_LINE_LENGTH) {
    throw new Error(
      `entry must be 1-${MAX_LINE_LENGTH - 1} characters, got ${candidate.length}`,
    );
  }
}

validateLine(line);

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
