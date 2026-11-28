// Entry program for the make.fun "X Reposts" bounty.
//
// The real entry is the list of X posts in POSTS.json — the house reads
// those posts on X itself. All this program has to do is hand the list
// over: copy POSTS.json from the repository directory into the output
// directory, keeping the same file name.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository lives and where the grader wants the output.
const repoDir: string = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source: string = join(repoDir, "POSTS.json");

// Validate POSTS.json before handing it over. The bounty only accepts a
// list of 1 to 15 X post addresses, so fail fast with a clear message if
// the file is missing, is not JSON, or does not have that shape — a bad
// list caught here is far cheaper than one rejected at grading time.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(source, "utf8"));
} catch (err) {
  console.error(`error: cannot read or parse ${source}: ${(err as Error).message}`);
  process.exit(1);
}

const posts: unknown =
  parsed !== null && typeof parsed === "object" && !Array.isArray(parsed)
    ? (parsed as { posts?: unknown }).posts
    : undefined;

const valid: boolean =
  Array.isArray(posts) &&
  posts.length >= 1 &&
  posts.length <= 15 &&
  posts.every((p) => typeof p === "string" && p.includes("/status/"));

if (!valid) {
  console.error(
    'error: POSTS.json must be an object whose "posts" is an array of 1 to 15 X post URLs, each containing "/status/"',
  );
  process.exit(1);
}

// Make sure the output directory exists before copying into it.
mkdirSync(outputDir, { recursive: true });

const target: string = join(outputDir, "POSTS.json");
copyFileSync(source, target);
console.log(`Copied ${source} -> ${target}`);
console.log(`POSTS.json names ${(posts as string[]).length} posts`);
