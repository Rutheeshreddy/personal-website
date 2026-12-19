# Personal Website

Portfolio of **Chittepu Rutheesh Reddy** — software engineer at Salesforce, IIT Hyderabad CSE '25.

Built from [Simplefolio](https://github.com/cobiwave/simplefolio) using Vite + Tailwind CSS, GSAP and Lenis. Deployed with GitHub Pages via `.github/workflows/deploy.yml`.

## Development

```bash
pnpm install
pnpm dev
```

Build locally with `pnpm build` (output in `dist/`).

## Blog

Posts live in `content/posts/` as Markdown files with front matter:

```yaml
---
title: My post
date: 2026-12-19
description: A short summary shown on the blog index.
tags: [engineering]
# draft: true   # uncomment to keep it unpublished
---
```

Push the file to `main` and the deploy workflow generates `/blog/` and
`/blog/<slug>/` automatically. Titles, dates, descriptions and tags come from
the front matter; the filename (or `slug:`) determines the URL.

## Customization

- Content lives in `index.html`.
- Images are in `src/assets/`; styles in `src/styles.css`.
- `vite.config.js` uses a relative `base` so it works at both `rutheeshreddy.github.io/personal-website/` and a custom domain root.

## Domain

The production domain is `rutheeshreddy.in` (registered at GoDaddy). Because GitHub allows a custom domain on only one Pages site, add the `CNAME` to this repo only after removing it from the older `jekyll-test2` site.
