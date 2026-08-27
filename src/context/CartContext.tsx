import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, Category, CartItem } from '../types';
import confetti from 'canvas-confetti';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, customInstructions?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  selectedCategory: Category | null;
  openCategoryModal: (category: Category) => void;
  closeCategoryModal: () => void;
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  toast: { message: string; visible: boolean };
  showToast: (msg: string) => void;
  totalItems: number;
  subtotal: number;
  generateWhatsAppCheckoutUrl: (customerName?: string, phone?: string, city?: string, note?: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'handmade_treasures_cart_v1';
const WHATSAPP_PHONE = '923048844719';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3200);
  };

  const addToCart = (product: Product, quantity = 1, customInstructions = '') => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (customInstructions) {
          updated[existingIndex].customInstructions = customInstructions;
        }
        return updated;
      } else {
        return [...prev, { product, quantity, customInstructions }];
      }
    });

    try {
      confetti({
        particleCount: 28,
        spread: 50,
        origin: { y: 0.85 },
        colors: ['#D98BA0', '#F5D6D9', '#C9A27E', '#C2185B']
      });
    } catch {
      // ignore
    }

    showToast(`Added "${product.name.slice(0, 30)}..." to your cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
    showToast('Item removed from cart');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openCategoryModal = (category: Category) => {
    setSelectedCategory(category);
  };
  const closeCategoryModal = () => {
    setSelectedCategory(null);
  };

  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const generateWhatsAppCheckoutUrl = (
    customerName = '',
    phone = '',
    city = '',
    note = ''
  ) => {
    if (cart.length === 0) {
      return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent("Hello Handmade Treasures, I would like to inquire about your handmade gifts.")}`;
    }

    const itemsText = cart
      .map((item, idx) => {
        const itemLine = `${idx + 1}. *${item.product.name}*\n   - Qty: ${item.quantity} x Rs. ${item.product.price.toLocaleString()} = Rs. ${(item.product.price * item.quantity).toLocaleString()}`;
        const instructionLine = item.customInstructions
          ? `\n   - Custom notes: _${item.customInstructions}_`
          : '';
        return itemLine + instructionLine;
      })
      .join('\n\n');

    let message = `*ORDER INQUIRY — HANDMADE TREASURES*\n`;
    message += `──────────────────────\n`;
    message += `Hello! I would like to order the following items:\n\n`;
    message += `${itemsText}\n\n`;
    message += `──────────────────────\n`;
    message += `*Subtotal:* Rs. ${subtotal.toLocaleString()}\n`;
    message += `*Delivery:* Sukkur Pickup / Nationwide Express\n`;

    if (customerName) message += `*Name:* ${customerName}\n`;
    if (phone) message += `*Contact:* ${phone}\n`;
    if (city) message += `*Delivery City:* ${city}\n`;
    if (note) message += `*Special Gift Note/Request:* ${note}\n`;

    message += `\nPlease confirm item availability and bank/JazzCash details. Thank you!`;

    return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
        selectedCategory,
        openCategoryModal,
        closeCategoryModal,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        toast,
        showToast,
        totalItems,
        subtotal,
        generateWhatsAppCheckoutUrl
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
