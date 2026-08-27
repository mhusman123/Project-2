import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, X } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsappNumber = '923048844719';
  const greetingText = encodeURIComponent("Hi! I'm interested in your handmade products.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${greetingText}`;

  return (
    <div className="fixed bottom-[72px] sm:bottom-7 right-3 sm:right-7 z-50 flex items-center gap-2.5 font-sans pointer-events-auto">
      {/* Interactive Floating Tooltip on desktop */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-darkbg-card/95 text-charcoal dark:text-darkbg-text shadow-soft dark:shadow-dark-soft border border-blush-200 dark:border-darkbg-border backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-deeprose dark:text-blush-300" />
            <span className="text-xs font-bold leading-none">
              Chat with us on WhatsApp
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-charcoal-light dark:text-darkbg-muted hover:text-charcoal ml-1"
              aria-label="Dismiss tooltip"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pulsing WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-wagreen text-white flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 wa-pulse-animation focus:outline-none shrink-0"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-9 sm:h-9 fill-white" />

        {/* Online Status Green Dot */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full flex items-center justify-center animate-ping opacity-75" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full" />
      </motion.a>
    </div>
  );
};
