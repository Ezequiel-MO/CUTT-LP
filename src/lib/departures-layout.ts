// Tile layout of the departures board: which character goes in which tile, for each of the three modes.
//   wide   (>= 1200px): one line per project, the chosen columns side by side.
//   tablet (768-1199):  lines: DATE DESTINATION FROM GUESTS / TYPE STATUS / HIGHLIGHT (only the chosen columns).
//   phone  (< 768):     FROM and GUESTS are left out: DATE DESTINATION / TYPE STATUS / HIGHLIGHT (wrapped).
// The columns are a config: the home shows all seven, /programmes/incentive-travel/ shows five (no TYPE; STATUS only on live rows).
import type { Dep } from '../data/departures';

export type Mode = 'wide' | 'tablet' | 'phone';
export type Tone = 'letter' | 'now' | 'confirmed' | 'delivered' | 'incentive' | 'meeting' | 'congress' | 'special' | 'gap';
export type Field = 'date' | 'city' | 'from' | 'type' | 'guests' | 'highlight' | 'status';
export interface Cell {
  ch: string;
  tone: Tone;
}
export type Widths = Record<Field, number>;
export interface BoardConfig {
  fields: Field[];
  // STATUS tiles only on NOW OPERATING and CONFIRMED rows (DELIVERED rows leave them empty).
  liveOnlyStatus?: boolean;
  // Smallest number of tile columns on a phone (the highlight wraps to it).
  phoneMinCols?: number;
  // Padding tiles (the unused part of a column) are left empty and transparent: only the text gets tiles.
  trimBlank?: boolean;
  // Columns left out of the tablet layout.
  tabletHide?: Field[];
  // Lines of a project on a phone, as lists of columns (a line holding only 'highlight' wraps to the board width).
  phoneGroups?: Field[][];
  // Phone lines holding only one of these columns wrap to the board width (default: only 'highlight').
  wrapFields?: Field[];
  // Header names that replace the default ones (a board fed with other data, e.g. cities).
  labels?: Partial<Record<Field, string>>;
}
export const ALL_FIELDS: Field[] = ['date', 'city', 'from', 'type', 'guests', 'highlight', 'status'];
export const DEFAULT_CONFIG: BoardConfig = { fields: ALL_FIELDS };

const LABELS: Record<Field, string> = { date: 'Date', city: 'Destination', from: 'From', type: 'Type', guests: 'Guests', highlight: 'Highlight', status: 'Status' };

export const tileText = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
export const guestsText = (d: Dep) => (d.guests == null ? '—' : `${d.approx ? '~' : ''}${d.guests}`);

// The Spanish words of the Spanish board (src/data/departures.ts, localizeDep) are listed too.
const STATUS_TONE: Record<string, Tone> = { 'NOW OPERATING': 'now', CONFIRMED: 'confirmed', DELIVERED: 'delivered', 'EN CURSO': 'now', CONFIRMADO: 'confirmed', REALIZADO: 'delivered' };
const TYPE_TONE: Record<string, Tone> = { INCENTIVE: 'incentive', MEETING: 'meeting', CONGRESS: 'congress', 'SPECIAL EVENT': 'special', INCENTIVO: 'incentive', 'REUNIÓN': 'meeting', CONGRESO: 'congress', 'EVENTO ESPECIAL': 'special' };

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

// Fields of each line of a project, for a mode (only the enabled columns; empty lines drop out).
function groups(mode: Mode, cfg: BoardConfig): Field[][] {
  const hidden = mode === 'tablet' ? (cfg.tabletHide ?? []) : [];
  const on = (list: Field[]) => list.filter((f) => cfg.fields.includes(f) && !hidden.includes(f));
  const raw: Field[][] =
    mode === 'wide'
      ? [cfg.fields]
      : mode === 'tablet'
        ? cfg.fields.includes('type')
          ? [['date', 'city', 'from', 'guests'], ['type', 'status'], ['highlight']]
          : [['date', 'city', 'from', 'guests', 'status'], ['highlight']]
        : (cfg.phoneGroups ?? [['date', 'city'], ['type', 'status'], ['highlight']]);
  return raw.map(on).filter((g) => g.length > 0);
}
// The column of a phone line that wraps to the board width, or null when the line has a fixed width.
const wrapField = (g: Field[], cfg: BoardConfig): Field | null => (g.length === 1 && (cfg.wrapFields ?? ['highlight']).includes(g[0]) ? g[0] : null);
const rawText = (d: Dep, f: Field): string => (f === 'guests' ? guestsText(d) : String(d[f] ?? ''));
const lineWidth = (g: Field[], w: Widths) => g.reduce((sum, f) => sum + w[f], 0) + (g.length - 1);

export interface ModeInfo {
  cols: number;
  lines: number;
  // Phone only: rows taken by each wrapping column.
  wrap?: Partial<Record<Field, number>>;
}
export function modeInfo(mode: Mode, w: Widths, data: Dep[], cfg: BoardConfig = DEFAULT_CONFIG): ModeInfo {
  const gs = groups(mode, cfg);
  if (mode !== 'phone') return { cols: Math.max(...gs.map((g) => lineWidth(g, w))), lines: gs.length };
  const fixed = gs.filter((g) => !wrapField(g, cfg));
  const cols = Math.max(...fixed.map((g) => lineWidth(g, w)), cfg.phoneMinCols ?? 1);
  const wrap: Partial<Record<Field, number>> = {};
  let rows = 0;
  for (const g of gs) {
    const f = wrapField(g, cfg);
    if (!f) continue;
    wrap[f] = Math.max(...data.map((d) => wrapWords(tileText(rawText(d, f)), cols).length));
    rows += wrap[f]!;
  }
  return { cols, lines: fixed.length + rows, wrap };
}

// Header labels of the wide layout: tile column where each starts, and its width.
export function headerLabels(w: Widths, cfg: BoardConfig = DEFAULT_CONFIG): { label: string; start: number; span: number }[] {
  let start = 0;
  return cfg.fields.map((f) => {
    const item = { label: cfg.labels?.[f] ?? LABELS[f], start, span: w[f] };
    start += w[f] + 1;
    return item;
  });
}

export function layoutProject(dep: Dep | undefined, mode: Mode, w: Widths, info: ModeInfo, cfg: BoardConfig = DEFAULT_CONFIG): Cell[] {
  const { cols, lines } = info;
  const cells: Cell[] = Array.from({ length: cols * lines }, () => ({ ch: '', tone: 'gap' as Tone }));
  if (!dep) return cells;

  const put = (line: number, start: number, text: string, width: number, tone: Tone, right = false) => {
    const t = tileText(text);
    const pad = right ? width - t.length : 0;
    for (let i = 0; i < width && start + i < cols; i++) {
      const ch = t[i - pad];
      // Unused part of the column: no tile at all when trimBlank is on (a space between words keeps its tile).
      if (ch === undefined && cfg.trimBlank) continue;
      cells[line * cols + start + i] = { ch: ch === undefined || ch === ' ' ? '' : ch, tone };
    }
  };

  const gs = groups(mode, cfg);
  let line = 0;
  for (const g of gs) {
    const wf = mode === 'phone' ? wrapField(g, cfg) : null;
    if (wf) {
      wrapWords(tileText(rawText(dep, wf)), cols).forEach((row, i) => put(line + i, 0, row, cfg.trimBlank ? row.length : cols, 'letter'));
      line += info.wrap?.[wf] ?? 1;
      continue;
    }
    let x = 0;
    for (const f of g) {
      switch (f) {
        case 'date': put(line, x, dep.date, w.date, 'letter'); break;
        case 'city': put(line, x, dep.city, w.city, 'letter'); break;
        case 'from': put(line, x, dep.from, w.from, 'letter'); break;
        case 'type': put(line, x, dep.type, w.type, TYPE_TONE[dep.type]); break;
        case 'guests': put(line, x, guestsText(dep), w.guests, 'letter', true); break;
        case 'highlight': put(line, x, dep.highlight, w.highlight, 'letter'); break;
        case 'status':
          if (!(cfg.liveOnlyStatus && (dep.status === 'DELIVERED' || dep.status === 'REALIZADO'))) put(line, x, dep.status, w.status, STATUS_TONE[dep.status]);
          break;
      }
      x += w[f] + 1;
    }
    line++;
  }
  return cells;
}

// Rows of one page. When the list does not fill the last page, it continues from the first rows (the live ones).
export function pageRows<T>(rows: T[], page: number, size: number): (T | undefined)[] {
  if (rows.length <= size) return rows;
  return Array.from({ length: size }, (_, i) => rows[(page * size + i) % rows.length]);
}
export const pageCount = (n: number, size: number) => Math.max(1, Math.ceil(n / size));
