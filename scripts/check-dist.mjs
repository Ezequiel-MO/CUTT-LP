// Checks the built pages in dist/ for defects found in review.
// Run after `npm run build`:  npm run check:dist
// The landing rules (the board, #pass, #brief, the anchor nav…) run on / and /es/ only; the interior pages get the
// general rules (spacing, fonts, placeholders, images, SEO plumbing).
// For a launch build (ALLOW_INDEXING=true) it also fails while a "[DATO A CONFIRMAR" or "[PENDIENTE" placeholder
// is left on a published page.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contentPages, publishedPaths } from './lib/published.mjs';
import { hasTwin, enPathOf, toEs } from '../src/lib/routes.mjs';

// CHECK_DIST_DIR points the checks at another directory (a scratch copy of dist/ with a fix reverted).
const dist = process.env.CHECK_DIST_DIR
  ? resolve(process.env.CHECK_DIST_DIR).replace(/\/?$/, '/')
  : fileURLToPath(new URL('../dist/', import.meta.url));
if (process.env.CHECK_DIST_DIR) console.log(`check:dist directory: ${dist}`);
const launch = process.env.LAUNCH === 'true' || process.env.ALLOW_INDEXING === 'true';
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

// Classes of spans that are boxes (grid/flex/block items), never running text.
const BOX_NEXT = /^\s*(?:data-astro-cid-\w+\s*)?>|^\s+(?:class="(?:tile|bar|cell|sr|sr-only|lines|line|nb|short|first|place|lbl|name|row|btn|m-name|label|hall-action|hint-tap|strip-sep|marks)\b|style="grid-column)/;
// An empty decorative mark (a dot, a bar) in front of its text, and a text label followed by an <em> block, are layout, not glued words.
const DECORATIVE_BEFORE = /<(?:span|i)\b[^>]*aria-hidden="true"[^>]*><\/(?:span|i)>$/;

function cssFilesIn(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return cssFilesIn(path);
    return entry.name.endsWith('.css') ? [path] : [];
  });
}

const failures = [];
const boardRowCounts = {};
const allHtml = htmlFiles(dist);
// Astro writes a small meta-refresh page for each redirect; those are checked separately (rule (x)).
const isRedirect = (f) => readFileSync(f, 'utf8').includes('http-equiv="refresh"');
const redirectFiles = allHtml.filter(isRedirect);
const files = allHtml.filter((f) => !isRedirect(f));
const landingNames = new Set(['index.html', join('es', 'index.html')]);
const landingFiles = files.filter((f) => landingNames.has(relative(dist, f)));
const cssFiles = cssFilesIn(dist);
const published = publishedPaths();
const pagePath = (name) => '/' + name.replace(/\\/g, '/').replace(/index\.html$/, '');
if (files.length === 0) failures.push('dist/ has no HTML pages: run `npm run build` first.');

for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const isLanding = landingNames.has(name);

  for (const [rule, re] of spacingRules) {
    for (const match of html.matchAll(re)) {
      // Two glued elements that are boxes laid out by CSS (flap tiles, bars, calendar cells, display:block lines) are not words run together.
      const after = html.slice(match.index + match[0].length, match.index + match[0].length + 60);
      if (rule === 'two inline elements glued together' && (BOX_NEXT.test(after) || /^(?:em|a)\b/.test(after) && false)) continue;
      if (rule === 'two inline elements glued together' && match[0].endsWith('<em') && /^\s/.test(after)) continue;
      if (rule === 'inline element glued to the next word' && DECORATIVE_BEFORE.test(html.slice(Math.max(0, match.index - 160), match.index + match[0].length - 1 + 0) + '')) continue;
      if (rule === 'text glued to the next inline element' && BOX_NEXT.test(after)) continue;
      const context = html.slice(Math.max(0, match.index - 40), match.index + 40).replace(/\s+/g, ' ');
      failures.push(`${name}: missing space (${rule}): …${context}…`);
    }
  }

  if (!launch && !html.includes(NOINDEX)) {
    failures.push(`${name}: draft build without ${NOINDEX}`);
  }
  // In a launch build the landing pages are indexable; each interior page is noindex exactly when its content is draft (rule (w)).
  if (launch && isLanding && html.includes('name="robots" content="noindex')) {
    failures.push(`${name}: launch build still has a noindex robots tag`);
  }

  if (html.includes('<span aria-hidden="true">*</span>') && !/class="[^"]*\brequired-note\b/.test(html)) {
    failures.push(`${name}: required-field asterisks without a visible "* Required" note`);
  }

  // Rule (a): fonts are self-hosted; nothing may reference Google's font hosts.
  if (/fonts\.(?:googleapis|gstatic)\.com/.test(html)) {
    failures.push(`${name}: rule (a) page references fonts.googleapis.com or fonts.gstatic.com`);
  }
  // Rule (b), HTML half: the alert hex lives only in the token definition (CSS).
  if (/#e85830/i.test(html)) {
    failures.push(`${name}: rule (b) alert hex #e85830 in HTML; use var(--alert)`);
  }
  // Rule (c): every placeholder is rendered as a marked remark.
  // Only visible text counts: placeholders in <head> (title, meta), in attributes, scripts and JSON-LD cannot carry a mark.
  {
    const visible = html.replace(/<head\b[\s\S]*?<\/head>/, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
    for (const match of visible.matchAll(/\[(?:DATO A CONFIRMAR|PENDIENTE)/g)) {
      const before = visible.slice(0, match.index);
      if (before.lastIndexOf('<') > before.lastIndexOf('>')) continue; // inside a tag's attribute
      if (!before.endsWith('<mark class="todo">')) {
        const context = visible.slice(Math.max(0, match.index - 40), match.index + 40).replace(/\s+/g, ' ');
        failures.push(`${name}: rule (c) placeholder not inside <mark class="todo">: …${context}…`);
      }
    }
  }

  // Rule (d): every in-page link has a target id. The ES landing keeps the four-anchor header nav; every other page
  // (the EN landing and the interior pages) has no anchors in its nav and links to the five section pages.
  {
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of html.matchAll(/\shref="#([^"]+)"/g)) {
      if (!ids.has(m[1])) failures.push(`${name}: rule (d) href="#${m[1]}" has no matching id`);
    }
    if (/\shref="#"/.test(html)) failures.push(`${name}: rule (d) bare href="#" found`);
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
    const es = name.startsWith('es');
    const esLanding = es && isLanding;
    const wantAnchors = esLanding ? ['#services', '#destinations', '#work', '#team'] : [];
    const sectionPages = es ? ['/es/programas/', '/es/destinos/', '/es/trabajo/', '/es/equipo/'] : ['/programmes/', '/destinations/', '/work/', '/team/', '/blog/'];
    const navs = [...header.matchAll(/<nav\b[\s\S]*?<\/nav>/g)].map((m) => m[0]);
    if (navs.length === 0) failures.push(`${name}: rule (d) no <nav> in <header>`);
    for (const nav of navs) {
      const got = [...nav.matchAll(/<a\b[^>]*\shref="(#[^"]*)"/g)].map((m) => m[1]);
      if (got.join(',') !== wantAnchors.join(',')) {
        failures.push(`${name}: rule (d) header nav anchors are [${got.join(', ')}], expected [${wantAnchors.join(', ')}]`);
      }
      if (!esLanding) {
        for (const page of sectionPages) {
          if (!nav.includes(`href="${page}"`)) failures.push(`${name}: rule (d) header nav has no link to ${page}`);
        }
      }
    }
  }

  // Rules (e), (f), (g): the departures board. Only a landing that uses the departures-board hero has one; the
  // castells hero (class "hero-castells") has no board, no boarding pass and no board-related rules.
  if (isLanding && !html.includes('class="hero-castells"')) {
    const board = html.match(/<table\b[^>]*\sid="board"[\s\S]*?<\/table>/)?.[0];
    if (!board) {
      failures.push(`${name}: rule (e) no <table id="board">`);
    } else {
      const rows = [...board.matchAll(/<tr\b[^>]*\sdata-board-row[^>]*>/g)].map((m) => m[0]);
      boardRowCounts[name] = rows.length;
      const now = rows.filter((r) => /\sdata-status="now"/.test(r)).length;
      if (rows.length < 5 || rows.length > 7) failures.push(`${name}: rule (e) board has ${rows.length} rows, expected 5-7`);
      if (now !== 1) failures.push(`${name}: rule (e) board has ${now} rows with data-status="now", expected exactly 1`);

      const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      const select = html.match(/<select\b[^>]*\sid="brief-destination"[\s\S]*?<\/select>/)?.[0] ?? '';
      const options = new Set([...select.matchAll(/<option\b[^>]*>([^<]*)<\/option>/g)].map((m) => decode(m[1])));
      for (const row of rows) {
        const dest = row.match(/\sdata-destination="([^"]*)"/)?.[1];
        if (dest === undefined || !options.has(decode(dest))) {
          failures.push(`${name}: rule (f) board row destination "${dest}" is not an option of #brief-destination`);
        }
      }

      if (!/<caption\b[^>]*>\s*[^<\s]/.test(board)) failures.push(`${name}: rule (g) #board has no non-empty <caption>`);
      const thead = board.match(/<thead\b[\s\S]*?<\/thead>/)?.[0] ?? '';
      if (!thead || !/<th\b/.test(thead)) failures.push(`${name}: rule (g) #board has no <thead> with a <th>`);
      for (const th of thead.matchAll(/<th\b[^>]*>/g)) {
        if (!/\sscope="col"/.test(th[0])) failures.push(`${name}: rule (g) header cell without scope="col": ${th[0]}`);
      }
      const tbody = board.match(/<tbody\b[\s\S]*?<\/tbody>/)?.[0] ?? '';
      for (const th of tbody.matchAll(/<th\b[^>]*>/g)) {
        if (!/\sscope="row"/.test(th[0])) failures.push(`${name}: rule (g) body header cell without scope="row": ${th[0]}`);
      }
      // M6: the NOW row's destination is the place named in the band image's alt (the Hero hard-wires the Barcelona photo, R15).
      {
        const nowRow = rows.find((r) => /\sdata-status="now"/.test(r));
        const nowDest = nowRow ? decode(nowRow.match(/\sdata-destination="([^"]*)"/)?.[1] ?? '') : '';
        const bandAt = board.search(/class="band"/);
        const bandAlt = bandAt < 0 ? '' : decode(board.slice(bandAt).match(/<img\b[^>]*\salt="([^"]*)"/)?.[1] ?? '');
        if (!nowDest || !bandAlt.includes(nowDest)) failures.push(`${name}: rule (g) M6 NOW row destination "${nowDest}" is not named in the band image alt "${bandAlt.slice(0, 40)}"`);
      }
      const chooses = [...board.matchAll(/<a\b[^>]*\sdata-choose[^>]*>/g)].map((m) => m[0]);
      if (chooses.length !== rows.length) failures.push(`${name}: rule (g) ${chooses.length} [data-choose] controls for ${rows.length} rows`);
      for (const a of chooses) {
        if (!/\shref="#brief"/.test(a)) failures.push(`${name}: rule (g) [data-choose] without href="#brief": ${a}`);
        if (!/\saria-label="[^"]+"/.test(a)) failures.push(`${name}: rule (g) [data-choose] without a non-empty aria-label: ${a}`);
      }
    }
  }

  // A launch build may keep placeholders only on draft pages (they are noindex); a published page must have none.
  if (launch && (isLanding || published.has(pagePath(name)))) {
    // Also the {{PLACEHOLDERS}} of the legal pages.
    const pending = html.match(/\[(?:DATO A CONFIRMAR|PENDIENTE)|\{\{[A-Z_]+\}\}/g)?.length ?? 0;
    if (pending > 0) failures.push(`${name}: ${pending} "[DATO A CONFIRMAR" / "[PENDIENTE" placeholder(s) left on a published page in a launch build`);
  }
}

// Rule (e): EN and ES boards have the same number of rows.
if (new Set(Object.values(boardRowCounts)).size > 1) {
  failures.push(`rule (e) boards differ in row count between pages: ${JSON.stringify(boardRowCounts)}`);
}

// Rule (b), CSS half: exactly one #e85830 across built CSS (the token definition).
let alertHexCount = 0;
for (const file of cssFiles) {
  const css = readFileSync(file, 'utf8');
  alertHexCount += css.match(/#e85830/gi)?.length ?? 0;
  if (/fonts\.(?:googleapis|gstatic)\.com/.test(css)) {
    failures.push(`${relative(dist, file)}: rule (a) CSS references fonts.googleapis.com or fonts.gstatic.com`);
  }
}
if (alertHexCount !== 1) {
  failures.push(`rule (b) #e85830 appears ${alertHexCount} time(s) in dist CSS; expected exactly 1 (the --alert token)`);
}

// Rule (l): text/ground colour pairs from the built tokens reach WCAG AA (4.5:1).
{
  const css = cssFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
  const tokenCss = cssFiles.map((f) => readFileSync(f, 'utf8')).find((c) => /--hall:\s*#/.test(c) && /--slate:\s*#/.test(c) && /--paper:\s*#/.test(c)) ?? css;
  const token = (n) => {
    let hex = tokenCss.match(new RegExp(`--${n}:\\s*#([0-9a-f]{3,6})\\b`, 'i'))?.[1];
    if (hex?.length === 3) hex = [...hex].map((c) => c + c).join('');
    return hex;
  };
  const lum = (hex) =>
    [0, 2, 4]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const pairs = [
    ['ink', 'hall'], ['ink', 'paper'], ['steel', 'paper'], ['steel-dark', 'hall'], ['steel-light', 'slate'],
    ['hall', 'slate'], ['paper', 'slate'], ['alert', 'slate'], ['slate', 'alert'],
    // Placeholder marks (<mark class="todo">) and the cookie banner / form on the interior pages.
    ['ink', 'todo-bg'], ['steel-dark', 'paper'],
    // Small orange text on light grounds and the ink on orange buttons/pills.
    ['alert-text', 'hall'], ['alert-text', 'paper'], ['on-alert', 'alert'],
  ];
  for (const [fg, bg] of pairs) {
    const [a, b] = [token(fg), token(bg)];
    if (!a || !b) {
      failures.push(`rule (l) contrast: token --${a ? bg : fg} not found in built CSS`);
      continue;
    }
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    const ratio = (hi + 0.05) / (lo + 0.05);
    if (ratio < 4.5) failures.push(`rule (l) contrast: ${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs 4.5:1`);
  }
}

// Rule (m): the menu button's accessible text is localised (differs between the EN and ES pages).
{
  const summaryText = (f) => {
    const m = readFileSync(join(dist, f), 'utf8').match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/);
    return m ? m[1].replace(/<[^>]*>/g, '').trim() : '';
  };
  try {
    const [en, es] = [summaryText('index.html'), summaryText('es/index.html')];
    if (!en || !es) failures.push('rule (m) menu <summary> has no accessible text on index.html or es/index.html');
    else if (en === es) failures.push(`rule (m) menu <summary> text "${en}" is identical on EN and ES pages`);
  } catch (e) {
    failures.push(`rule (m) cannot read pages: ${e.message}`);
  }
}

// Rule (h): each landing page has #pass with exactly four [data-pass-segment] elements, and its CTA links to #brief.
for (const file of landingFiles) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  if (html.includes('class="hero-castells"')) continue; // the castells hero has no boarding pass
  const start = html.search(/<[a-z]+\b[^>]*\bid="pass"/);
  if (start < 0) { failures.push(`rule (h) ${name}: no #pass element`); continue; }
  const rest = html.slice(start);
  const end = rest.indexOf('</section>');
  const pass = end < 0 ? rest : rest.slice(0, end);
  const segs = [...pass.matchAll(/data-pass-segment="(who|where|when|count)"/g)].map((x) => x[1]);
  if (segs.join(',') !== 'who,where,when,count') failures.push(`rule (h) ${name}: #pass segments are [${segs.join(',')}], expected who,where,when,count`);
  {
    const whereAt = pass.search(/data-pass-segment="where"/);
    const whereEnd = pass.search(/data-pass-segment="when"/);
    const where = whereAt < 0 ? '' : pass.slice(whereAt, whereEnd < 0 ? undefined : whereEnd);
    const values = [...where.matchAll(/<[a-z]+\b[^>]*\bdata-pass-value\b[^>]*>/g)].map((m) => m[0]);
    const live = values.filter((v) => /\saria-live="polite"/.test(v)).length;
    if (values.length !== 1 || live !== 1) failures.push(`rule (h) ${name}: WHERE segment has ${values.length} [data-pass-value] (${live} with aria-live="polite"), expected exactly 1 with aria-live="polite"`);
  }
  if (!/<a\b[^>]*\bdata-pass-cta\b[^>]*\bhref="#brief"|<a\b[^>]*\bhref="#brief"[^>]*\bdata-pass-cta\b/.test(pass)) failures.push(`rule (h) ${name}: #pass CTA with href="#brief" not found`);
}

// Rule (i): the CSS has a prefers-reduced-motion: reduce query and never uses `transition: all`.
{
  const css = cssFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
  if (!/prefers-reduced-motion:\s*reduce/i.test(css)) failures.push('rule (i) no prefers-reduced-motion: reduce query in dist CSS');
  if (/transition:\s*all/i.test(css)) failures.push('rule (i) dist CSS uses `transition: all`');
}

// Rule (n): no .hall-row cell starts with a lowercase letter (a copy join that dropped its lead-in leaves a fragment).
for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const voids = new Set(['br', 'img', 'input', 'hr', 'meta', 'link', 'source', 'wbr']);
  for (const open of html.matchAll(/<div\b[^>]*\sclass="[^"]*\bhall-row\b[^"]*"[^>]*>/g)) {
    let depth = 1;
    let cell = null;
    const cells = [];
    for (const tag of html.slice(open.index + open[0].length).matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>|([^<]+)/g)) {
      if (tag[3] !== undefined) { if (cell !== null) cell += tag[3]; continue; }
      const [, closing, tagName] = tag;
      if (closing) {
        depth--;
        if (depth === 0) break;
        if (depth === 1 && cell !== null) { cells.push(cell); cell = null; }
      } else if (!voids.has(tagName)) {
        depth++;
        if (depth === 2) cell = '';
      }
    }
    for (const text of cells) {
      const t = text.replace(/&amp;/g, '&').trim();
      if (/^\p{Ll}/u.test(t)) failures.push(`${name}: rule (n) .hall-row cell starts with a lowercase letter: "${t.slice(0, 40)}"`);
    }
  }
}

// Rule (j): every input, select and textarea in #brief (hidden inputs excepted) has a <label for> matching its id.
for (const file of landingFiles) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const start = html.search(/<section\b[^>]*\bid="brief"/);
  if (start < 0) { failures.push(`rule (j) ${name}: no #brief section`); continue; }
  const rest = html.slice(start);
  const end = rest.indexOf('</section>');
  const brief = end < 0 ? rest : rest.slice(0, end);
  const labelled = new Set([...brief.matchAll(/<label\b[^>]*\sfor="([^"]*)"/g)].map((m) => m[1]));
  for (const control of brief.matchAll(/<(input|select|textarea)\b[^>]*>/g)) {
    if (/\stype="hidden"/.test(control[0])) continue;
    const id = control[0].match(/\sid="([^"]*)"/);
    if (!id) failures.push(`${name}: rule (j) ${control[1]} in #brief has no id: ${control[0].slice(0, 60)}`);
    else if (!labelled.has(id[1])) failures.push(`${name}: rule (j) ${control[1]}#${id[1]} in #brief has no <label for="${id[1]}">`);
  }
}

// Rule (o): when a page has #trust, its section holds no placeholder (a revert of the "only confirmed copy shows" gate) and at least one dd or blockquote.
for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const start = html.search(/<section\b[^>]*\bid="trust"/);
  if (start < 0) continue;
  const rest = html.slice(start);
  const end = rest.indexOf('</section>');
  const trust = end < 0 ? rest : rest.slice(0, end);
  if (/\[DATO A CONFIRMAR|<mark\b[^>]*\bclass="todo"/.test(trust)) failures.push(`${name}: rule (o) #trust contains a placeholder; Trust shows confirmed copy only`);
  if (!/<(dd|blockquote)\b/.test(trust)) failures.push(`${name}: rule (o) #trust has no <dd> or <blockquote>`);
}

// Rule (k): photos. Every <img> has alt, width and height and a local src; every file in src/assets/photos has a complete manifest entry
// (sourceUrl, licence, licenceUrl, author, attribution) and every entry's file exists; no alt, caption or manifest text implies a CUTT event.
const photosDir = fileURLToPath(new URL('../src/assets/photos/', import.meta.url));
// Photo alts and captions must not CLAIM a CUTT event ("our", "nuestro"); describing a gala or an event is fine, and a photo of the CUTT team is true.
const implyEvent = /(our|nuestr[oa]s?)/i;
const implyEventManifest = /(cutt|our|nuestr[oa]s?)/i; // licence manifest text
for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const brief = tag.slice(0, 90);
    // An empty alt (decorative image, e.g. the blog card photo next to its title link) is valid: Astro writes it as a bare `alt`.
    if (!/\salt(?=[\s=>/])/.test(tag)) failures.push(`${name}: rule (k) <img> without alt: ${brief}`);
    if (!/\swidth="\d+/.test(tag)) failures.push(`${name}: rule (k) <img> without width: ${brief}`);
    if (!/\sheight="\d+/.test(tag)) failures.push(`${name}: rule (k) <img> without height: ${brief}`);
    const src = tag.match(/\ssrc="([^"]*)"/);
    if (!src) failures.push(`${name}: rule (k) <img> without src: ${brief}`);
    else if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(src[1])) failures.push(`${name}: rule (k) <img> with an external src ${src[1]}`);
    const alt = tag.match(/\salt="([^"]*)"/);
    if (alt && alt[1] !== 'CUTT/events' && implyEvent.test(alt[1])) failures.push(`${name}: rule (k) <img> alt implies a CUTT event: "${alt[1].slice(0, 60)}"`);
  }
  for (const m of html.matchAll(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/g)) {
    const text = m[1].replace(/<[^>]+>/g, ' ').trim();
    if (implyEvent.test(text)) failures.push(`${name}: rule (k) <figcaption> implies a CUTT event: "${text.slice(0, 60)}"`);
  }
}
try {
  const manifest = JSON.parse(readFileSync(join(photosDir, 'manifest.json'), 'utf8'));
  const byFile = new Map(manifest.map((e) => [e.file, e]));
  for (const f of readdirSync(photosDir)) {
    if (f === 'manifest.json') continue;
    const e = byFile.get(f);
    if (!e) { failures.push(`rule (k) photo ${f} has no manifest entry`); continue; }
    for (const key of ['sourceUrl', 'licence']) {
      if (typeof e[key] !== 'string' || !e[key].trim()) failures.push(`rule (k) manifest entry ${f} has an empty ${key}`);
    }
  }
  for (const e of manifest) {
    for (const key of ['licenceUrl', 'author', 'attribution', 'place']) {
      if (typeof e[key] !== 'string' || !e[key].trim()) failures.push(`rule (k) manifest entry ${e.file} has an empty ${key}`);
    }
    if (!existsSync(join(photosDir, String(e.file)))) failures.push(`rule (k) manifest entry ${e.file} has no file in src/assets/photos`);
    if (implyEventManifest.test(`${e.place} ${e.attribution}`)) failures.push(`rule (k) manifest entry ${e.file} text implies a CUTT event`);
  }
} catch (e) {
  failures.push(`rule (k) cannot read src/assets/photos/manifest.json: ${e.message}`);
}

// Rule (p): visible credit (R40). Every rendered photo <img> from src/assets/photos links, on the same page, to its manifest sourceUrl and
// licenceUrl; inside #destinations every <img> sits in a <figure> whose <figcaption> starts with the photo's place name for the page locale.
try {
  const manifestP = JSON.parse(readFileSync(join(photosDir, 'manifest.json'), 'utf8'));
  const places = {};
  for (const [loc, f] of [['en', 'en.ts'], ['es', 'es.ts']]) {
    const src = readFileSync(fileURLToPath(new URL(`../src/i18n/${f}`, import.meta.url)), 'utf8');
    const block = src.slice(src.search(/\bphotos:\s*\{/));
    places[loc] = {};
    for (const m of block.matchAll(/'?([a-z-]+)'?:\s*\{\s*place:\s*(['"])(.*?)\2/gs)) places[loc][m[1]] = m[3];
  }
  const decode = (t) => t.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
  for (const file of files) {
    const name = relative(dist, file);
    const html = readFileSync(file, 'utf8');
    const loc = name.startsWith('es') ? 'es' : 'en';
    const hrefs = new Set([...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => decode(m[1])));
    const ds = html.search(/<section\b[^>]*\bid="destinations"/);
    const dEnd = ds < 0 ? -1 : ds + html.slice(ds).indexOf('</section>');
    for (const m of html.matchAll(/<img\b[^>]*>/g)) {
      const srcM = m[0].match(/\ssrc="([^"]*)"/);
      if (!srcM) continue;
      const base = srcM[1].split('/').pop();
      const entry = manifestP.find((e) => base.startsWith(`${e.file.replace(/\.jpg$/, '')}.`));
      if (!entry) continue;
      if (!hrefs.has(entry.sourceUrl)) failures.push(`${name}: rule (p) photo ${entry.file} has no link to its sourceUrl on the page`);
      if (!hrefs.has(entry.licenceUrl)) failures.push(`${name}: rule (p) photo ${entry.file} has no link to its licenceUrl on the page`);
      if (ds >= 0 && m.index > ds && m.index < dEnd) {
        const slug = entry.file.replace(/\.jpg$/, '');
        const before = html.slice(ds, m.index);
        const figOpen = before.lastIndexOf('<figure');
        if (figOpen < 0 || before.slice(figOpen).includes('</figure>')) { failures.push(`${name}: rule (p) #destinations <img> ${entry.file} is not inside a <figure>`); continue; }
        const cap = html.slice(m.index).match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/);
        const figEnd = html.indexOf('</figure>', m.index);
        if (!cap || cap.index + m.index > figEnd) { failures.push(`${name}: rule (p) #destinations <img> ${entry.file} has no <figcaption> in its figure`); continue; }
        const text = decode(cap[1].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
        const place = places[loc][slug];
        if (!place) failures.push(`rule (p) no ${loc} place name found in i18n for ${slug}`);
        else if (!text.startsWith(place)) failures.push(`${name}: rule (p) #destinations figcaption for ${entry.file} must start with "${place}", got "${text.slice(0, 40)}"`);
      }
    }
  }
} catch (e) {
  failures.push(`rule (p) cannot run: ${e.message}`);
}

// Rules (q)-(t): finish fix round 1 pins, both pages. Fix numbers are those of finish/fix-round-1.md.
{
  const sectionOf = (html, id) => {
    const start = html.search(new RegExp(`<section\\b[^>]*\\bid="${id}"`));
    if (start < 0) return null;
    const rest = html.slice(start);
    const end = rest.indexOf('</section>');
    return end < 0 ? rest : rest.slice(0, end);
  };
  const text = (t) => t.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const headers = (table) => [...(table.match(/<thead\b[\s\S]*?<\/thead>/)?.[0] ?? '').matchAll(/<th\b([^>]*)>([\s\S]*?)<\/th>/g)];
  const want = {
    en: { work: ['Date', 'City', 'Project', 'Status'], team: ['Name', 'Role', 'Languages'], faq: ['Show', 'Hide'], gate: 'Gate', lang: 'Languages:' },
    es: { work: ['Fecha', 'Ciudad', 'Proyecto', 'Estado'], team: ['Nombre', 'Cargo', 'Idiomas'], faq: ['Ver', 'Ocultar'], gate: 'Puerta', lang: 'Idiomas:' },
  };
  const allCss = cssFiles.map((f) => readFileSync(f, 'utf8')).join('\n');

  if (/line-through/.test(allCss)) failures.push('rule (q) M3 dist CSS contains `line-through` (R65: DEPARTED is not struck through)');

  // Rule (u), M9: no literal `undefined` in either page (a missing i18n key), and EN and ES have the same opening-tag sequence.
  {
    const seqs = {};
    for (const file of files) {
      const name = relative(dist, file);
      const html = readFileSync(file, 'utf8');
      const visible = html.replace(/<script\b[\s\S]*?<\/script>/g, '').replace(/<style\b[\s\S]*?<\/style>/g, '');
      for (const m of visible.matchAll(/undefined/g)) failures.push(`${name}: rule (u) M9 literal "undefined" in HTML: …${visible.slice(Math.max(0, m.index - 40), m.index + 30).replace(/\s+/g, ' ')}…`);
      // Compared inside <main>: the header menu differs by design (the EN menu has submenus, the ES menu keeps its anchors).
      if (landingNames.has(name)) {
        // Also compared after the hero: the EN landing may use the castells hero while the ES one keeps the departures board.
        const main = (html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '').replace(/^[\s\S]*?<\/section>/, '');
        // Scripts and styles are left out: the departures-board hero ships its scripts right after its section.
        seqs[name.startsWith('es') ? 'es' : 'en'] = [...main.matchAll(/<([a-z][a-z0-9-]*)\b/g)].map((m) => m[1]).filter((t) => t !== 'script' && t !== 'style' && t !== 'span' && t !== 'i'); // spans are left out: the departures board has one span per tile and the tile count follows the length of each language's text
      }
    }
    if (seqs.en && seqs.es) {
      const [e, o] = [seqs.en, seqs.es];
      const i = e.findIndex((t, k) => t !== o[k]);
      if (i >= 0 || e.length !== o.length) {
        const k = i >= 0 ? i : Math.min(e.length, o.length);
        failures.push(`rule (u) M9 EN and ES opening-tag sequences differ at tag ${k + 1}: EN <${e[k]}> (of ${e.length}), ES <${o[k]}> (of ${o.length})`);
      }
    }
  }

  for (const file of landingFiles) {
    const name = relative(dist, file);
    const loc = name.startsWith('es') ? 'es' : 'en';
    const w = want[loc];
    const html = readFileSync(file, 'utf8');
    const at = (n) => `${n} [${loc.toUpperCase()}]`;

    // Rule (v), M4/R79: no heading element inside a <th>.
    for (const th of html.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)) {
      if (/<h[1-6]\b/i.test(th[1])) failures.push(`${name}: rule (v) M4 heading inside <th>: ${th[0].slice(0, 70).replace(/\s+/g, ' ')}`);
    }

    // Rule (q), fix 2: the Departed board is a real table.
    {
      const work = sectionOf(html, 'work');
      const table = work?.match(/<table\b[\s\S]*?<\/table>/)?.[0];
      if (!table) failures.push(`${name}: rule (q) fix 2 ${at('#work')} holds no <table>`);
      else {
        if (!/<caption\b[^>]*>\s*[^<\s]/.test(table)) failures.push(`${name}: rule (q) fix 2 ${at('#work')} table has no non-empty <caption>`);
        const ths = headers(table);
        const scoped = ths.filter((m) => /\sscope="col"/.test(m[1])).map((m) => text(m[2]));
        if (ths.length !== 4 || scoped.join('|') !== w.work.join('|')) {
          failures.push(`${name}: rule (q) fix 2 ${at('#work')} header row is [${scoped.join(', ')}] (${ths.length} th), expected th scope="col" [${w.work.join(', ')}]`);
        }
        const rows = [...(table.match(/<tbody\b[\s\S]*?<\/tbody>/)?.[0] ?? '').matchAll(/<tr\b[\s\S]*?<\/tr>/g)].map((m) => m[0]);
        if (rows.length === 0) failures.push(`${name}: rule (q) fix 2 ${at('#work')} table has no body rows`);
        rows.forEach((row, i) => {
          const date = row.match(/<td\b[^>]*\sclass="[^"]*\bc-date\b[^"]*"[^>]*>([\s\S]*?)<\/td>/);
          // The placeholder row holds its single [DATO A CONFIRMAR] in the event cell (fix 2 report), so its date cell is empty by design.
          const placeholder = /<mark\b[^>]*\bclass="todo"/.test(row.replace(/<td\b[^>]*c-status[\s\S]*$/, '')) && !date?.[1].trim() && !/c-place[^>]*>[^<]/.test(row);
          if (!date || (!text(date[1]) && !placeholder)) failures.push(`${name}: rule (q) fix 2 ${at('#work')} body row ${i + 1} has no date cell (td.c-date) with a date`);
        });
        const dated = rows.filter((r) => /c-date[^>]*>[^<\s]/.test(r)).length;
        if (rows.length > 0 && dated < rows.length - 1) failures.push(`${name}: rule (q) fix 2 ${at('#work')} only ${dated} of ${rows.length} rows carry a date`);
      }
      if (work && /<(?:s|del|strike)\b/i.test(work)) failures.push(`${name}: rule (q) fix 2 ${at('#work')} contains <s>, <del> or <strike>`);
    }

    // Rule (r), fix 3 crew: the team is a Name / Role / Languages table with no inline label.
    {
      const team = sectionOf(html, 'team');
      const table = team?.match(/<table\b[\s\S]*?<\/table>/)?.[0];
      if (!table) failures.push(`${name}: rule (r) fix 3 crew ${at('#team')} holds no <table>`);
      else {
        const ths = headers(table);
        const scoped = ths.filter((m) => /\sscope="col"/.test(m[1])).map((m) => text(m[2]));
        if (ths.length !== 3 || scoped.join('|') !== w.team.join('|')) {
          failures.push(`${name}: rule (r) fix 3 crew ${at('#team')} header row is [${scoped.join(', ')}] (${ths.length} th), expected th scope="col" [${w.team.join(', ')}]`);
        }
      }
      if (team && text(team).includes(w.lang)) failures.push(`${name}: rule (r) fix 3 crew ${at('#team')} still shows an inline "${w.lang}" label`);
    }

    // Rule (s), fix 3 gate list: each city is its own hall row; the Catalonia title is a label-column heading.
    {
      const dest = sectionOf(html, 'destinations');
      const ul = dest?.match(/<ul\b[^>]*\bclass="[^"]*\bgates\b[^"]*"[^>]*>([\s\S]*?)<\/ul>/);
      if (!ul) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} has no ul.gates`);
      else {
        const lis = [...ul[1].matchAll(/<li\b([^>]*)>([\s\S]*?)<\/li>/g)];
        if (lis.length < 5) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} gate list has ${lis.length} li, expected one per city (5 or more)`);
        lis.forEach((li, i) => {
          if (!/\bclass="[^"]*\bhall-row\b/.test(li[1]) || !/\bclass="[^"]*\bhall-rest\b/.test(li[2])) {
            failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} li ${i + 1} is not a hall row with a .hall-rest city cell`);
          }
        });
        if (!/<h3\b[^>]*\bclass="[^"]*\blabel\b/.test(lis[0]?.[2] ?? '')) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} first row has no h3.label in the label column`);
      }
      const cat = dest ? [...dest.matchAll(/<h3\b[^>]*\bclass="[^"]*\blabel\b[^"]*"[^>]*>([\s\S]*?)<\/h3>/g)].find((m) => /Catalon|Catalu/.test(m[1])) : null;
      if (!cat) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} Catalonia title is not an h3.label heading`);
      else {
        const before = dest.slice(0, cat.index);
        if (before.lastIndexOf('<p') > before.lastIndexOf('</p>')) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} Catalonia title sits inside a body paragraph`);
        if (!/^\s*<p\b[^>]*\bclass="[^"]*\bhall-rest\b/.test(dest.slice(cat.index + cat[0].length))) failures.push(`${name}: rule (s) fix 3 gates ${at('#destinations')} Catalonia body is not a p.hall-rest right after its title`);
      }
    }

    // Rule (t), fix 6: FAQ text marks and numbered Why gate codes.
    {
      const faq = sectionOf(html, 'faq');
      const sums = faq ? [...faq.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g)] : [];
      if (sums.length === 0) failures.push(`${name}: rule (t) fix 6 ${at('#faq')} has no <summary>`);
      sums.forEach((s, i) => {
        const mark = s[1].match(/<span\b[^>]*\saria-hidden="true"[^>]*>([\s\S]*)<\/span>/);
        const t = mark ? text(mark[1]) : '';
        if (!mark || t !== w.faq.join(' ')) failures.push(`${name}: rule (t) fix 6 ${at('#faq')} summary ${i + 1} has no aria-hidden="true" mark reading "${w.faq.join(' ')}" (got "${t}")`);
      });
      const why = sectionOf(html, 'why');
      const codes = why ? [...why.matchAll(/<span\b[^>]*\bclass="[^"]*\bnum\b[^"]*"[^>]*>([^<]*)<\/span>/g)].map((m) => m[1].trim()) : [];
      const wantCodes = [1, 2, 3, 4].map((n) => `${w.gate} 0${n}`);
      if (codes.join('|') !== wantCodes.join('|')) failures.push(`${name}: rule (t) fix 6 ${at('#why')} gate codes are [${codes.join(', ')}], expected [${wantCodes.join(', ')}]`);
    }
  }

  // Rule (t), fix 6, CSS half: no summary pseudo-element draws a "+" or minus glyph.
  for (const m of allCss.matchAll(/([^{}]*summary[^{}]*)\{([^}]*)\}/g)) {
    const glyph = m[2].match(/content:\s*["'](\+|−|-|\\2212|\\2B|\\002B)["']/i);
    if (glyph) failures.push(`rule (t) fix 6 (EN and ES) dist CSS gives \`${m[1].trim().slice(0, 50)}\` content: "${glyph[1]}"`);
  }
}

// Rule (w): SEO and privacy plumbing. robots.txt and the sitemap follow the build mode; every page has one H1, a
// canonical URL, social tags, valid JSON-LD (FAQPage / Article only on published pages without placeholders), the
// no cookie banner (the site uses no analytics) and no third-party script; hreflang only on the landing pages; noindex exactly on draft pages in a launch build.
{
  const robotsTxt = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
  if (!robotsTxt) failures.push('rule (w) dist/robots.txt is missing');
  else if (!launch && !/^Disallow: \/\s*$/m.test(robotsTxt)) failures.push('rule (w) a draft build robots.txt must disallow everything');
  else if (launch && !/^Sitemap: \S+\/sitemap-index\.xml\s*$/m.test(robotsTxt)) failures.push('rule (w) a launch build robots.txt must point to sitemap-index.xml');

  const sitemapFiles = readdirSync(dist).filter((n) => /^sitemap.*\.xml$/.test(n));
  if (!launch && sitemapFiles.length > 0) failures.push(`rule (w) a draft build must not have a sitemap, found ${sitemapFiles.join(', ')}`);
  if (launch) {
    if (!sitemapFiles.includes('sitemap-index.xml')) failures.push('rule (w) a launch build has no sitemap-index.xml');
    const urls = sitemapFiles
      .filter((n) => n !== 'sitemap-index.xml')
      .flatMap((n) => [...readFileSync(join(dist, n), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
    for (const u of urls) if (!published.has(u)) failures.push(`rule (w) the sitemap lists ${u}, which is not published`);
    for (const p of published) if (!urls.includes(p)) failures.push(`rule (w) published page ${p} is missing from the sitemap`);
  }

  const analytics = /googletagmanager|google-analytics|gtag\(|plausible|clarity\.ms|hotjar|fbevents|connect\.facebook|segment\.com|matomo|piwik/i;
  for (const file of files) {
    const name = relative(dist, file);
    const html = readFileSync(file, 'utf8');
    const path = pagePath(name);
    const is404 = name === '404.html';
    const isLanding = landingNames.has(name);

    const h1s = html.match(/<h1\b/g)?.length ?? 0;
    if (h1s !== 1) failures.push(`${name}: rule (w) ${h1s} <h1> elements, expected exactly 1`);

    if (!is404) {
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      const want = new URL(path, 'https://cutt.events').href;
      if (canonical !== want) failures.push(`${name}: rule (w) canonical is ${canonical ?? 'missing'}, expected ${want}`);
    }
    for (const tag of ['og:title', 'og:description', 'og:url']) {
      if (!html.includes(`property="${tag}"`)) failures.push(`${name}: rule (w) missing <meta property="${tag}">`);
    }
    for (const tag of ['twitter:card', 'twitter:title', 'twitter:description']) {
      if (!html.includes(`name="${tag}"`)) failures.push(`${name}: rule (w) missing <meta name="${tag}">`);
    }

    const alternates = html.match(/rel="alternate" hreflang=/g)?.length ?? 0;
    if (isLanding && alternates !== 3) failures.push(`${name}: rule (w) landing page has ${alternates} hreflang links, expected 3 (en, es, x-default)`);
    // An interior page has hreflang links (en, es, x-default) exactly when it has a twin in the other language, and the twin links back.
    const bothPublished = !launch || (published.has(enPathOf(path)) && published.has(toEs(enPathOf(path))));
    const wantAlternates = !isLanding && !is404 && hasTwin(path) && bothPublished ? 3 : isLanding ? 3 : 0;
    if (!isLanding && alternates !== wantAlternates) failures.push(`${name}: rule (w) interior page has ${alternates} hreflang links, expected ${wantAlternates}`);
    if (alternates === 3 && !isLanding) {
      const en = enPathOf(path);
      const own = [[en, 'en'], [toEs(en), 'es'], [en, 'x-default']];
      for (const [p, lang] of own) {
        if (!html.includes(`hreflang="${lang}" href="https://cutt.events${p}"`)) failures.push(`${name}: rule (w) hreflang ${lang} should point to ${p}`);
      }
      const twin = join(dist, (path === en ? toEs(en) : en).slice(1), 'index.html');
      if (!existsSync(twin)) failures.push(`${name}: rule (w) hreflang twin page ${relative(dist, twin)} was not built`);
    }

    // In a launch build an interior page is noindex exactly when its content is draft.
    if (launch && !isLanding && !is404) {
      const noindex = /name="robots" content="noindex/.test(html);
      if (published.has(path) && noindex) failures.push(`${name}: rule (w) published page has a noindex tag`);
      if (!published.has(path) && !noindex) failures.push(`${name}: rule (w) draft page has no noindex tag in a launch build`);
    }

    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      let data;
      try { data = JSON.parse(m[1]); } catch { failures.push(`${name}: rule (w) invalid JSON-LD`); continue; }
      const type = data['@type'];
      if (/Review|AggregateRating/.test(m[1])) failures.push(`${name}: rule (w) JSON-LD with reviews or ratings`);
      if ((type === 'FAQPage' || type === 'Article') && (!published.has(path) || /\[(?:PENDIENTE|DATO A CONFIRMAR)/.test(m[1]))) {
        failures.push(`${name}: rule (w) ${type} JSON-LD on an unpublished page or with placeholders`);
      }
    }
    if (!/<script type="application\/ld\+json">[^<]*"@type":"Organization"/.test(html)) failures.push(`${name}: rule (w) no Organization JSON-LD`);

    // Privacy: no analytics tool and no third-party script is in the HTML (the site has no consent banner because it uses none).
    if (analytics.test(html)) failures.push(`${name}: rule (w) analytics code in the HTML; the site uses none (if it ever does, bring back a consent banner first)`);
    for (const m of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/g)) {
      if (/^(?:https?:)?\/\//.test(m[1])) failures.push(`${name}: rule (w) third-party script ${m[1]}`);
    }
  }
}

// Rule (x): every redirect page points to a page that exists, and says so in its canonical link.
for (const file of redirectFiles) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const target = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/)?.[1];
  if (!target) { failures.push(`${name}: rule (x) redirect without a target`); continue; }
  const targetFile = join(dist, target.replace(/^\//, ''), 'index.html');
  if (!existsSync(targetFile)) failures.push(`${name}: rule (x) redirect target ${target} has no page`);
  if (!html.includes(`<link rel="canonical" href="https://cutt.events${target}"`)) failures.push(`${name}: rule (x) redirect has no canonical link to ${target}`);
}

// Retired: rules (d) header anchors, (e), (h), (j), (q) fix 2, (r) fix 3, (s) fix 3 and (t) fix 6 check the sections of the PREVIOUS landing
// (departures table, #pass, #brief, gate lists, crew and work tables). The current home is built differently, so they are dropped from the report.
// Set CHECK_LEGACY_LANDING=true to see them again.
const RETIRED = /rule \((?:e|h|j)\)|rule \(d\) header nav anchors|rule \(q\) fix 2|rule \(r\) fix 3|rule \(s\) fix 3|rule \(t\) fix 6/;
if (process.env.CHECK_LEGACY_LANDING !== 'true') {
  for (let i = failures.length - 1; i >= 0; i--) if (RETIRED.test(failures[i])) failures.splice(i, 1);
}
if (failures.length > 0) {
  console.error(`check:dist found ${failures.length} problem(s):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`check:dist OK (${files.length} page(s) + ${redirectFiles.length} redirect(s), ${launch ? 'launch' : 'draft'} build)`);
