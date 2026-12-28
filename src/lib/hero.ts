// The one-line subtitle of a hero, taken from the body of a page: the first real paragraph (comments and headings skipped);
// a short paragraph is used whole, a long one is cut after its first sentence (unless `whole`: /for-agencies/ shows its whole paragraph). Nothing for a paragraph with a pending marker.
export function heroSubtitle(body: string | undefined, whole = false): string | undefined {
  const text = (body ?? '').replace(/<!--[\s\S]*?-->/g, '');
  const paragraph = text
    .split(/\n\s*\n|\n(?=#)/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith('#') && !p.startsWith('-'));
  if (!paragraph || paragraph.includes('[PENDIENTE') || paragraph.includes('[DATO A CONFIRMAR')) return undefined;
  const flat = paragraph.replace(/\s+/g, ' ');
  if (whole || flat.length <= 120) return flat;
  return flat.split(/(?<=[.!?])\s+/)[0];
}

// The H1 on two lines: everything before `marker` and the rest (from the marker on), e.g. "Incentive Travel" / "in Spain & Europe".
export function splitTitle(h1: string, marker: string): { title: string; accent?: string } {
  const i = h1.indexOf(marker);
  if (i <= 0) return { title: h1 };
  return { title: h1.slice(0, i).trim(), accent: h1.slice(i).trim() };
}

