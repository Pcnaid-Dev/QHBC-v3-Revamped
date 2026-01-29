import { Service, Offer } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'hair-cut',
    title: 'Royal Haircut & Style',
    description: 'Precision cut tailored to your face shape, including wash and signature blow-dry.',
    category: 'hair',
    price: 'Starts at 15 JOD',
    image: 'https://picsum.photos/400/500?random=1'
  },
  {
    id: 'hair-color',
    title: 'Premium Coloring',
    description: 'Full color, roots, balayage, or highlights using premium ammonia-free products.',
    category: 'hair',
    price: 'Starts at 30 JOD',
    image: 'https://picsum.photos/400/500?random=2'
  },
  {
    id: 'protein',
    title: 'Brazilian Protein Treatment',
    description: 'Restore shine and strength to damaged hair with our gold-standard protein therapy.',
    category: 'hair',
    price: 'Starts at 50 JOD',
    image: 'https://picsum.photos/400/500?random=3'
  },
  {
    id: 'bridal-package',
    title: 'Queen Bridal Package',
    description: 'Complete bridal prep: Hair, Makeup, Lashes, Nails, and Skincare for your big day.',
    category: 'bridal',
    price: 'Consult for Price',
    image: 'https://picsum.photos/400/500?random=4'
  },
  {
    id: 'makeup-glam',
    title: 'Glam Evening Makeup',
    description: 'Contoured, high-definition makeup perfect for events and photoshoots.',
    category: 'makeup',
    price: '25 JOD',
    image: 'https://picsum.photos/400/500?random=5'
  },
  {
    id: 'nails-gel',
    title: 'Gel Extensions & Art',
    description: 'Durable gel extensions with custom nail art designs.',
    category: 'nails',
    price: '20 JOD',
    image: 'https://picsum.photos/400/500?random=6'
  },
  {
    id: 'lashes-mega',
    title: 'Mega Volume Lashes',
    description: 'Dramatic, fluffy lashes for a captivating look.',
    category: 'lashes',
    price: '30 JOD',
    image: 'https://picsum.photos/400/500?random=7'
  },
  {
    id: 'academy-course',
    title: 'Pro Beauty Course (3 Months)',
    description: 'Learn from the experts. Comprehensive certification in hair and makeup.',
    category: 'academy',
    price: 'Enrollment Open',
    image: 'https://picsum.photos/400/500?random=8'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'offer-1',
    title: 'Bridal Early Bird',
    description: 'Book 2 months in advance and get a free facial treatment.',
    originalPrice: '350 JOD',
    discountedPrice: '300 JOD',
    badge: 'Limited Time'
  },
  {
    id: 'offer-2',
    title: 'Tuesday Glow',
    description: '20% off all hair treatments every Tuesday.',
    originalPrice: '50 JOD',
    discountedPrice: '40 JOD',
    badge: 'Weekly Deal'
  },
  {
    id: 'offer-3',
    title: 'Bestie Package',
    description: 'Manicure & Pedicure for two.',
    originalPrice: '40 JOD',
    discountedPrice: '30 JOD',
    badge: 'Hot'
  }
];