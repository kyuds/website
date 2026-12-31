import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content/blog");
const FIELDS = ["title", "date", "url", "site", "draft"];

// Every file in content/blog is one post, of one of two types:
//
//   local     Written here. The text below the --- block is served at /blog/<slug>.
//   external  Published elsewhere. Has a `url`, the `site` it is on, and no text; the
//             blog links out to it.
//
// Both share { type, slug, title, date, draft, href }. A local post adds `body`
// (Markdown), an external one adds `site` (its name).
//
// Mistakes throw, so a broken post fails the build instead of going live.
function readPost(file) {
  const fail = (why) => {
    throw new Error(`content/blog/${file}: ${why}`);
  };

  const slug = file.slice(0, -".md".length);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail("file name must be lowercase words joined by hyphens, like my-post.md");
  }

  const { fields, body } = parse(fs.readFileSync(path.join(DIR, file), "utf8"), fail);
  const { title, date, url, site, draft = "false" } = fields;
  if (!title) fail("missing title");
  if (!isDate(date)) fail("date must be a real date written as YYYY-MM-DD");
  if (draft !== "true" && draft !== "false") fail("draft must be true or false");

  const post = { slug, title, date, draft: draft === "true" };

  if (url === undefined) {
    if (site !== undefined) fail("has a site but no url; an external post needs both");
    if (!body) fail("has no text; write the post below the --- block, or add a url");
    return { ...post, type: "local", href: `/blog/${slug}`, body };
  }
  if (!/^https?:\/\//.test(url) || !URL.canParse(url)) fail("url must be a full https:// address");
  if (body) fail("has both a url and text; an external post is only the --- block");
  if (!site) fail("missing site, the name shown after \"Written on\"");
  return { ...post, type: "external", href: url, site };
}

// Splits a file into its `key: value` lines and the text below them.
function parse(text, fail) {
  const match = text
    .replace(/^\uFEFF/, "")
    .match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/);
  if (!match) fail("must start with a --- block containing title and date");

  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [, key, value] = line.match(/^(\w+):\s*(.*?)\s*$/) ?? [];
    if (!FIELDS.includes(key)) fail(`cannot use "${line}"; allowed fields: ${FIELDS.join(", ")}`);
    fields[key] = value.replace(/^(["'])(.*)\1$/, "$2");
  }
  return { fields, body: match[2].trim() };
}

function isDate(date) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

// Both types, newest first. Drafts show up in `npm run dev` only.
export function getPosts() {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .filter((post) => !post.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

// Only the posts that have a page on this site.
export function getLocalPosts() {
  return getPosts().filter((post) => post.type === "local");
}

export function formatDate(date, options) {
  return new Date(date).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
}
