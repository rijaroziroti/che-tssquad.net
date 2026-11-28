/** Canonical Squad hero & blog imagery (Supabase seo-media-library / squad). */
export const SQUAD_SUPABASE_IMAGES = [
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1795814789720-17rxzt-squad1.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1795814794150-kwo127-squad2.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1795814936940-4t9g6i-squad3.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1795814810760-tjln0u-squad4.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/cca2201a-cc10-4e8d-8111-5846274d9396/1795711974447-v1aqsz-using-new-best-squad-cheats-ft-fent-solutions-0-4-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/cca2201a-cc10-4e8d-8111-5846274d9396/1795711907373-oaj0cv-using-new-best-squad-cheats-ft-fent-solutions-0-36-screenshot.webp',
  'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/squad/cca2201a-cc10-4e8d-8111-5846274d9396/1795711710582-0vjyz7-using-new-best-squad-cheats-ft-fent-solutions-1-10-screenshot.webp',
] as const;

/** Local hero asset (optional blog/OG pool). */
export const SQUAD_HERO_LOCAL_GAMEPLAY = '/images/hero/squad-gameplay-shot.png';

/** @deprecated Use SQUAD_SUPABASE_IMAGES — kept for productGallery import name. */
export const SQUAD_HERO_IMAGES = SQUAD_SUPABASE_IMAGES;

/** Pool for blog fallbacks — Supabase only (local paths need prebuilt -{width}.webp). */
export const SQUAD_MEDIA_URLS: readonly string[] = [...SQUAD_SUPABASE_IMAGES];

/** Blog cards & article heroes — stable Squad screenshot per slug from your Supabase library. */
export function resolveBlogPostImage(slug: string): string {
  return squadBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — Squad gameplay & cheat overlay screenshots. */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: SQUAD_SUPABASE_IMAGES[0]!,
    alt: 'Squad combined arms firefight on PC with tactical HUD',
    caption: 'Live server combat',
    captionDesc: 'Squad infantry fight—ESP and radar built for 50v50 awareness.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[1]!,
    alt: 'Squad open terrain with squads pushing an objective',
    caption: 'Map-wide awareness',
    captionDesc: 'Track enemy squads, vehicles, and FOB pushes before you commit.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[2]!,
    alt: 'Squad mid-match engagement with squad coordination on screen',
    caption: 'Squad coordination',
    captionDesc: 'Read threats across rolling hills and tree lines on invasion.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[3]!,
    alt: 'Squad night or low-light fight with readable overlay',
    caption: 'Low-light fights',
    captionDesc: 'Tuned colors so boxes and radar stay readable on dark maps.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[4]!,
    alt: 'Squad cheats ESP boxes and player names on live gameplay screenshot',
    caption: 'Player ESP',
    captionDesc: 'Boxes, distance, and squad tags on a live public server.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[5]!,
    alt: 'Squad wallhack overlay with radar and loot ESP markers',
    caption: 'Radar & loot ESP',
    captionDesc: '2D radar plus supply awareness for ticket control.',
  },
  {
    src: SQUAD_SUPABASE_IMAGES[6]!,
    alt: 'Squad Pro aimbot and ESP modules active during infantry push',
    caption: 'Pro combat stack',
    captionDesc: 'ESP, smoothing, and threat lines during close-range trades.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = SQUAD_SUPABASE_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = SQUAD_SUPABASE_IMAGES[4]!;

/** Stable cover per blog slug (cycles Supabase library). */
export function squadBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % SQUAD_MEDIA_URLS.length;
  return SQUAD_MEDIA_URLS[index]!;
}

/** @deprecated Use squadBlogImageForSlug */
export function squadCoverForSlug(slug: string): string {
  return squadBlogImageForSlug(slug);
}