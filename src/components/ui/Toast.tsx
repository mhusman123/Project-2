import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const Toast: React.FC = () => {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3.5 bg-charcoal/95 text-white rounded-full shadow-2xl backdrop-blur-md border border-blush-300/30 max-w-[90vw] sm:max-w-md pointer-events-none font-sans"
        >
          <div className="w-8 h-8 rounded-full bg-blush-400/30 flex items-center justify-center text-blush-200 shrink-0">
            <Sparkles className="w-4 h-4 text-blush-200 animate-spin" style={{ animationDuration: '4s' }} />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-cream pr-2 leading-snug">
            {toast.message}
          </span>
          <CheckCircle2 className="w-4 h-4 text-wagreen shrink-0 ml-auto" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
