// Photos of a case page. In the case's frontmatter: images: [{ src, w, label, alt }]. `src` is the base name of the files in
// src/assets/cases/<case>/ : <src>-1000.webp, <src>-<w>.webp and <src>-<w>.jpg, where `w` is the native width of the large files.
import type { ImageMetadata } from 'astro';
import type { Slide } from './slide';

export interface CaseImage {
  src: string;
  w: number;
  label: string;
  alt: string;
}

const files = import.meta.glob<ImageMetadata>('../assets/cases/**/*.{webp,jpg}', { eager: true, import: 'default' });
const file = (name: string): ImageMetadata => {
  const found = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!found) throw new Error(`Case photo missing in src/assets/cases/: ${name}`);
  return found[1];
};

export function caseSlides(images: CaseImage[]): Slide[] {
  return images.map((img) => {
    const large = file(`${img.src}-${img.w}.webp`);
    return {
      alt: img.alt,
      label: img.label,
      // The real width of the large file (a file named "2000" can be narrower).
      w: large.width,
      jpg: file(`${img.src}-${img.w}.jpg`),
      small: file(`${img.src}-1000.webp`),
      large,
    };
  });
}
