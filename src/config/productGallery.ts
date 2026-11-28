/**
 * Product & hero screenshots — Squad gallery (Supabase seo-media-library).
 */

import { SQUAD_SUPABASE_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Three unique Squad shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: SQUAD_SUPABASE_IMAGES[4]!,
    alt: 'Squad player ESP boxes and names on live gameplay',
    caption: 'Player ESP',
    captionDesc: 'Track squads, tickets, and third parties before you take a fight.',
  },
  {
    id: 'combat',
    src: SQUAD_SUPABASE_IMAGES[6]!,
    alt: 'Squad Pro ESP and aim assist during infantry push',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, threat lines, and recoil control for close-range trades.',
  },
  {
    id: 'world',
    src: SQUAD_SUPABASE_IMAGES[5]!,
    alt: 'Squad wallhack with radar and supply ESP markers',
    caption: 'Radar & loot ESP',
    captionDesc: 'Read rotations and nearby threats without leaving your cap.',
  },
];

export type ProductGalleryId = (typeof PRODUCT_GALLERY_SLIDES)[number]['id'];

const slideById = new Map(PRODUCT_GALLERY_SLIDES.map((s) => [s.id, s]));

/** Pick slides by id; skips unknown ids and dedupes by src (no repeated image on one page). */
export function resolveProductGallery(ids: ProductGalleryId[]): GallerySlideConfig[] {
  const seen = new Set<string>();
  const out: GallerySlideConfig[] = [];
  for (const id of ids) {
    const slide = slideById.get(id);
    if (!slide || seen.has(slide.src)) continue;
    seen.add(slide.src);
    out.push(slide);
  }
  return out;
}

/** Default triple for product pages (unique order per tier). */
export const PRODUCT_GALLERY_BY_TIER: Record<string, ProductGalleryId[]> = {
  lite: ['awareness', 'world', 'combat'],
  pro: ['combat', 'awareness', 'world'],
  'hwid-spoofer': ['awareness', 'combat', 'world'],
  'cloud-dma': ['world', 'awareness', 'combat'],
  ugc: ['world', 'awareness', 'combat'],
  'unlock-all': ['combat', 'world', 'awareness'],
};

/** Home / marketing carousel ids — HERO_CAROUSEL_SLIDES on the homepage. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['awareness', 'combat', 'world'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: SQUAD_SUPABASE_IMAGES[3]!,
  alt: 'Squad cheat overlay on live gameplay with readable HUD',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from one desktop loader after checkout.',
};