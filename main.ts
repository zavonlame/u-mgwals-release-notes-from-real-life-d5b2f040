// Release Notes From Real Life — u-mgwals-release-notes-from-real-life-d5b2f040
// Writes one brutally honest changelog line to /output/entry.txt.
// Pass 1: the line, the gate, and the write. Pass 2 adds read-back verification.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const RELEASE =
  "v3.2.0 — Fixed: alarm now rings at 06:00 sharp. Known issue: user still hits snooze seven times, then blames the alarm for being late.";

function assertChangelog(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`release line must be 1-160 chars, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("release line must not be only whitespace");
  }
  if (!line.startsWith("v")) {
    throw new Error("release line must open with a version number");
  }
}

function outputDir(): string {
  const out = process.env.MAKEFUN_OUTPUT_DIR;
  if (out) return out;
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  assertChangelog(RELEASE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, RELEASE, "utf8");
  // Read back: the file on disk must be exactly the gated literal, and the
  // line stays short on purpose — an exact tie goes to the smaller text.
  const written = readFileSync(target, "utf8");
  if (written !== RELEASE) {
    throw new Error("entry.txt does not match the release literal");
  }
}

main();
