import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../../data/categoriesData';

export const CustomOrderBuilder: React.FC = () => {
  const [category, setCategory] = useState('Bouquets');
  const [occasion, setOccasion] = useState('Birthday');
  const [recipientName, setRecipientName] = useState('');
  const [colorTheme, setColorTheme] = useState('Blush Pink & Rose Gold');
  const [budgetRange, setBudgetRange] = useState('Rs. 2,000 – Rs. 4,000');
  const [deliveryCity, setDeliveryCity] = useState('Sukkur');
  const [specialNotes, setSpecialNotes] = useState('');

  const occasions = [
    'Birthday',
    'Anniversary',
    'Graduation',
    'Engagement / Wedding',
    'Love & Keepsake',
    'Eid / Special Festivity',
    'Thank You / Appreciation'
  ];

  const colorThemes = [
    'Blush Pink & Rose Gold',
    'Pastel Lilac & White',
    'Classic Red & Gold',
    'Earthy Vintage Kraft & Sage',
    'Midnight Blue & Silver',
    'Custom Mixed Palette'
  ];

  const budgetOptions = [
    'Under Rs. 2,000',
    'Rs. 2,000 – Rs. 4,000',
    'Rs. 4,000 – Rs. 7,000',
    'Luxury Set (Rs. 7,000+)'
  ];

  const handleSendCustomInquiry = (e: React.FormEvent) => {
    e.preventDefault();

    let message = `*NEW CUSTOM ORDER REQUEST — HANDMADE TREASURES*\n`;
    message += `──────────────────────\n`;
    message += `Hello! I would love to place a custom order:\n\n`;
    message += `*Category:* ${category}\n`;
    message += `*Occasion:* ${occasion}\n`;
    if (recipientName) message += `*For / Name:* ${recipientName}\n`;
    message += `*Color Theme:* ${colorTheme}\n`;
    message += `*Budget:* ${budgetRange}\n`;
    message += `*Delivery City:* ${deliveryCity || 'Sukkur'}\n`;
    if (specialNotes) message += `*Special Details:* ${specialNotes}\n`;
    message += `\n──────────────────────\n`;
    message += `Could you please share design ideas and availability? Thank you!`;

    const url = `https://wa.me/923048844719?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="custom-orders" className="py-16 sm:py-24 bg-gradient-to-b from-blush-50 via-cream to-cream dark:from-darkbg-paper dark:via-darkbg dark:to-darkbg relative overflow-hidden font-sans transition-colors">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blush-200/40 dark:bg-deeprose/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rosegold-light/20 dark:bg-rosegold-dark/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Banner Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-darkbg-card border border-rosegold/50 dark:border-darkbg-border text-rosegold-dark dark:text-rosegold-light text-xs font-bold uppercase tracking-wider mb-3 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-deeprose dark:text-blush-300" />
            <span>Bespoke Handcrafted Experience</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight"
          >
            Custom Orders Available
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-bold text-xl sm:text-2xl text-deeprose dark:text-blush-300 mb-3"
          >
            "We bring your ideas to life, just the way you imagine"
          </motion.p>

          <p className="text-sm sm:text-base text-charcoal-muted dark:text-darkbg-muted max-w-xl mx-auto font-normal leading-relaxed">
            Have a specific theme, photo collection, favorite colors, or budget in mind? Configure your gift below or talk directly to our artisan on WhatsApp.
          </p>
        </div>

        {/* Interactive Custom Order Form Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-darkbg-card rounded-3xl p-6 sm:p-10 border border-blush-200 dark:border-darkbg-border shadow-soft-lg dark:shadow-dark-soft max-w-4xl mx-auto"
        >
          <form onSubmit={handleSendCustomInquiry} className="space-y-6">
            {/* Step 1: Select Category & Occasion */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  1. Select Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.name} className="bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text">
                      {cat.name}
                    </option>
                  ))}
                  <option value="Mixed Combo / Custom Box" className="bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text">
                    Mixed Combo / Custom Box
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  2. Occasion
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
                >
                  {occasions.map((occ) => (
                    <option key={occ} value={occ} className="bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text">
                      {occ}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Theme & Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  3. Color Theme & Vibe
                </label>
                <select
                  value={colorTheme}
                  onChange={(e) => setColorTheme(e.target.value)}
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
                >
                  {colorThemes.map((theme) => (
                    <option key={theme} value={theme} className="bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text">
                      {theme}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  4. Budget Range (PKR)
                </label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-semibold"
                >
                  {budgetOptions.map((budget) => (
                    <option key={budget} value={budget} className="bg-white dark:bg-darkbg-card text-charcoal dark:text-darkbg-text">
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 3: Recipient & City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  5. Recipient Name / Relation
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Fatima, My Husband, Sister"
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                  6. Delivery Destination
                </label>
                <input
                  type="text"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  placeholder="e.g. Sukkur (Pickup/Delivery), Karachi, Lahore..."
                  className="w-full text-xs sm:text-sm px-4 py-3 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
                />
              </div>
            </div>

            {/* Step 4: Special Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-charcoal dark:text-darkbg-text mb-2">
                7. Your Special Vision & Requirements
              </label>
              <textarea
                rows={3}
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="Share any special instructions: number of photos, specific messages, quotes, deadline date, favorite chocolates, etc."
                className="w-full text-xs sm:text-sm p-4 rounded-2xl bg-cream dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted focus:outline-none focus:ring-2 focus:ring-deeprose/40 resize-none font-medium"
              />
            </div>

            {/* Submit / WhatsApp Generator */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-blush-100 dark:border-darkbg-border">
              <div className="flex items-center gap-2 text-xs text-charcoal-muted dark:text-darkbg-muted font-medium">
                <CheckCircle2 className="w-4 h-4 text-wagreen shrink-0" />
                <span>We reply promptly on WhatsApp with custom design options.</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-wagreen hover:bg-wagreen-dark text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Send Custom Brief on WhatsApp</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
