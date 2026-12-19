# Personal Website

Portfolio of **Chittepu Rutheesh Reddy** — software engineer at Salesforce, IIT Hyderabad CSE '25.

Built from [Simplefolio](https://github.com/cobiwave/simplefolio) using Vite + Tailwind CSS, GSAP and Lenis. Deployed with GitHub Pages via `.github/workflows/deploy.yml`.

## Development

```bash
pnpm install
pnpm dev
```

Build locally with `pnpm build` (output in `dist/`).

## Customization

- Content lives in `index.html`.
- Images are in `src/assets/`; styles in `src/styles.css`.
- `vite.config.js` uses a relative `base` so it works at both `rutheeshreddy.github.io/personal-website/` and a custom domain root.

## Domain

The production domain is `rutheeshreddy.in` (registered at GoDaddy). Because GitHub allows a custom domain on only one Pages site, add the `CNAME` to this repo only after removing it from the older `jekyll-test2` site.
