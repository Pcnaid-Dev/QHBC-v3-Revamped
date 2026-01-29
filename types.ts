export interface Service {
    id: string;
    title: string;
    description: string;
    category: 'hair' | 'makeup' | 'nails' | 'lashes' | 'skincare' | 'academy' | 'bridal';
    price?: string; // e.g. "20 JOD" or "Starts at 15 JOD"
    image?: string;
  }
  
  export interface Offer {
    id: string;
    title: string;
    description: string;
    originalPrice: string;
    discountedPrice: string;
    expiryDate?: string;
    badge?: string; // "Limited Time", "Hot", etc.
  }
  
  export interface Testimonial {
    id: string;
    name: string;
    text: string;
    rating: number;
    role?: string; // e.g., "Bridal Client"
  }
  
  export interface SocialLink {
    platform: 'instagram' | 'facebook' | 'tiktok' | 'snapchat' | 'whatsapp';
    url: string;
    label: string;
  }
  
  // AI Studio Types
  export type AIModuleType = 
    | 'makeup' | 'nails' | 'hair_style' | 'hair_color' 
    | 'lashes' | 'bridal' | 'skin' | 'wrinkle' | 'smile';
  
  export interface AIModule {
    id: AIModuleType;
    label: string;
    icon: string;
    description: string;
    promptTemplate: (intensity: string, style: string) => string;
  }
  
  export interface GeneratedImage {
    before: string; // Base64
    after: string; // Base64
    description: string;
  }

  export interface LanguageContextType {
    lang: 'en' | 'ar';
    toggleLang: () => void;
    t: (key: string) => string;
    isRTL: boolean;
  }