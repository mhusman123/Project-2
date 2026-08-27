import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  // 1. BOUQUETS (Category: bouquets)
  {
    id: 'bq-1',
    name: 'Eternal Blush Satin Ribbon Rose Bouquet (12 Stems)',
    categoryId: 'bouquets',
    categoryName: 'Bouquets',
    price: 2450,
    originalPrice: 2850,
    description: 'Handcrafted satin ribbon roses that never fade, wrapped in soft blush Korean paper with warm fairy lights and pearls.',
    longDescription: 'Each rose is meticulously folded and sculpted from high-grade double-face satin ribbon in shades of blush pink, ivory, and champagne rose. Wrapped in waterproof Korean floral kraft paper with an organza bow, battery-operated warm fairy lights, and rhinestone pin accents. The ultimate everlasting romantic gift.',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 38,
    isBestSeller: true,
    tags: ['Satin Roses', 'Fairy Lights', 'Everlasting', 'Anniversary'],
    dimensions: 'Height: 38cm, Width: 28cm',
    leadTimeDays: 2,
    customizationOptions: ['Rose Colors (Blush/Red/White/Lilac)', 'Number of Stems (6, 12, 24)', 'Personalized Tag Message']
  },
  {
    id: 'bq-2',
    name: 'Illuminated Glow Butterfly Fairy Bouquet',
    categoryId: 'bouquets',
    categoryName: 'Bouquets',
    price: 1950,
    originalPrice: 2300,
    description: 'Dreamy arrangement of floating glitter butterflies with warm micro LED lights and ethereal tulle wrapping.',
    longDescription: 'A viral aesthetic masterpiece! Features 15 handcrafted 3D shimmering holographic butterflies suspended in a celestial cloud of premium soft netting, illuminated with multi-mode micro fairy lights. Finished with a satin ribbon handle.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 29,
    isNew: true,
    tags: ['Butterfly', 'Viral Aesthetic', 'Birthday Favorite'],
    dimensions: 'Height: 35cm, Width: 25cm',
    leadTimeDays: 2,
    customizationOptions: ['Butterfly Colors (Purple/Pink/Blue/Golden)', 'Ribbon Color']
  },
  {
    id: 'bq-3',
    name: 'Handmade Crochet Flower Garden Bouquet',
    categoryId: 'bouquets',
    categoryName: 'Bouquets',
    price: 3200,
    originalPrice: 3800,
    description: '100% hand-knitted crochet tulips, daisies, and lavender stems crafted with premium soft cotton yarn.',
    longDescription: 'Charming cottagecore aesthetic crochet flowers made with soft milk cotton yarn. Contains 3 pink tulips, 2 smiling daisies, 2 lavender sprigs, and delicate crochet leaves. Stems are bendable for custom styling in vases.',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 44,
    isBestSeller: true,
    tags: ['Crochet', 'Hand Knitted', 'Tulips', 'Daisies'],
    dimensions: 'Height: 40cm',
    leadTimeDays: 3,
    customizationOptions: ['Choice of Flower Mix', 'Custom Wrapping Paper Theme']
  },
  {
    id: 'bq-4',
    name: 'Ferrero Rocher & Red Ribbon Grand Bouquet',
    categoryId: 'bouquets',
    categoryName: 'Bouquets',
    price: 4500,
    originalPrice: 5200,
    description: '16 golden Ferrero Rocher chocolates crowned with handmade satin ribbon flowers and golden crown topper.',
    longDescription: 'The ultimate luxury sweet treat bouquet! Combines original imported Ferrero Rocher chocolates individually set in floral cups with handcrafted deep red and gold satin roses, topped with a sparkling miniature golden queen crown.',
    image: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 22,
    tags: ['Chocolate', 'Ferrero Rocher', 'Luxury', 'Crown'],
    dimensions: 'Height: 42cm, Width: 32cm',
    leadTimeDays: 2,
    customizationOptions: ['Chocolate count (8, 16, 24)', 'Ribbon color selection']
  },

  // 2. HAMPERS (Category: hampers)
  {
    id: 'hmp-1',
    name: 'Rose Gold Blossom Luxury Birthday Hamper',
    categoryId: 'hampers',
    categoryName: 'Hampers',
    price: 4850,
    originalPrice: 5600,
    description: 'Aesthetic wooden/hardboard gift box with scented candle, mini bouquet, custom photo frame, chocolates, and greeting card.',
    longDescription: 'Curated to perfection in a sturdy pastel keepsake box tied with luxury double-faced satin ribbon. Includes: 1 hand-poured vanilla rose soy candle in glass jar, 1 mini everlasting satin rose bouquet, 1 customized 4x6 photo plaque, 3 artisanal chocolates, 1 wax-sealed personalized card, and shredding filler with fairy lights.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 52,
    isBestSeller: true,
    tags: ['Luxury Box', 'Scented Candle', 'Full Gift Set', 'Best Seller'],
    dimensions: 'Box: 28 x 22 x 10 cm',
    leadTimeDays: 3,
    customizationOptions: ['Custom Name on Box Lid', 'Photo for Mini Frame', 'Card Message']
  },
  {
    id: 'hmp-2',
    name: 'Sweet Love Story Anniversary Keepsake Hamper',
    categoryId: 'hampers',
    categoryName: 'Hampers',
    price: 6200,
    originalPrice: 7200,
    description: 'Couple matching memory mugs, love timeline accordion scroll, scented diffuser, Ferrero box, and personalized song frame.',
    longDescription: 'Celebrate milestones with an unforgettable curated experience. Features customized ceramic couple mugs with your anniversary date, a mini Spotify song acrylic plaque, a hand-folded timeline of your relationship, aromatherapy lavender diffuser, imported chocolates, and a gold wax seal message.',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 31,
    isBestSeller: true,
    tags: ['Anniversary', 'Couple Gift', 'Spotify Frame', 'Custom Mugs'],
    dimensions: 'Box: 32 x 26 x 12 cm',
    leadTimeDays: 3,
    customizationOptions: ['Couple Names & Dates', 'Spotify Track & Photo', 'Custom Mug Design']
  },
  {
    id: 'hmp-3',
    name: 'Self-Care & Aesthetic Pamper Basket',
    categoryId: 'hampers',
    categoryName: 'Hampers',
    price: 3600,
    originalPrice: 4200,
    description: 'Handmade clay trinket dish, organic bath salts, rose lip butter, silk scrunchies, mini scented candle, and affirmation cards.',
    longDescription: 'Pamper someone special with this relaxing wellness bundle. Includes a handcrafted clay jewelry dish with gold trim, silk mulberry scrunchies, Himalayan rose bath soak in glass vial, organic strawberry lip balm, a miniature glass candle, and a deck of 7 cute daily affirmation mini cards.',
    image: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 19,
    isNew: true,
    tags: ['Self Care', 'Clay Dish', 'Affirmations', 'Pamper'],
    dimensions: 'Basket: 24 x 18 x 9 cm',
    leadTimeDays: 2,
    customizationOptions: ['Initial on Clay Dish', 'Scent Preference (Lavender/Rose/Vanilla)']
  },
  {
    id: 'hmp-4',
    name: 'Petite Birthday Surprise Box',
    categoryId: 'hampers',
    categoryName: 'Hampers',
    price: 2650,
    originalPrice: 3100,
    description: 'Affordable sweet birthday box with mini butterfly bouquet, chocolate bar, birthday badge, and custom polaroid set.',
    longDescription: 'A budget-friendly yet gorgeous surprise box packed with a mini glow butterfly bouquet, custom photo polaroids (set of 4), Cadbury/KitKat chocolate bar in custom wrapper, and a cute handmade birthday card.',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 27,
    tags: ['Budget Friendly', 'Birthday', 'Polaroids'],
    dimensions: 'Box: 20 x 15 x 8 cm',
    leadTimeDays: 2,
    customizationOptions: ['4 Polaroid Photos', 'Custom Chocolate Wrapper Name']
  },

  // 3. FRAMES (Category: frames)
  {
    id: 'frm-1',
    name: 'Preserved Botanical Flower Resin Photo Frame',
    categoryId: 'frames',
    categoryName: 'Frames',
    price: 2800,
    originalPrice: 3400,
    description: 'Crystal clear epoxy resin frame embedding real dried baby’s breath, rose petals, gold foil, and your favorite memory photo.',
    longDescription: 'Crafted with premium non-yellowing crystal resin. Hand-pressed dried natural flowers and 24k gold leaf flakes encase a high-definition printed photo. Comes with a solid wood display stand. A timeless keepsake piece that captures special moments forever.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 46,
    isBestSeller: true,
    tags: ['Resin', 'Pressed Flowers', 'Gold Leaf', 'Custom Photo'],
    dimensions: '6 x 8 inches with wooden stand',
    leadTimeDays: 3,
    customizationOptions: ['High-res photo upload', 'Flower color scheme (Blush/Blue/Golden/White)', 'Custom text engraving']
  },
  {
    id: 'frm-2',
    name: 'Custom Scannable Spotify Acrylic Song Plaque',
    categoryId: 'frames',
    categoryName: 'Frames',
    price: 1650,
    originalPrice: 1950,
    description: 'Sleek transparent acrylic glass plaque with your song title, scannable Spotify code, custom photo, and wooden LED base.',
    longDescription: 'High quality UV-printed acrylic plaque designed like the Spotify music player. Scan the barcode directly with the Spotify app on any phone to play "your song" instantly! Comes with a solid beechwood base with warm LED lighting.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 63,
    isBestSeller: true,
    tags: ['Spotify Code', 'LED Base', 'Acrylic Plaque', 'Trending'],
    dimensions: 'A5 Size (15 x 21 cm)',
    leadTimeDays: 2,
    customizationOptions: ['Song Name & Artist', 'Custom Photo', 'Timestamp setting (e.g. 1:43 / 3:20)']
  },
  {
    id: 'frm-3',
    name: '3D Deep Shadow Box Memory Keepsake Frame',
    categoryId: 'frames',
    categoryName: 'Frames',
    price: 3400,
    originalPrice: 3950,
    description: 'Deep box frame filled with layered photos, rolled paper roses, warm fairy lights, and personalized golden calligraphy.',
    longDescription: 'A grand multi-dimensional shadow box frame. Features a backdrop of handcrafted mini paper roses forming an initial or heart, pinned polaroid memories, battery-powered warm fairy lights with hidden switch, and custom lettering on the glass.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 18,
    tags: ['Shadow Box', 'Fairy Lights', 'Paper Roses', 'Deep Frame'],
    dimensions: '8 x 10 inches deep frame',
    leadTimeDays: 3,
    customizationOptions: ['3-5 photos for inclusion', 'Initial / Heart rose pattern', 'Glass calligraphy quote']
  },
  {
    id: 'frm-4',
    name: 'Mini Wooden Easel Botanical Photo Display',
    categoryId: 'frames',
    categoryName: 'Frames',
    price: 1250,
    originalPrice: 1500,
    description: 'Petite tabletop wooden easel holding a pressed flower Polaroid photo and mini envelope with hidden letter.',
    longDescription: 'Adorable desktop keepsake featuring a miniature natural pine wood easel holding an archival Polaroid-style photo adorned with real pressed baby flowers and a tiny envelope containing a personalized miniature love note.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 31,
    tags: ['Mini Easel', 'Desktop Decor', 'Budget Friendly'],
    dimensions: 'Easel: 15cm height, Photo: 3.5 x 4.5 in',
    leadTimeDays: 1,
    customizationOptions: ['1 Photo', 'Mini letter text (up to 40 words)']
  },

  // 4. MAGAZINES (Category: magazines)
  {
    id: 'mag-1',
    name: 'Vogue Style Personalized Birthday Edition Magazine (8 Pages)',
    categoryId: 'magazines',
    categoryName: 'Magazines',
    price: 3400,
    originalPrice: 3990,
    description: 'Full 8-page glossy bespoke magazine featuring your star on the cover, personality quiz, interview articles, and photo collage.',
    longDescription: 'Make them feel like an A-list celebrity! Professionally designed, printed on 170gsm premium glossy art paper with a thick card cover. Contains custom headline covers, "Top 10 Reasons We Love You", birthday timeline milestones, friend & family wishes section, horoscopes, and hilarious inside jokes.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1532012164546-f432f2e3dd48?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 57,
    isBestSeller: true,
    tags: ['Magazine', 'Vogue Cover', '8 Pages Glossy', 'Celebration'],
    dimensions: 'A4 Size Magazine (8 full-color pages)',
    leadTimeDays: 4,
    customizationOptions: ['8-15 photos', 'Person’s name & birthday', 'Custom headlines & stories (we provide a questionnaire!)']
  },
  {
    id: 'mag-2',
    name: 'Our Love Story — Couple Chronicle Magazine',
    categoryId: 'magazines',
    categoryName: 'Magazines',
    price: 3800,
    originalPrice: 4500,
    description: 'Romantic magazine capturing how you met, first dates, favorite trips, vows, and relationship milestones.',
    longDescription: 'A breathtaking keepsake for anniversaries and weddings. Features stylized editorial layouts: "How Our Worlds Collided", "The First Date Chronicles", "Our Travel Diaries", and a dedicated "Forever & Always" vow spread with high-definition photo spreads.',
    image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3dd48?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1532012164546-f432f2e3dd48?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 35,
    isBestSeller: true,
    tags: ['Couple Magazine', 'Anniversary', 'Love Story', 'Glossy'],
    dimensions: 'A4 Size (8 pages, magazine binding)',
    leadTimeDays: 4,
    customizationOptions: ['12-18 couple photos', 'Relationship timeline dates', 'Personal story notes']
  },
  {
    id: 'mag-3',
    name: 'Bestie Gazette — Friendship Edition Magazine (4 Pages)',
    categoryId: 'magazines',
    categoryName: 'Magazines',
    price: 2400,
    originalPrice: 2800,
    description: 'Hilarious and heartwarming 4-page mini magazine dedicated to your best friend with memes, photos, and award certificates.',
    longDescription: 'The greatest gift for your partner in crime! Includes cover photo with tabloid-style funny headlines, "Friendship Trivia Quiz", best memory collage, and a tear-out "Certified Best Friend of the Century" official gold foil seal certificate.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 24,
    tags: ['Bestie', 'Friendship', 'Funny & Cute', '4 Pages'],
    dimensions: 'A4 Size (4 full-color pages)',
    leadTimeDays: 3,
    customizationOptions: ['6-8 photos', 'Friendship jokes & memes', 'Custom Bestie Award title']
  },

  // 5. SCRAPBOOKS (Category: scrapbooks)
  {
    id: 'sb-1',
    name: 'Vintage Kraft Deluxe Interactive Scrapbook (16 Pages)',
    categoryId: 'scrapbooks',
    categoryName: 'Scrapbooks',
    price: 4200,
    originalPrice: 4900,
    description: 'Hardcover vintage scrapbook with waterfall photo sliders, accordion pockets, flip cards, and lace accents.',
    longDescription: 'Hand-crafted page by page with heavy 300gsm vintage kraft cardstock. Packed with interactive mechanics: 3 waterfall pull-tabs that slide 5 photos each, 4 hidden pocket envelopes for secret messages, Polaroid photo mounts, vintage stamp washi tape, and dried flower embellishments.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 49,
    isBestSeller: true,
    tags: ['Interactive', 'Vintage Kraft', 'Waterfall Slider', '16 Pages'],
    dimensions: '8 x 8 inches square album',
    leadTimeDays: 4,
    customizationOptions: ['25-30 photos printed & mounted', 'Custom cover title calligraphy', 'Theme choice: Vintage / Pastel Floral / Minimalist']
  },
  {
    id: 'sb-2',
    name: 'Rose Gold Shimmer Milestone Scrapbook (10 Pages)',
    categoryId: 'scrapbooks',
    categoryName: 'Scrapbooks',
    price: 3300,
    originalPrice: 3800,
    description: 'Blush pink and rose gold scrapbook album with foil lettering, ribbon binding, and interactive photo flaps.',
    longDescription: 'Exquisite feminine design with blush pink card pages, metallic rose gold accents, satin bow spine binding, and dynamic photo folding flaps. Perfect for birthdays, engagements, or celebrating baby milestones.',
    image: 'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 32,
    tags: ['Rose Gold', 'Blush Pink', 'Milestone', 'Satin Bow'],
    dimensions: '7 x 7 inches album',
    leadTimeDays: 3,
    customizationOptions: ['15-20 photos', 'Cover name in Rose Gold Foil', 'Personalized dedication note']
  },
  {
    id: 'sb-3',
    name: 'Pocket-Sized Mini Polaroid Scrapbook',
    categoryId: 'scrapbooks',
    categoryName: 'Scrapbooks',
    price: 1850,
    originalPrice: 2200,
    description: 'Cute palm-sized scrapbook holding 12 mini Polaroids with cute stickers, borders, and short captions.',
    longDescription: 'Compact and brimming with cuteness! Features 6 double-sided mini kraft pages holding 12 glossy mini Polaroid prints, decorated with aesthetic Korean stickers, washi tape, and cute handwritten memory titles.',
    image: 'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 26,
    tags: ['Pocket Size', 'Polaroids', 'Cute', 'Compact'],
    dimensions: '4 x 4.5 inches',
    leadTimeDays: 2,
    customizationOptions: ['12 photos for Polaroid prints', 'Cover sticker theme']
  },

  // 6. MEMORY BOOKS (Category: memory-books)
  {
    id: 'mb-1',
    name: '3-Layer Exploding Photo Memory Box',
    categoryId: 'memory-books',
    categoryName: 'Memory Books',
    price: 3100,
    originalPrice: 3600,
    description: 'Lid opens to reveal 3 cascading layers of 18 photo flaps, pop-up cards, and a center surprise gift compartment.',
    longDescription: 'The ultimate unboxing spectacle! When the recipient removes the lid, all four sides fall open to reveal three dynamic cascading tiers containing 18 mounted photos, 4 pull-out secret messages, mini photo accordions, and a petite center box that holds chocolates, jewelry, or a ring.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 68,
    isBestSeller: true,
    tags: ['Exploding Box', '3 Tiers', 'Center Surprise', 'Viral Gift'],
    dimensions: 'Closed: 12 x 12 x 12 cm, Open: 36 x 36 cm',
    leadTimeDays: 3,
    customizationOptions: ['18-20 photos', 'Theme color (Pink & Gold / Black & Gold / Pastel)', 'Center item (Ferrero chocolate or mini gift box)']
  },
  {
    id: 'mb-2',
    name: '"Reasons Why I Love You" Accordion Fold Memory Book',
    categoryId: 'memory-books',
    categoryName: 'Memory Books',
    price: 2250,
    originalPrice: 2600,
    description: 'Zig-zag accordion book unfolding 10 reasons with photo pairings, tied with an elegant satin ribbon.',
    longDescription: 'A classic romantic keepsake. Unfolds into a continuous 3-foot panorama featuring 10 customized heartfelt reasons why you adore your partner, each accompanied by a high-definition glossy mini photo and gold foil number accents. Encased in a hardcover box with ribbon clasp.',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 42,
    isBestSeller: true,
    tags: ['Accordion Book', 'Romantic', '10 Reasons', 'Ribbon Clasp'],
    dimensions: 'Folded: 10 x 14 cm, Unfolded: 90 cm length',
    leadTimeDays: 2,
    customizationOptions: ['10 custom reasons (or choose our suggestions)', '10 photos', 'Cover names']
  },
  {
    id: 'mb-3',
    name: 'Vintage Pull-Out Filmstrip Album Roll',
    categoryId: 'memory-books',
    categoryName: 'Memory Books',
    price: 1750,
    originalPrice: 2100,
    description: 'Retro 35mm film canister that rolls out a personalized transparent or gloss photo filmstrip of 10 memories.',
    longDescription: 'Authentic retro camera aesthetic! Pull the film leader out of a genuine upcycled camera film canister to reveal a glossy strip of 10 high-resolution photos and memorable date stamps. Rewindable and comes with a keychain attachment or keepsake gift box.',
    image: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 39,
    isNew: true,
    tags: ['Filmstrip Roll', 'Retro', 'Keychain', 'Unique'],
    dimensions: 'Canister: 4.5cm, Filmstrip: 45cm length',
    leadTimeDays: 2,
    customizationOptions: ['10 photos in sequence', 'Custom text on film canister sticker']
  },

  // 7. CUTE LETTERS & CARDS (Category: cute-letters)
  {
    id: 'cl-1',
    name: 'Vintage Wax-Sealed Letter & Dried Flower Bundle (Set of 3)',
    categoryId: 'cute-letters',
    categoryName: 'Cute Letters & Cards',
    price: 1150,
    originalPrice: 1400,
    description: 'Deckle-edge handmade cotton paper letters sealed with genuine metallic rose-gold wax and real baby’s breath.',
    longDescription: 'Capture the timeless art of romantic epistolary. Written on thick torn-edge handmade cotton paper (handwritten in beautiful calligraphy or custom-printed script), folded into antique envelopes and sealed with custom metallic rose-gold wax seal and pressed dried botanicals.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 71,
    isBestSeller: true,
    tags: ['Wax Seal', 'Cotton Paper', 'Vintage Letters', 'Pressed Flowers'],
    dimensions: 'A6 Envelopes with A5 folded deckle paper',
    leadTimeDays: 1,
    customizationOptions: ['Letter text / Message upload', 'Wax Seal Stamp design (Heart/Rose/Initial)', 'Envelope Color']
  },
  {
    id: 'cl-2',
    name: '"Open When..." Interactive Envelope Series (Set of 6)',
    categoryId: 'cute-letters',
    categoryName: 'Cute Letters & Cards',
    price: 1850,
    originalPrice: 2200,
    description: 'Set of 6 curated aesthetic envelopes: "Open When You Miss Me", "Open on Your Birthday", "Open When Stressed", etc.',
    longDescription: 'The most thoughtful gift for long-distance partners, best friends, or college farewells. Includes 6 distinct aesthetic envelopes with custom prompt calligraphy, containing personalized letters, photo tokens, tea bags, candies, or polaroid stickers matched to each mood.',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 43,
    isBestSeller: true,
    tags: ['Open When', 'Long Distance', 'Mood Envelopes', '6 Letters'],
    dimensions: '6 C6 Envelopes in Presentation Box',
    leadTimeDays: 2,
    customizationOptions: ['Custom 6 "Open When" Prompts', '6 Personalized messages', 'Photos for inclusion']
  },
  {
    id: 'cl-3',
    name: 'Prescription Bottle "Love Pills" Capsule Message Jar',
    categoryId: 'cute-letters',
    categoryName: 'Cute Letters & Cards',
    price: 950,
    originalPrice: 1200,
    description: 'Apothecary glass jar with 25 mini colored gelatin capsules, each holding a blank or handwritten secret scroll note.',
    longDescription: 'The cutest daily dose of affection! A clear glass medicine jar with a custom novelty prescription label: "Dr. Love - Take 1 capsule daily for instant smiles". Contains 25 mini capsules with golden ring coils holding blank or pre-written miniature message scrolls.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 54,
    tags: ['Love Capsules', 'Message Jar', 'Cute & Fun', 'Prescription Jar'],
    dimensions: 'Jar: 10cm height, 25 capsules',
    leadTimeDays: 1,
    customizationOptions: ['Prescription label name', 'Option: Blank scrolls (write yourself) or Pre-written by us']
  },
  {
    id: 'cl-4',
    name: '3D Pop-Up Origami Floral Greeting Card',
    categoryId: 'cute-letters',
    categoryName: 'Cute Letters & Cards',
    price: 650,
    originalPrice: 850,
    description: 'Laser-cut and hand-assembled 3D blossoming cherry blossom or bouquet pop-up greeting card with slide-out note.',
    longDescription: 'When opened, an intricate 3-dimensional blossom sculpture springs to life! Features delicate laser-cut petals hand-assembled on heavy pearlescent cardstock, complete with a discreet tuck-away note card for your private message.',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 30,
    tags: ['3D Pop-Up', 'Floral Card', 'Birthday / Anniversary'],
    dimensions: '15 x 20 cm folded card',
    leadTimeDays: 1,
    customizationOptions: ['Handwritten message on insert card', 'Design (Cherry Blossom / Rose Basket / Birthday Cake)']
  },

  // 8. CLAY ITEMS (Category: clay-items)
  {
    id: 'cl-item-1',
    name: 'Aesthetic Scalloped Ring Dish with 24k Gold Leaf Trim',
    categoryId: 'clay-items',
    categoryName: 'Clay Items',
    price: 1150,
    originalPrice: 1450,
    description: 'Handmade ceramic-style air-dry clay jewelry dish with wavy scalloped edge, pastel glaze, and hand-painted gold rim.',
    longDescription: 'Individually rolled, hand-sculpted, and baked with love. Features an organic wavy rim, sealed with waterproof glossy resin varnish and painted with rich liquid gold leaf along the border. Perfect for holding rings, earrings, hairpins, and everyday accessories on nightstands.',
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 5.0,
    reviewCount: 37,
    isBestSeller: true,
    tags: ['Clay Dish', 'Gold Leaf', 'Jewelry Tray', 'Hand Sculpted'],
    dimensions: 'Diameter: 10cm, Height: 2cm',
    leadTimeDays: 2,
    customizationOptions: ['Color (Blush Pink, Sage Green, Marble White, Lilac)', 'Hand-stamped initial or name in center']
  },
  {
    id: 'cl-item-2',
    name: 'Botanical Pressed Wildflower Clay Coasters (Set of 2)',
    categoryId: 'clay-items',
    categoryName: 'Clay Items',
    price: 1450,
    originalPrice: 1750,
    description: 'Textured clay coasters stamped with real botanical ferns and lavender sprigs, hand-painted with pastel watercolors.',
    longDescription: 'Real botanical imprints pressed directly into artisan clay before curing. Each piece features delicate painted botanical details with cork backing underneath to protect furniture surfaces. Treated with heat and water-resistant protective sealant.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 22,
    isNew: true,
    tags: ['Coasters', 'Pressed Botanical', 'Set of 2', 'Artisan'],
    dimensions: 'Diameter: 9.5cm each',
    leadTimeDays: 2,
    customizationOptions: ['Botanical pattern (Fern / Wildflowers / Daisy / Eucalyptus)']
  },
  {
    id: 'cl-item-3',
    name: 'Miniature Handmade Clay Teddy & Flower Keepsake Figurine',
    categoryId: 'clay-items',
    categoryName: 'Clay Items',
    price: 1350,
    originalPrice: 1650,
    description: 'Super adorable hand-modeled clay animal figurine holding a tiny rose or holding a personalized initial heart.',
    longDescription: 'Charming handcrafted polymer clay miniature figurine (Teddy Bear, Kitty, or Bunny) holding a tiny hand-sculpted rose bouquet or initial heart plaque. Finished with a satin protective gloss glaze. An irresistible, heartwarming desk companion.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=800&auto=format&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 28,
    tags: ['Clay Figurine', 'Teddy Bear', 'Handmade Sculpt', 'Aesthetic Desk'],
    dimensions: 'Height: 5.5cm',
    leadTimeDays: 3,
    customizationOptions: ['Animal type (Teddy Bear / Bunny / Kitty)', 'Initial on tiny heart plaque', 'Accessory color']
  }
];
