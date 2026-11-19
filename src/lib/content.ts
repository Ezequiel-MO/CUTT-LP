// Shared helpers for the interior pages: which entries are public, and the URL of each page.
import { getCollection } from 'astro:content';

type Collection = 'programmes' | 'destinations' | 'cases' | 'team' | 'blog' | 'pages';

// Every entry gets a page (drafts are built with noindex so the team can review them).
export async function allEntries<C extends Collection>(name: C) {
  return getCollection(name);
}

// Public listings, menus and the sitemap only show published entries.
export async function publishedEntries<C extends Collection>(name: C) {
  const entries = await getCollection(name);
  return entries.filter((entry) => entry.data.status === 'published');
}

// Entries shown in listings, menus and related-content blocks. A launch build (ALLOW_INDEXING=true) lists
// published entries only. Any other build is noindex as a whole and lists drafts too, so the team can review them.
export async function listableEntries<C extends Collection>(name: C) {
  return import.meta.env.ALLOW_INDEXING === 'true' ? publishedEntries(name) : allEntries(name);
}

export const isDraft =(entry: { data: { status: string } }) => entry.data.status !== 'published';

// Entry id -> public URL. Ids may contain a slash ("spain/barcelona").
export const url = {
  programmes: '/programmes/',
  programme: (id: string) => `/programmes/${id}/`,
  destinations: '/destinations/',
  destination: (id: string) => `/destinations/${id}/`,
  work: '/work/',
  workCase: (id: string) => `/work/${id}/`,
  blog: '/blog/',
  blogCategory: (slug: string) => `/blog/category/${slug}/`,
  blogPost: (id: string) => `/blog/${id}/`,
  team: '/team/',
  agencies: '/for-agencies/',
  request: '/request-a-proposal/',
  requestFor: (slug: string) => `/request-a-proposal/?destination=${slug}`,
  contact: '/contact/',
};

export const blogCategories = [
  { slug: 'industry-news', label: 'Industry news' },
  { slug: 'our-projects', label: 'Our projects' },
  { slug: 'visits-events', label: 'Visits & events' },
  { slug: 'destination-guides', label: 'Destination guides' },
] as const;
