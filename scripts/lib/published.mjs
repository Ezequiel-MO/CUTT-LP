// Which pages are published (status: published in their content file) and so may be indexed and listed in the sitemap.
// Shared by astro.config.mjs (sitemap filter) and scripts/check-dist.mjs, so the build and the checks cannot disagree.
// The landing pages (/ and /es/) are not content entries: they are always published.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toEs } from '../../src/lib/routes.mjs';

const contentDir = fileURLToPath(new URL('../../src/content/', import.meta.url));

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

function frontmatterValue(text, key) {
  const block = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  return block.match(new RegExp(`^${key}:\\s*"?([\\w-]+)"?\\s*$`, 'm'))?.[1];
}

// Every content entry with its URL path and status: [{ path: '/programmes/incentive-travel/', status: 'draft', file }]
export function contentPages() {
  const pages = [];
  // Cases have no pages of their own (only cards on /work/), so they are not listed here.
  for (const collection of ['programmes', 'destinations', 'blog', 'pages']) {
    const base = join(contentDir, collection);
    if (!existsSync(base)) continue;
    for (const file of markdownFiles(base)) {
      const relativeId = relative(base, file).replace(/\\/g, '/').replace(/\.md$/, '');
      // The Spanish version of an entry lives in an "es/" folder; its URL is the translated path of the English one (src/lib/routes.mjs).
      const spanish = relativeId.startsWith("es/");
      const id = spanish ? relativeId.slice(3) : relativeId;
      const text = readFileSync(file, 'utf8');
      const status = frontmatterValue(text, 'status') ?? 'draft';
      const template = frontmatterValue(text, 'template');
      // `pages` entries live at the site root (/team/, /programmes/ for the hub…); the others under their collection.
      const englishPath = collection === 'pages' ? `/${id}/` : `/${collection}/${id}/`;
      const path = spanish ? toEs(englishPath) : englishPath;
      // The thank-you page is never indexed, whatever its status.
      const finalStatus = template === 'thanks' ? 'draft' : status;
      pages.push({ path, status: finalStatus, file });
    }
  }
  return pages;
}

// A blog category page (/blog/category/<slug>/) is published once at least one published article is in it; with none it stays noindex and out of the sitemap
// (same rule as src/pages/blog/category/[slug].astro).
function blogCategoryPaths() {
  const slugs = new Set();
  for (const page of contentPages()) {
    if (!page.path.startsWith('/blog/') || page.status !== 'published') continue;
    const slug = frontmatterValue(readFileSync(page.file, 'utf8'), 'category');
    if (slug) slugs.add(`/blog/category/${slug}/`);
  }
  return [...slugs];
}

export function publishedPaths() {
  return new Set(['/', '/es/', ...contentPages().filter((p) => p.status === 'published').map((p) => p.path), ...blogCategoryPaths()]);
}
