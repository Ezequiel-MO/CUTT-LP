// Rows of the departures board on /alt2/: one row per project. No client names; only month and year, never exact dates.
// Written in capitals as they appear on the tiles (the board strips accents: "ESPAÑOLA" -> "ESPANOLA").
export type Dep = {
  date: string;
  city: string;
  from: string;
  type: 'INCENTIVE' | 'MEETING' | 'CONGRESS' | 'SPECIAL EVENT';
  guests: number | null;
  // true when the number is an estimate: shown as "~350".
  approx?: boolean;
  highlight: string;
  status: 'NOW OPERATING' | 'CONFIRMED' | 'DELIVERED';
};

export const departures: Dep[] = [
  { date: 'NOV 2026', city: 'MADRID', from: 'USA', type: 'CONGRESS', guests: 35, highlight: 'EXCLUSIVE SERVICES', status: 'NOW OPERATING' },
  { date: 'OCT 2026', city: 'MADRID', from: 'ROMANIA', type: 'CONGRESS', guests: 350, approx: true, highlight: 'ESMO · 4 SIMULTANEOUS GROUPS', status: 'NOW OPERATING' },
  { date: 'OCT 2026', city: 'BARCELONA', from: 'ROMANIA', type: 'CONGRESS', guests: 78, highlight: 'UEG WEEK · 2 SIMULTANEOUS GROUPS', status: 'NOW OPERATING' },
  { date: 'MAY 2027', city: 'ALICANTE', from: 'NORDIC', type: 'MEETING', guests: 120, highlight: 'PAELLA CONTEST', status: 'CONFIRMED' },
  { date: 'MAY 2027', city: 'MADRID', from: 'SINGAPORE', type: 'INCENTIVE', guests: 80, highlight: 'FIESTA ESPAÑOLA', status: 'CONFIRMED' },
  { date: 'OCT 2026', city: 'BARCELONA', from: 'SPAIN', type: 'SPECIAL EVENT', guests: 300, highlight: 'EXCLUSIVE REGISTRATION WEBSITE', status: 'DELIVERED' },
  { date: 'SEP 2026', city: 'VALENCIA', from: 'UK', type: 'INCENTIVE', guests: 20, highlight: '10+ YEARS TOGETHER', status: 'DELIVERED' },
  { date: 'SEP 2026', city: 'MALAGA', from: 'CZECHIA', type: 'INCENTIVE', guests: 21, highlight: 'RONDA VISIT', status: 'DELIVERED' },
  { date: 'SEP 2026', city: 'MADRID', from: 'NORDIC', type: 'INCENTIVE', guests: 9, highlight: 'F1 COMPETITION', status: 'DELIVERED' },
  { date: 'JUN 2026', city: 'MADRID', from: 'HONG KONG', type: 'INCENTIVE', guests: 650, highlight: 'REAL MADRID STADIUM GALA DINNER', status: 'DELIVERED' },
  { date: 'JUN 2026', city: 'BARCELONA', from: 'SPAIN', type: 'SPECIAL EVENT', guests: null, highlight: 'FÓRUM VIRIDALIA', status: 'DELIVERED' },
  { date: 'MAY 2026', city: 'BARCELONA', from: 'NORDIC', type: 'MEETING', guests: 56, highlight: 'TECHNICAL VISIT', status: 'DELIVERED' },
  { date: 'MAY 2026', city: 'BARCELONA', from: 'NORDIC', type: 'INCENTIVE', guests: 4, highlight: 'VIP PROGRAMME', status: 'DELIVERED' },
  { date: 'MAY 2026', city: 'MILAN', from: 'SINGAPORE', type: 'INCENTIVE', guests: 120, highlight: 'LAKE COMO EXCURSION', status: 'DELIVERED' },
  { date: 'APR 2026', city: 'BARCELONA', from: 'NORDIC', type: 'INCENTIVE', guests: 15, highlight: 'MONTSERRAT CABLE CAR', status: 'DELIVERED' },
  { date: 'MAR 2026', city: 'ALICANTE', from: 'NORDIC', type: 'MEETING', guests: 24, highlight: 'TECHNICAL VISIT', status: 'DELIVERED' },
  { date: 'MAR 2026', city: 'BARCELONA', from: 'NORDIC', type: 'MEETING', guests: 150, highlight: 'LOCAL FOOD MARKETS', status: 'DELIVERED' },
  { date: 'DEC 2025', city: 'MADRID', from: 'SINGAPORE', type: 'INCENTIVE', guests: 280, highlight: 'CABEZUDOS & TUNA WELCOME', status: 'DELIVERED' },
  { date: 'OCT 2025', city: 'MADRID', from: 'NORDIC', type: 'INCENTIVE', guests: 14, highlight: 'LOCAL FOOD MARKETS', status: 'DELIVERED' },
  { date: 'SEP 2025', city: 'VALENCIA', from: 'UK', type: 'INCENTIVE', guests: 25, highlight: 'MULTI-CITY COMBO · 10+ YEARS', status: 'DELIVERED' },
  { date: 'AUG 2025', city: 'MADRID', from: 'ROMANIA', type: 'CONGRESS', guests: 74, highlight: 'ESC CONGRESS', status: 'DELIVERED' },
  { date: 'MAY 2025', city: 'BARCELONA', from: 'SPAIN', type: 'SPECIAL EVENT', guests: 30, highlight: 'HIKING', status: 'DELIVERED' },
  { date: 'MAY 2025', city: 'MADRID', from: 'GERMANY', type: 'MEETING', guests: 120, highlight: 'ROOFTOP TOUR', status: 'DELIVERED' },
  { date: 'MAY 2025', city: 'MALAGA', from: 'NORDIC', type: 'MEETING', guests: 130, highlight: 'ESPETOS, OLIVE & WINE TASTING', status: 'DELIVERED' },
  { date: 'MAY 2025', city: 'BILBAO', from: 'SINGAPORE', type: 'INCENTIVE', guests: 80, highlight: 'BASQUE GASTRONOMY', status: 'DELIVERED' },
  { date: 'MAY 2025', city: 'MADRID', from: 'GERMANY', type: 'MEETING', guests: 100, highlight: 'PRIVATE VISIT TO TEATRO REAL', status: 'DELIVERED' },
  { date: 'APR 2025', city: 'BARCELONA', from: 'SINGAPORE', type: 'INCENTIVE', guests: 100, highlight: 'HUMAN FOOSBALL TEAMBUILDING', status: 'DELIVERED' },
  { date: 'APR 2025', city: 'MILAN', from: 'SINGAPORE', type: 'INCENTIVE', guests: 120, highlight: 'VILLA NECCHI GALA DINNER', status: 'DELIVERED' },
  { date: 'APR 2025', city: 'BARCELONA', from: 'ROMANIA', type: 'CONGRESS', guests: 12, highlight: 'ESGE CONGRESS GROUP', status: 'DELIVERED' },
  { date: 'APR 2025', city: 'BARCELONA', from: 'GERMANY', type: 'MEETING', guests: 200, highlight: 'EXCLUSIVE HARBOUR DINNER', status: 'DELIVERED' },
  { date: 'FEB 2025', city: 'BARCELONA', from: 'NORDIC', type: 'INCENTIVE', guests: 22, highlight: 'ANDORRA GROUP', status: 'DELIVERED' },
];

// Rows shown at once, and seconds between pages.
export const PAGE_SIZE = 6;
export const PAGE_SECONDS = 6;

// Correct spelling for the screen-reader table (the tiles are capitals without accents).
export const cityLabel: Record<string, string> = { MALAGA: 'Málaga' };

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const monthIndex = (date: string) => {
  const [m, y] = date.split(' ');
  return Number(y) * 12 + MONTHS.indexOf(m);
};

// Order of the board: NOW OPERATING and CONFIRMED first (first page), then DELIVERED from newest to oldest, nudged
// (within a short look-ahead) so the same programme type does not repeat in neighbouring rows.
export function boardOrder(list: Dep[]): Dep[] {
  const out = list.filter((d) => d.status !== 'DELIVERED');
  const pool = list
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => d.status === 'DELIVERED')
    .sort((a, b) => monthIndex(b.d.date) - monthIndex(a.d.date) || a.i - b.i)
    .map(({ d }) => d);
  const LOOK = 5;
  while (pool.length) {
    const last = out.slice(-2).map((d) => d.type);
    let k = pool.findIndex((d, i) => i < LOOK && !last.includes(d.type));
    if (k < 0) k = pool.findIndex((d, i) => i < LOOK && d.type !== last[last.length - 1]);
    if (k < 0) k = 0;
    out.push(...pool.splice(k, 1));
  }
  return out;
}

export const boardRows = boardOrder(departures);

// ---- Spanish board (pages under /es/) ----
// Same rows, same order. Each value is shown in Spanish; the board still writes capitals and drops the accents, as in English.
const MONTHS_ES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const CITY_ES: Record<string, string> = { MILAN: 'MILÁN' };
const FROM_ES: Record<string, string> = {
  USA: 'EEUU', ROMANIA: 'RUMANÍA', NORDIC: 'NÓRDICO', SINGAPORE: 'SINGAPUR', CZECHIA: 'CHEQUIA', 'HONG KONG': 'HONG KONG', GERMANY: 'ALEMANIA', UK: 'R. UNIDO', SPAIN: 'ESPAÑA',
};
const TYPE_ES: Record<string, string> = { INCENTIVE: 'INCENTIVO', MEETING: 'REUNIÓN', CONGRESS: 'CONGRESO', 'SPECIAL EVENT': 'EVENTO ESPECIAL' };
const STATUS_ES: Record<string, string> = { 'NOW OPERATING': 'EN CURSO', CONFIRMED: 'CONFIRMADO', DELIVERED: 'REALIZADO' };
const HIGHLIGHT_ES: Record<string, string> = {
  'EXCLUSIVE SERVICES': 'SERVICIOS EXCLUSIVOS',
  'ESMO · 4 SIMULTANEOUS GROUPS': 'ESMO · 4 GRUPOS SIMULTÁNEOS',
  'UEG WEEK · 2 SIMULTANEOUS GROUPS': 'UEG WEEK · 2 GRUPOS SIMULTÁNEOS',
  'PAELLA CONTEST': 'CONCURSO DE PAELLA',
  'FIESTA ESPAÑOLA': 'FIESTA ESPAÑOLA',
  'EXCLUSIVE REGISTRATION WEBSITE': 'WEB DE REGISTRO EXCLUSIVA',
  '10+ YEARS TOGETHER': 'MÁS DE 10 AÑOS JUNTOS',
  'RONDA VISIT': 'VISITA A RONDA',
  'F1 COMPETITION': 'COMPETICIÓN DE F1',
  'REAL MADRID STADIUM GALA DINNER': 'CENA DE GALA · ESTADIO REAL MADRID',
  'FÓRUM VIRIDALIA': 'FÓRUM VIRIDALIA',
  'TECHNICAL VISIT': 'VISITA TÉCNICA',
  'VIP PROGRAMME': 'PROGRAMA VIP',
  'LAKE COMO EXCURSION': 'EXCURSIÓN AL LAGO DE COMO',
  'MONTSERRAT CABLE CAR': 'TELEFÉRICO DE MONTSERRAT',
  'LOCAL FOOD MARKETS': 'MERCADOS GASTRONÓMICOS LOCALES',
  'CABEZUDOS & TUNA WELCOME': 'BIENVENIDA: CABEZUDOS Y TUNA',
  'MULTI-CITY COMBO · 10+ YEARS': 'COMBO MULTICIUDAD · 10+ AÑOS',
  'ESC CONGRESS': 'CONGRESO ESC',
  HIKING: 'SENDERISMO',
  'ROOFTOP TOUR': 'RUTA POR AZOTEAS',
  'ESPETOS, OLIVE & WINE TASTING': 'ESPETOS, OLIVAS Y VINO',
  'BASQUE GASTRONOMY': 'GASTRONOMÍA VASCA',
  'PRIVATE VISIT TO TEATRO REAL': 'VISITA PRIVADA AL TEATRO REAL',
  'HUMAN FOOSBALL TEAMBUILDING': 'FUTBOLÍN HUMANO',
  'VILLA NECCHI GALA DINNER': 'CENA DE GALA · VILLA NECCHI',
  'ESGE CONGRESS GROUP': 'GRUPO CONGRESO ESGE',
  'EXCLUSIVE HARBOUR DINNER': 'CENA EXCLUSIVA EN EL PUERTO',
  'ANDORRA GROUP': 'GRUPO ANDORRA',
};
const look = (table: Record<string, string>, key: string, what: string) => {
  const found = table[key];
  if (found === undefined) throw new Error(`departures: no Spanish text for ${what} "${key}" (src/data/departures.ts)`);
  return found;
};

// A row in the language of the page. The Spanish type and status words are also listed in src/lib/departures-layout.ts (tiles' colours).
export function localizeDep(d: Dep, lang: 'en' | 'es'): Dep {
  if (lang === 'en') return d;
  const [m, y] = d.date.split(' ');
  return {
    ...d,
    date: `${MONTHS_ES[MONTHS.indexOf(m)]} ${y}`,
    city: CITY_ES[d.city] ?? d.city,
    from: look(FROM_ES, d.from, 'origin'),
    type: look(TYPE_ES, d.type, 'type') as Dep['type'],
    highlight: look(HIGHLIGHT_ES, d.highlight, 'highlight'),
    status: look(STATUS_ES, d.status, 'status') as Dep['status'],
  };
}
export const localizeRows = (rows: Dep[], lang: 'en' | 'es') => rows.map((d) => localizeDep(d, lang));

// Header names of the columns (the home board shows all seven).
export const columnLabelsEs = { date: 'FECHA', city: 'DESTINO', from: 'ORIGEN', type: 'TIPO', guests: 'PAX', highlight: 'DESTACADO', status: 'ESTADO' };

// Correct spelling (with accents) for the screen-reader table.
export const cityLabelEs: Record<string, string> = { MALAGA: 'Málaga', MILAN: 'Milán', 'MILÁN': 'Milán' };
