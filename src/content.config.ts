// Content collections for the interior pages. One Markdown file per page: the
// frontmatter holds the structured fields the templates need, the body holds the
// free text (intro paragraphs). Everything not confirmed is written as
// "[PENDIENTE: …]"; <Txt> highlights it.
//
// status: draft  -> <meta name="robots" content="noindex">, out of the sitemap and the public listings.
// status: published -> indexed (once ALLOW_INDEXING=true for the launch build, see Base.astro).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const status = z.enum(['draft', 'published']).default('draft');
const card = z.object({ title: z.string(), body: z.string() });
const faq = z.array(z.object({ q: z.string(), a: z.string() }));

// Fields every page has. `title` is the <title>; `h1` is the single H1 of the page.
const seo = (image: () => z.ZodType) => ({
  title: z.string(),
  description: z.string().default('[PENDIENTE: 150-160 caracteres]'),
  h1: z.string(),
  status,
  // Local asset (WebP, width/height from the file). Absent: the template shows a placeholder frame.
  image: z.object({ src: image(), alt: z.string() }).optional(),
});

const programmes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programmes' }),
  schema: ({ image }) =>
    z.object({
      ...seo(image),
      // Short name for cards and filters: "Incentive travel".
      shortName: z.string(),
      order: z.number().default(0),
      included: z.array(z.string()),
      // Three sample ideas.
      ideas: z.array(card),
      // Ids of the destinations collection where this programme is delivered.
      destinations: z.array(z.string()).default([]),
      // Ids of the work collection.
      related: z.array(z.string()).default([]),
      // Four questions.
      faq,
    }),
});

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: ({ image }) =>
    z.object({
      ...seo(image),
      // hub: /destinations/ is a page, not an entry. country: Spain. city: a city page.
      kind: z.enum(['country', 'city']),
      // Short name used in headings: "Barcelona".
      name: z.string(),
      // Value of ?destination= on /request-a-proposal/.
      requestSlug: z.string(),
      order: z.number().default(0),
      eventTypes: z.array(z.string()),
      venues: z.array(z.string()),
      practical: z.object({ airport: z.string(), hotels: z.string(), season: z.string() }),
      related: z.array(z.string()).default([]),
      faq,
      // City template (src/pages/destinations/[...id].astro, components/destination/). When present the page uses the new city layout;
      // when absent it keeps the old one. Everything here lives in the city's own file, so a new city = one file.
      page: z
        .object({
          // Hero photo (a file of destinos/, Unsplash) and its alt text.
          hero: z.object({ src: image(), alt: z.string(), focus: z.string().optional(), creditSlug: z.enum(['barcelona', 'madrid', 'valencia', 'bilbao', 'sant-benet', 'penedes']).optional() }),
          // "{City} at a glance" (components/destination/AtAGlance.astro): ONLY verified data; a missing field is not drawn. `temperatures`: 12 monthly averages in °C.
          facts: z
            .object({
              airport: z.string().optional(),
              toCentre: z.string().optional(),
              // High-speed train connections (destination + duration), e.g. [{ to: "Barcelona", time: "about 3 h" }]. No connection, no row.
              highSpeed: z.array(z.object({ to: z.string(), time: z.string() })).optional(),
              // Train that is not high-speed (Lisbon: Porto), drawn in the 8th cell as "Train to {to}". Only when there is no highSpeed row.
              train: z.object({ to: z.string(), time: z.string() }).optional(),
              // Flight connection (an island with no train), e.g. { from: "Barcelona", time: "about 1 h" }: drawn in the 8th cell as "Flight from Barcelona". No data, no cell.
              flight: z.object({ from: z.string(), time: z.string() }).optional(),
              currency: z.string().optional(),
              languages: z.string().optional(),
              temperatures: z.array(z.number()).length(12).optional(),
              // 12 sunset times ("17:45"), Jan..Dec, local time.
              sunsets: z.array(z.string().regex(/^\d{1,2}:\d{2}$/)).length(12).optional(),
              sunshine: z.string().optional(),
            })
            .default({}),
          // "What we love here": six cards, photos from the bank (public/banco-fotos, never stock). `photo` is the path without -1000.webp/.jpg.
          love: z.array(z.object({ photo: z.string(), caption: z.string(), alt: z.string(), title: z.string().optional(), text: z.string() })).default([]),
          // "Tips for event organisers": the city's own blocks (airport, coaches, where to stay, venues). The "look after your belongings" block is common to Spain
          // (components/destination/BelongingsTip.astro) and is added by the template.
          // First sentence of the common belongings block, when a city wants its own ("Barcelona has a reputation for pickpockets, ...").
          belongingsIntro: z.string().optional(),
          tips: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
          // Calendar "Events that affect your event".
          calendar: z
            .object({
              // Optional manual level of a month (1-12), over the one derived from the events' intensity.
              // One line right under the H2 ("The best months for events in ... are ..."). Optional.
              intro: z.string().optional(),
              monthLevels: z.record(z.string(), z.enum(['green', 'orange', 'red'])).default({}),
              // Seasonal destinations (Mallorca): the season of each month, Jan..Dec ("low" = green, "mid" = orange, "high" = red). The colour is the highest of season and events.
              // Own legend text of the three colours (a seasonal destination): { green, orange, red }, each the full sentence shown next to its swatch.
              legend: z.object({ green: z.string(), orange: z.string(), red: z.string() }).optional(),
              seasons: z.array(z.enum(['low', 'mid', 'high'])).length(12).optional(),
              events: z.array(
                z.object({
                  name: z.string(),
                  // Short label of the marker (default: name).
                  short: z.string().optional(),
                  // No month: the marker goes in the "Date to confirm" row under the strip.
                  month: z.number().int().min(1).max(12).optional(),
                  // verified: true + start/end -> exact dates. Otherwise "Usually {usually}".
                  verified: z.boolean(),
                  start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
                  end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
                  // Fixed-date festivity (same day every year, "MM-DD"): shown with no "~" / "usually", set verified: true.
                  fixed: z.string().regex(/^\d{2}-\d{2}$/).optional(),
                  // Text of the panel (what the event is).
                  description: z.string().optional(),
                  usually: z.string().optional(),
                  // Short day text for the month cell of an unverified event, e.g. "24" -> "~24 La Mercè (usually)". No day: "~La Mercè (usually)".
                  shortDate: z.string().optional(),
                  note: z.string().optional(),
                  where: z.string().optional(),
                  // Own list of points; without it the event inherits the template of its `type` and `intensity` (src/lib/event-affects.ts).
                  affects: z.array(z.string()).optional(),
                  type: z.enum(['congress', 'music', 'festival']).optional(),
                  intensity: z.enum(['Very high', 'High', 'Medium', 'Low']).optional(),
                  tip: z.string().optional(),
                  source: z.string().url().optional(),
                  // Dates still to be confirmed: the event is listed ONLY in the panel of these months (1-12), without a date in the strip. No `month`.
                  tbcMonths: z.array(z.number().int().min(1).max(12)).optional(),
                  // Optional extras of the newer city calendars (see DestinationCalendar.astro): other months where it is listed, the Dates text verbatim, no day in the cell, Source link for unverified dates.
                  alsoMonths: z.array(z.number().int().min(1).max(12)).optional(),
                  datesText: z.string().optional(),
                  noDate: z.boolean().optional(),
                  showSource: z.boolean().optional(),
                  // The short name never wraps inside its month cell (a long single word such as "Sant'Ambrogio").
                  nowrap: z.boolean().optional(),
                }),
              ),
            })
            .optional(),
        })
        .optional(),
    }),
});

// Cases: written once here, read by /work/ and the "Related work" sections of the programme and city pages. They are cards only: there are no case pages (no /work/<slug>/),
// so nothing links to a case. Anonymous by default: no years, client names or logos, unless a case sets `client` / `date` on purpose.
// The long text (`body`), `metaTitle`, `glance` and `clips` of a case are kept in its file for the day case pages come back; nothing shows them now.
const programmeKey = z.enum(['incentive', 'meetings', 'team-building', 'special-events']);
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // The <title> of the case page without the site name (60 characters at most with " | CUTT/events"); when absent, `title` is used.
      metaTitle: z.string().optional(),
      // "At a glance" facts under the intro of the case page (e.g. ["140 guests", "Milan and Lake Como", "May 2026"]).
      glance: z.array(z.string()).optional(),
      // Card label: "Nordic group · Spain · 300 guests".
      tag: z.string(),
      // Client name: only when it can be published. Shown first in the card label.
      client: z.string().optional(),
      // Free text, e.g. "February 2023". Shown last in the card label.
      date: z.string().optional(),
      // Destination slugs (requestSlug of the destinations, e.g. "barcelona") whose city page lists this case under "Our work".
      city: z.array(z.string()).default([]),
      // Destination page this case links to from its card on /work/ ("Explore Milan →"): the id of a PUBLISHED destination, e.g. "spain/barcelona" or "italy/milan".
      // Leave it out when the case has no clear destination page (the card then has no link). workCases() fails the build if the id does not exist.
      destination: z.string().optional(),
      // Optional split inside Meetings & congresses: the meetings we organise, or the groups of delegates at international congresses.
      subprogramme: z.enum(['meetings', 'congress-groups']).optional(),
      // One programme or several.
      programme: z.union([programmeKey, z.array(programmeKey)]).transform((value) => (Array.isArray(value) ? value : [value])),
      // Short text of the card.
      summary: z.string(),
      // Small label over the photo, e.g. "Ten years together".
      badge: z.string().optional(),
      // Card photo. The alt text is kept even before the file exists (the card then shows the grey placeholder).
      photo: z.object({ src: image().optional(), alt: z.string() }).optional(),
      // Case stories (Incentive travel page): the mono line "PLACE · YEAR · GROUP". All optional; leave out what is not confirmed.
      place: z.string().optional(),
      // Year of the case (a number, e.g. 2025). It is the ONLY thing /work/ is sorted by (newest first): every case shown on /work/ needs it
      // (the build fails otherwise, see workCases() in src/lib/cases.ts). It also shows in the mono line of the card.
      year: z.number().int().optional(),
      group: z.string().optional(),
      // false: the story shows only the mono line (no big title); `title` is still used for the aria label and the /work/ card.
      showTitle: z.boolean().default(true),
      // Case block of the programme pages: { incentive: 1 } = first of the three cases of /programmes/incentive-travel/. Keys: the programme keys and
      // `index` (/programmes/). Each page needs exactly three cases (positions 1, 2, 3); chosen by hand, never by date.
      featured: z.partialRecord(z.enum(['incentive', 'meetings', 'team-building', 'special-events', 'index']), z.number().int().min(1).max(3)).optional(),
      // A case with videos and no photos: the cover of its card on /work/ is the poster of one of its clips (a file of public/videos/work/), and `clips`
      // lists its videos (the `file` of each entry of src/data/videos.ts) in the order the case page shows them.
      cover: z.object({ poster: z.string(), alt: z.string(), label: z.string() }).optional(),
      clips: z.array(z.string()).default([]),
      // Meta description of the case page (when it is not written, the page uses the summary).
      description: z.string().optional(),
      // Photos of the case page.
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      // Photo carousel of the case page (src/assets/cases/<case>/, see src/lib/case-images.ts): base name, native width of the large
      // files, caption in capitals and alt text.
      images: z.array(z.object({ src: z.string(), w: z.number(), label: z.string(), alt: z.string() })).default([]),
      // One sentence, shown in italics under the carousel as "The challenge".
      challenge: z.string().optional(),
      // LEGACY, YYYY-MM: it only breaks a tie between two cases of the SAME year on /work/ (it keeps the order they had before the list was
      // sorted by year). A new case does not need it: leave it out and same-year cases go by title. Never shown on the site.
      sortDate: z.union([z.literal(''), z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)]).optional(),
      status,
      order: z.number().default(0),
    }),
});

// Spanish text of the cases (src/content/cases-es/<same file name as the case>.md): ONLY the fields that carry words. Everything else (photos, year,
// programme, city, order, status…) is read from the English case of the same name; src/lib/cases.ts merges the two. The texts of the photos
// (label and alt) are in src/data/photo-text-es.ts, one list for every photo of the site.
const casesEs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases-es' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string().optional(),
    glance: z.array(z.string()).optional(),
    tag: z.string(),
    client: z.string().optional(),
    date: z.string().optional(),
    summary: z.string(),
    badge: z.string().optional(),
    photoAlt: z.string().optional(),
    place: z.string().optional(),
    group: z.string().optional(),
    challenge: z.string().optional(),
    description: z.string().optional(),
    coverAlt: z.string().optional(),
    coverLabel: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      ...seo(image),
      category: z.enum(['industry-news', 'our-projects', 'visits-events', 'destination-guides']),
      date: z.coerce.date(),
      author: z.string(),
      readingTime: z.string(),
      // Optional: show "See it on LinkedIn / Instagram" buttons.
      linkedin_url: z.string().url().optional(),
      instagram_url: z.string().url().optional(),
    }),
});

// Pages with their own layout: team, for-agencies, contact, legal pages, request-a-proposal.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      ...seo(image),
      // hub: the metadata of a section index (/programmes/, /destinations/, /work/, /blog/); its route lives in src/pages/<section>/.
      template: z.enum(['hub', 'agencies', 'team', 'legal', 'contact', 'request', 'thanks', 'quotebuddy', 'quotebuddyclient', 'quotebuddyview']),
      manage: z.array(z.string()).optional(),
      steps: z.array(card).optional(),
      people: z.array(z.object({ name: z.string(), role: z.string() })).optional(),
      conditions: z.string().optional(),
      // /team/: the questions of its "Frequently asked questions" section (the section and the FAQPage data appear only when there are some).
      faq: faq.default([]),
      // /for-agencies/: the two ways of working (cards + one closing line) and the text of the "Proposal" step for agencies.
      ways: z.array(card).optional(),
      waysNote: z.string().optional(),
      proposalStep: z.string().optional(),
      // /for-agencies/ (every block of the page is written in its file, in each language): the trust line under the hero button, the text of the Brief step, and the blocks
      // "Pricing…", "Your client stays yours", "One contact…", "On site…", "From our work" (a case of /work/ with a link to it) and "Credentials" (the FAQ is `faq`).
      heroNote: z.string().optional(),
      briefStep: z.string().optional(),
      pricing: z.object({ title: z.string(), intro: z.string(), cards: z.array(card) }).optional(),
      stays: z.object({ title: z.string(), points: z.array(z.string()) }).optional(),
      oneContact: z.object({ title: z.string(), paragraphs: z.array(z.string()) }).optional(),
      onSite: z.object({ title: z.string(), paragraphs: z.array(z.string()) }).optional(),
      fromWork: z.object({ title: z.string(), caseTitle: z.string(), label: z.string(), text: z.string(), linkLabel: z.string() }).optional(),
      credentials: z.object({ title: z.string(), license: z.string(), member: z.string() }).optional(),
      // Legal pages: the date of the "Last updated" line (e.g. "December 2026").
      updated: z.string().optional(),
    }),
});

export const collections = { programmes, destinations, cases, casesEs, blog, pages };
