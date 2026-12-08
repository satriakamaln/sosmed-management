import type { ContentItem } from '../types/agency';

export const DEMO_CONTENT_ITEMS: ContentItem[] = [
  {
    id: 'demo-1',
    ownerUid: 'demo-user',
    title: '5 Skincare Mistakes in Humid Weather',
    platform: 'Instagram',
    format: 'Carousel',
    caption:
      'Skin feeling oily even after cleansing? These 5 habits might be the culprit. Swipe to the last slide for our quick fix!',
    aiPrompt:
      'Minimalist pastel carousel slides, clean typography, skincare education tone.',
    status: 'Waiting Approval',
    scheduledDate: '2026-12-05',
    revisionNote: '',
  },
  {
    id: 'demo-2',
    ownerUid: 'demo-user',
    title: 'Behind the Scenes: AI Studio Product Shoot',
    platform: 'Instagram',
    format: 'Reels/Video',
    caption:
      'From a kitchen table phone snap to an editorial cafe campaign in hours. Want this for your brand? Link in bio.',
    aiPrompt:
      'Fast-paced 25s Instagram Reels hook: before/after split screen, energetic voiceover script.',
    status: 'Approved',
    scheduledDate: '2026-12-07',
    revisionNote: '',
  },
  {
    id: 'demo-3',
    ownerUid: 'demo-user',
    title: 'End of Year Bundle: Save 25%',
    platform: 'Instagram',
    format: 'AI Product Photo',
    caption:
      'Celebrate the festive season with our customer-favourite bundle. Limited stock until 31 December!',
    aiPrompt:
      'Warm festive studio tabletop photography, golden hour rim light, product centerpiece.',
    status: 'Revision',
    scheduledDate: '2026-12-10',
    revisionNote: 'Please make the 25% off badge larger in the top-right corner.',
  },
];
