// Photos of the hero carousel on /alt2/, copied from "WEB NUEVA/carrusel" into src/assets/hero/.
// Each one has a 1000 px WebP, a full-size WebP (width `w`) and a JPG of that same width as the fallback:
//   hero-<src>-1000.webp, hero-<src>-<w>.webp, hero-<src>-<w>.jpg
// `label` is the short caption in capitals. Photos still missing are listed at the bottom, commented out.
import type { ImageMetadata } from 'astro';

interface PhotoDef {
  src: string;
  w: number;
  label: string;
  alt: string;
}

// The first three are chosen by hand: bernabeu, gala-floral, terraza-alella. The rest follow in their previous order:
// evento-especial, claustro, bodega, cena-exterior, boveda, coctel.
// "barcelona-incentive-group-dinner-glass-terrace" (Mallorca, traditional dinner) is no longer in the carousel; its files moved to src/assets/interior/.
const defs: PhotoDef[] = [
  { src: 'madrid-bernabeu-stadium-pitch-banquet-tables', w: 2000, label: 'MADRID · GALA DINNER · REAL MADRID STADIUM', alt: "Banquet tables set on the pitch inside a large football stadium in Madrid" },
  { src: 'granada-gala-dinner-floral-hall-round-tables', w: 2000, label: 'GRANADA · GALA DINNER', alt: "Round banquet tables with floral centrepieces in a bright vaulted hall in Granada" },
  { src: 'alella-meeting-vineyard-terrace-long-table', w: 2000, label: 'BARCELONA · WINERY LUNCH', alt: "Long table with striped chairs on a terrace overlooking vineyards at sunset" },
  { src: 'special-event-garden-stage-wildflower-performers', w: 1400, label: 'BARCELONA · SPECIAL EVENT', alt: "Performers in colourful outfits on a garden stage among wildflowers" },
  { src: 'barcelona-gala-dinner-cloister-pink-lighting', w: 2000, label: 'BARCELONA · GALA DINNER AT CAPELLA', alt: "Round gala tables with white linen in a historic hall lit in warm pink tones" },
  { src: 'barcelona-gala-dinner-brick-vaulted-cellar', w: 2000, label: 'BARCELONA · GALA DINNER AT CODORNÍU', alt: "Round dinner tables set in a historic brick-vaulted cellar near Barcelona" },
  // { src: 'hero-alicante-teambuilding', w: 2000, label: 'ALICANTE · TEAMBUILDING' }  // PENDIENTE foto
  { src: 'barcelona-dinner-table-marina-yachts', w: 2000, label: 'BARCELONA · OUTDOOR DINNER', alt: "Long dinner table on a waterfront terrace facing yachts in Barcelona's marina" },
  // { src: 'hero-malaga-meeting', w: 2000, label: 'MÁLAGA · MEETING' }  // PENDIENTE foto
  { src: 'barcelona-private-dinner-brick-vaulted-cellar', w: 1620, label: 'MADRID · PRIVATE DINNER', alt: "Long banquet table inside a brick vaulted cellar lit by warm wall lights" },
  { src: 'special-event-cocktail-reception-overhead-crowd', w: 2000, label: 'BARCELONA · WELCOME COCKTAIL', alt: "Overhead view of guests mingling at a cocktail reception on a wooden terrace" },
];

export interface HeroPhoto extends PhotoDef {
  jpg: ImageMetadata;
  small: ImageMetadata; // WebP, 1000 px wide
  large: ImageMetadata; // WebP, `w` px wide
}

const files = import.meta.glob<ImageMetadata>('../assets/hero/*.{webp,jpg}', { eager: true, import: 'default' });
const file = (name: string): ImageMetadata => {
  const found = files[`../assets/hero/${name}`];
  if (!found) throw new Error(`Hero photo missing in src/assets/hero: ${name}`);
  return found;
};

export const heroPhotos: HeroPhoto[] = defs.map((d) => ({
  ...d,
  jpg: file(`${d.src}-${d.w}.jpg`),
  small: file(`${d.src}-1000.webp`),
  large: file(`${d.src}-${d.w}.webp`),
}));

