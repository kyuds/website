# website
[Personal Website](https://kyuds.me)

## Adding a blog post
Every post is one Markdown file in `content/blog`. The blog page picks it up by itself,
newest first and grouped by year.

**Written here.** The file name becomes the address: `content/blog/hello-world.md` is
served at `/blog/hello-world`.

```markdown
---
title: Hello world
date: 2027-01-15
---

Write the post here.
```

**Published somewhere else.** Add its `url` and the name of the `site`, and leave out the
text. The blog links to it and shows "Written on Example Blog".

```markdown
---
title: Hello from another site
date: 2027-01-15
url: https://example.com/blog/hello
site: Example Blog
---
```

- Add `draft: true` to see a post in `npm run dev` without publishing it.
- Put images in `public/blog` and use them as `![What it shows](/blog/photo.jpg)`.

## Editing the rest
- Bio and social links: `app/page.js`
- CV: `content/cv.js`

## Running it
```
npm install
npm run dev
```
