// Checks the built pages in dist/ for defects found in review.
// Run after `npm run build`:  npm run check:dist
// For a launch build (ALLOW_INDEXING=true) it also fails while any
// "[DATO A CONFIRMAR" placeholder is left on a page.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const launch = process.env.ALLOW_INDEXING === 'true';
const NOINDEX = '<meta name="robots" content="noindex, nofollow">';

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

// Astro drops the whitespace at a line break next to a tag, gluing words together.
const inline = '(?:a|mark|strong|span|em)';
const spacingRules = [
  // `;` only when it is not the end of an entity such as &quot;
  ['punctuation glued to the next inline element', new RegExp(`(?:[.·:,!?)]|(?<!&#?\\w+);)<${inline}\\b`, 'g')],
  ['middle dot glued to a word', /·[\p{L}\p{N}]|[\p{L}\p{N}]·/gu],
  ['text glued to the next inline element', new RegExp(`[\\p{L}\\p{N}]<${inline}\\b`, 'gu')],
  ['two inline elements glued together', new RegExp(`</(?:${inline.slice(3, -1)}|label)><${inline}\\b`, 'g')],
  ['inline element glued to the next word', new RegExp(`</${inline}>[\\p{L}\\p{N}]`, 'gu')],
];

const failures = [];
const files = htmlFiles(dist);
if (files.length === 0) failures.push('dist/ has no HTML pages: run `npm run build` first.');

for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');

  for (const [rule, re] of spacingRules) {
    for (const match of html.matchAll(re)) {
      const context = html.slice(Math.max(0, match.index - 40), match.index + 40).replace(/\s+/g, ' ');
      failures.push(`${name}: missing space (${rule}): …${context}…`);
    }
  }

  if (!launch && !html.includes(NOINDEX)) {
    failures.push(`${name}: draft build without ${NOINDEX}`);
  }
  if (launch && html.includes('name="robots" content="noindex')) {
    failures.push(`${name}: launch build still has a noindex robots tag`);
  }

  if (html.includes('<span aria-hidden="true">*</span>') && !/class="[^"]*\brequired-note\b/.test(html)) {
    failures.push(`${name}: required-field asterisks without a visible "* Required" note`);
  }

  if (launch) {
    const pending = html.match(/\[DATO A CONFIRMAR/g)?.length ?? 0;
    if (pending > 0) failures.push(`${name}: ${pending} "[DATO A CONFIRMAR" placeholder(s) left in a launch build`);
  }
}

if (failures.length > 0) {
  console.error(`check:dist found ${failures.length} problem(s):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`check:dist OK (${files.length} page(s), ${launch ? 'launch' : 'draft'} build)`);
