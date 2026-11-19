// Lists every page of the build with its template and status, and every placeholder ("[PENDIENTE: …]" /
// "[DATO A CONFIRMAR: …]") each page still shows. Run after `npm run build`:  npm run list:pending
// Prints Markdown; STRUCTURE.md holds a snapshot of this output.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contentPages } from './lib/published.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
if (!existsSync(dist)) {
  console.error('dist/ not found: run `npm run build` first.');
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const status = new Map(contentPages().map((p) => [p.path, p.status]));
const hubs = new Set(['/programmes/', '/destinations/', '/work/', '/blog/']);

function templateOf(path) {
  if (path === '/' || path === '/es/') return 'Landing';
  if (path === '/404.html') return '404';
  if (hubs.has(path)) return 'Section index';
  if (path.startsWith('/programmes/')) return 'Programme';
  if (path.startsWith('/destinations/')) return path === '/destinations/spain/' ? 'Destination (country)' : 'Destination (city)';
  if (path.startsWith('/work/')) return 'Case';
  if (path.startsWith('/blog/category/')) return 'Blog category';
  if (/^\/blog\/\d+\//.test(path)) return 'Blog index (page)';
  if (path.startsWith('/blog/')) return 'Article';
  return 'Page';
}

const pages = [];
const redirects = [];
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8');
  const name = relative(dist, file).replace(/\\/g, '/');
  const path = name === '404.html' ? '/404.html' : '/' + name.replace(/index\.html$/, '');
  const refresh = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  if (refresh) { redirects.push([path, refresh]); continue; }

  const visible = html.replace(/<head\b[\s\S]*?<\/head>/, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const pending = [...new Set([...visible.matchAll(/<mark class="todo">([^<]*)<\/mark>/g)].map((m) => decode(m[1]).trim()))];
  if (/<meta name="description" content="\[PENDIENTE/.test(html)) pending.unshift('[PENDIENTE: meta description, 150-160 caracteres]');
  const state = path === '/' || path === '/es/' ? 'published (landing)' : (status.get(path) ?? (path === '/404.html' ? 'noindex' : 'draft'));
  pages.push({ path, template: templateOf(path), status: state, pending });
}
pages.sort((a, b) => a.path.localeCompare(b.path));
redirects.sort((a, b) => a[0].localeCompare(b[0]));

// Placeholders shown on every page (the footer's address, hours, WhatsApp, legal data…) are listed once, not per page.
const shared = pages
  .filter((p) => !p.path.startsWith('/es/'))
  .map((p) => new Set(p.pending))
  .reduce((a, b) => new Set([...a].filter((t) => b.has(t))));
for (const p of pages) p.pending = p.pending.filter((t) => !shared.has(t));

const out = [];
out.push('### Páginas', '', '| URL | Plantilla | Estado | Pendientes propios |', '| --- | --- | --- | --- |');
for (const p of pages) out.push(`| \`${p.path}\` | ${p.template} | ${p.status} | ${p.pending.length} |`);
out.push('', '### Redirecciones', '', '| Origen | Destino |', '| --- | --- |');
for (const [from, to] of redirects) out.push(`| \`${from}\` | \`${to}\` |`);
out.push('', '### Pendientes comunes (pie de todas las páginas)', '', ...[...shared].map((t) => `- ${t}`));
out.push('', '### Pendientes por página', '');
for (const p of pages) {
  if (p.pending.length === 0) continue;
  out.push(`#### \`${p.path}\``, '', ...p.pending.map((t) => `- ${t}`), '');
}
console.log(out.join('\n'));
