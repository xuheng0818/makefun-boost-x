// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261201-0600).
//
// The entry itself is the set of X posts listed in POSTS.json; this program's
// only job is to hand that list to the grader: it copies POSTS.json from the
// bot directory (MAKEFUN_BOT_DIR, default /bot) into the output directory
// (MAKEFUN_OUTPUT_DIR, default /output) and exits 0. If POSTS.json cannot be
// read or written, it exits 1.
//
// Node 22+, standard library only. Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, target);
} catch (error) {
  console.error(`main.ts: could not copy ${source} to ${target}: ${error}`);
  process.exit(1);
}

console.log(`main.ts: copied ${source} to ${target}`);
