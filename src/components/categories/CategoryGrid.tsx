import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../data/categoriesData';
import { CategoryCard } from './CategoryCard';

export const CategoryGrid: React.FC = () => {
  return (
    <section id="categories" className="py-16 sm:py-24 bg-cream dark:bg-darkbg relative overflow-hidden font-sans transition-colors">
      {/* Background soft ambient accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blush-200/30 dark:bg-deeprose/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-rosegold-light/20 dark:bg-rosegold-dark/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blush-100/90 dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Handcrafted Collections</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight"
          >
            Explore Our 8 Signature Categories
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-semibold text-lg sm:text-xl text-rosegold-dark dark:text-rosegold-light"
          >
            Every piece is handmade with endless love and detail
          </motion.p>
          
          <p className="text-sm text-charcoal-muted dark:text-darkbg-muted max-w-xl mx-auto mt-2 font-normal">
            Click any category below to browse items, customize designs, or order directly via WhatsApp.
          </p>
        </div>

        {/* 8 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
