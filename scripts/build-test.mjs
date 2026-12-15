#!/usr/bin/env node
// `npm run build:test`: private test build in dist-test/ (LAUNCH off, so noindex everywhere, robots Disallow, no sitemap, and the .htaccess
// does NOT force HTTPS or redirect www). The site URL is https://test.cutt.events.
//
// Nothing from public/ is published by folder name. After the build, every file that came from public/ stays only if its path (/folder/file.ext)
// is named by the built HTML, CSS, JS, JSON or XML (images, videos, fonts, posters, og images...). The photo bank therefore never goes whole:
// a file is published only when a page really uses it. A short ALWAYS list keeps the server and site basics.
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'dist-test';
const SITE = 'https://test.cutt.events';
const REMOVE = ['alt', 'alt2', 'classic', 'case-studies']; // test pages and the old-site redirect page the test copy does not need
// Files of public/ that always go (not referenced by any page). Everything else of public/ goes only if the build names it.
const ALWAYS = ['.htaccess', 'robots.txt', 'llms.txt', 'es/llms.txt', 'favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png', 'api/send-form.php', 'api/.htaccess'];

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const slash = (p) => p.split(sep).join('/');

const env = { ...process.env };
delete env.LAUNCH;
delete env.ALLOW_INDEXING;
rmSync(OUT, { recursive: true, force: true });
const build = spawnSync('npx', ['astro', 'build', '--outDir', OUT, '--site', SITE], { stdio: 'inherit', env, shell: process.platform === 'win32' });
if (build.status !== 0) process.exit(build.status ?? 1);
for (const name of REMOVE) if (existsSync(join(OUT, name))) { rmSync(join(OUT, name), { recursive: true, force: true }); console.log(`removed ${OUT}/${name}`); }

const fromPublic = new Set(walk('public').map((f) => slash(relative('public', f))));
const files = walk(OUT);
const isPublicFile = (f) => fromPublic.has(slash(relative(OUT, f)));
// What the build names: text files that do NOT come from public/ (so llms.txt, for example, cannot justify a photo).
const text = files.filter((f) => /\.(html|css|js|json|xml)$/.test(f) && !isPublicFile(f)).map((f) => readFileSync(f, 'utf8')).join('\n');
let kept = 0, dropped = 0, droppedBytes = 0;
const droppedByFolder = {};
for (const f of files) {
  if (!isPublicFile(f)) continue;
  const r = slash(relative(OUT, f));
  if (ALWAYS.includes(r) || text.includes('/' + r)) { kept++; continue; }
  droppedBytes += statSync(f).size;
  dropped++;
  const top = r.split('/')[0];
  droppedByFolder[top] = (droppedByFolder[top] || 0) + 1;
  rmSync(f);
}
// Remove folders left empty.
const prune = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) { prune(join(d, e.name)); if (readdirSync(join(d, e.name)).length === 0) rmSync(join(d, e.name), { recursive: true }); } };
prune(OUT);
console.log(`public/ files kept (named by the build or in ALWAYS): ${kept}; dropped as unreferenced: ${dropped} (${(droppedBytes / 1e6).toFixed(1)} MB) ${JSON.stringify(droppedByFolder)}`);
console.log(`\n${OUT}/ ready (test build, LAUNCH off, site ${SITE}).`);
