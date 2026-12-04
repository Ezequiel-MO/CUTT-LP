#!/usr/bin/env node
// Production-only clean-up of a launch build (run by scripts/launch.mjs between the build and the checks; the test build never runs it).
// 1. Drops the draft pages that nothing links to (EXCLUDED below). The other drafts stay on purpose: /request-a-proposal/ is the real form page and the
//    Spanish legal pages are in every footer, so removing them would leave broken links. Every excluded path must still be a draft, or the script stops.
// 2. Drops the files copied from public/ that no page, stylesheet, script or text file refers to (only the folders listed in PUBLIC_DIRS are looked at).
// Usage: node scripts/prune-production.mjs <build-folder>
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { publishedPaths } from './lib/published.mjs';

const EXCLUDED = [
  '/quote-buddy/our-view/',
  '/es/quote-buddy/nuestra-vision/',
  '/request-a-proposal/thank-you/',
  '/es/solicitar-propuesta/gracias/',
  '/blog/category/visits-events/',
];
const PUBLIC_DIRS = ['/banco-fotos/', '/carrusel/', '/casos/', '/og/', '/qb/', '/videos/'];

const root = resolve(process.argv[2] ?? 'dist');
if (!existsSync(root)) { console.error(`prune-production: ${root} does not exist`); process.exit(1); }

const published = publishedPaths();
for (const path of EXCLUDED) {
  if (published.has(path)) { console.error(`prune-production: ${path} is published, remove it from EXCLUDED`); process.exit(1); }
  rmSync(join(root, path), { recursive: true, force: true });
}

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const rel = (file) => '/' + relative(root, file).split('\\').join('/');
const textExt = new Set(['.html', '.css', '.js', '.mjs', '.xml', '.txt', '.json', '.svg', '.php']);
const all = walk(root);
let corpus = '';
for (const file of all) if (textExt.has(extname(file)) || file.endsWith('.htaccess')) corpus += readFileSync(file, 'utf8') + '\n';
let removed = 0;
for (const file of all) {
  const path = rel(file);
  if (PUBLIC_DIRS.some((d) => path.startsWith(d)) && !corpus.includes(path)) { rmSync(file); removed++; }
}
const dropEmpty = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) dropEmpty(join(dir, e.name));
  if (dir !== root && readdirSync(dir).length === 0) rmSync(dir, { recursive: true });
};
dropEmpty(root);
console.log(`prune-production: ${EXCLUDED.length} draft page(s) excluded, ${removed} unreferenced file(s) removed`);
