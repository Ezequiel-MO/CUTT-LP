// Layout of the split-flap board (used on the server for the first render and in the browser when the column count changes).
// Each logical line is word-wrapped to the number of columns, and every resulting row is centred on the board.

export type FlapTone = 'dark' | 'accent';
export interface FlapLine {
  text: string;
  tone: FlapTone;
}
export interface FlapCell {
  ch: string;
  // 'blank' is an empty tile (padding or a space between words).
  tone: FlapTone | 'blank';
}

export function wrap(text: string, cols: number): string[] {
  const rows: string[] = [];
  let row = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = row ? `${row} ${word}` : word;
    if (next.length <= cols || !row) {
      row = next;
    } else {
      rows.push(row);
      row = word;
    }
  }
  if (row) rows.push(row);
  return rows;
}

export function layout(lines: FlapLine[], cols: number): { cells: FlapCell[]; rows: number } {
  const cells: FlapCell[] = [];
  let rows = 0;
  for (const line of lines) {
    for (const row of wrap(line.text.toUpperCase(), cols)) {
      const text = row.slice(0, cols);
      const left = Math.floor((cols - text.length) / 2);
      const right = cols - text.length - left;
      for (let i = 0; i < left; i++) cells.push({ ch: '', tone: 'blank' });
      for (const ch of text) cells.push(ch === ' ' ? { ch: '', tone: 'blank' } : { ch, tone: line.tone });
      for (let i = 0; i < right; i++) cells.push({ ch: '', tone: 'blank' });
      rows++;
    }
  }
  return { cells, rows };
}

const POOL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&';
export function randomChar(not = ''): string {
  let c = not;
  while (c === not) c = POOL[Math.floor(Math.random() * POOL.length)];
  return c;
}
