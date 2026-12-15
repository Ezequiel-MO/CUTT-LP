// Cases: one place for the programme keys, the "is this page rich enough to be indexed" rule and the filtered lists.
import { getCollection } from 'astro:content';
import type { Lang } from './i18n';
import { photoTextEs } from '../data/photo-text-es';

export const programmeKeys = [
  { key: 'incentive', label: 'Incentive travel', labelEs: 'Viajes de incentivo' },
  { key: 'meetings', label: 'Meetings & congresses', labelEs: 'Reuniones y congresos' },
  { key: 'team-building', label: 'Team building', labelEs: 'Team building' },
  { key: 'special-events', label: 'Special events', labelEs: 'Eventos especiales' },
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

type CaseEntry = Awaited<ReturnType<typeof getCollection<'cases'>>>[number];

// The case in the language of the page: the English case, with the words of the Spanish file (src/content/cases-es/) laid over it.
// A Spanish page never shows English words: a case with no Spanish file stops the build.
let overlays: Map<string, Record<string, any>> | undefined;
async function overlay(id: string) {
  overlays ??= new Map((await getCollection('casesEs')).map((entry) => [entry.id, entry.data as Record<string, any>]));
  const found = overlays.get(id);
  if (!found) throw new Error(`Missing Spanish text of the case "${id}": add src/content/cases-es/${id}.md`);
  return found;
}
async function localize(entry: CaseEntry, lang: Lang): Promise<CaseEntry> {
  if (lang === 'en') return entry;
  const es = await overlay(entry.id);
  const d = entry.data;
  const text = (src: string, key: 'label' | 'alt') => {
    const t = photoTextEs[src];
    if (!t) throw new Error(`Missing Spanish label/alt of the photo "${src}" (src/data/photo-text-es.ts)`);
    return key === 'label' ? t[0] : t[1];
  };
  return {
    ...entry,
    data: {
      ...d,
      title: es.title,
      metaTitle: es.metaTitle ?? d.metaTitle,
      glance: es.glance ?? d.glance,
      tag: es.tag,
      client: es.client ?? d.client,
      date: es.date ?? d.date,
      summary: es.summary,
      badge: es.badge ?? d.badge,
      photo: d.photo ? { ...d.photo, alt: es.photoAlt ?? d.photo.alt } : d.photo,
      place: es.place ?? d.place,
      group: es.group ?? d.group,
      challenge: es.challenge ?? d.challenge,
      description: es.description ?? d.description,
      cover: d.cover ? { ...d.cover, alt: es.coverAlt ?? d.cover.alt, label: es.coverLabel ?? d.cover.label } : d.cover,
      images: d.images.map((img) => ({ ...img, label: text(img.src, 'label'), alt: text(img.src, 'alt') })),
    },
  } as CaseEntry;
}

// Every case (published or not), in the language of the page.
export async function allCases(lang: Lang = 'en') {
  return Promise.all((await getCollection('cases')).map((entry) => localize(entry, lang)));
}

// Published cases, in card order, optionally for one programme.
export async function publishedCases(programme?: ProgrammeKey, lang: Lang = 'en') {
  const entries = await getCollection('cases');
  const picked = entries
    .filter((entry) => entry.data.status === 'published' && (!programme || entry.data.programme.includes(programme)))
    .sort((a, b) => a.data.order - b.data.order);
  return Promise.all(picked.map((entry) => localize(entry, lang)));
}

// The programme type of a case (its first programme) as the departures-board pill shows it: class suffix and label.
export const caseType = (entry: CaseEntry, lang: Lang = 'en') => {
  const key = entry.data.programme[0];
  const type = { incentive: 'incentive', meetings: 'meeting', 'team-building': 'teambuilding', 'special-events': 'special-event' }[key];
  const labels = lang === 'es'
    ? { incentive: 'INCENTIVO', meetings: 'REUNIÓN', 'team-building': 'TEAM BUILDING', 'special-events': 'EVENTO ESPECIAL' }
    : { incentive: 'INCENTIVE', meetings: 'MEETING', 'team-building': 'TEAM BUILDING', 'special-events': 'SPECIAL EVENT' };
  return { key, type, label: labels[key] };
};

// Todo caso nuevo necesita year. Se ordena por año, de más reciente a más antiguo, nunca a mano.
// Cases of /work/ (and of the city pages): newest `year` first. Inside a year: the legacy `sortDate` when a case still has one (it keeps the order
// the cases had before the list was sorted by year), then by title. A case without `year` goes last here; on /work/ it makes the build fail.
const newestFirst = (entries: CaseEntry[]) =>
  entries.sort((a, b) => {
    const ya = a.data.year ?? 0;
    const yb = b.data.year ?? 0;
    if (ya !== yb) return yb - ya;
    const da = a.data.sortDate || '';
    const db = b.data.sortDate || '';
    if (da !== db) return !da ? 1 : !db ? -1 : db.localeCompare(da);
    return a.data.title.localeCompare(b.data.title);
  });

// The three cases a programme page shows (`featured` in each case file), by position. Anything but exactly three makes the build fail.
export async function featuredCases(key: ProgrammeKey | 'index', lang: Lang = 'en') {
  const picked = (await publishedCases(undefined, lang))
    .filter((entry) => entry.data.featured?.[key] !== undefined && entry.data.images.length > 0)
    .sort((a, b) => a.data.featured![key]! - b.data.featured![key]!);
  const positions = picked.map((entry) => entry.data.featured![key]).join(',');
  if (positions !== '1,2,3') {
    throw new Error(`Programme "${key}" needs exactly 3 published cases with photos and "featured: { ${key}: 1|2|3 }" in src/content/cases/. Found positions: [${positions}] (${picked.map((e) => e.id).join(', ')})`);
  }
  return picked;
}

export async function workCases(lang: Lang = 'en') {
  const shown = (await publishedCases(undefined, lang)).filter((entry) => entry.data.images.length > 0 || entry.data.cover);
  const missing = shown.filter((entry) => !entry.data.year).map((entry) => entry.id);
  if (missing.length > 0) {
    throw new Error(`/work/: every case needs a numeric "year" in src/content/cases/<case>.md (the list is sorted by year, newest first). Missing in: ${missing.join(', ')}`);
  }
  // A case may link to its destination page (`destination`, e.g. "spain/barcelona"): that page must exist and be published, or the link would be a 404.
  const destinations = new Map((await getCollection('destinations')).map((entry) => [entry.id, entry.data.status]));
  const broken = shown.filter((entry) => entry.data.destination && destinations.get(entry.data.destination) !== 'published').map((entry) => `${entry.id} -> ${entry.data.destination}`);
  if (broken.length > 0) {
    throw new Error(`/work/: "destination" must be the id of a published destination (src/content/destinations/): ${broken.join(', ')}`);
  }
  return newestFirst(shown);
}

// Cases of a destination page ("Our work in Barcelona"): at most three published cases with photos whose `city` lists the destination slug, newest year
// first. Same cards and same grid as the programme pages (components/work/FeaturedCases.astro); fewer than three is fine, the cards keep their width.
export const DESTINATION_CASES_MAX = 3;
export async function cityCases(city: string, lang: Lang = 'en') {
  return newestFirst((await publishedCases(undefined, lang)).filter((entry) => entry.data.city.includes(city) && entry.data.images.length > 0)).slice(0, DESTINATION_CASES_MAX);
}
