// Cases: one place for the programme keys, the "is this page rich enough to be indexed" rule and the filtered lists.
import { getCollection } from 'astro:content';

export const programmeKeys = [
  { key: 'incentive', label: 'Incentive travel' },
  { key: 'meetings', label: 'Meetings & congresses' },
  { key: 'team-building', label: 'Team building' },
  { key: 'special-events', label: 'Special events' },
] as const;
export type ProgrammeKey = (typeof programmeKeys)[number]['key'];
// Case programme key -> id of the entry in the `programmes` collection.
export const programmeIds: Record<ProgrammeKey, string> = {
  incentive: 'incentive-travel',
  meetings: 'meetings-congresses',
  'team-building': 'team-building',
  'special-events': 'special-events-gala-dinners',
};

// Card label: the client (if it can be published), the tag, then the date (if any).
export const caseLabel = (data: { client?: string; tag: string; date?: string }) => [data.client, data.tag, data.date].filter(Boolean).join(' · ');

// A case page needs at least this many words in its body and at least one photo to be indexed.
export const MIN_WORDS = 300;

type CaseEntry = Awaited<ReturnType<typeof getCollection<'cases'>>>[number];

export const wordCount = (text: string | undefined) => (text ?? '').replace(/<!--[\s\S]*?-->/g, ' ').split(/\s+/).filter(Boolean).length;
export const hasPhotos = (entry: CaseEntry) => Boolean(entry.data.photo?.src) || entry.data.gallery.length > 0;

// Rich enough to have a public page: 300+ words and photos. Until then the card shows no "See case" link and the page is noindex.
export const isEnriched = (entry: CaseEntry) => wordCount(entry.body) >= MIN_WORDS && hasPhotos(entry);

// Published cases, in card order, optionally for one programme.
export async function publishedCases(programme?: ProgrammeKey) {
  const entries = await getCollection('cases');
  return entries
    .filter((entry) => entry.data.status === 'published' && (!programme || entry.data.programme.includes(programme)))
    .sort((a, b) => a.data.order - b.data.order);
}
