// Lists the quote posts entered in the 23 December 2026 Boost X round.
// The manifest lives beside this file; nothing here touches the network.
// Plain Node 22, standard library only.

import { readFileSync } from "node:fs";

const manifestUrl = new URL("./POSTS.json", import.meta.url);
const parsed = JSON.parse(readFileSync(manifestUrl, "utf8")) as {
  posts?: unknown;
};

const entries = Array.isArray(parsed.posts) ? parsed.posts : [];
const links = entries.filter(
  (entry): entry is string => typeof entry === "string" && entry.length > 0,
);

if (links.length === 0) {
  console.error("POSTS.json is empty, nothing to list.");
  process.exit(1);
}

console.log(`Boost X round of 23 Dec 2026 on make.fun: ${links.length} post(s)`);
links.forEach((link, position) => {
  console.log(`${position + 1} -> ${link}`);
});
