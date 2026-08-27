export interface FAQItem {
  question: string;
  answer: string;
  category: 'delivery' | 'custom' | 'payment' | 'general';
}

export const FAQS_DATA: FAQItem[] = [
  {
    question: "Do you deliver all over Pakistan? How long does it take?",
    answer: "Yes, we deliver nationwide across Pakistan (Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and all other cities) via trusted express couriers (TCS / Leopards / Trax). Standard delivery takes 2 to 4 working days after crafting. Local pickup in Sukkur is also available upon order completion.",
    category: 'delivery'
  },
  {
    question: "Where are you located in Sukkur?",
    answer: "Handmade Treasures is based in Sukkur, Sindh, Pakistan. We operate as a dedicated handmade studio boutique. Customers in Sukkur can opt for local pickup or doorstep bike delivery.",
    category: 'general'
  },
  {
    question: "How do custom orders work?",
    answer: "You can either use our interactive Custom Order Builder on this website, or click any Request Custom Order button to chat directly with us on WhatsApp (0304 8844719). You can share your ideas, photos, color theme, and budget. We provide previews for approval before dispatching.",
    category: 'custom'
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept JazzCash, EasyPaisa, and Direct Bank Transfer (Meezan Bank / HBL / Alfalah). For custom made-to-order personalized items (such as Magazines, Custom Scrapbooks, Name Engraved Items), a 50% advance deposit is required with the remainder paid before shipping or on delivery.",
    category: 'payment'
  },
  {
    question: "Are fragile items (like Resin Frames and Clay Dishes) packed safely?",
    answer: "Yes. We double-box all fragile items with thick bubble wrap, corner foam protectors, and sturdy gift boxes. Over 99% of our parcels arrive in pristine condition across Pakistan.",
    category: 'delivery'
  },
  {
    question: "How far in advance should I place my order?",
    answer: "We recommend ordering 3 to 6 days prior to your special occasion to allow time for careful crafting, photo printing, and nationwide courier transit. If you need urgent delivery, message us on WhatsApp and we will do our best to accommodate rush orders.",
    category: 'general'
  }
];

export const CHATBOT_KNOWLEDGE_BASE = [
  {
    keywords: ['delivery', 'shipping', 'cities', 'karachi', 'lahore', 'islamabad', 'time', 'how long', 'courier'],
    response: "We deliver nationwide across all cities in Pakistan! Delivery takes 2-4 business days after crafting via express courier. In Sukkur, studio pickup and local delivery is available.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! I have a question about delivery to my city."
  },
  {
    keywords: ['custom', 'order', 'personalize', 'photo', 'name', 'make', 'idea', 'customize'],
    response: "We specialize in custom orders! You can customize any item with names, photos, favorite colors, Spotify songs, and personal messages. Click below to discuss your custom design on WhatsApp.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! I would like to design a custom gift with you."
  },
  {
    keywords: ['price', 'pricing', 'cost', 'rate', 'budget', 'cheap', 'expensive', 'range', 'rs'],
    response: "Our handcrafted treasures range from budget-friendly items (Cute Letters & Cards from Rs. 650, Clay Dishes from Rs. 1,150) to luxury items (Custom Frames Rs. 1,650–Rs. 3,400, Bouquets Rs. 1,950–Rs. 4,500, Hampers Rs. 2,650–Rs. 6,200). We can tailor orders to fit your exact budget.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! Can you share custom pricing for my budget?"
  },
  {
    keywords: ['payment', 'pay', 'jazzcash', 'easypaisa', 'bank', 'cod', 'cash on delivery', 'account'],
    response: "We accept JazzCash, EasyPaisa, and Direct Bank Transfer (Meezan Bank / HBL). For personalized custom-crafted gifts, we take a 50% advance deposit to begin making your order.",
    showWhatsAppCTA: false
  },
  {
    keywords: ['sukkur', 'location', 'shop', 'studio', 'address', 'where'],
    response: "We are based in Sukkur, Sindh, Pakistan. You can pick up completed orders from our studio or have them delivered anywhere in Sukkur & nationwide across Pakistan.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! I'm in Sukkur and would like to arrange a studio pickup."
  },
  {
    keywords: ['magazine', 'magazines', 'vogue', 'birthday magazine'],
    response: "Our custom Birthday and Anniversary Magazines are printed on 8 glossy A4 pages with custom cover photos, articles, milestone memories, and inside stories. Lead time is 3-4 days.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! I want to order a Personalized Magazine."
  },
  {
    keywords: ['bouquet', 'bouquets', 'roses', 'ribbon', 'butterfly', 'crochet'],
    response: "Our everlasting Bouquets include Satin Ribbon Roses (12 stems from Rs. 2,450), Glowing Butterfly Bouquets (Rs. 1,950), Crochet flower bouquets (Rs. 3,200), and Chocolate Bouquets.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi! I want to order a handmade Bouquet."
  },
  {
    keywords: ['contact', 'phone', 'whatsapp', 'owner', 'number', 'call'],
    response: "You can chat with us on WhatsApp or call us at 0304 8844719, email handmade_treasures@gmail.com, or reach us on Instagram @handmade.__.treasures.",
    showWhatsAppCTA: true,
    whatsappCustomText: "Hi Handmade Treasures! Connecting with you from the website."
  }
];
