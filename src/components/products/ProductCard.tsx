import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Eye, Sparkles } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const { addToCart, openQuickView } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.07 }}
      className="group rounded-3xl bg-white dark:bg-darkbg-card border border-blush-200/90 dark:border-darkbg-border shadow-soft hover:shadow-soft-lg dark:shadow-dark-soft hover:border-rosegold/70 dark:hover:border-rosegold transition-all duration-300 flex flex-col justify-between overflow-hidden font-sans"
    >
      {/* Product Image & Badges */}
      <div className="relative aspect-square w-full overflow-hidden bg-blush-50 dark:bg-darkbg-paper">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isBestSeller && (
            <span className="px-3 py-1 rounded-full bg-deeprose text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
              Best Seller
            </span>
          )}
          {product.isNew && (
            <span className="px-3 py-1 rounded-full bg-rosegold-dark text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
              New Arrival
            </span>
          )}
        </div>

        {/* Quick Action Floating Button */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            onClick={() => openQuickView(product)}
            className="w-8 h-8 rounded-full bg-white/90 dark:bg-darkbg-paper/90 text-charcoal dark:text-darkbg-text hover:text-deeprose hover:bg-white dark:hover:bg-darkbg-card shadow-md flex items-center justify-center transition-all focus:outline-none"
            title="Quick View"
            aria-label="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Category Pill at bottom of image */}
        <div className="absolute bottom-2.5 left-3">
          <span className="px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-darkbg-card/90 backdrop-blur-xs text-rosegold-dark dark:text-rosegold-light text-[11px] font-bold border border-blush-200 dark:border-darkbg-border shadow-xs">
            {product.categoryName}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-1.5">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">
              {product.rating}
            </span>
            <span className="text-[11px] text-charcoal-light dark:text-darkbg-muted font-normal">
              ({product.reviewCount})
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => openQuickView(product)}
            className="font-bold text-sm sm:text-base text-charcoal dark:text-darkbg-text group-hover:text-deeprose dark:group-hover:text-blush-300 transition-colors line-clamp-2 cursor-pointer mb-1.5 leading-snug"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-charcoal-muted dark:text-darkbg-muted line-clamp-2 mb-3 leading-relaxed font-normal">
            {product.description}
          </p>
        </div>

        <div>
          {/* Pricing */}
          <div className="flex items-baseline gap-2 mb-3">
            <span className="font-extrabold text-lg text-deeprose dark:text-blush-300">
              Rs. {product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-charcoal-light dark:text-darkbg-muted line-through font-normal">
                Rs. {product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => addToCart(product, 1)}
              className="flex-1 py-2.5 px-4 rounded-xl bg-blush-100 dark:bg-darkbg-paper hover:bg-deeprose dark:hover:bg-deeprose text-charcoal dark:text-darkbg-text hover:text-white font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs group/btn border border-blush-200/50 dark:border-darkbg-border"
            >
              <ShoppingBag className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
              <span>Add to Cart</span>
            </button>

            <button
              onClick={() => openQuickView(product)}
              className="p-2.5 rounded-xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text hover:border-rosegold hover:text-deeprose transition-colors"
              title="Details & Options"
              aria-label="Details & Options"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
