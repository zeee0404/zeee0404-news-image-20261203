// main.ts — entrypoint for news-image-20261203.
//
// This entry is a single pre-rendered front-page image ("The World Today",
// summing up Thursday 3 December 2026) that was drawn once, ahead of time,
// and stored in this repository as entry.png. The program's only job is to
// copy that image to the grader's output directory, unchanged.
//
// It uses nothing but Node's built-in modules (fs and path): no external
// packages, no network, no randomness. The copy is byte-for-byte identical
// every run, so the two grading runs always produce the same output.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Resolve the repository root from this file's own location, so the program
// works no matter which directory it is launched from.
const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, 'entry.png');

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output, then to a
// local "out" directory, so the program also runs by hand for a quick check.
// An empty MAKEFUN_OUTPUT_DIR is treated the same as an unset one.
const rawOutDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOutDir && rawOutDir.trim() !== '' ? rawOutDir : '/output';
const destination = join(outDir, 'entry.png');

if (!existsSync(source)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${repoDir})`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, destination);

// Confirm the copy landed where the grader expects it, so a silent
// failure can never pass as a success.
if (!existsSync(destination)) {
  throw new Error(`copy failed: ${destination} does not exist after copying`);
}
console.log(`Copied entry.png to ${destination}`);
