export type SectionType = 
  | 'hero' 
  | 'services' 
  | 'why-us' 
  | 'portfolio' 
  | 'videos' 
  | 'images' 
  | 'steps' 
  | 'testimonials' 
  | 'faq' 
  | 'footer';

export interface SectionStyle {
  paddingTop: string;
  paddingBottom: string;
  backgroundGlow: boolean;
  shadowType: 'none' | 'sm' | 'md' | 'lg' | 'glowing';
  animationType: 'fade-in' | 'slide-up' | 'scale-up' | 'none';
}

export interface SectionData {
  id: string;
  type: SectionType;
  title: string;
  subtitle: string;
  description: string;
  btn1Text?: string;
  btn1Link?: string;
  btn2Text?: string;
  btn2Link?: string;
  isVisible: boolean;
  order: number;
  style: SectionStyle;
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon string
  price?: string;
  isVisible: boolean;
  order: number;
}

export interface ProjectData {
  id: string;
  title: string;
  category: 'Social Media' | 'Videos' | 'Landing Pages' | 'AI Ads' | 'Product Images' | 'Thumbnails';
  description: string;
  result: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  isVisible: boolean;
  isHeroFeatured: boolean;
  serviceId?: string;
  linkUrl?: string;
}

export interface VideoAsset {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  videoUrl: string;
  isVisible: boolean;
  order: number;
}

export interface ImageAsset {
  id: string;
  title: string;
  imageUrl: string;
  aspectRatio: '1:1' | '16:9' | '3:4' | '4:3' | '9:16';
  isVisible: boolean;
  order: number;
}

export interface TestimonialData {
  id: string;
  name: string;
  company: string;
  rating: number;
  feedback: string;
  avatar: string;
  isVisible: boolean;
  order: number;
}

export interface FaqData {
  id: string;
  question: string;
  answer: string;
  isVisible: boolean;
  order: number;
}

export interface WebsiteSettings {
  brandName: string;
  brandTagline: string;
  logoUrl: string;
  instagramUrl: string;
  whatsappUrl: string;
  tiktokUrl?: string;
  email: string;
  seoTitle: string;
  seoDescription: string;
  databaseMode: 'local' | 'supabase';
  supabaseUrl: string;
  supabaseKey: string;
  cloudinaryCloudName: string;
  cloudinaryUploadPreset: string;
}

export interface DesignSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: 'sans' | 'display' | 'mono';
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  animationSpeed: 'slow' | 'medium' | 'fast';
  glassmorphismForce: 'low' | 'medium' | 'high';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface CmsState {
  sections: SectionData[];
  services: ServiceData[];
  projects: ProjectData[];
  videos: VideoAsset[];
  images: ImageAsset[];
  testimonials: TestimonialData[];
  faqs: FaqData[];
  websiteSettings: WebsiteSettings;
  designSettings: DesignSettings;
  messages: ContactMessage[];
  instagramClicks?: number;
  whatsappClicks?: number;
  tiktokClicks?: number;
}
