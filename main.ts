// Boost entry for @Naivenb666: four quote posts on @makefunai pool posts,
// each original liked, play codes included. This program validates POSTS.json
// and copies it to the output directory for grading.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`invalid post address: ${String(post)}`);
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
const handles = new Set(data.posts.map((p) => (p as string).split('/')[3]));
if (handles.size !== 1) {
  console.error('all posts must come from one X account');
  process.exit(1);
}
console.log(`entry ready: ${data.posts.length} posts from @${[...handles][0]}`);
