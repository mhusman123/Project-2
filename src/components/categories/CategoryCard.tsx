import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { Category } from '../../types';
import { useCart } from '../../context/CartContext';

interface CategoryCardProps {
  category: Category;
  index: number;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category, index }) => {
  const { openCategoryModal } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      onClick={() => openCategoryModal(category)}
      className="cursor-pointer group relative rounded-3xl overflow-hidden bg-white dark:bg-darkbg-card border border-blush-200/80 dark:border-darkbg-border shadow-soft hover:shadow-soft-lg dark:shadow-dark-soft hover:border-rosegold/70 dark:hover:border-rosegold transition-all duration-500 flex flex-col justify-between font-sans"
    >
      {/* Category Image Container */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-blush-50 dark:bg-darkbg-paper">
        <img
          src={category.coverImage}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        
        {/* Soft gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />

        {/* Badge Top Right if exists */}
        {category.badge && (
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-deeprose text-white text-[10px] font-extrabold tracking-wider uppercase shadow-sm">
            {category.badge}
          </div>
        )}

        {/* Category Name & Tagline at bottom of image */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <h3 className="font-extrabold text-xl sm:text-2xl text-white group-hover:text-blush-200 transition-colors drop-shadow-md tracking-tight">
            {category.name}
          </h3>
          <p className="text-xs text-blush-100/90 truncate drop-shadow-sm font-medium mt-0.5">
            {category.tagline}
          </p>
        </div>
      </div>

      {/* Card Body Snippet */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white dark:bg-darkbg-card">
        <p className="text-xs sm:text-sm text-charcoal-muted dark:text-darkbg-muted line-clamp-2 mb-4 leading-relaxed font-normal">
          {category.description}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-blush-100 dark:border-darkbg-border">
          <span className="text-xs font-bold text-deeprose dark:text-blush-300 flex items-center gap-1 group-hover:gap-1.5 transition-all">
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <span className="w-7 h-7 rounded-full bg-blush-100 dark:bg-darkbg-paper group-hover:bg-deeprose group-hover:text-white text-charcoal dark:text-darkbg-text flex items-center justify-center transition-colors">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};
