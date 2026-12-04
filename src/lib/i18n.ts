// Language helpers shared by every page and component. The language of a page is read from its URL: everything under /es/ is Spanish.
import { isEs, toEs, toEn, hasTwin, twinPath, enPathOf } from './routes.mjs';
import { uiEs } from '../i18n/ui-es';
import type { Lang } from '../i18n/types';

export type { Lang };
export { toEs, toEn, hasTwin, twinPath, enPathOf };

export const langOf = (url: URL | string): Lang => (isEs(typeof url === 'string' ? url : url.pathname) ? 'es' : 'en');

// An English internal path in the given language ("/work/" -> "/es/trabajo/"). External links and anchors pass through.
export const L = (path: string, lang: Lang): string => (lang === 'es' ? toEs(path) : path);

// Texts written once in English in the templates; the Spanish page looks each one up in src/i18n/ui-es.ts.
// A missing Spanish text stops the build: no English text can slip into a /es/ page.
export function tr(lang: Lang) {
  return (key: string): string => {
    if (lang === 'en') return key;
    const text = uiEs[key];
    if (text === undefined) throw new Error(`Missing Spanish text in src/i18n/ui-es.ts: ${JSON.stringify(key)}`);
    return text;
  };
}

// Picks the value of the page language from a pair.
export const pick = <T>(lang: Lang, pair: { en: T; es: T }): T => pair[lang];

// The links of the site in the page language (same names as `url` in lib/content.ts).
export function urlFor(lang: Lang) {
  return {
    home: L('/', lang),
    programmes: L('/programmes/', lang),
    programme: (id: string) => L(`/programmes/${id}/`, lang),
    destinations: L('/destinations/', lang),
    destination: (id: string) => L(`/destinations/${id}/`, lang),
    work: L('/work/', lang),
    blog: L('/blog/', lang),
    blogCategory: (slug: string) => L(`/blog/category/${slug}/`, lang),
    blogPost: (id: string) => L(`/blog/${id}/`, lang),
    team: L('/team/', lang),
    agencies: L('/for-agencies/', lang),
    quoteBuddy: L('/quote-buddy/', lang),
    quoteBuddyClient: L('/quote-buddy/client-view/', lang),
    quoteBuddyView: L('/quote-buddy/our-view/', lang),
    request: L('/request-a-proposal/', lang),
    requestFor: (slug: string) => L(`/request-a-proposal/?destination=${slug}`, lang),
    contact: L('/contact/', lang),
  };
}

// Date in the page language, e.g. "12 March 2025" / "12 de marzo de 2025".
export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
