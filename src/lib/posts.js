/**
 * src/lib/posts.js
 *
 * Vite-friendly helpers to load markdown posts from src/posts.
 * - loadPosts() returns an object mapping path -> raw markdown content
 * - listPosts() returns an array of { slug, frontmatter, raw } for listing
 * - getPost(slug) returns raw markdown for a single slug
 *
 * This uses import.meta.glob with { as: 'raw', eager: true } so it works
 * in dev and build. Keys will look like '../posts/quant-pnl.md'.
 */

function parseFrontmatter(raw) {
  const fmMatch = raw && raw.match(/^---\s*([\s\S]*?)\s*---/);
  if (!fmMatch) return {};
  const fm = {};
  fmMatch[1].split(/\r?\n/).forEach((line) => {
    const [k, ...rest] = line.split(":");
    if (!k) return;
    fm[k.trim()] = rest.join(":").trim();
  });
  return fm;
}

// eager import all markdown files in src/posts as raw text
const modules = import.meta.glob('../posts/*.md', { as: 'raw', eager: true });

export function loadPosts() {
  // returns the raw modules object (path -> raw string)
  return modules;
}

export function listPosts() {
  // convert the modules object into an array of { slug, frontmatter, raw }
  return Object.entries(modules).map(([path, raw]) => {
    // path looks like "../posts/quant-pnl.md" — extract slug
    const m = path.match(/\.\/\.\.\/posts\/(.+)\.md$/) || path.match(/\.\.\/posts\/(.+)\.md$/);
    const slug = m ? m[1] : path;
    const fm = parseFrontmatter(raw);
    return { slug, frontmatter: fm, raw };
  }).sort((a, b) => {
    // try to sort by date frontmatter (descending) if available, otherwise keep order
    const da = a.frontmatter.date ? new Date(a.frontmatter.date) : 0;
    const db = b.frontmatter.date ? new Date(b.frontmatter.date) : 0;
    return db - da;
  });
}

export function getPost(slug) {
  const key1 = `../posts/${slug}.md`;
  const key2 = `./../posts/${slug}.md`;
  if (modules[key1]) return modules[key1];
  if (modules[key2]) return modules[key2];
  return null;
}
