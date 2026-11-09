// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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
});
