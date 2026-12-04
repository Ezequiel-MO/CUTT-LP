// Photos by name: finds the files in src/assets/hero/ and src/assets/cases/<case>/ and the label, alt and width each photo already has
// (src/data/hero-photos.ts for the hero photos, the `images` of the case in src/content/cases/ for the case photos).
// Files: <src>-1000.webp, <src>-<w>.webp and <src>-<w>.jpg.
import type { ImageMetadata } from 'astro';
import { getCollection } from 'astro:content';
import { heroPhotos } from '../data/hero-photos';
import type { Slide } from './slide';
import { photoText } from '../data/photo-text-es';
import type { Lang } from '../i18n/types';

const files = {
  ...import.meta.glob<ImageMetadata>('../assets/hero/*.{webp,jpg}', { eager: true, import: 'default' }),
  ...import.meta.glob<ImageMetadata>('../assets/cases/**/*.{webp,jpg}', { eager: true, import: 'default' }),
};

export const file = (name: string): ImageMetadata => {
  const found = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!found) throw new Error(`Photo missing in src/assets: ${name}`);
  return found[1];
};

export interface PhotoRef {
  src: string;
  // Only for a photo that has no label / alt / width in hero-photos.ts or in a case.
  label?: string;
  alt?: string;
  w?: number;
}
export interface PhotoInfo {
  label: string;
  alt: string;
  w: number;
}

export async function photoInfo(lang: Lang = 'en'): Promise<Map<string, PhotoInfo>> {
  const info = new Map<string, PhotoInfo>();
  for (const p of heroPhotos) info.set(p.src, { ...photoText(p.src, lang, p), w: p.w });
  for (const entry of await getCollection('cases')) {
    for (const img of entry.data.images) info.set(img.src, { ...photoText(img.src, lang, img), w: img.w });
  }
  return info;
}

// The label, alt and width of a reference (what it overrides, else what the photo already has).
export function describe(ref: PhotoRef, info: Map<string, PhotoInfo>): PhotoInfo {
  const known = info.get(ref.src);
  const label = ref.label ?? known?.label;
  const alt = ref.alt ?? known?.alt;
  const w = ref.w ?? known?.w;
  if (!label || !alt || !w) throw new Error(`Photo "${ref.src}" has no label, alt or width: add them where the photo is listed`);
  return { label, alt, w };
}

export async function resolveSlides(refs: PhotoRef[], lang: Lang = 'en'): Promise<Slide[]> {
  const info = await photoInfo(lang);
  return refs.map((ref) => {
    const { label, alt, w } = describe(ref, info);
    const large = file(`${ref.src}-${w}.webp`);
    return { alt, label, w: large.width, jpg: file(`${ref.src}-${w}.jpg`), small: file(`${ref.src}-1000.webp`), large };
  });
}
