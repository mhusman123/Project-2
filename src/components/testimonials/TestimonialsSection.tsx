import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Heart, MapPin, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonialsData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-cream dark:bg-darkbg relative overflow-hidden font-sans transition-colors">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-blush-200/30 dark:bg-deeprose/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-rosegold-light/20 dark:bg-rosegold-dark/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Heart className="w-3.5 h-3.5 fill-deeprose dark:fill-blush-300" />
            <span>Customer Love & Stories</span>
          </div>

          <h2 className="font-extrabold text-3xl sm:text-4xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight">
            Cherished by Happy Hearts Across Pakistan
          </h2>

          <p className="font-bold text-lg sm:text-xl text-rosegold-dark dark:text-rosegold-light">
            Over 500+ handcrafted smiles delivered with care
          </p>
        </div>

        {/* Featured Testimonial Carousel */}
        <div
          className="relative max-w-3xl mx-auto bg-white dark:bg-darkbg-card rounded-3xl p-6 sm:p-10 border border-blush-200 dark:border-darkbg-border shadow-soft-lg dark:shadow-dark-soft"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Quote Watermark */}
          <Quote className="w-16 h-16 text-blush-100 dark:text-darkbg-paper absolute top-6 right-6 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 space-y-4"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-charcoal dark:text-darkbg-text">
                  5.0 Verified Order
                </span>
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base text-charcoal dark:text-darkbg-text leading-relaxed italic font-normal">
                "{TESTIMONIALS[currentIndex].comment}"
              </p>

              {/* Customer Info & Purchased Item */}
              <div className="pt-4 border-t border-blush-100 dark:border-darkbg-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-tr ${TESTIMONIALS[currentIndex].avatarBg} flex items-center justify-center text-white font-extrabold text-sm shadow-xs`}
                  >
                    {TESTIMONIALS[currentIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-charcoal dark:text-darkbg-text flex items-center gap-1.5">
                      <span>{TESTIMONIALS[currentIndex].name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-wagreen fill-wagreen text-white" />
                    </h4>
                    <p className="text-xs text-charcoal-muted dark:text-darkbg-muted flex items-center gap-1 font-normal">
                      <MapPin className="w-3 h-3 text-rosegold-dark dark:text-rosegold-light" />
                      <span>{TESTIMONIALS[currentIndex].city}</span>
                    </p>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-charcoal-light dark:text-darkbg-muted block font-normal">Ordered Item:</span>
                  <span className="text-xs font-bold text-deeprose dark:text-blush-300">
                    {TESTIMONIALS[currentIndex].productName}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows & Indicators */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-blush-100 dark:border-darkbg-border">
            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === idx
                      ? 'w-6 bg-deeprose'
                      : 'w-2 bg-blush-200 dark:bg-darkbg-paper hover:bg-blush-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setCurrentIndex(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                  )
                }
                className="w-8 h-8 rounded-full bg-cream dark:bg-darkbg-paper hover:bg-blush-100 dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border flex items-center justify-center transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length)
                }
                className="w-8 h-8 rounded-full bg-cream dark:bg-darkbg-paper hover:bg-blush-100 dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border flex items-center justify-center transition-colors"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
