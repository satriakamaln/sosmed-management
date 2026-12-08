export type Language = 'en' | 'id';

export type PackageId = 'monthly' | 'annual';

export type SocialPlatform = 'Instagram';

export type ContentFormat =
  | 'Reels/Video'
  | 'Carousel'
  | 'AI Product Photo'
  | 'Single Post';

export type ContentStatus =
  | 'Draft'
  | 'Waiting Approval'
  | 'Revision'
  | 'Approved'
  | 'Scheduled';

export interface LeadSubmission {
  id?: string;
  name: string;
  email: string;
  whatsapp: string;
  brandName: string;
  packageId: PackageId;
  goals: string;
  status: 'new' | 'contacted' | 'closed';
  createdAt?: unknown;
}

export interface BrandKit {
  brandName: string;
  industry: string;
  toneOfVoice: string;
  primaryColor: string;
  targetAudience: string;
  updatedAt?: unknown;
}

export interface ContentItem {
  id: string;
  ownerUid: string;
  title: string;
  platform: SocialPlatform;
  format: ContentFormat;
  caption: string;
  aiPrompt: string;
  status: ContentStatus;
  scheduledDate: string;
  revisionNote: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}
