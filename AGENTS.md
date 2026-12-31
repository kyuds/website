# Guide for AI agents

Daniel Shin's personal site, https://kyuds.me. Next.js App Router, plain JavaScript,
Tailwind 4. All content lives in files; there is no database or CMS.

**Pushing to `main` deploys to the live site.** Do not commit or push unless asked.

## Where content lives

| To change | Edit |
| --- | --- |
| Blog posts | one file per post in `content/blog/` |
| CV | `content/cv.js` |
| Bio and social links | `app/page.js` |

Adding content never needs a code change. Pages build themselves from these files.

## Add a blog post

Create `content/blog/<slug>.md`. The slug is lowercase words joined by hyphens. There are
two types, and having a `url` is what tells them apart.

**Local**: the full text lives here and is served at `/blog/<slug>`.

```markdown
---
title: Hello world
date: 2027-01-15
---

The post, in Markdown (GitHub flavoured: tables, task lists, strikethrough).
```

**External**: published on another site. The blog lists it like any other
post and links straight to it. Nothing goes below the block.

```markdown
---
title: Cache Me If You Can: Tuning Object Stores for AI
date: 2026-04-30
url: https://skypilot.ai/blog/cache-tuning
---
```

| Field | Required | Value |
| --- | --- | --- |
| `title` | yes | Plain text on one line. Colons are fine, quotes are not needed. |
| `date` | yes | `YYYY-MM-DD`, the day it was published. Sets the year and order. |
| `url` | external only | Full `https://` address. |
| `draft` | no | `true` shows it in `npm run dev` only. |

- Given only a link, open the page and copy its real title and publish date. Never guess
  them; ask if the page does not show them.
- Do not copy an external article's text into this repo.
- Do not repeat the title as a heading in a local post, and start headings at `##`.
- Images go in `public/blog/`, used as `![What it shows](/blog/photo.jpg)`.
- Any other field, a bad date, or a `url` together with text fails the build, with an
  error naming the file.

## Add a CV entry

Add an object to the right section of `content/cv.js`, newest first:

```js
{
  title: "Company or project",
  detail: "Role. A couple of keywords",
  date: "Jan 2027 – Present",
  href: "https://example.com", // optional, makes the entry a link
},
```

Keep `detail` to the role and two or three keywords. Dates use an en dash (–).

## Check your work

```
npm run lint
npm run build
```

The build reads every post, so it catches mistakes in them. Do not build while
`npm run dev` is running in the same folder: both write to `.next`. With the dev server
up, open `/blog` or `/cv` there instead. If `npm` is not found on Daniel's Mac, put
`/opt/homebrew/opt/node@24/bin` on the `PATH`.

## If you change code

- `lib/posts.js` reads and checks posts. Pages use `getPosts()` (both types) or
  `getLocalPosts()` (posts with a page here) and never read the files themselves.
- `components/page.js` has the shared page frame, sections and rows.
- The front page photo is served as ready-made AVIF files in `components/photo/`, not through
  `next/image`, whose resizing on request was slow. `daniel.webp` is the original. If it
  changes, remake every size from it with `sharp` (AVIF, quality 52). `customHttp.yml` sets
  its cache time to an hour.
- Design rules: only `#171717` and white. Dark is the default for everyone; the toggle on
  the front page switches to light and is remembered. The device setting is ignored.
  Detail comes from line thickness, not extra colours. The front page must never scroll.
  Everything must work on phones. Leave `public/favicon.ico` alone.
