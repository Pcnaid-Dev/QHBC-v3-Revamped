import { SocialLink } from '../types';

export const BUSINESS_INFO = {
  nameEn: "Queen Hair Beauty Center",
  nameAr: "صالون بيوتي هاوس",
  owner: "Umm Sanad (أم سند) / Haneen Sabah",
  phonePrimary: "+962780842899",
  phoneSecondary: "+962796272050",
  address: "153 Al-Jusour Al-Ashrah St, Umm Nuwarah, Opposite Civil Defense, Al-Nasr, Amman, Jordan",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=31.932459,35.972203",
  coordinates: {
    lat: 31.932459,
    lng: 35.972203
  },
  openHours: "Open Daily: 10:00 AM - 8:00 PM"
};

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: 'instagram', label: 'Main Instagram', url: 'https://www.instagram.com/queen.beauty.jo/' },
  { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585459480139' },
  { platform: 'snapchat', label: 'Snapchat', url: 'https://snapchat.com/t/jiy4mnqa' },
  { platform: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@hanenalsabah0' },
  { platform: 'whatsapp', label: 'WhatsApp', url: `https://wa.me/${BUSINESS_INFO.phonePrimary.replace('+', '')}` }
];