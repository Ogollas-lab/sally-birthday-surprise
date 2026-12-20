export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  tiltClass: string;
  naturalWidth: number;
  naturalHeight: number;
  featuredTogether?: boolean;
  /** Subtle focal anchor for thumbnails if ever constrained */
  objectPosition?: string;
}

export const FEATURED_TOGETHER_PHOTO_ID = 'friendship-outdoors';

export const MEMORIES_PHOTOS: MemoryPhoto[] = [
  {
    id: 'friendship-outdoors',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.42.32_AM_ec87037e.jpeg',
    alt: 'Photograph of us smiling together outdoors in dark caps',
    caption: 'Good memories, genuine friendship and endless smiles.',
    tiltClass: 'md:rotate-[0.7deg]',
    naturalWidth: 1128,
    naturalHeight: 1200,
    featuredTogether: true,
    objectPosition: '50% 18%',
  },
  {
    id: 'radiant-portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.41.37_AM_9fbe89f5.jpeg',
    alt: 'Portrait of Lady Pastor Sally smiling warmly in a blush top',
    caption: 'Beautiful moments with a beautiful soul.',
    tiltClass: 'md:-rotate-[1.1deg]',
    naturalWidth: 1029,
    naturalHeight: 1280,
    objectPosition: '50% 16%',
  },
  {
    id: 'floral-denim',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.42.31_AM_0e52e34d.jpeg',
    alt: 'Lady Pastor Sally smiling outdoors in painted floral denim overalls and red sleeves',
    caption: 'Grateful for the wisdom, laughter and encouragement.',
    tiltClass: 'md:rotate-[1deg]',
    naturalWidth: 960,
    naturalHeight: 1280,
    objectPosition: '50% 14%',
  },
  {
    id: 'auburn-curls',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.42.32_AM_381712aa.jpeg',
    alt: 'Smiling outdoor portrait of Lady Pastor Sally in a black off-shoulder blouse',
    caption: 'Always radiating warmth, kindness and grace.',
    tiltClass: 'md:-rotate-[0.9deg]',
    naturalWidth: 906,
    naturalHeight: 1080,
    objectPosition: '50% 16%',
  },
  {
    id: 'celebration-bouquet',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.49.50_AM_4ff947cb.jpeg',
    alt: 'Lady Pastor Sally smiling with a pink ribboned bouquet and heart cake',
    caption: "Here's to more memories, more laughter and more beautiful moments.",
    tiltClass: 'md:rotate-[0.8deg]',
    naturalWidth: 899,
    naturalHeight: 1599,
    objectPosition: '50% 24%',
  },
  {
    id: 'friends-sparkle',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.48.49_AM_f53dd985.jpeg',
    alt: 'Playful selfie of two smiling friends with subtle sparkles',
    caption: 'Some friendships are truly beautiful blessings.',
    tiltClass: 'md:-rotate-[1deg]',
    naturalWidth: 543,
    naturalHeight: 1080,
    objectPosition: '50% 18%',
  },
  {
    id: 'playful-moment',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_11.42.41_AM_02ae17a7.jpeg',
    alt: 'Lady Pastor Sally smiling playfully indoors wearing a flower statement ring',
    caption: 'Joyful moments that brighten every room.',
    tiltClass: 'md:rotate-[0.6deg]',
    naturalWidth: 720,
    naturalHeight: 1280,
    objectPosition: '50% 24%',
  },
];

export const FEATURED_TOGETHER_PHOTO =
  MEMORIES_PHOTOS.find((p) => p.id === FEATURED_TOGETHER_PHOTO_ID) ?? MEMORIES_PHOTOS[0];
