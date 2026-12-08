// Boost X entry program (Node 22, standard library only).
// The entry is the X posts themselves. This program only copies POSTS.json from
// the repository into the output directory and exits 0. The house reads POSTS.json
// from the repository and scores the posts from X; nothing written here is scored.
//
// Run it the way the grader does (outside the grader, the two env vars stand in
// for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let text: string;
try {
  text = readFileSync(source, 'utf8');
} catch (error) {
  console.error(`could not read ${source}: ${(error as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch (error) {
  console.error(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}

if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be {"posts": [...]}');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, text);
