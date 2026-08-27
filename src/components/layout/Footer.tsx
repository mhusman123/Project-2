import React from 'react';
import { Phone, Mail, MapPin, Sparkles } from 'lucide-react';
import { InstagramIcon } from '../ui/Icons';
import { BrandLogo } from '../ui/BrandLogo';
import { CATEGORIES } from '../../data/categoriesData';
import { useCart } from '../../context/CartContext';

export const Footer: React.FC = () => {
  const { openCategoryModal } = useCart();

  return (
    <footer className="bg-charcoal dark:bg-black text-cream relative overflow-hidden pt-16 pb-28 lg:pb-12 border-t border-rosegold/30 dark:border-darkbg-border font-sans transition-colors">
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-deeprose/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rosegold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-charcoal-muted/30 dark:border-darkbg-border">
          {/* Col 1 & 2: Brand Story & Logo (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="md" />

              <div>
                <h3 className="font-extrabold text-xl text-white">Handmade Treasures</h3>
                <p className="text-xs text-blush-300 font-semibold">
                  Handmade with love, just for you
                </p>
              </div>
            </div>

            <p className="text-xs text-charcoal-light dark:text-darkbg-muted leading-relaxed max-w-sm font-normal">
              All handmade things, made with love and care to make your moments extra special. Handcrafted in our studio in <strong>Sukkur, Pakistan</strong> and carefully dispatched nationwide.
            </p>

            {/* Social & WhatsApp Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/handmade.__.treasures"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-charcoal-muted/40 hover:bg-gradient-to-tr hover:from-purple-500 hover:to-pink-500 text-blush-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/923048844719"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-charcoal-muted/40 hover:bg-wagreen text-blush-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href="mailto:handmade_treasures@gmail.com"
                className="w-9 h-9 rounded-xl bg-charcoal-muted/40 hover:bg-deeprose text-blush-200 hover:text-white flex items-center justify-center transition-all shadow-xs"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Categories List */}
          <div>
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rosegold" />
              <span>8 Categories</span>
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-light dark:text-darkbg-muted font-medium">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => openCategoryModal(cat)}
                    className="hover:text-blush-300 transition-colors flex items-center gap-1.5 text-left"
                  >
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-charcoal-light dark:text-darkbg-muted font-medium">
              <li>
                <a href="#" className="hover:text-blush-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-blush-300 transition-colors">
                  All Handmade Treasures
                </a>
              </li>
              <li>
                <a href="#custom-orders" className="hover:text-blush-300 transition-colors">
                  Request Custom Gift
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-blush-300 transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-blush-300 transition-colors">
                  Delivery & FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blush-300 transition-colors">
                  Contact Studio
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Studio Info & Payment methods */}
          <div>
            <h4 className="font-extrabold text-xs text-white uppercase tracking-wider mb-4">
              Studio & Orders
            </h4>
            <ul className="space-y-2.5 text-xs text-charcoal-light dark:text-darkbg-muted font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-blush-400 shrink-0 mt-0.5" />
                <span>Sukkur, Sindh, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-wagreen shrink-0" />
                <span>0304 8844719</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-rosegold shrink-0" />
                <span className="truncate">handmade_treasures@gmail.com</span>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-charcoal-muted/30 dark:border-darkbg-border">
              <span className="text-[11px] text-blush-200 font-bold block mb-1.5">
                Payment Options:
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="px-2 py-0.5 rounded bg-charcoal-muted/50 dark:bg-darkbg-paper text-cream">JazzCash</span>
                <span className="px-2 py-0.5 rounded bg-charcoal-muted/50 dark:bg-darkbg-paper text-cream">EasyPaisa</span>
                <span className="px-2 py-0.5 rounded bg-charcoal-muted/50 dark:bg-darkbg-paper text-cream">Bank Transfer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-charcoal-light dark:text-darkbg-muted font-medium">
          <p>
            © {new Date().getFullYear()} <strong>Handmade Treasures</strong>. All rights reserved.
          </p>
          <p className="text-xs text-blush-300 font-semibold">
            Made with love in Sukkur, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
};
