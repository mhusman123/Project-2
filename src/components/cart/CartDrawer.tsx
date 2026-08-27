import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, MessageCircle, ArrowRight, Sparkles, Heart, Gift } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CartItemRow } from './CartItemRow';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, closeCart, cart, subtotal, totalItems, clearCart, generateWhatsAppCheckoutUrl } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);

  const handleWhatsAppCheckout = () => {
    const url = generateWhatsAppCheckoutUrl(
      customerName.trim(),
      phone.trim(),
      city.trim(),
      giftNote.trim()
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity"
          />

          {/* Slide-in Panel from Right */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-screen max-w-md bg-cream dark:bg-darkbg-card shadow-2xl flex flex-col justify-between border-l border-blush-200 dark:border-darkbg-border transition-colors"
            >
              {/* Header */}
              <div className="p-5 sm:p-6 bg-gradient-to-r from-blush-100 to-cream dark:from-darkbg-paper dark:to-darkbg-card border-b border-blush-200 dark:border-darkbg-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white dark:bg-darkbg-paper shadow-xs border border-blush-200 dark:border-darkbg-border flex items-center justify-center text-deeprose dark:text-blush-300">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg sm:text-xl text-charcoal dark:text-darkbg-text flex items-center gap-2">
                      <span>Your Treasures</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-blush-200 dark:bg-blush-900/60 text-deeprose dark:text-blush-200 font-extrabold">
                        {totalItems}
                      </span>
                    </h3>
                    <p className="text-xs text-rosegold-dark dark:text-rosegold-light font-semibold">
                      Handcrafted in Sukkur, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {cart.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-xs text-charcoal-light dark:text-darkbg-muted hover:text-red-500 font-bold px-2 py-1 transition-colors"
                      title="Clear Cart"
                    >
                      Clear
                    </button>
                  )}
                  <button
                    onClick={closeCart}
                    className="p-2 rounded-full bg-white/80 dark:bg-darkbg-paper hover:bg-white dark:hover:bg-darkbg-border text-charcoal dark:text-darkbg-text hover:text-deeprose border border-blush-200 dark:border-darkbg-border shadow-xs transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Body: Item List or Empty State */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length > 0 ? (
                  <>
                    {/* Item list */}
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <CartItemRow key={item.product.id} item={item} />
                      ))}
                    </div>

                    {/* Quick Delivery / Packaging reassurance badge */}
                    <div className="p-3.5 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-xs text-charcoal-muted dark:text-darkbg-muted space-y-1.5 shadow-xs">
                      <div className="flex items-center gap-2 text-deeprose dark:text-blush-300 font-bold">
                        <Gift className="w-4 h-4" />
                        <span>Complimentary Gift Packaging Included</span>
                      </div>
                      <p className="text-[11px] leading-relaxed font-normal">
                        Secure nationwide packaging for fragile items (resin, clay and frames).
                      </p>
                    </div>

                    {/* Optional Checkout Info Accordion */}
                    <div className="p-4 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border space-y-3">
                      <button
                        type="button"
                        onClick={() => setShowCheckoutForm(!showCheckoutForm)}
                        className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text focus:outline-none"
                      >
                        <span className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-rosegold-dark dark:text-rosegold-light" />
                          <span>Add Recipient & Delivery Details</span>
                        </span>
                        <span className="text-xs text-deeprose dark:text-blush-300 font-bold underline">
                          {showCheckoutForm ? 'Collapse' : 'Fill info (Optional)'}
                        </span>
                      </button>

                      {showCheckoutForm && (
                        <div className="space-y-2.5 pt-2 border-t border-blush-100 dark:border-darkbg-border animate-in fade-in duration-200">
                          <div>
                            <label className="text-[11px] font-bold text-charcoal dark:text-darkbg-text block mb-1">
                              Your Name:
                            </label>
                            <input
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder="e.g. Sana Ahmed"
                              className="w-full text-xs px-3 py-2 rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-1 focus:ring-deeprose font-medium"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[11px] font-bold text-charcoal dark:text-darkbg-text block mb-1">
                                Delivery City:
                              </label>
                              <input
                                type="text"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="e.g. Sukkur / Karachi"
                                className="w-full text-xs px-3 py-2 rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-1 focus:ring-deeprose font-medium"
                              />
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-charcoal dark:text-darkbg-text block mb-1">
                                WhatsApp / Phone:
                              </label>
                              <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="03xx xxxxxxx"
                                className="w-full text-xs px-3 py-2 rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-1 focus:ring-deeprose font-medium"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-charcoal dark:text-darkbg-text block mb-1">
                              Special Gift Message / Card Note:
                            </label>
                            <textarea
                              rows={2}
                              value={giftNote}
                              onChange={(e) => setGiftNote(e.target.value)}
                              placeholder="Message you would like written inside the greeting card..."
                              className="w-full text-xs p-2.5 rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-1 focus:ring-deeprose resize-none font-medium"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  /* Friendly Empty State */
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                    <div className="w-20 h-20 rounded-full bg-blush-100 dark:bg-darkbg-paper flex items-center justify-center text-deeprose dark:text-blush-300 mb-4 shadow-inner">
                      <Heart className="w-10 h-10 text-blush-400 fill-blush-200 animate-wiggle" />
                    </div>
                    <h4 className="font-extrabold text-lg text-charcoal dark:text-darkbg-text mb-1">
                      Your treasure bag is empty
                    </h4>
                    <p className="text-sm font-semibold text-rosegold-dark dark:text-rosegold-light mb-4">
                      Let's fill it with handmade love
                    </p>
                    <p className="text-xs text-charcoal-muted dark:text-darkbg-muted max-w-xs mb-6 font-normal">
                      Explore our satin bouquets, luxury hampers, custom frames, magazines, and clay keepsakes.
                    </p>
                    <button
                      onClick={closeCart}
                      className="px-6 py-2.5 rounded-full bg-deeprose text-white text-xs font-bold shadow-md hover:bg-deeprose-hover transition-colors"
                    >
                      Start Exploring Catalog
                    </button>
                  </div>
                )}
              </div>

              {/* Footer: Subtotal & WhatsApp Checkout */}
              {cart.length > 0 && (
                <div className="p-5 bg-white dark:bg-darkbg-paper border-t border-blush-200 dark:border-darkbg-border space-y-3.5 shadow-lg">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-charcoal-muted dark:text-darkbg-muted">
                      <span>Subtotal ({totalItems} items)</span>
                      <span className="font-semibold text-charcoal dark:text-darkbg-text">
                        Rs. {subtotal.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-charcoal-muted dark:text-darkbg-muted">
                      <span>Shipping & Packaging</span>
                      <span className="text-wagreen-dark font-bold">
                        Calculated on WhatsApp
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-base font-bold text-charcoal dark:text-darkbg-text pt-2 border-t border-blush-100 dark:border-darkbg-border">
                      <span>Total</span>
                      <span className="text-xl font-extrabold text-deeprose dark:text-blush-300">
                        Rs. {subtotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Primary Checkout CTA via WhatsApp */}
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full py-4 px-6 rounded-2xl bg-wagreen hover:bg-wagreen-dark text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 group"
                  >
                    <MessageCircle className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" />
                    <span>Checkout via WhatsApp</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <p className="text-[11px] text-center text-charcoal-muted dark:text-darkbg-muted font-normal">
                    Connects directly to our Sukkur studio on <strong>0304 8844719</strong>. No upfront payment required to review order.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
