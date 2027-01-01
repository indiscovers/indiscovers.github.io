import { readFileSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";

const posts = JSON.parse(readFileSync("content/posts.json", "utf8"));
const destinations = new Map([
  ["TikTok", /^https:\/\/(?:(?:www\.|m\.)?tiktok\.com\/(?:@indiscoverss\/(?:video|photo)\/[0-9]+|t\/[A-Za-z0-9]+)|(?:vm|vt)\.tiktok\.com\/[A-Za-z0-9]+)\/?(?:[?#].*)?$/],
  ["X", /^https:\/(?:\/(?:www\.)?(?:x|twitter)\.com)\/(?:indiscovers|i(?:\/web)?)\/status\/[0-9]+\/?(?:[?#].*)?$/],
]);

if (!Array.isArray(posts)) throw new Error("Expected a list of posts");
for (const [index, post] of posts.entries()) {
  const { visible, title, platform, url, position, image } = post;
  const fail = (field) => { throw new Error(`Invalid post #${index + 1}: ${field}`); };
  if (typeof visible !== "boolean") fail("visible");
  for (const lang of ["id", "en"]) {
    if (typeof title?.[lang] !== "string" || !title[lang].trim()) fail(lang);
  }
  if (typeof url !== "string" || !destinations.get(platform)?.test(url)) fail("url");
  if (!Number.isFinite(position) || position < 0 || position > 100) fail("position");
  if (typeof image !== "string" || !/^\/uploads\/[^\\?#%:]+\.(png|jpe?g|webp|avif|gif)$/i.test(image)) fail("image");
  const file = resolve("public", image.slice(1));
  if (!file.startsWith(resolve("public/uploads") + sep) || !statSync(file).isFile()) fail("image");
}
