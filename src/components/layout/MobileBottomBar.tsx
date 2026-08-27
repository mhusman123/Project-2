import React from 'react';
import { Home, Grid, Sparkles, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const MobileBottomBar: React.FC = () => {
  const { totalItems, openCart } = useCart();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-cream/95 dark:bg-darkbg/95 backdrop-blur-lg border-t border-blush-200/80 dark:border-darkbg-border px-2 py-1.5 shadow-2xl safe-area-bottom font-sans transition-colors">
      <div className="flex items-center justify-around">
        <a
          href="#"
          className="flex flex-col items-center justify-center p-1.5 text-charcoal-muted dark:text-darkbg-muted hover:text-deeprose dark:hover:text-blush-300 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </a>

        <a
          href="#categories"
          className="flex flex-col items-center justify-center p-1.5 text-charcoal-muted dark:text-darkbg-muted hover:text-deeprose dark:hover:text-blush-300 transition-colors"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">Categories</span>
        </a>

        <a
          href="#custom-orders"
          className="flex flex-col items-center justify-center p-1.5 text-charcoal-muted dark:text-darkbg-muted hover:text-deeprose dark:hover:text-blush-300 transition-colors"
        >
          <Sparkles className="w-5 h-5 text-rosegold-dark dark:text-rosegold-light" />
          <span className="text-[10px] font-semibold mt-0.5">Custom</span>
        </a>

        <button
          onClick={openCart}
          className="relative flex flex-col items-center justify-center p-1.5 text-charcoal-muted dark:text-darkbg-muted hover:text-deeprose dark:hover:text-blush-300 transition-colors"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute top-0 right-1 min-w-[16px] h-[16px] px-1 bg-deeprose text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
          <span className="text-[10px] font-semibold mt-0.5">Cart</span>
        </button>

        <a
          href="https://wa.me/923048844719?text=Hi%20Handmade%20Treasures!%20I'm%20chatting%20from%20the%20mobile%20site."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center p-1.5 text-wagreen font-bold hover:opacity-80 transition-opacity"
        >
          <div className="w-6 h-6 rounded-full bg-wagreen/15 flex items-center justify-center">
            <MessageCircle className="w-4 h-4 fill-wagreen text-wagreen" />
          </div>
          <span className="text-[10px] font-semibold mt-0.5">Chat</span>
        </a>
      </div>
    </div>
  );
};
