import { readFileSync } from "node:fs";

// Boost X entry: POSTS.json lists the quote-post(s) entered in the
// make.fun "Boost make.fun's newest posts on X" competition.
const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post URL");
}

console.log(JSON.stringify(data, null, 2));
for (const post of data.posts) {
  console.log(post);
}
