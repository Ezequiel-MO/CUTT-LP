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
