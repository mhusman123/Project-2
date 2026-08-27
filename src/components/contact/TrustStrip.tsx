import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles, Truck, PackageCheck, Star } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustFeatures = [
    {
      icon: HeartHandshake,
      title: '100% Handmade with Love',
      desc: 'Every rose, ribbon fold, clay dish, and journal page is crafted individually by hand in our Sukkur workshop.',
      color: 'text-deeprose dark:text-blush-300',
      bg: 'bg-blush-100 dark:bg-darkbg-paper',
    },
    {
      icon: Sparkles,
      title: 'Personalized & Custom Orders',
      desc: 'Add custom names, photos, Spotify tracks, and handwritten letters to make your gift truly one-of-a-kind.',
      color: 'text-rosegold-dark dark:text-rosegold-light',
      bg: 'bg-rosegold-light/20 dark:bg-darkbg-paper',
    },
    {
      icon: Truck,
      title: 'Nationwide Delivery',
      desc: 'Safe and tracked express shipping to Karachi, Lahore, Islamabad, Faisalabad, and all across Pakistan.',
      color: 'text-blush-600 dark:text-blush-300',
      bg: 'bg-blush-200/50 dark:bg-darkbg-paper',
    },
    {
      icon: PackageCheck,
      title: 'Aesthetic Gift Packaging',
      desc: 'Every treasure arrives ready to gift — wrapped in aesthetic tissue, satin bows, and fairy light accents.',
      color: 'text-charcoal dark:text-darkbg-text',
      bg: 'bg-cream-dark dark:bg-darkbg-paper',
    },
  ];

  return (
    <section className="py-12 bg-white/70 dark:bg-darkbg-card/60 border-y border-blush-200/60 dark:border-darkbg-border relative overflow-hidden font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Story Snippet */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blush-100 dark:bg-darkbg-paper text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Star className="w-3.5 h-3.5 fill-deeprose dark:fill-blush-300" />
            <span>The Handmade Treasures Promise</span>
          </div>
          <h2 className="font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-darkbg-text mb-3 tracking-tight">
            Handmade gifts crafted with love in Sukkur, delivered anywhere in Pakistan
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted dark:text-darkbg-muted leading-relaxed font-normal">
            We believe gifting should not be ordinary. From intimate birthday surprises to milestone anniversaries, our handcrafted keepsakes turn heartfelt feelings into tangible memories that last forever.
          </p>
        </div>

        {/* 4 Trust Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-5 rounded-2xl bg-cream/60 dark:bg-darkbg-paper border border-blush-100 dark:border-darkbg-border hover:border-rosegold/50 hover:bg-white dark:hover:bg-darkbg-card transition-all duration-300 shadow-xs hover:shadow-soft flex flex-col items-center text-center group"
              >
                <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-bold text-base text-charcoal dark:text-darkbg-text mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-muted dark:text-darkbg-muted leading-relaxed font-normal">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
