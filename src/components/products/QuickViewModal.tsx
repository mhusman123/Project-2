import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, MessageCircle, Clock, Ruler, Sparkles, Plus, Minus } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customNotes, setCustomNotes] = useState('');

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const gallery = product.galleryImages && product.galleryImages.length > 0
    ? product.galleryImages
    : [product.image];

  const handleAddToCart = () => {
    addToCart(product, quantity, customNotes.trim());
    closeQuickView();
  };

  const whatsappInquiryUrl = `https://wa.me/923048844719?text=${encodeURIComponent(
    `Hi Handmade Treasures! I'm interested in ordering "${product.name}" (Rs. ${product.price.toLocaleString()}). Could you share custom options?`
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-4 md:p-6 font-sans">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuickView}
          className="fixed inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-cream dark:bg-darkbg-card rounded-3xl shadow-2xl border border-blush-200/80 dark:border-darkbg-border overflow-hidden z-10 max-h-[92vh] flex flex-col transition-colors"
        >
          {/* Header Close Button */}
          <div className="absolute top-4 right-4 z-20">
            <button
              onClick={closeQuickView}
              className="p-2 rounded-full bg-white/90 dark:bg-darkbg-paper hover:bg-white dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text hover:text-deeprose border border-blush-200 dark:border-darkbg-border shadow-md transition-all focus:outline-none"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Gallery Images */}
            <div className="flex flex-col gap-3">
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border shadow-soft relative">
                <img
                  src={gallery[selectedImageIndex] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isBestSeller && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-deeprose text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    Best Seller
                  </span>
                )}
              </div>

              {/* Thumbnails if multiple images */}
              {gallery.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        selectedImageIndex === idx
                          ? 'border-deeprose shadow-sm scale-105'
                          : 'border-blush-200 dark:border-darkbg-border opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Crafting & Delivery Highlight */}
              <div className="p-3.5 rounded-xl bg-blush-100/60 dark:bg-darkbg-paper border border-blush-200/80 dark:border-darkbg-border space-y-2 text-xs text-charcoal dark:text-darkbg-text">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-deeprose dark:text-blush-300 shrink-0" />
                  <span><strong>Crafting Time:</strong> {product.leadTimeDays || 2}–3 days</span>
                </div>
                {product.dimensions && (
                  <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-rosegold-dark dark:text-rosegold-light shrink-0" />
                    <span><strong>Dimensions:</strong> {product.dimensions}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Details & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-xs font-extrabold text-rosegold-dark dark:text-rosegold-light uppercase tracking-wider">
                  {product.categoryName}
                </span>

                <h3 className="font-extrabold text-xl sm:text-2xl text-charcoal dark:text-darkbg-text mt-1 mb-2 tracking-tight">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4 h-4 fill-amber-400" />
                  </div>
                  <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">{product.rating}</span>
                  <span className="text-xs text-charcoal-muted dark:text-darkbg-muted font-normal">
                    ({product.reviewCount} customer reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4 p-3 rounded-xl bg-white dark:bg-darkbg-paper border border-blush-100 dark:border-darkbg-border">
                  <span className="text-2xl font-extrabold text-deeprose dark:text-blush-300">
                    Rs. {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-charcoal-light dark:text-darkbg-muted line-through font-normal">
                      Rs. {product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <span className="ml-auto text-[11px] text-wagreen-dark font-bold bg-wagreen/10 px-2 py-0.5 rounded-full">
                    Made to Order
                  </span>
                </div>

                {/* Long Description */}
                <p className="text-xs sm:text-sm text-charcoal-muted dark:text-darkbg-muted leading-relaxed mb-4 font-normal">
                  {product.longDescription || product.description}
                </p>

                {/* Customization Options Pills */}
                {product.customizationOptions && product.customizationOptions.length > 0 && (
                  <div className="mb-4">
                    <span className="text-xs font-bold text-charcoal dark:text-darkbg-text block mb-1.5 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-rosegold-dark dark:text-rosegold-light" />
                      Customizable Details:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.customizationOptions.map((opt, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-blush-100 dark:bg-darkbg-paper text-charcoal dark:text-darkbg-text text-[11px] font-semibold border border-blush-200 dark:border-darkbg-border"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom instructions text area */}
                <div className="mb-4">
                  <label className="text-xs font-semibold text-charcoal dark:text-darkbg-text block mb-1">
                    Special Names / Notes for this item (Optional):
                  </label>
                  <input
                    type="text"
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="e.g. Name: Ayesha, Color: Pastel Pink"
                    className="w-full text-xs px-3 py-2 rounded-xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border focus:outline-none focus:ring-2 focus:ring-deeprose/40 text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted font-medium"
                  />
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="space-y-3 pt-4 border-t border-blush-200 dark:border-darkbg-border">
                <div className="flex items-center gap-3">
                  <div className="flex items-center rounded-xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-cream dark:bg-darkbg-card flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-extrabold text-sm text-charcoal dark:text-darkbg-text">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-cream dark:bg-darkbg-card flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-deeprose to-blush-600 hover:from-deeprose-hover hover:to-deeprose text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart · Rs. {(product.price * quantity).toLocaleString()}</span>
                  </button>
                </div>

                {/* Direct WhatsApp link */}
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-white dark:bg-darkbg-paper hover:bg-blush-50 dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text border border-blush-300 dark:border-darkbg-border font-bold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-wagreen fill-wagreen" />
                  <span>Ask a Question on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
