---
title: Hello, world
date: 2026-12-19
description: A quick note on starting this blog and how new posts get published.
tags: [writing, site]
---

# Hello, world

This is the first post on my personal site. I'll use this space for notes on
software, research and whatever I'm learning at the time.

## How posts work

The site is static. Every Markdown file in `content/posts/` becomes a page at
build time:

1. Add a `.md` file with a title and date in the front matter.
2. Push to `main`.
3. GitHub Actions rebuilds the site and publishes the new post.

For example:

```yaml
---
title: My next post
date: 2026-12-20
description: A one-line summary.
tags: [engineering]
---
```

Set `draft: true` to keep a post unpublished while you work on it.

That's it — no backend, no database. See you in the next one.
