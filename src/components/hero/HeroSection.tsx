import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, MessageCircle, Gift, MapPin, Truck, Play, Pause, Sparkles, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { FloatingPetals } from './FloatingPetals';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/productsData';

export const HeroSection: React.FC = () => {
  const { openQuickView } = useCart();
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Curated live craft showcase reels with realistic gifting clips and high-res photography
  const showcaseMedia = [
    {
      id: 'showcase-1',
      title: 'Eternal Satin Rose Bouquet',
      category: 'Bouquets',
      price: 'Rs. 2,450',
      badge: 'Live Studio Crafting',
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=1000&auto=format&fit=crop',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-wrapping-a-bouquet-of-pink-roses-41487-large.mp4',
      productId: 'bq-1',
      description: 'Handcrafted satin ribbon roses that never fade, wrapped with warm fairy lights.'
    },
    {
      id: 'showcase-2',
      title: 'Luxury Birthday Surprise Hamper',
      category: 'Hampers',
      price: 'Rs. 4,850',
      badge: 'Curated Keepsake',
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-woman-opening-a-gift-box-with-ribbon-42038-large.mp4',
      productId: 'hmp-1',
      description: 'Scented candle, custom photo frame, artisanal chocolates, and personalized cards.'
    },
    {
      id: 'showcase-3',
      title: 'Preserved Botanical Resin Frame',
      category: 'Frames',
      price: 'Rs. 2,800',
      badge: 'Real Dried Flowers',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-artist-working-on-a-handmade-craft-project-42041-large.mp4',
      productId: 'frm-1',
      description: 'Hand-pressed dried botanicals and 24k gold leaf encased in crystal clear resin.'
    },
    {
      id: 'showcase-4',
      title: 'Vogue Edition Birthday Magazine',
      category: 'Magazines',
      price: 'Rs. 3,400',
      badge: '8 Glossy Pages',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop',
      video: 'https://assets.mixkit.co/videos/preview/mixkit-turning-the-pages-of-a-photo-album-42035-large.mp4',
      productId: 'mag-1',
      description: 'Custom celebration magazine featuring your star on the cover with personal stories.'
    }
  ];

  // Auto-cycle showcase reels
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveMediaIndex((prev) => (prev + 1) % showcaseMedia.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, showcaseMedia.length]);

  const currentItem = showcaseMedia[activeMediaIndex];
  const matchedProduct = PRODUCTS.find((p) => p.id === currentItem.productId);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-6 pb-16 bg-gradient-to-b from-blush-100/80 via-cream to-cream dark:from-darkbg dark:via-darkbg-paper dark:to-darkbg font-sans transition-colors duration-300">
      {/* Floating Canvas Particles */}
      <FloatingPetals />

      {/* Ambient Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blush-200/50 via-blush-300/30 to-rosegold-light/20 dark:from-deeprose/15 dark:to-rosegold/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blush-200/40 dark:bg-deeprose/10 rounded-full blur-2xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-rosegold-light/30 dark:bg-rosegold-dark/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-darkbg-card border border-blush-300 dark:border-darkbg-border shadow-soft mb-6 text-xs sm:text-sm font-bold text-rosegold-dark dark:text-rosegold-light backdrop-blur-sm uppercase tracking-wide"
        >
          <Sparkles className="w-4 h-4 text-deeprose" />
          <span>Handcrafted Gifts & Keepsakes</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blush-400" />
          <span className="text-charcoal dark:text-darkbg-text font-extrabold">Sukkur, Pakistan</span>
        </motion.div>

        {/* Main Heading in Poppins ExtraBold */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="font-extrabold text-3xl sm:text-5xl md:text-6xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight leading-tight">
            Handmade with love, <span className="text-deeprose dark:text-blush-300">just for you</span>
          </h1>
          <p className="font-semibold text-base sm:text-xl text-rosegold-dark dark:text-rosegold-light max-w-2xl mx-auto mb-2">
            "All handmade things, made with love and care to make your moments extra special"
          </p>
          <p className="text-xs sm:text-sm text-charcoal-muted dark:text-darkbg-muted max-w-xl mx-auto font-normal leading-relaxed">
            Crafted in our studio in <strong>Sukkur, Pakistan</strong> and carefully dispatched nationwide.
          </p>
        </motion.div>

        {/* Live Product Image & Video Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto mb-10 rounded-3xl overflow-hidden bg-white dark:bg-darkbg-card border-2 border-blush-200/90 dark:border-darkbg-border shadow-soft-lg dark:shadow-dark-soft"
        >
          {/* Top Showcase Toolbar */}
          <div className="p-3 sm:p-4 bg-blush-50/90 dark:bg-darkbg-paper border-b border-blush-200 dark:border-darkbg-border flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-deeprose opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-deeprose" />
              </span>
              <span className="text-xs font-extrabold uppercase tracking-wider text-charcoal dark:text-darkbg-text">
                Live Studio Craft Showcase
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-blush-200 dark:bg-blush-900/60 text-deeprose dark:text-blush-200 text-[10px] font-bold">
                {currentItem.badge}
              </span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-2.5 py-1 rounded-xl bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-xs font-bold text-charcoal dark:text-darkbg-text hover:text-deeprose flex items-center gap-1.5 shadow-xs"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span className="hidden sm:inline">{isPlaying ? 'Auto-Cycle' : 'Paused'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    setActiveMediaIndex(
                      (prev) => (prev - 1 + showcaseMedia.length) % showcaseMedia.length
                    )
                  }
                  className="p-1.5 rounded-lg bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text hover:text-deeprose shadow-xs"
                  aria-label="Previous showcase"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() =>
                    setActiveMediaIndex((prev) => (prev + 1) % showcaseMedia.length)
                  }
                  className="p-1.5 rounded-lg bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text hover:text-deeprose shadow-xs"
                  aria-label="Next showcase"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Media Container */}
          <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-charcoal">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Overlay Showcase Details */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10">
              <div className="max-w-md">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-rosegold-light bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-xs">
                  {currentItem.category}
                </span>
                <h3 className="font-extrabold text-xl sm:text-2xl md:text-3xl text-white mt-1.5 tracking-tight leading-snug drop-shadow-md">
                  {currentItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-cream/90 line-clamp-2 mt-1 font-normal drop-shadow-sm">
                  {currentItem.description}
                </p>
              </div>

              {/* Action pill on showcase card */}
              <div className="flex items-center gap-3">
                <div className="bg-white/95 dark:bg-darkbg-card/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-blush-200 dark:border-darkbg-border shadow-md">
                  <span className="text-[10px] text-charcoal-muted dark:text-darkbg-muted block font-bold uppercase tracking-wider">
                    Starting from
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-deeprose dark:text-blush-300">
                    {currentItem.price}
                  </span>
                </div>

                {matchedProduct && (
                  <button
                    onClick={() => openQuickView(matchedProduct)}
                    className="px-4 py-2.5 rounded-2xl bg-deeprose hover:bg-deeprose-hover text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Quick View</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Thumbnails Strip */}
          <div className="p-3 bg-white dark:bg-darkbg-card border-t border-blush-200 dark:border-darkbg-border grid grid-cols-2 sm:grid-cols-4 gap-2">
            {showcaseMedia.map((item, idx) => {
              const isSelected = activeMediaIndex === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMediaIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`p-2 rounded-xl text-left transition-all border flex items-center gap-2.5 ${
                    isSelected
                      ? 'bg-blush-100 dark:bg-darkbg-paper border-deeprose shadow-xs'
                      : 'bg-cream/60 dark:bg-darkbg-paper/40 border-blush-100 dark:border-darkbg-border hover:bg-blush-50 dark:hover:bg-darkbg-paper'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-charcoal dark:text-darkbg-text truncate">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-deeprose dark:text-blush-300 font-extrabold">
                      {item.price}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 mb-12"
        >
          <a
            href="#categories"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-deeprose via-blush-600 to-deeprose text-white font-bold text-sm sm:text-base shadow-soft-lg hover:shadow-rose-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
          >
            <Gift className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>Explore Our Treasures</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>

          <a
            href="https://wa.me/923048844719?text=Hi%20Handmade%20Treasures!%20I'd%20love%20to%20discuss%20a%20custom%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text font-bold text-sm sm:text-base border-2 border-blush-300 dark:border-darkbg-border hover:border-rosegold hover:bg-blush-50 dark:hover:bg-darkbg-paper shadow-soft hover:shadow-md transition-all duration-300 group"
          >
            <MessageCircle className="w-5 h-5 text-wagreen fill-wagreen" />
            <span>Request Custom Order</span>
            <Sparkles className="w-4 h-4 text-rosegold group-hover:scale-110 transition-transform" />
          </a>
        </motion.div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto pt-4 border-t border-blush-200/80 dark:border-darkbg-border"
        >
          <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/70 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border shadow-xs">
            <Gift className="w-4 h-4 text-deeprose shrink-0" />
            <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">100% Handcrafted</span>
          </div>

          <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/70 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border shadow-xs">
            <Sparkles className="w-4 h-4 text-rosegold shrink-0" />
            <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">Custom Orders</span>
          </div>

          <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/70 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border shadow-xs">
            <MapPin className="w-4 h-4 text-blush-500 shrink-0" />
            <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">Sukkur Studio</span>
          </div>

          <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/70 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border shadow-xs">
            <Truck className="w-4 h-4 text-deeprose shrink-0" />
            <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">Nationwide Delivery</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
