// Mini simulator of the redirect rules of public/.htaccess (only the mod_rewrite subset used there): loops, chains and dead targets.
import fs from 'node:fs';
import path from 'node:path';
const lines = fs.readFileSync('public/.htaccess', 'utf8').split(/\r?\n/);
const rules = [];
let conds = [];
for (const raw of lines) {
  const l = raw.trim();
  if (!l || l.startsWith('#')) continue;
  let m;
  if ((m = l.match(/^RewriteCond\s+(\S+)\s+(\S+)(?:\s+\[([^\]]*)\])?$/))) { conds.push({ v: m[1], p: m[2], f: m[3] || '' }); continue; }
  if ((m = l.match(/^RewriteRule\s+(\S+)\s+(\S+)(?:\s+\[([^\]]*)\])?$/))) { rules.push({ pat: m[1], to: m[2], f: m[3] || '', conds }); conds = []; continue; }
}
const val = (v, r) => {
  if (v === '%{HTTPS}') return r.scheme === 'https' && !r.proxyOff ? 'on' : 'off';
  if (v === '%{SERVER_PORT}') return String(r.port);
  if (v === '%{HTTP_HOST}') return r.host;
  if (v === '%{HTTP:X-Forwarded-Proto}') return r.xfp || '';
  throw new Error('var ' + v);
};
const condOk = (c, r) => {
  const actual = val(c.v, r);
  let p = c.p, neg = false;
  if (p.startsWith('!')) { neg = true; p = p.slice(1); }
  let ok;
  if (p.startsWith('=')) ok = actual === p.slice(1);
  else ok = new RegExp(p, /NC/.test(c.f) ? 'i' : '').test(actual);
  return neg ? !ok : ok;
};
function step(r) {
  const pathNoSlash = decodeURIComponent(r.path).replace(/^\//, '');
  for (const rule of rules) {
    const flags = rule.f.split(',');
    const re = new RegExp(rule.pat, flags.includes('NC') ? 'i' : '');
    const m = pathNoSlash.match(re);
    if (!m) continue;
    if (!rule.conds.every((c) => condOk(c, r))) continue;
    if (flags.includes('G')) return { gone: true };
    let to = rule.to.replace(/%\{HTTP_HOST\}/g, r.host).replace(/\$(\d)/g, (_, i) => m[+i] ?? '');
    if (!flags.some((f) => f.startsWith('R'))) return null;
    const u = new URL(to, `${r.scheme}://${r.host}`);
    return { scheme: u.protocol.slice(0, -1), host: u.host, port: u.protocol === 'https:' ? 443 : 80, path: u.pathname, status: 301 };
  }
  return null;
}
function follow(start) {
  const hops = [];
  let r = { ...start };
  for (let i = 0; i < 8; i++) {
    const n = step(r);
    if (!n) return { hops, final: r };
    if (n.gone) return { hops, final: r, gone: true };
    hops.push(`${n.scheme}://${n.host}${n.path}`);
    r = { ...n };
  }
  return { hops, loop: true };
}
const results = [];
const fail = (m) => { results.push('FAIL ' + m); };
const ok = (m) => results.push('ok   ' + m);
const mk = (scheme, host, p = '/', extra = {}) => ({ scheme, host, port: scheme === 'https' ? 443 : 80, path: p, ...extra });

// 1. HTTPS / host scenarios
const scen = [
  ['http://cutt.events/', mk('http', 'cutt.events'), 1, 'https://cutt.events/'],
  ['http://www.cutt.events/team/', mk('http', 'www.cutt.events', '/team/'), 1, 'https://cutt.events/team/'],
  ['https://www.cutt.events/work/', mk('https', 'www.cutt.events', '/work/'), 1, 'https://cutt.events/work/'],
  ['https://cuttingedge-events.com/old/path', mk('https', 'cuttingedge-events.com', '/old/path'), 1, 'https://cutt.events/'],
  ['https://cutt.events/ (no redirect)', mk('https', 'cutt.events'), 0, null],
  ['behind a TLS proxy: HTTPS off, port 80, X-Forwarded-Proto https', { ...mk('http', 'cutt.events'), xfp: 'https' }, 0, null],
  ['behind a TLS proxy: HTTPS off, port 443, no header', { ...mk('https', 'cutt.events'), proxyOff: true }, 0, null],
  ['localhost over http (never redirected)', mk('http', 'localhost:4321'), 0, null],
];
for (const [name, req, wantHops, wantFinal] of scen) {
  const r = follow(req);
  if (r.loop) fail(`${name}: LOOP`);
  else if (r.hops.length !== wantHops) fail(`${name}: ${r.hops.length} hops (${r.hops.join(' -> ')}), expected ${wantHops}`);
  else if (wantFinal && r.hops.at(-1) !== wantFinal) fail(`${name}: ends at ${r.hops.at(-1)}, expected ${wantFinal}`);
  else ok(`${name}${r.hops.length ? ' -> ' + r.hops.at(-1) : ''}`);
}

// 2. Old URLs: one hop, to a page that exists in dist, never to something that redirects again
const olds = [
  '/incentive-travel-spain/', '/meetings-congresses-spain', '/team-building-spain/', '/special-events-gala-dinners-spain/', '/meetings/', '/services-success-stories/',
  '/teambuilding-activities/', '/motivate-reward-inspire-corporate-incentive-trips/', '/special-events-themed-dinners/', '/case-studies/', '/about/', '/our-team-your-team/',
  '/es/dmc-espana/', '/es/reunion/', '/destinations/portugal/', '/destinations/italy/', '/destinations/czech-republic/', '/destinations/czech-republic/prague/', '/es/destinos/portugal/', '/es/destinos/italia/',
  '/%e2%9c%a8gala-viles-florides-2025/', '/corporate-event-trends-2025-spain-portugal/', '/understanding-the-new-royal-decree-933-2021-what-it-means-for-tourism/',
  '/culinary-experiences-to-wow-your-event-guests/', '/team-building-spain-portugal/', '/benefits-of-hybrid-events-engaging-audiences-in-person-and-online/',
  '/event-planning-essentials-tips-for-a-seamless-corporate-event-in-europe/', '/the-crypt-of-gaudis-guell-colony/',
  '/category/destination-guides/', '/category/industry-news/', '/category/our-projects/', '/category/visits-events/', '/category/uncategorized/', '/category/news/page/2/',
  '/tag/dmc/', '/tag/team-building/', '/author/admin/', '/author/montse/', '/feed/', '/blog/feed/', '/comments/feed/', '/category/industry-news/feed/', '/blog/page/2/', '/page/3/',
];
for (const p of olds) {
  const r = follow(mk('https', 'cutt.events', p));
  if (r.loop) { fail(`${p}: LOOP`); continue; }
  if (r.hops.length !== 1) { fail(`${p}: ${r.hops.length} hops (${r.hops.join(' -> ')})`); continue; }
  const dest = new URL(r.hops[0]).pathname;
  const file = path.join('dist', dest, 'index.html');
  if (!fs.existsSync(file)) { fail(`${p}: destination ${dest} does not exist in dist/`); continue; }
  if (/http-equiv="refresh"/.test(fs.readFileSync(file, 'utf8'))) { fail(`${p}: destination ${dest} is itself a redirect page`); continue; }
  ok(`${p} -> ${dest}`);
}
// 410 Gone
for (const p of ['/wp-content/uploads/2024/05/photo.jpg', '/wp-login.php', '/wp-admin/', '/xmlrpc.php', '/wp-json/wp/v2/posts', '/test-post-123/', '/es/test-post-9', '/best-online-casino-spain/', '/apuestas-deportivas/', '/onlyfans-leaks/']) {
  const r = follow(mk('https', 'cutt.events', p));
  if (r.gone) ok(`${p} -> 410 Gone`); else fail(`${p}: expected 410, got ${JSON.stringify(r)}`);
}
// 3. Real pages must never match a rule (no accidental redirect of the new site)
const real = [];
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'index.html') real.push('/' + path.relative('dist', path.dirname(p)).split(path.sep).join('/') + '/'); } };
walk('dist');
let bad = 0;
for (const p of real) {
  const html = fs.readFileSync(path.join('dist', p, 'index.html'), 'utf8');
  if (/http-equiv="refresh"/.test(html)) continue; // the old-URL redirect pages are meant to match
  const r = follow(mk('https', 'cutt.events', p === '//' ? '/' : p));
  if (r.hops.length || r.gone) { bad++; fail(`real page ${p} is redirected: ${r.hops.join(' -> ')}`); }
}
if (!bad) ok(`${real.length} real pages of dist/ are not touched by any rule`);
console.log(results.join('\n'));
console.log(results.some((r) => r.startsWith('FAIL')) ? '\nRESULT: FAILURES' : '\nRESULT: all good');
