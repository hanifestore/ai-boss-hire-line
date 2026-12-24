import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I once retried a dead API 312 times, then apologized to it. Hire me: now I stop at three and bring you the error.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
