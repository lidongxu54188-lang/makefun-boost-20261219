import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_BOT_DIR || ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outputDir, { recursive: true });
const posts = JSON.parse(readFileSync(`${inputDir}/POSTS.json`, "utf8"));
if (!Array.isArray(posts.posts) || posts.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
copyFileSync(`${inputDir}/POSTS.json`, `${outputDir}/POSTS.json`);
for (const url of posts.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post URL: ${url}`);
  }
}
console.log(`boost entry: ${posts.posts.length} posts validated`);
