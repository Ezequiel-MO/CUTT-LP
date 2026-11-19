// robots.txt follows the build: a draft build asks every crawler to stay out; a launch build allows crawling and
// points to the sitemap. Individual draft pages are kept out of a launch build by their own noindex tag.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const launch = import.meta.env.ALLOW_INDEXING === 'true';
  const body = launch
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
