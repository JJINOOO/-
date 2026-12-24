export type QuoteStatus = 'pending' | 'sent' | 'confirmed';

export type FontFamilyKey =
  | 'pretendard'
  | 'noto-sans-kr'
  | 'spoqa'
  | 'gowun-batang';

export type RadiusPreset = 'sharp' | 'subtle' | 'rounded';

export interface SiteThemeConfig {
  presetId: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  accentForeground: string;
  fontFamily: FontFamilyKey;
  fontScale: number; // 0.9 to 1.15
  radiusPreset: RadiusPreset;
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

export interface SocialLinkItem {
  enabled: boolean;
  url: string;
  label: string;
}

export interface SocialConfig {
  phone: SocialLinkItem;
  kakao: SocialLinkItem;
  naverBlog: SocialLinkItem;
  instagram: SocialLinkItem;
  youtube: SocialLinkItem;
}

export interface BusinessInfo {
  companyName: string;
  slogan: string;
  representative: string;
  businessNumber: string;
  licenseNumber: string;
  address: string;
  email: string;
  hours: string;
  serviceAreas: string;
}

export interface HeroContent {
  kicker: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  imageUrl: string;
  stats: Array<{ label: string; value: string }>;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  priceGuide?: string;
  imageUrl: string;
  methods: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  date: string;
  summary: string;
  beforeNote: string;
  afterNote: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  outcomeMetric: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  service: string;
  content: string;
  date: string;
}

export interface SiteConfig {
  business: BusinessInfo;
  hero: HeroContent;
  services: ServiceItem[];
  portfolios: PortfolioItem[];
  reviews: ReviewItem[];
  theme: SiteThemeConfig;
  seo: SeoConfig;
  social: SocialConfig;
  formspreeUrl?: string;
}

export interface QuotePhoto {
  id: string;
  name: string;
  dataUrl: string;
  caption?: string;
}

export interface QuoteLineItem {
  id: string;
  name: string;
  spec: string;
  quantity: number;
  unitPrice: number;
}

export interface OfficialQuotation {
  issuedAt: string;
  validUntil: string;
  items: QuoteLineItem[];
  includeVat: boolean;
  estimatedDuration: string;
  warrantyPeriod: string;
  directorNote: string;
  discountAmount?: number;
}

export interface QuoteRequest {
  id: string;
  code: string; // e.g., HH-2026-001
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  serviceType: string;
  description: string;
  preferredDate?: string;
  photos: QuotePhoto[];
  status: QuoteStatus;
  quotation?: OfficialQuotation;
  confirmedAt?: string;
}

export type AdminTab = 'quotes' | 'customizer' | 'seo';
