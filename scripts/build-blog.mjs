import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const POSTS_DIR = "content/posts";
const FONT_LINK = `<link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&display=swap" />`;

const escapeHtml = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const slugify = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function readPosts(root) {
  const dir = path.join(root, POSTS_DIR);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, content } = matter(raw);
      if (data.draft === true) return null;
      const date = data.date ? new Date(data.date) : new Date();
      return {
        slug: slugify(data.slug || path.basename(file, path.extname(file))),
        title: data.title || path.basename(file, path.extname(file)),
        date,
        description: data.description || "",
        tags: Array.isArray(data.tags) ? data.tags : [],
        html: marked.parse(content, { gfm: true }),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.date - a.date);
}

function stylesheetLinks(root) {
  const index = path.join(root, "dist/index.html");
  if (!fs.existsSync(index)) return "";
  const html = fs.readFileSync(index, "utf8");
  return [...html.matchAll(/href="([^"]+\.css)"/g)]
    .map((match) => match[1].replace(/^\.\//, ""))
    .map((href) => `<link rel="stylesheet" href="${href}" />`)
    .join("\n    ");
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const styles = `
    :root { color-scheme: light; }
    body { margin: 0; background: var(--color-paper, #f4f4f1); color: var(--color-ink, #111);
      font-family: var(--font-sans, system-ui, sans-serif); line-height: 1.6; }
    a { color: inherit; }
    .blog-nav { display: flex; gap: 1.5rem; align-items: center; padding: 1.5rem 6vw;
      border-bottom: 1px solid var(--color-line, #d6d6d0); font-size: 0.9rem; }
    .blog-nav a { text-decoration: none; }
    .blog-nav a:hover { text-decoration: underline; }
    .blog-wrap { max-width: 760px; margin: 0 auto; padding: 4rem 6vw 6rem; }
    .blog-kicker { text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.8125rem;
      color: var(--color-muted, #6e6e6a); }
    .blog-title { font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1.05;
      letter-spacing: -0.04em; margin: 0.5rem 0 1rem; }
    .blog-lead { font-size: 1.25rem; color: var(--color-muted, #6e6e6a); margin-top: 0; }
    .blog-list { list-style: none; margin: 3rem 0 0; padding: 0; border-top: 1px solid var(--color-line, #d6d6d0); }
    .blog-list li { padding: 1.75rem 0; border-bottom: 1px solid var(--color-line, #d6d6d0); }
    .blog-list a { font-size: 1.6rem; font-weight: 500; text-decoration: none; letter-spacing: -0.02em; }
    .blog-list a:hover { text-decoration: underline; }
    .blog-list p { color: var(--color-muted, #6e6e6a); margin: 0.4rem 0 0; }
    .blog-meta { color: var(--color-muted, #6e6e6a); font-size: 0.875rem; }
    .blog-body { margin-top: 2.5rem; }
    .blog-body h1, .blog-body h2, .blog-body h3 { line-height: 1.2; letter-spacing: -0.02em; }
    .blog-body h2 { margin-top: 2.5rem; }
    .blog-body img { max-width: 100%; height: auto; }
    .blog-body pre { padding: 1rem; overflow-x: auto; background: #eef; border-radius: 6px; }
    .blog-body code { font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.9em; }
    .blog-body blockquote { border-left: 3px solid var(--color-line, #d6d6d0);
      margin-left: 0; padding-left: 1rem; color: var(--color-muted, #6e6e6a); }
    .blog-back { display: inline-block; margin-top: 3rem; text-decoration: none;
      border-bottom: 1px solid currentColor; padding-bottom: 2px; }
`;

function page(title, body, prefix, links) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    ${FONT_LINK}
    ${links
      .map((href) => `<link rel="stylesheet" href="${prefix}${href}" />`)
      .join("\n    ")}
    <style>${styles}</style>
  </head>
  <body>
    <nav class="blog-nav">
      <a href="${prefix}">Home</a>
      <a href="${prefix}blog/">Blog</a>
      <a href="${prefix}#about">About</a>
      <a href="${prefix}#contact">Contact</a>
    </nav>
    ${body}
  </body>
</html>
`;
}

function renderIndex(posts, prefix, links) {
  const items = posts
    .map(
      (post) => `<li>
        <a href="${post.slug}/">${escapeHtml(post.title)}</a>
        <div class="blog-meta">${formatDate(post.date)}${
          post.tags.length ? ` · ${post.tags.map(escapeHtml).join(", ")}` : ""
        }</div>
        ${post.description ? `<p>${escapeHtml(post.description)}</p>` : ""}
      </li>`,
    )
    .join("\n        ");
  return page(
    "Blog | Rutheesh Reddy",
    `<main class="blog-wrap">
      <div class="blog-kicker">Writing</div>
      <h1 class="blog-title">Blog</h1>
      <p class="blog-lead">Notes on software, research and things I'm learning.</p>
      ${posts.length ? `<ul class="blog-list">\n        ${items}\n      </ul>` : "<p>No posts yet.</p>"}
    </main>`,
    prefix,
    links,
  );
}

function renderPost(post, prefix, links) {
  return page(
    `${post.title} | Rutheesh Reddy`,
    `<article class="blog-wrap">
      <div class="blog-kicker">${formatDate(post.date)}${
        post.tags.length ? ` · ${post.tags.map(escapeHtml).join(", ")}` : ""
      }</div>
      <h1 class="blog-title">${escapeHtml(post.title)}</h1>
      ${post.description ? `<p class="blog-lead">${escapeHtml(post.description)}</p>` : ""}
      <div class="blog-body">${post.html}</div>
      <a class="blog-back" href="../">← All posts</a>
    </article>`,
    prefix,
    links,
  );
}

function writePage(outPath, html) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
}

export async function buildBlog({
  root = process.cwd(),
  outDir = "dist/blog",
} = {}) {
  const posts = readPosts(root);
  const indexCss = stylesheetLinks(root);
  const links = [...indexCss.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const absoluteOut = path.resolve(root, outDir);
  const depth = outDir === "dist/blog" ? 1 : 2;
  const indexPrefix = "../".repeat(depth);
  const postPrefix = "../".repeat(depth + 1);

  writePage(
    path.join(absoluteOut, "index.html"),
    renderIndex(posts, indexPrefix, links),
  );
  for (const post of posts) {
    writePage(
      path.join(absoluteOut, post.slug, "index.html"),
      renderPost(post, postPrefix, links),
    );
  }
  console.log(`[blog] generated ${posts.length} post(s) in ${outDir}`);
}
