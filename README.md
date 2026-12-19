# Rutheesh Reddy — Personal Website

Portfolio and blog of **Chittepu Rutheesh Reddy**, a Member of Technical Staff at Salesforce and
IIT Hyderabad Computer Science graduate ('25).

Live at **[rutheeshreddy.in](https://rutheeshreddy.in)**.

Built with [Astro](https://astro.build), Tailwind CSS, and DaisyUI, starting from the
[Astrofy](https://github.com/manuelernestog/astrofy) template and customized with a top-navigation
layout, a `/blog` section, and a CV.

## Pages

| Route          | Description                                             |
| -------------- | ------------------------------------------------------- |
| `/`            | About, selected projects, and latest blog posts         |
| `/projects/`   | Selected and additional projects                        |
| `/blog/`       | Blog index with tag pages and pagination                |
| `/blog/<slug>/`| Individual blog posts                                   |
| `/cv/`         | CV rendered from the resume, with PDF download          |
| `/contact/`    | Email, GitHub, LinkedIn, and resume links               |
| `/rss.xml`     | RSS feed for blog posts                                 |

## Local development

Requires Node.js 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Build the production site:

```bash
pnpm build
pnpm preview
```

The output is written to `dist/`.

## Writing a blog post

Add a Markdown (or MDX) file under `src/content/blog/`, for example
`src/content/blog/my-new-post.md`:

```md
---
title: "My new post"
description: "A short summary shown on the blog index and in RSS."
pubDate: "Dec 20 2026"
heroImage: "/blog-cover.png"
badge: "Optional badge"
tags: ["software", "notes"]
---

Write the post here in Markdown.
```

- The URL is generated from the title, so the post above becomes `/blog/my-new-post/`.
- `heroImage`, `badge`, and `tags` are optional. Tag pages are generated automatically.
- Titles and descriptions are controlled by the frontmatter; the content supports all standard
  Markdown plus MDX components.
- Push to `main` and GitHub Actions rebuilds and deploys the site.

## CV and resume

- The downloadable PDF is `public/Rutheesh_Resume.pdf`.
- The `/cv/` page content lives in `src/pages/cv.astro`.

If the resume PDF changes, replace `public/Rutheesh_Resume.pdf` and update `src/pages/cv.astro`
if any details changed.

## Project structure

```text
├── public/
│   ├── CNAME                  # custom domain: rutheeshreddy.in
│   ├── .nojekyll              # serve files as-is on GitHub Pages
│   ├── favicon.svg
│   ├── og.png                 # social preview image
│   ├── blog-cover.png
│   ├── rutheesh.jpg
│   ├── Rutheesh_Resume.pdf
│   └── project-*.png
├── src/
│   ├── components/            # BaseHead, Header, Footer, HorizontalCard, cv/TimeLine
│   ├── content/
│   │   ├── config.ts          # blog collection schema
│   │   └── blog/              # Markdown blog posts
│   ├── layouts/               # BaseLayout, PostLayout
│   ├── pages/                 # index, projects, blog, cv, contact, 404, rss.xml.js
│   ├── config.ts              # site metadata and contact links
│   └── styles/global.css
├── .github/workflows/deploy.yml
├── astro.config.mjs
├── tailwind.config.cjs
└── package.json
```

## Deployment

GitHub Actions builds with pnpm and deploys `dist/` to GitHub Pages on every push to `main`.
The custom domain `rutheeshreddy.in` is configured via `public/CNAME` and GitHub Pages settings.

## Credits

Starting point: [Astrofy](https://github.com/manuelernestog/astrofy) by Manuel Ernesto Garcia
(MIT licensed; see `LICENSE`).
