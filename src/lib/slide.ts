// One photo of PhotoCarousel (the home and the case pages).
import type { ImageMetadata } from 'astro';

export interface Slide {
  alt: string;
  // Caption in capitals, e.g. "GRANADA · HORSE RIDING".
  label: string;
  // Native width of the large files.
  w: number;
  // Fallback JPG, 1000 px WebP and the large WebP.
  jpg: ImageMetadata;
  small: ImageMetadata;
  large: ImageMetadata;
}
