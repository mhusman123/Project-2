import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Plus, Minus, ShoppingBag, MessageCircle, ChevronLeft, ChevronRight, Gift } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/productsData';
import type { Product } from '../../types';

export const CategoryModal: React.FC = () => {
  const { selectedCategory, closeCategoryModal, addToCart } = useCart();
  const [quantities, setQuantities] = useState<{ [productId: string]: number }>({});
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Filter products for this category
  const categoryProducts = selectedCategory
    ? PRODUCTS.filter((p) => p.categoryId === selectedCategory.id)
    : [];

  // Reset state when category changes
  useEffect(() => {
    setQuantities({});
    setCarouselIndex(0);
    setIsPaused(false);
  }, [selectedCategory]);

  // Infinite looping auto-scroll carousel effect (pause on hover)
  useEffect(() => {
    if (!selectedCategory || categoryProducts.length <= 1 || isPaused) return;

    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % categoryProducts.length);
    }, 3800);

    return () => clearInterval(interval);
  }, [selectedCategory, categoryProducts.length, isPaused]);

  if (!selectedCategory) return null;

  const handleQtyChange = (productId: string, delta: number) => {
    const current = quantities[productId] || 1;
    const next = Math.max(1, current + delta);
    setQuantities((prev) => ({ ...prev, [productId]: next }));
  };

  const handleAddProduct = (product: Product) => {
    const qty = quantities[product.id] || 1;
    addToCart(product, qty);
  };

  const customOrderUrl = `https://wa.me/923048844719?text=${encodeURIComponent(
    `Hi Handmade Treasures! I would like to request a custom order in the "${selectedCategory.name}" category.`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 md:p-6 font-sans">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCategoryModal}
          className="fixed inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-cream dark:bg-darkbg-card rounded-3xl shadow-2xl border border-blush-200/80 dark:border-darkbg-border overflow-hidden z-10 max-h-[92vh] flex flex-col transition-colors"
        >
          {/* Modal Header */}
          <div className="relative bg-gradient-to-r from-blush-100 via-cream to-blush-200/50 dark:from-darkbg-paper dark:via-darkbg-card dark:to-darkbg-paper p-5 sm:p-6 border-b border-blush-200 dark:border-darkbg-border flex items-start justify-between">
            <div className="flex items-center gap-3.5 pr-8">
              <div className="w-12 h-12 rounded-2xl bg-white/90 dark:bg-darkbg-paper shadow-sm border border-blush-200 dark:border-darkbg-border flex items-center justify-center text-deeprose dark:text-blush-300 shrink-0">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-darkbg-text tracking-tight">
                    {selectedCategory.name}
                  </h3>
                  {selectedCategory.badge && (
                    <span className="hidden sm:inline-block px-3 py-0.5 rounded-full bg-deeprose text-white text-[10px] font-extrabold uppercase tracking-wider">
                      {selectedCategory.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-rosegold-dark dark:text-rosegold-light font-semibold mt-0.5">
                  {selectedCategory.tagline}
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={closeCategoryModal}
              className="p-2 rounded-full bg-white/80 dark:bg-darkbg-paper hover:bg-white dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text hover:text-deeprose border border-blush-200 dark:border-darkbg-border shadow-xs transition-all focus:outline-none"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body - Scrollable Content */}
          <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Category Description Banner */}
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-darkbg-paper border border-blush-100 dark:border-darkbg-border shadow-xs text-xs sm:text-sm text-charcoal-muted dark:text-darkbg-muted leading-relaxed font-normal">
              <p>{selectedCategory.description}</p>
            </div>

            {/* Featured Product Auto-Scroll Carousel */}
            {categoryProducts.length > 0 && (
              <div
                className="relative rounded-2xl overflow-hidden bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border shadow-soft"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="p-3 bg-blush-50/70 dark:bg-darkbg-card border-b border-blush-100 dark:border-darkbg-border flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-deeprose dark:text-blush-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Featured Gallery ({carouselIndex + 1}/{categoryProducts.length})</span>
                  </div>
                  <span className="text-[11px] text-charcoal-muted dark:text-darkbg-muted font-medium">
                    {isPaused ? 'Paused' : 'Auto-scrolling'}
                  </span>
                </div>

                {/* Carousel Card View */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={carouselIndex}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex flex-col sm:flex-row"
                    >
                      <div className="w-full sm:w-1/2 h-40 sm:h-full relative overflow-hidden bg-blush-100 dark:bg-darkbg-paper">
                        <img
                          src={categoryProducts[carouselIndex]?.image}
                          alt={categoryProducts[carouselIndex]?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-full sm:w-1/2 p-4 sm:p-6 flex flex-col justify-between bg-white dark:bg-darkbg-card">
                        <div>
                          <div className="text-[11px] font-bold text-rosegold-dark dark:text-rosegold-light uppercase tracking-wider mb-1">
                            {categoryProducts[carouselIndex]?.tags?.[0] || 'Handmade Highlight'}
                          </div>
                          <h4 className="font-extrabold text-base sm:text-lg text-charcoal dark:text-darkbg-text leading-snug line-clamp-2">
                            {categoryProducts[carouselIndex]?.name}
                          </h4>
                          <p className="text-xs text-charcoal-muted dark:text-darkbg-muted mt-1.5 line-clamp-2 font-normal">
                            {categoryProducts[carouselIndex]?.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 mt-2 border-t border-blush-100 dark:border-darkbg-border">
                          <div>
                            <span className="text-xs text-charcoal-muted dark:text-darkbg-muted font-normal">Price: </span>
                            <span className="font-extrabold text-base sm:text-lg text-deeprose dark:text-blush-300">
                              Rs. {categoryProducts[carouselIndex]?.price.toLocaleString()}
                            </span>
                          </div>
                          <button
                            onClick={() => handleAddProduct(categoryProducts[carouselIndex])}
                            className="px-4 py-2 rounded-xl bg-deeprose text-white text-xs font-bold hover:bg-deeprose-hover transition-colors shadow-sm flex items-center gap-1.5"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Cart</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Carousel Controls */}
                  <button
                    onClick={() =>
                      setCarouselIndex(
                        (prev) => (prev - 1 + categoryProducts.length) % categoryProducts.length
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 dark:bg-darkbg-paper/90 text-charcoal dark:text-darkbg-text hover:text-deeprose shadow-md flex items-center justify-center text-sm border border-blush-200 dark:border-darkbg-border"
                    aria-label="Previous"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      setCarouselIndex((prev) => (prev + 1) % categoryProducts.length)
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 dark:bg-darkbg-paper/90 text-charcoal dark:text-darkbg-text hover:text-deeprose shadow-md flex items-center justify-center text-sm border border-blush-200 dark:border-darkbg-border"
                    aria-label="Next"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Complete Category Products Grid */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-extrabold text-lg text-charcoal dark:text-darkbg-text flex items-center gap-2">
                  <span>Available in {selectedCategory.name}</span>
                  <span className="text-xs font-bold text-charcoal-muted dark:text-darkbg-muted px-2.5 py-0.5 rounded-full bg-blush-100 dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border">
                    {categoryProducts.length} items
                  </span>
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryProducts.map((product) => {
                  const qty = quantities[product.id] || 1;
                  return (
                    <div
                      key={product.id}
                      className="p-3.5 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border hover:border-rosegold/60 shadow-xs hover:shadow-soft transition-all flex flex-col justify-between"
                    >
                      <div className="flex gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover shrink-0 bg-blush-50 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border"
                        />
                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-sm text-charcoal dark:text-darkbg-text line-clamp-2">
                            {product.name}
                          </h5>
                          <p className="text-[11px] text-charcoal-muted dark:text-darkbg-muted line-clamp-2 mt-1 font-normal">
                            {product.description}
                          </p>
                          <div className="mt-2 flex items-baseline gap-2">
                            <span className="font-extrabold text-sm sm:text-base text-deeprose dark:text-blush-300">
                              Rs. {product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-charcoal-light dark:text-darkbg-muted line-through font-normal">
                                Rs. {product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Selector & Add Button */}
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-blush-100 dark:border-darkbg-border gap-2">
                        {/* Qty Selector */}
                        <div className="flex items-center rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border p-0.5">
                          <button
                            onClick={() => handleQtyChange(product.id, -1)}
                            className="w-6 h-6 rounded-lg bg-white dark:bg-darkbg-paper flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors shadow-xs"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-charcoal dark:text-darkbg-text">
                            {qty}
                          </span>
                          <button
                            onClick={() => handleQtyChange(product.id, 1)}
                            className="w-6 h-6 rounded-lg bg-white dark:bg-darkbg-paper flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors shadow-xs"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          onClick={() => handleAddProduct(product)}
                          className="flex-1 py-2 px-3 rounded-xl bg-blush-100 dark:bg-darkbg-card hover:bg-deeprose text-charcoal dark:text-darkbg-text hover:text-white font-bold text-xs transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Modal Footer - Custom Order WhatsApp CTA */}
          <div className="p-4 sm:p-5 bg-gradient-to-r from-blush-50 via-cream to-blush-100 dark:from-darkbg-paper dark:via-darkbg-card dark:to-darkbg-paper border-t border-blush-200 dark:border-darkbg-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold text-charcoal dark:text-darkbg-text block">
                Looking for something special or customized?
              </span>
              <span className="text-[11px] text-charcoal-muted dark:text-darkbg-muted font-normal">
                We bring your ideas to life — custom colors, sizes, and personalized messages.
              </span>
            </div>

            <a
              href={customOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-wagreen hover:bg-wagreen-dark text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Request Custom {selectedCategory.name} on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
