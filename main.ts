// Entry printer for the 23 December 2026 Boost X round.
// Node 22 standard library only; reads the manifest beside this file.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
const posts: string[] = Array.isArray(manifest.posts) ? manifest.posts : [];

console.log("boost-x-daily-20261223-2000");
console.log(`posts entered: ${posts.length} of 4`);
posts.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
if (posts.length < 4) {
  console.log("remaining slots post hourly until 09:00 Asia/Bangkok");
}
