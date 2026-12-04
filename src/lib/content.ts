// Shared helpers for the interior pages: which entries are public, and the URL of each page.
import { getCollection } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { urlFor, L, type Lang } from './i18n';

type Collection = 'programmes' | 'destinations' | 'cases' | 'blog' | 'pages';

// The Spanish version of an entry lives in an "es/" folder of its collection (src/content/<collection>/es/…) and has the same fields.
// These helpers return the entries of ONE language: the English ones never include the "es/" files, and a Spanish entry comes back with the same id as
// its English twin (the "es/" prefix is removed), so ids work the same in both languages and map to URLs with urlFor(lang).
const ES_PREFIX = 'es/';

// Every entry gets a page (drafts are built with noindex so the team can review them).
export async function allEntries<C extends Collection>(name: C, lang: Lang = 'en') {
  const entries = await getCollection(name);
  return entries
    .filter((entry) => entry.id.startsWith(ES_PREFIX) === (lang === 'es'))
    .map((entry) => (lang === 'es' ? { ...entry, id: entry.id.slice(ES_PREFIX.length) } : entry)) as typeof entries;
}

// One entry by id (the English id, in either language). Throws if the Spanish page is missing, so a page never falls back to English by accident.
export async function localEntry<C extends Collection>(name: C, id: string, lang: Lang = 'en') {
  const found = (await allEntries(name, lang)).find((entry) => entry.id === id);
  if (!found) throw new Error(`Missing ${lang} entry "${id}" in the "${name}" collection`);
  return found;
}

// Public listings, menus and the sitemap only show published entries.
export async function publishedEntries<C extends Collection>(name: C, lang: Lang = 'en') {
  const entries = await allEntries(name, lang);
  return entries.filter((entry) => entry.data.status === 'published');
}

// Entries shown in listings, menus and related-content blocks. A launch build (ALLOW_INDEXING=true) lists
// published entries only. Any other build is noindex as a whole and lists drafts too, so the team can review them.
export async function listableEntries<C extends Collection>(name: C, lang: Lang = 'en') {
  return import.meta.env.ALLOW_INDEXING === 'true' ? publishedEntries(name, lang) : allEntries(name, lang);
}

export { urlFor, L };
export const isDraft =(entry: { data: { status: string } }) => entry.data.status !== 'published';

// Entry id -> public URL. Ids may contain a slash ("spain/barcelona").
export const url = {
  programmes: '/programmes/',
  programme: (id: string) => `/programmes/${id}/`,
  destinations: '/destinations/',
  destination: (id: string) => `/destinations/${id}/`,
  work: '/work/',
  blog: '/blog/',
  blogCategory: (slug: string) => `/blog/category/${slug}/`,
  blogPost: (id: string) => `/blog/${id}/`,
  team: '/team/',
  agencies: '/for-agencies/',
  quoteBuddy: '/quote-buddy/',
  request: '/request-a-proposal/',
  requestFor: (slug: string) => `/request-a-proposal/?destination=${slug}`,
  contact: '/contact/',
};

// `intro`: the text under the H1 of the category page. `image`: header image of the category (also its og:image); fill it in with { src, alt } where `src` is an
// ImageMetadata (import it from src/assets/blog/). While it is empty no image block is drawn. A category with no articles is not linked anywhere (see blogCategoriesInUse).
export interface BlogCategory { slug: string; label: string; description: string; intro?: string; image?: { src: ImageMetadata; alt: string } }
export const blogCategories: BlogCategory[] = [
  { slug: 'industry-news', label: 'Industry news', intro: "Trends, regulations and practical advice for people who plan corporate events and incentive travel in Spain and Portugal.", description: "Industry news from CUTT/events: corporate event trends, regulations and tips for planning incentives, meetings and team building in Spain and Portugal." },
  { slug: 'our-projects', label: 'Our projects', intro: "Events we have designed and delivered: what the client needed, what we built and how it went.", description: "Stories from our projects: how CUTT/events designs and delivers incentive programmes, gala dinners and congresses for international groups in Spain and Europe." },
  { slug: 'visits-events', label: 'Visits & events', description: "Visits and events from CUTT/events: the venues, fairs and experiences we explore to bring new ideas and trusted local suppliers to your corporate events." },
  { slug: 'destination-guides', label: 'Destination guides', intro: "Venues, hidden places and local tips for event organisers in Spain and beyond.", description: "Destination guides by CUTT/events: hidden venues, local experiences and practical tips for corporate events and incentive trips in Spain, Portugal and beyond." },
];

// The categories that have at least one listable article: only these are linked from the blog index and the category pages. "Visits & events" comes back by itself with its first article.
export async function blogCategoriesInUse() {
  const posts = await listableEntries('blog');
  return blogCategories.filter((c) => posts.some((p) => p.data.category === c.slug));
}
