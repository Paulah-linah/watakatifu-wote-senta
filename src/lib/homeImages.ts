import type { SiteSettings } from '@/services/content';

const unsplash = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
const media = (path: string) => `https://lzphdqkpswzhxlwqwxbp.supabase.co/storage/v1/object/public/media/${path}`;

export type HomeImageGroup = 'Hero' | 'Welcome section' | 'Our services cards' | 'Page banners';

const BANNER_HINT = 'Wide, landscape photo shown faded behind the page title.';

/** Every website photo that staff can change. `fallback` is shown until staff upload their own. */
export const HOME_IMAGE_SLOTS = [
  {
    key: 'hero',
    group: 'Hero',
    label: 'Home page background',
    hint: 'Large photo behind the main heading. Wide, landscape photos work best.',
    fallback: unsplash('photo-1698822079732-501a7e06860f', 2000),
  },
  {
    key: 'welcome_main',
    group: 'Welcome section',
    label: 'Large photo (beside "Serving the Diocese of Ngong")',
    hint: 'Tall photo, shown on the left of the welcome text.',
    fallback: unsplash('photo-1720383857984-7e9a9b11eba4', 900),
  },
  {
    key: 'welcome_side',
    group: 'Welcome section',
    label: 'Small photo (under the large photo)',
    hint: 'Smaller photo, shown next to the large one.',
    fallback: media('accommodation/st-desmond-block.webp'),
  },
  {
    key: 'service_conference',
    group: 'Our services cards',
    label: 'Conference facilities',
    fallback: unsplash('photo-1431540015161-0bf868a2d407', 900),
  },
  {
    key: 'service_accommodation',
    group: 'Our services cards',
    label: 'Accommodation',
    fallback: media('accommodation/bedroom-1.webp'),
  },
  {
    key: 'service_retreats',
    group: 'Our services cards',
    label: 'Retreats',
    fallback: unsplash('photo-1479648230934-2ab6525f4847', 900),
  },
  {
    key: 'service_counselling',
    group: 'Our services cards',
    label: 'Spiritual counselling',
    fallback: unsplash('photo-1430747562296-5556d17a15a5', 900),
  },
  {
    key: 'service_catering',
    group: 'Our services cards',
    label: 'Outside catering',
    fallback: unsplash('photo-1555244162-803834f70033', 900),
  },
  {
    key: 'service_bookshop',
    group: 'Our services cards',
    label: 'Catholic bookshop',
    fallback: unsplash('photo-1544716278-ca5e3f4abd8c', 900),
  },
  {
    key: 'page_about',
    group: 'Page banners',
    label: 'About',
    hint: BANNER_HINT,
    fallback: media('grounds/main-courtyard.webp'),
  },
  {
    key: 'page_hospitality',
    group: 'Page banners',
    label: 'Hospitality',
    hint: BANNER_HINT,
    fallback: media('accommodation/st-desmond-block.webp'),
  },
  {
    key: 'page_ministry',
    group: 'Page banners',
    label: 'Ministry',
    hint: BANNER_HINT,
    fallback: unsplash('photo-1430747562296-5556d17a15a5', 1800),
  },
  {
    key: 'page_events',
    group: 'Page banners',
    label: 'Events',
    hint: BANNER_HINT,
    fallback: unsplash('photo-1529156069898-49953e39b3ac', 1800),
  },
  {
    key: 'page_bookshop',
    group: 'Page banners',
    label: 'Bookshop',
    hint: BANNER_HINT,
    fallback: unsplash('photo-1544716278-ca5e3f4abd8c', 1800),
  },
  {
    key: 'page_gallery',
    group: 'Page banners',
    label: 'Gallery',
    hint: BANNER_HINT,
    fallback: media('grounds/st-desmond-gardens.webp'),
  },
  {
    key: 'page_contact',
    group: 'Page banners',
    label: 'Contact',
    hint: BANNER_HINT,
    fallback: unsplash('photo-1470071459604-3b5ec3a7fe05', 1800),
  },
  {
    key: 'page_inquiry',
    group: 'Page banners',
    label: 'Book & Inquire',
    hint: BANNER_HINT,
    fallback: unsplash('photo-1462826303086-329426d1aef5', 1800),
  },
] as const;

export type HomeImageKey = (typeof HOME_IMAGE_SLOTS)[number]['key'];
export type HomeImages = Record<HomeImageKey, string>;

/**
 * Resolves each slot to a URL. A key staff never set shows the default photo;
 * an empty string means staff removed it, so it stays empty (no photo).
 */
export function homeImagesOf(settings: Pick<SiteSettings, 'home_images'>): HomeImages {
  const saved = settings.home_images && typeof settings.home_images === 'object' && !Array.isArray(settings.home_images) ? (settings.home_images as Record<string, unknown>) : {};
  return Object.fromEntries(
    HOME_IMAGE_SLOTS.map((s) => {
      const v = saved[s.key];
      return [s.key, typeof v === 'string' ? v : s.fallback];
    }),
  ) as HomeImages;
}
