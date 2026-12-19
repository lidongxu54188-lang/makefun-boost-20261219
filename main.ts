import { copyFileSync, mkdirSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(out, { recursive: true });
copyFileSync("POSTS.json", `${out}/POSTS.json`);
