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

const defs: PhotoDef[] = [
  { src: 'hero-evento-especial', w: 1400, label: 'BARCELONA · SPECIAL EVENT', alt: 'Outdoor gala stage surrounded by climbing plants and flowers' },
  { src: 'hero-bernabeu', w: 2000, label: 'MADRID · GALA DINNER · REAL MADRID STADIUM', alt: 'Round gala tables set on the pitch of a stadium' },
  { src: 'hero-cena-exterior-bcn', w: 2000, label: 'BARCELONA · OUTDOOR DINNER', alt: 'Long dinner table by the harbour in Barcelona' },
  { src: 'hero-gala-bodega', w: 2000, label: 'BARCELONA · GALA DINNER AT CODORNÍU', alt: 'Gala dinner in a historic brick cellar' },
  // { src: 'hero-alicante-teambuilding', w: 2000, label: 'ALICANTE · TEAMBUILDING' }  // PENDIENTE foto
  { src: 'hero-gala-floral', w: 2000, label: 'GRANADA · GALA DINNER', alt: 'Gala dinner hall with floral decoration' },
  { src: 'hero-coctel', w: 2000, label: 'BARCELONA · WELCOME COCKTAIL', alt: 'Guests at an evening welcome cocktail on a terrace' },
  // { src: 'hero-malaga-meeting', w: 2000, label: 'MÁLAGA · MEETING' }  // PENDIENTE foto
  { src: 'hero-terraza-alella', w: 2000, label: 'BARCELONA · WINERY LUNCH', alt: 'Table set for lunch among vineyards' },
  { src: 'hero-cena-privada-boveda', w: 1620, label: 'MADRID · PRIVATE DINNER', alt: 'Private dinner under a brick vaulted ceiling' },
  { src: 'hero-cena-grupo', w: 2000, label: 'MALLORCA · TRADITIONAL DINNER', alt: 'Group dinner in a Mallorcan restaurant' },
  { src: 'hero-gala-claustro', w: 2000, label: 'BARCELONA · GALA DINNER AT CAPELLA', alt: 'Gala dinner in a stone cloister' },
];

export interface HeroPhoto extends PhotoDef {
  jpg: ImageMetadata;
  small: ImageMetadata; // WebP, 1000 px wide
  large: ImageMetadata; // WebP, `w` px wide
}

const files = import.meta.glob<ImageMetadata>('../assets/hero/hero-*.{webp,jpg}', { eager: true, import: 'default' });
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

export const heroSrcset = (p: HeroPhoto) => `${p.small.src} 1000w, ${p.large.src} ${p.w}w`;
export const heroCaption = (p: HeroPhoto) => p.label;
