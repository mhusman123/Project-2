import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, MessageCircle, Sun, Moon } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { CATEGORIES } from '../../data/categoriesData';
import { BrandLogo } from '../ui/BrandLogo';

interface NavbarProps {
  onSearchClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchClick }) => {
  const { totalItems, openCart, openCategoryModal } = useCart();
  const { toggleTheme, isDark } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: '8 Categories', href: '#categories' },
    { name: 'Shop All', href: '#catalog' },
    { name: 'Custom Orders', href: '#custom-orders' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Delivery & FAQs', href: '#faqs' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 font-sans ${
        isScrolled
          ? 'bg-cream/95 dark:bg-darkbg/95 backdrop-blur-md shadow-soft dark:shadow-dark-soft border-b border-blush-200/60 dark:border-darkbg-border py-2.5'
          : 'bg-cream dark:bg-darkbg py-3.5 border-b border-blush-100 dark:border-darkbg-border'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Mobile Menu Button & Search */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-charcoal dark:text-darkbg-text hover:text-deeprose dark:hover:text-blush-300 hover:bg-blush-100 dark:hover:bg-darkbg-card transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {onSearchClick && (
            <button
              onClick={onSearchClick}
              className="p-2 rounded-xl text-charcoal dark:text-darkbg-text hover:text-deeprose dark:hover:text-blush-300 hover:bg-blush-100 dark:hover:bg-darkbg-card transition-colors"
              aria-label="Search items"
            >
              <Search className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group text-left">
          <BrandLogo size="md" />

          <div className="flex flex-col">
            <span className="font-extrabold text-lg sm:text-2xl text-charcoal dark:text-darkbg-text tracking-tight group-hover:text-deeprose dark:group-hover:text-blush-300 transition-colors flex items-center gap-1.5">
              Handmade Treasures
            </span>
            <span className="text-xs sm:text-sm text-rosegold-dark dark:text-rosegold-light font-medium -mt-0.5">
              Handmade with love, just for you
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-charcoal/85 dark:text-darkbg-text/90 hover:text-deeprose dark:hover:text-blush-300 transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blush-400 to-deeprose group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons: Theme Toggle & Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Day / Night Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-2xl bg-white dark:bg-darkbg-card hover:bg-blush-50 dark:hover:bg-darkbg-paper text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border shadow-sm hover:shadow-soft transition-all duration-300 group focus:outline-none flex items-center gap-1.5"
            title={`Switch to ${isDark ? 'Day Mode (Light)' : 'Night Mode (Dark)'}`}
            aria-label="Toggle Night/Day Mode"
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-90 transition-transform duration-500" />
            ) : (
              <Moon className="w-5 h-5 text-rosegold-dark group-hover:-rotate-12 transition-transform duration-500" />
            )}
            <span className="hidden xl:inline text-xs font-bold">
              {isDark ? 'Day' : 'Night'}
            </span>
          </button>

          {/* Cart Icon with Live Counter */}
          <button
            onClick={openCart}
            className="relative p-2.5 rounded-2xl bg-white dark:bg-darkbg-card hover:bg-blush-50 dark:hover:bg-darkbg-paper text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border shadow-sm hover:shadow-soft transition-all duration-200 group focus:outline-none"
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-charcoal dark:text-darkbg-text group-hover:text-deeprose dark:group-hover:text-blush-300 group-hover:scale-105 transition-all" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-[20px] px-1 bg-gradient-to-r from-deeprose to-blush-500 text-white text-[11px] font-extrabold rounded-full flex items-center justify-center shadow-md animate-pulse">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm transition-opacity">
          <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-cream dark:bg-darkbg-card shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300 border-r border-blush-200 dark:border-darkbg-border">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-blush-200 dark:border-darkbg-border">
                <div className="flex items-center gap-3">
                  <BrandLogo size="sm" showGlow={false} />
                  <div>
                    <h3 className="font-extrabold text-sm text-charcoal dark:text-darkbg-text">Handmade Treasures</h3>
                    <p className="text-xs text-rosegold-dark dark:text-rosegold-light font-medium">Sukkur, Pakistan</p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-charcoal dark:text-darkbg-text hover:bg-blush-100 dark:hover:bg-darkbg-paper"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Theme Toggle in Mobile Menu */}
              <div className="py-3 border-b border-blush-100 dark:border-darkbg-border flex items-center justify-between">
                <span className="text-xs font-bold text-charcoal dark:text-darkbg-text">
                  Theme Mode
                </span>
                <button
                  onClick={toggleTheme}
                  className="px-3 py-1.5 rounded-xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-xs font-bold text-charcoal dark:text-darkbg-text flex items-center gap-2"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-rosegold-dark" />}
                  <span>{isDark ? 'Day Mode' : 'Night Mode'}</span>
                </button>
              </div>

              {/* Mobile Nav Links */}
              <div className="py-4 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal dark:text-darkbg-text hover:bg-blush-100 dark:hover:bg-darkbg-paper hover:text-deeprose dark:hover:text-blush-300 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* 8 Categories Quick List */}
              <div className="pt-2 pb-4 border-t border-blush-100 dark:border-darkbg-border">
                <p className="px-3 text-xs font-extrabold uppercase tracking-wider text-rosegold-dark dark:text-rosegold-light mb-2">
                  Explore 8 Categories
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        openCategoryModal(cat);
                      }}
                      className="text-left px-2.5 py-2 rounded-lg bg-white/80 dark:bg-darkbg-paper hover:bg-blush-100 dark:hover:bg-darkbg-border border border-blush-100 dark:border-darkbg-border text-xs font-semibold text-charcoal dark:text-darkbg-text flex items-center gap-1.5 transition-all"
                    >
                      <span className="truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Drawer Bottom Info */}
            <div className="pt-4 border-t border-blush-200 dark:border-darkbg-border space-y-3">
              <a
                href="https://wa.me/923048844719?text=Hi%20Handmade%20Treasures!%20I'd%20like%20to%20chat%20about%20your%20handmade%20products."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-wagreen text-white font-bold text-sm shadow-md hover:bg-wagreen-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <div className="text-center text-xs text-charcoal-muted dark:text-darkbg-muted">
                Sukkur studio · Nationwide Pakistan
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
