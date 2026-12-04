#!/usr/bin/env node
// `npm run build:launch`: the launch build. Sets LAUNCH=true for the whole run and builds the site (no noindex, robots.txt open, sitemap written),
// then runs the dist checks in STRICT mode: if any check fails the command exits with an error and dist/ must not be uploaded.
// The normal `npm run build` stays a draft build (noindex everywhere).
// Between the two it runs scripts/prune-production.mjs (drops unlinked draft pages and unreferenced files from public/).
// Extra: --out <dir> builds into another folder (and checks that one), used to test the launch build without touching dist/.
import { spawnSync } from 'node:child_process';

const outAt = process.argv.indexOf('--out');
const out = outAt > -1 ? process.argv[outAt + 1] : '';
const env = { ...process.env, LAUNCH: 'true', ...(out ? { CHECK_DIST_DIR: out } : {}) };
const sh = process.platform === 'win32';

const build = spawnSync('npx', ['astro', 'build', ...(out ? ['--outDir', out] : [])], { stdio: 'inherit', env, shell: sh });
if (build.status !== 0) process.exit(build.status ?? 1);

const prune = spawnSync('node', ['scripts/prune-production.mjs', out || 'dist'], { stdio: 'inherit', env, shell: sh });
if (prune.status !== 0) process.exit(prune.status ?? 1);

const check = spawnSync('node', ['scripts/check-dist.mjs'], { stdio: 'inherit', env, shell: sh });
if (check.status !== 0) {
  console.error('\n✖ check:dist failed (strict): do NOT upload this build. Fix the problems listed above.');
  process.exit(check.status ?? 1);
}
console.log(`\n✔ Launch build ready in ${out || 'dist'}/ (LAUNCH=true): no noindex on published pages, sitemap written, robots.txt open, checks passed.`);
