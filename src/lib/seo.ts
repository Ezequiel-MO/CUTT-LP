import { address } from '../data/site';
import type { Lang } from '../i18n/types';

// Spanish pages say so in every block: inLanguage "es-ES" (English pages are left as they were).
const tag = <T extends object>(block: T, lang: Lang): T => (lang === 'es' ? { ...block, inLanguage: 'es-ES' } : block);

// Structured data builders. Both return [] unless the page is published and holds no "[PENDIENTE" text, so placeholders
// never reach a search engine. No reviews or ratings are ever generated.

const hasPlaceholder = (value: unknown) => JSON.stringify(value).includes('[PENDIENTE') || JSON.stringify(value).includes('[DATO A CONFIRMAR');

// FAQPage: for a page whose FAQ is written (no placeholder in it). Draft pages are noindex anyway, so the status is not asked (the parameter stays for the callers).
// FAQPage data only for published pages (a draft page, or one with a placeholder, emits none). status undefined = the caller already knows it is published.
export function faqJsonLd(faq: { q: string; a: string }[], status?: string, lang: Lang = 'en'): object[] {
  if (faq.length === 0 || hasPlaceholder(faq) || (status !== undefined && status !== 'published')) return [];
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }, lang),
  ];
}

// BlogPosting of an article: headline, description, datePublished, author (a Person only when the full name is on the team page, else the company), publisher and image (if the post has one).
// Left out when the post still has a placeholder, so no placeholder reaches a search engine. Draft pages are noindex anyway, so the status does not matter here.
export function blogPostingJsonLd(
  post: { h1: string; description: string; date: Date },
  opts: { pageUrl: string; siteUrl: string; author: { name: string; person: boolean }; imageUrl?: string; lang?: Lang },
): object[] {
  if (hasPlaceholder([post.h1, post.description])) return [];
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.h1,
      description: post.description,
      datePublished: post.date.toISOString(),
      author: { '@type': opts.author.person ? 'Person' : 'Organization', name: opts.author.name },
      publisher: { '@type': 'Organization', name: 'CUTT/events', url: opts.siteUrl },
      mainEntityOfPage: opts.pageUrl,
      ...(opts.imageUrl ? { image: opts.imageUrl } : {}),
    }, opts.lang ?? 'en'),
  ];
}

// BreadcrumbList for a page whose hero shows no visible breadcrumb trail (same data as components/page/Breadcrumbs.astro).
export function breadcrumbJsonLd(crumbs: { label: string; href: string }[], site: URL, lang: Lang = 'en'): object[] {
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.label, item: new URL(crumb.href, site).href })),
    }, lang),
  ];
}

// ContactPage with the one ContactPoint of the site (phone, email, languages). Nothing else is claimed about the organisation.
export function contactPageJsonLd(path: string, site: URL, lang: Lang = 'en'): object[] {
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: lang === 'es' ? 'Contacto CUTT/events' : 'Contact CUTT/events',
      url: new URL(path, site).href,
      mainEntity: {
        '@type': 'Organization',
        name: 'CUTT/events',
        url: site.href,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+34 647 80 11 60',
          email: 'hola@cutt.events',
          availableLanguage: ['English', 'Spanish'],
        },
        address: { '@type': 'PostalAddress', ...address },
      },
    }, lang),
  ];
}

// Service of a programme page: what we offer, who offers it (the company) and where. Only facts the page itself states.
export function serviceJsonLd(service: { name: string; description: string; path: string }, site: URL, lang: Lang = 'en'): object[] {
  if (hasPlaceholder(service)) return [];
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.description,
      url: new URL(service.path, site).href,
      provider: { '@type': 'Organization', name: 'CUTT/events', url: site.href },
      areaServed: lang === 'es' ? ['España', 'Europa'] : ['Spain', 'Europe'],
    }, lang),
  ];
}

// CollectionPage of /work/: the list of the cases shown on it (names only: there are no case pages to point to).
export function collectionPageJsonLd(page: { name: string; description: string; path: string }, items: { title: string }[], site: URL, lang: Lang = 'en'): object[] {
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: page.name,
      description: page.description,
      url: new URL(page.path, site).href,
      isPartOf: { '@type': 'WebSite', name: 'CUTT/events', url: site.href },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title })),
      },
    }, lang),
  ];
}

// Person of each member of /team/ (name, job title, email and phone as shown on the page; the portrait only when there is one).
export function peopleJsonLd(people: { name: string; role: string; email?: string; phone?: string; image?: string; linkedin?: string }[], site: URL, lang: Lang = 'en'): object[] {
  return people.map((p) => tag({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: p.name,
    jobTitle: p.role,
    worksFor: { '@type': 'Organization', name: 'CUTT/events', url: site.href },
    ...(p.email ? { email: p.email } : {}),
    ...(p.phone ? { telephone: p.phone } : {}),
    ...(p.image ? { image: p.image } : {}),
    ...(p.linkedin ? { sameAs: [p.linkedin] } : {}),
  }, lang));
}

// HowTo: a page that explains a process in steps (name and text of each step as written on the page).
export function howToJsonLd(howTo: { name: string; description?: string; steps: { name: string; text: string }[] }, lang: Lang = 'en'): object[] {
  if (howTo.steps.length === 0 || hasPlaceholder(howTo)) return [];
  return [
    tag({
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: howTo.name,
      ...(howTo.description ? { description: howTo.description } : {}),
      step: howTo.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
    }, lang),
  ];
}
