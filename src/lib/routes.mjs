// Route map between the English site (/) and the Spanish one (/es/). Plain JS so astro.config.mjs and the scripts can import it too.
// English path <-> Spanish path, segment by segment. A page "has a twin" only if it is in EN_WITH_ES: a page with no twin gets no hreflang
// and its language switch goes to the home page of the other language.

export const SEGMENTS = {
  programmes: 'programas',
  'incentive-travel': 'viajes-de-incentivo',
  'meetings-congresses': 'reuniones-y-congresos',
  'team-building': 'team-building',
  'special-events-gala-dinners': 'eventos-especiales-cenas-de-gala',
  destinations: 'destinos',
  spain: 'espana',
  portugal: 'portugal',
  italy: 'italia',
  lisbon: 'lisboa',
  milan: 'milan',
  work: 'trabajo',
  team: 'equipo',
  'for-agencies': 'para-agencias',
  'request-a-proposal': 'solicitar-propuesta',
  'thank-you': 'gracias',
  contact: 'contacto',
  'quote-buddy': 'quote-buddy',
  'client-view': 'vista-cliente',
  'our-view': 'nuestra-vision',
  blog: 'blog',
  'legal-notice': 'aviso-legal',
  'privacy-policy': 'politica-de-privacidad',
  'cookies-policy': 'politica-de-cookies',
};

const REVERSE = Object.fromEntries(Object.entries(SEGMENTS).map(([en, es]) => [es, en]));

// English pages that have a Spanish version.
export const EN_WITH_ES = new Set([
  '/',
  '/programmes/',
  '/programmes/incentive-travel/',
  '/programmes/meetings-congresses/',
  '/programmes/team-building/',
  '/programmes/special-events-gala-dinners/',
  '/destinations/',
  '/destinations/spain/',
  '/destinations/spain/barcelona/',
  '/destinations/spain/madrid/',
  '/destinations/spain/valencia/',
  '/destinations/spain/mallorca/',
  '/destinations/spain/malaga/',
  '/destinations/spain/sevilla/',
  '/destinations/spain/bilbao/',
  '/destinations/spain/alicante/',
  '/destinations/portugal/lisbon/',
  '/destinations/italy/milan/',
  '/work/',
  '/team/',
  '/for-agencies/',
  '/request-a-proposal/',
  '/request-a-proposal/thank-you/',
  '/contact/',
  '/quote-buddy/',
  '/quote-buddy/client-view/',
  '/quote-buddy/our-view/',
  '/blog/',
  '/legal-notice/',
  '/privacy-policy/',
  '/cookies-policy/',
]);

// Splits "/a/b/?x=1#y" into the path and the rest ("?x=1#y").
function split(path) {
  const i = path.search(/[?#]/);
  return i === -1 ? [path, ''] : [path.slice(0, i), path.slice(i)];
}

export function isEs(path) {
  const [p] = split(path);
  return p === '/es' || p.startsWith('/es/');
}

// "/programmes/incentive-travel/?x" -> "/es/programas/viajes-de-incentivo/?x". Anchors alone ("#faq") and external links are left as they are.
export function toEs(path) {
  if (!path.startsWith('/') || isEs(path)) return path;
  const [p, rest] = split(path);
  if (p === '/') return `/es/${rest}`;
  const trailing = p.endsWith('/');
  const segs = p.split('/').filter(Boolean).map((s) => SEGMENTS[s] ?? s);
  return `/es/${segs.join('/')}${trailing ? '/' : ''}${rest}`;
}

// "/es/programas/viajes-de-incentivo/" -> "/programmes/incentive-travel/".
export function toEn(path) {
  if (!isEs(path)) return path;
  const [p, rest] = split(path);
  const segs = p.split('/').filter(Boolean).slice(1).map((s) => REVERSE[s] ?? s);
  if (segs.length === 0) return `/${rest}`;
  return `/${segs.join('/')}/${rest}`;
}

// The English path of any page (the canonical key used to look up things such as the social image).
export const enPathOf = (path) => split(toEn(path))[0];

// Does this page (either language) have a twin in the other one?
export function hasTwin(path) {
  return EN_WITH_ES.has(enPathOf(path));
}

// Path of the same page in the other language, or the home page of that language if there is none. `to` is the target language.
export function twinPath(path, to) {
  const en = enPathOf(path);
  if (!EN_WITH_ES.has(en)) return to === 'es' ? '/es/' : '/';
  return to === 'es' ? toEs(en) : en;
}
