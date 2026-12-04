// robots.txt follows the build: a draft build asks every crawler (search engines and AI bots alike) to stay out; a LAUNCH build allows
// crawling, names the AI bots that are welcome and points to the sitemap. Individual draft pages are kept out of a launch build by their own noindex tag.
// The launch switch is LAUNCH=true (see astro.config.mjs).
import type { APIRoute } from 'astro';

const AI_BOTS = ['GPTBot', 'ClaudeBot', 'PerplexityBot'];

export const GET: APIRoute = ({ site }) => {
  const launch = import.meta.env.ALLOW_INDEXING === 'true';
  const body = launch
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        ...AI_BOTS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
        `Sitemap: ${new URL('sitemap-index.xml', site).href}`,
        '',
      ].join('\n')
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
