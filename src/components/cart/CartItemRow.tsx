import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import type { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, customInstructions } = item;

  return (
    <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200/80 dark:border-darkbg-border shadow-xs flex gap-3 sm:gap-4 relative group font-sans">
      {/* Product Thumbnail */}
      <img
        src={product.image}
        alt={product.name}
        className="w-18 h-18 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 bg-blush-50 dark:bg-darkbg-card border border-blush-100 dark:border-darkbg-border"
      />

      {/* Item info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-bold text-xs sm:text-sm text-charcoal dark:text-darkbg-text line-clamp-1">
              {product.name}
            </h4>
            <button
              onClick={() => removeFromCart(product.id)}
              className="text-charcoal-light dark:text-darkbg-muted hover:text-red-500 p-1 transition-colors"
              title="Remove item"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-[11px] text-rosegold-dark dark:text-rosegold-light font-semibold">
            {product.categoryName}
          </p>

          {customInstructions && (
            <p className="text-[10px] text-charcoal-muted dark:text-darkbg-muted italic mt-0.5 line-clamp-1 bg-blush-50 dark:bg-darkbg-card px-1.5 py-0.5 rounded font-normal">
              Note: {customInstructions}
            </p>
          )}
        </div>

        {/* Pricing & Quantity row */}
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-blush-100 dark:border-darkbg-border">
          <div className="text-xs font-extrabold text-deeprose dark:text-blush-300">
            Rs. {(product.price * quantity).toLocaleString()}
            {quantity > 1 && (
              <span className="text-[10px] text-charcoal-light dark:text-darkbg-muted font-normal block">
                (Rs. {product.price.toLocaleString()} each)
              </span>
            )}
          </div>

          {/* Qty changer */}
          <div className="flex items-center rounded-xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border p-0.5">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="w-6 h-6 rounded-lg bg-white dark:bg-darkbg-paper flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors shadow-xs"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-6 text-center text-xs font-bold text-charcoal dark:text-darkbg-text">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-6 h-6 rounded-lg bg-white dark:bg-darkbg-paper flex items-center justify-center text-charcoal dark:text-darkbg-text hover:text-deeprose transition-colors shadow-xs"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
