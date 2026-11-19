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
    }),
});

// Cases: written once here, read by /work/, /work/<slug>/ and the "Related work" sections of the programme pages.
// Anonymous by default: no years, client names or logos, unless a case sets `client` / `date` on purpose. A case page with fewer than 300 words or no photos stays noindex and out of the sitemap
// (see src/lib/cases.ts and scripts/lib/published.mjs), and its card shows no "See case" link until it is enriched.
const programmeKey = z.enum(['incentive', 'meetings', 'team-building', 'special-events']);
const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Card label: "Nordic group · Spain · 300 guests".
      tag: z.string(),
      // Client name: only when it can be published. Shown first in the card label.
      client: z.string().optional(),
      // Free text, e.g. "February 2023". Shown last in the card label.
      date: z.string().optional(),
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
      // Photos of the case page.
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      status,
      order: z.number().default(0),
    }),
});

// The team: one entry per person. Drafts show only in review builds.
const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      email: z.string(),
      photo: z.object({ src: image().optional(), alt: z.string() }).optional(),
      // Two or three lines.
      bio: z.string(),
      order: z.number().default(0),
      status,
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
      template: z.enum(['hub', 'agencies', 'team', 'legal', 'contact', 'request', 'thanks']),
      manage: z.array(z.string()).optional(),
      steps: z.array(card).optional(),
      people: z.array(z.object({ name: z.string(), role: z.string() })).optional(),
      conditions: z.string().optional(),
    }),
});

export const collections = { programmes, destinations, cases, team, blog, pages };
