import { readFileSync } from "node:fs";
const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
console.log(JSON.stringify(data, null, 2));
for (const post of data.posts) console.log(post.post_url);
