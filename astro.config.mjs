// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { fileURLToPath } from 'node:url';
import { publishedPaths } from './scripts/lib/published.mjs';
import { hasTwin, enPathOf, toEs } from './src/lib/routes.mjs';
import rehypePending from './src/lib/rehype-pending.mjs';
import rehypeLong from './src/lib/rehype-long.mjs';
import { devFormSimulator } from './scripts/dev-form-simulator.mjs';

// A launch build (ALLOW_INDEXING=true) lists published pages in the sitemap and drops noindex from them.
// Any other build is noindex as a whole and has no sitemap.
// ONE switch for the launch: LAUNCH=true (ALLOW_INDEXING=true still works). It is copied to ALLOW_INDEXING here, so every other file reads a single value.
const launch = process.env.LAUNCH === 'true' || process.env.ALLOW_INDEXING === 'true';
if (launch) process.env.ALLOW_INDEXING = 'true';
const published = publishedPaths();
// The layout reads the list (hreflang is only written between two published pages); a bundled module cannot read the content folder itself.
process.env.PUBLISHED_PATHS = JSON.stringify([...published]);

// ONE switch for "do not index": LAUNCH / ALLOW_INDEXING (both unset = draft build). A draft build is noindex everywhere, in four places that all follow it:
// the robots meta of every page (src/layouts/Base.astro), robots.txt (src/pages/robots.txt.ts), no sitemap (below) and the X-Robots-Tag HTTP header,
// written here for Netlify (_headers) and Apache/IONOS (.htaccess), plus the robots meta on the small redirect pages Astro generates.
// To launch: build with LAUNCH=true (npm run build:launch) and every one of them disappears. netlify.toml has no robots header of its own any more: it comes from the _headers file written here.
const noindexEverywhere = {
  name: 'noindex-everywhere',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (launch) return;
      const { existsSync, readdirSync, readFileSync, writeFileSync, appendFileSync } = await import('node:fs');
      const { join } = await import('node:path');
      const root = fileURLToPath(dir);
      // A draft/test build must not force HTTPS or redirect www (that is for the real domain): drop the launch-only block of .htaccess.
      const ht = join(root, '.htaccess');
      if (existsSync(ht)) {
        const text = readFileSync(ht, 'utf8');
        const from = text.indexOf('# LAUNCH-ONLY-BEGIN');
        const endMark = '# LAUNCH-ONLY-END';
        const to = text.indexOf(endMark);
        if (from > -1 && to > from) writeFileSync(ht, text.slice(0, from) + text.slice(to + endMark.length).trimStart());
      }
      const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []));
      for (const file of walk(root)) {
        const html = readFileSync(file, 'utf8');
        if (!html.includes('http-equiv="refresh"') || html.includes('name="robots"')) continue;
        writeFileSync(file, html.replace('<head>', '<head><meta name="robots" content="noindex, nofollow">'));
      }
      writeFileSync(join(root, '_headers'), ['/*', '  X-Robots-Tag: noindex, nofollow', ''].join('\n'));
      const htaccess = join(root, '.htaccess');
      const rule = ['', '# Draft build (ALLOW_INDEXING not set): no page may be indexed.', '<IfModule mod_headers.c>', 'Header set X-Robots-Tag "noindex, nofollow"', '</IfModule>', ''].join('\n');
      if (existsSync(htaccess)) appendFileSync(htaccess, rule);
      else writeFileSync(htaccess, rule);
    },
  },
};

// https://astro.build/config
export default defineConfig({
  integrations: [
    noindexEverywhere,
    ...(launch
    ? [
        sitemap({
          // Only published pages; redirects, drafts, blog categories without a published article and blog page 2+ stay out.
          filter: (page) => published.has(new URL(page).pathname),
          // hreflang alternates: only between a page and its twin (Spanish slugs are translated, so the plugin's own locale mapping does not apply),
          // and only when both are published. x-default points to the English page.
          serialize(item) {
            const path = new URL(item.url).pathname;
            if (!hasTwin(path)) return item;
            const en = enPathOf(path);
            const es = toEs(en);
            if (!published.has(en) || !published.has(es)) return item;
            const site = 'https://cutt.events';
            return { ...item, links: [{ url: site + en, lang: 'en' }, { url: site + es, lang: 'es' }, { url: site + en, lang: 'x-default' }] };
          },
        }),
      ]
    : []),
  ],
  // Used to build absolute canonical and hreflang URLs.
  site: 'https://cutt.events',
  // Self-hosted at build time (served from /_astro/); nothing loads from Google at runtime.
  fonts: [
    {
      // Archivo's width axis, pinned to its condensed end, is the display voice.
      name: 'Archivo',
      cssVariable: '--font-display',
      provider: fontProviders.google(),
      weights: ['700 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      stretch: '62% 125%',
      fallbacks: ['Arial Narrow', 'sans-serif'],
      options: { experimental: { variableAxis: { wdth: [['62', '125']] } } },
    },
    {
      name: 'Archivo',
      cssVariable: '--font-text',
      provider: fontProviders.google(),
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    // The three voices of the castells hero (landing only, see HeroCastells.astro).
    {
      name: 'Barlow Condensed',
      cssVariable: '--font-hero-display',
      provider: fontProviders.google(),
      weights: [500, 600],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      name: 'Cormorant Garamond',
      cssVariable: '--font-hero-accent',
      provider: fontProviders.google(),
      weights: [500],
      styles: ['italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'Inter',
      cssVariable: '--font-hero-text',
      provider: fontProviders.google(),
      weights: [300],
      styles: ['italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'Red Hat Mono',
      cssVariable: '--font-mono',
      provider: fontProviders.google(),
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  build: { inlineStylesheets: 'never' },
  // Dev only (apply: 'serve'): answers /api/send-form.php, which PHP serves in production. Never part of the build.
  vite: { plugins: [devFormSimulator()] },
  // Placeholders in Markdown content get the same marked remark as the rest of the copy.
  markdown: { processor: unified({ rehypePlugins: [rehypePending, rehypeLong] }) },
  // Old links and the country hubs that have no page of their own. In a static build these become small
  // HTML pages with a meta refresh and a canonical link; a host-level 301 can be added at launch.
  redirects: {
    '/incentive-travel-spain/': '/programmes/incentive-travel/',
    '/meetings-congresses-spain/': '/programmes/meetings-congresses/',
    '/team-building-spain/': '/programmes/team-building/',
    '/special-events-gala-dinners-spain/': '/programmes/special-events-gala-dinners/',
    '/case-studies/': '/work/',
    '/about/': '/team/',
    '/destinations/portugal/': '/destinations/',
    '/destinations/italy/': '/destinations/',
    '/destinations/czech-republic/': '/destinations/',
    '/destinations/czech-republic/prague/': '/destinations/',
    // Spanish country hubs without a page of their own (same as the English ones).
    '/es/destinos/portugal/': '/es/destinos/',
    '/es/destinos/italia/': '/es/destinos/',
    // Pages of the previous site (cutt.events, snapshot of March 2026). /contact and /destinations keep their URL.
    '/meetings/': '/programmes/meetings-congresses/',
    '/services-success-stories/': '/programmes/meetings-congresses/',
    '/teambuilding-activities/': '/programmes/team-building/',
    '/motivate-reward-inspire-corporate-incentive-trips/': '/programmes/incentive-travel/',
    '/special-events-themed-dinners/': '/programmes/special-events-gala-dinners/',
    '/our-team-your-team/': '/team/',
    '/es/dmc-espana/': '/es/',
    '/es/reunion/': '/es/programas/reuniones-y-congresos/',
    // Old blog posts (they were at the site root).
    '/benefits-of-hybrid-events-engaging-audiences-in-person-and-online/': '/blog/hybrid-events-benefits/',
    '/corporate-event-trends-2025-spain-portugal/': '/blog/corporate-event-trends-2025-spain-portugal/',
    '/culinary-experiences-to-wow-your-event-guests/': '/blog/culinary-experiences-for-event-guests/',
    '/event-planning-essentials-tips-for-a-seamless-corporate-event-in-europe/': '/blog/event-planning-essentials-corporate-event-europe/',
    '/team-building-spain-portugal/': '/programmes/team-building/',
    '/understanding-the-new-royal-decree-933-2021-what-it-means-for-tourism/': '/blog/royal-decree-933-2021-tourism/',
    '/the-crypt-of-gaudis-guell-colony/': '/blog/crypt-of-gaudis-guell-colony/',
    '/✨gala-viles-florides-2025/': '/blog/viles-florides-gala-2025/',
  },
});
