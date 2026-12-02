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

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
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

// Read the written file back and validate it before reporting success: it
// must be a JSON object whose "posts" is an array of 1-4 strings, each an
// https://x.com/<handle>/status/<numeric id> URL. Any failure is fatal.
const POST_URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

let written: unknown;
try {
  written = JSON.parse(readFileSync(target, "utf8"));
} catch (error) {
  console.error(`main.ts: ${target} is not valid JSON: ${error}`);
  process.exit(1);
}

if (typeof written !== "object" || written === null || Array.isArray(written)) {
  console.error(`main.ts: ${target} must contain a JSON object with a "posts" array`);
  process.exit(1);
}

const posts = (written as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error(
    `main.ts: "posts" must be an array of 1-4 post URLs, got ${
      Array.isArray(posts) ? `${posts.length} entries` : typeof posts
    }`,
  );
  process.exit(1);
}

for (const post of posts) {
  if (typeof post !== "string" || !POST_URL_PATTERN.test(post)) {
    console.error(`main.ts: invalid post URL in "posts": ${JSON.stringify(post)}`);
    process.exit(1);
  }
}

console.log(`main.ts: validated ${target}: ${posts.length} post(s) written`);
