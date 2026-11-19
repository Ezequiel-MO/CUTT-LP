// Tile layout of the departures board: which character goes in which tile, for each of the three modes.
//   wide   (>= 1200px): one line per project, the seven columns side by side.
//   tablet (768-1199):  three lines: DATE DESTINATION FROM GUESTS / TYPE STATUS / HIGHLIGHT.
//   phone  (< 768):     FROM and GUESTS are left out: DATE DESTINATION / TYPE STATUS / HIGHLIGHT (wrapped).
import type { Dep } from '../data/departures';

export type Mode = 'wide' | 'tablet' | 'phone';
export type Tone = 'letter' | 'now' | 'confirmed' | 'delivered' | 'incentive' | 'meeting' | 'congress' | 'special' | 'gap';
export interface Cell {
  ch: string;
  tone: Tone;
}
export interface Widths {
  date: number;
  city: number;
  from: number;
  type: number;
  guests: number;
  highlight: number;
  status: number;
}

export const tileText = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
export const guestsText = (d: Dep) => (d.guests == null ? '—' : `${d.approx ? '~' : ''}${d.guests}`);

const STATUS_TONE: Record<Dep['status'], Tone> = { 'NOW OPERATING': 'now', CONFIRMED: 'confirmed', DELIVERED: 'delivered' };
const TYPE_TONE: Record<Dep['type'], Tone> = { INCENTIVE: 'incentive', MEETING: 'meeting', CONGRESS: 'congress', 'SPECIAL EVENT': 'special' };

export function widths(data: Dep[]): Widths {
  const max = (f: (d: Dep) => string, min = 0) => Math.max(min, ...data.map((d) => tileText(f(d)).length));
  return {
    date: max((d) => d.date),
    city: max((d) => d.city),
    from: max((d) => d.from),
    type: max((d) => d.type),
    guests: max(guestsText, 4),
    highlight: max((d) => d.highlight),
    status: max((d) => d.status),
  };
}

export function wrapWords(text: string, cols: number): string[] {
  const rows: string[] = [];
  let row = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = row ? `${row} ${word}` : word;
    if (next.length <= cols || !row) row = next;
    else { rows.push(row); row = word; }
  }
  if (row) rows.push(row);
  return rows;
}

export interface ModeInfo {
  cols: number;
  lines: number;
}
export function modeInfo(mode: Mode, w: Widths, data: Dep[]): ModeInfo {
  if (mode === 'wide') return { cols: w.date + w.city + w.from + w.type + w.guests + w.highlight + w.status + 6, lines: 1 };
  if (mode === 'tablet') {
    const l1 = w.date + w.city + w.from + w.guests + 3;
    const l2 = w.type + w.status + 1;
    return { cols: Math.max(l1, l2, w.highlight), lines: 3 };
  }
  const cols = Math.max(w.date + w.city + 1, w.type + w.status + 1);
  const hl = Math.max(...data.map((d) => wrapWords(tileText(d.highlight), cols).length));
  return { cols, lines: 2 + hl };
}

// Header labels of the wide layout: tile column where each starts, and its width.
export function headerLabels(w: Widths): { label: string; start: number; span: number }[] {
  const spans: [string, number][] = [
    ['Date', w.date],
    ['Destination', w.city],
    ['From', w.from],
    ['Type', w.type],
    ['Guests', w.guests],
    ['Highlight', w.highlight],
    ['Status', w.status],
  ];
  let start = 0;
  return spans.map(([label, span]) => {
    const item = { label, start, span };
    start += span + 1;
    return item;
  });
}

export function layoutProject(dep: Dep | undefined, mode: Mode, w: Widths, info: ModeInfo): Cell[] {
  const { cols, lines } = info;
  const cells: Cell[] = Array.from({ length: cols * lines }, () => ({ ch: '', tone: 'gap' as Tone }));
  if (!dep) return cells;

  const put = (line: number, start: number, text: string, width: number, tone: Tone, right = false) => {
    const t = tileText(text);
    const pad = right ? width - t.length : 0;
    for (let i = 0; i < width && start + i < cols; i++) {
      const ch = t[i - pad] ?? '';
      cells[line * cols + start + i] = { ch: ch === ' ' ? '' : ch, tone };
    }
  };
  const status = STATUS_TONE[dep.status];
  const type = TYPE_TONE[dep.type];

  if (mode === 'wide') {
    const [date, city, from, tp, guests, highlight, st] = headerLabels(w);
    put(0, date.start, dep.date, w.date, 'letter');
    put(0, city.start, dep.city, w.city, 'letter');
    put(0, from.start, dep.from, w.from, 'letter');
    put(0, tp.start, dep.type, w.type, type);
    put(0, guests.start, guestsText(dep), w.guests, 'letter', true);
    put(0, highlight.start, dep.highlight, w.highlight, 'letter');
    put(0, st.start, dep.status, w.status, status);
  } else if (mode === 'tablet') {
    put(0, 0, dep.date, w.date, 'letter');
    put(0, w.date + 1, dep.city, w.city, 'letter');
    put(0, w.date + w.city + 2, dep.from, w.from, 'letter');
    put(0, w.date + w.city + w.from + 3, guestsText(dep), w.guests, 'letter', true);
    put(1, 0, dep.type, w.type, type);
    put(1, w.type + 1, dep.status, w.status, status);
    put(2, 0, dep.highlight, w.highlight, 'letter');
  } else {
    put(0, 0, dep.date, w.date, 'letter');
    put(0, w.date + 1, dep.city, w.city, 'letter');
    put(1, 0, dep.type, w.type, type);
    put(1, w.type + 1, dep.status, w.status, status);
    wrapWords(tileText(dep.highlight), cols).forEach((row, i) => put(2 + i, 0, row, cols, 'letter'));
  }
  return cells;
}

// Rows of one page. When the list does not fill the last page, it continues from the first rows (the live ones).
export function pageRows<T>(rows: T[], page: number, size: number): (T | undefined)[] {
  if (rows.length <= size) return rows;
  return Array.from({ length: size }, (_, i) => rows[(page * size + i) % rows.length]);
}
export const pageCount = (n: number, size: number) => Math.max(1, Math.ceil(n / size));
