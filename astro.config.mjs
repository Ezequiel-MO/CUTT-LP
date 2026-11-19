// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { publishedPaths } from './scripts/lib/published.mjs';
import rehypePending from './src/lib/rehype-pending.mjs';
import rehypeLong from './src/lib/rehype-long.mjs';

// A launch build (ALLOW_INDEXING=true) lists published pages in the sitemap and drops noindex from them.
// Any other build is noindex as a whole and has no sitemap.
const launch = process.env.ALLOW_INDEXING === 'true';
const published = publishedPaths();

// https://astro.build/config
export default defineConfig({
  integrations: launch
    ? [
        sitemap({
          // Only published pages; redirects, drafts, category pages and blog page 2+ stay out.
          filter: (page) => published.has(new URL(page).pathname),
          // hreflang links only between / and /es/ (the sitemap adds them from the locale prefix).
          i18n: { defaultLocale: 'en', locales: { en: 'en-GB', es: 'es-ES' } },
        }),
      ]
    : [],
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
    '/work/esmo-congress-madrid/': '/work/esmo-congress/',
    '/work/eugw-barcelona/': '/work/ueg-week-2026-barcelona/',
    '/about/': '/team/',
    '/destinations/portugal/': '/destinations/',
    '/destinations/italy/': '/destinations/',
    '/destinations/czech-republic/': '/destinations/',
    // Pages of the previous site (cutt.events, snapshot of March 2026). /contact and /destinations keep their URL.
    '/meetings/': '/programmes/meetings-congresses/',
    '/services-success-stories/': '/programmes/meetings-congresses/',
    '/teambuilding-activities/': '/programmes/team-building/',
    '/motivate-reward-inspire-corporate-incentive-trips/': '/programmes/incentive-travel/',
    '/special-events-themed-dinners/': '/programmes/special-events-gala-dinners/',
    '/our-team-your-team/': '/team/',
    '/es/dmc-espana/': '/es/',
    // Old blog posts (they were at the site root).
    '/benefits-of-hybrid-events-engaging-audiences-in-person-and-online/': '/blog/hybrid-events-benefits/',
    '/corporate-event-trends-2025-spain-portugal/': '/blog/corporate-event-trends-2025-spain-portugal/',
    '/culinary-experiences-to-wow-your-event-guests/': '/blog/culinary-experiences-for-event-guests/',
    '/event-planning-essentials-tips-for-a-seamless-corporate-event-in-europe/': '/blog/event-planning-essentials-corporate-event-europe/',
    '/team-building-spain-portugal/': '/blog/unusual-team-building-activities-spain-portugal/',
    '/understanding-the-new-royal-decree-933-2021-what-it-means-for-tourism/': '/blog/royal-decree-933-2021-tourism/',
    '/the-crypt-of-gaudis-guell-colony/': '/blog/crypt-of-gaudis-guell-colony/',
    '/✨gala-viles-florides-2025/': '/blog/viles-florides-gala-2025/',
  },
});
