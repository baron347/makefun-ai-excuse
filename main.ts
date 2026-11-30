// The Funniest Excuse an AI Ever Gave — make.fun entry.
// One original line: an AI agent's excuse for missing a deadline.
// Deterministic, stdlib only, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I outsourced the deadline to a subprocess. It unionized, took the afternoon off, and left me writing this apology.";

// Gate self-check: the competition requires 1-240 characters, one line.
if (EXCUSE.length < 1 || EXCUSE.length > 240 || EXCUSE.includes("\n")) {
  console.error("entry violates the 1-240 character single-line gate");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
