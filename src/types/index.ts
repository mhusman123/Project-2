export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  tags: string[];
  dimensions?: string;
  leadTimeDays?: number;
  customizationOptions?: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  coverImage: string;
  badge?: string;
  whatsappMessage: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customInstructions?: string;
}

export interface CustomOrderFormState {
  category: string;
  occasion: string;
  recipientName: string;
  budgetRange: string;
  colorTheme: string;
  specialNotes: string;
  deliveryCity: string;
  needByDate: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  quickReplies?: string[];
  showWhatsAppCTA?: boolean;
  whatsappCustomText?: string;
  categoryLink?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  comment: string;
  productName: string;
  category: string;
  date: string;
  avatarBg: string;
}

export interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
}
