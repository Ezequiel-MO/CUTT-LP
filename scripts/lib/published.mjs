// Which pages are published (status: published in their content file) and so may be indexed and listed in the sitemap.
// Shared by astro.config.mjs (sitemap filter) and scripts/check-dist.mjs, so the build and the checks cannot disagree.
// The landing pages (/ and /es/) are not content entries: they are always published.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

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
  for (const collection of ['programmes', 'destinations', 'cases', 'blog', 'pages']) {
    const base = join(contentDir, collection);
    if (!existsSync(base)) continue;
    for (const file of markdownFiles(base)) {
      const id = relative(base, file).replace(/\\/g, '/').replace(/\.md$/, '');
      const text = readFileSync(file, 'utf8');
      const status = frontmatterValue(text, 'status') ?? 'draft';
      const template = frontmatterValue(text, 'template');
      // `pages` entries live at the site root (/team/, /programmes/ for the hub…); the others under their collection.
      // Cases live under /work/.
      const path = collection === 'pages' ? `/${id}/` : collection === 'cases' ? `/work/${id}/` : `/${collection}/${id}/`;
      // The thank-you page is never indexed, whatever its status.
      // A case is published only when it is rich enough: 300+ words in the body and at least one photo (same rule as src/lib/cases.ts).
      let finalStatus = template === 'thanks' ? 'draft' : status;
      if (collection === 'cases' && finalStatus === 'published') {
        const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
        const body = text.replace(/^---\r?\n[\s\S]*?\r?\n---/, '').replace(/<!--[\s\S]*?-->/g, ' ');
        const words = body.split(/\s+/).filter(Boolean).length;
        const photos = /^\s+src:\s*\S+/m.test(front);
        if (words < 300 || !photos) finalStatus = 'draft';
      }
      pages.push({ path, status: finalStatus, file });
    }
  }
  return pages;
}

export function publishedPaths() {
  return new Set(['/', '/es/', ...contentPages().filter((p) => p.status === 'published').map((p) => p.path)]);
}
