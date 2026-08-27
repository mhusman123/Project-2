import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ExternalLink } from 'lucide-react';
import { InstagramIcon } from '../ui/Icons';
import { INSTAGRAM_POSTS } from '../../data/testimonialsData';

export const InstagramFeed: React.FC = () => {
  const instagramUrl = 'https://instagram.com/handmade.__.treasures';

  return (
    <section className="py-14 sm:py-20 bg-white/80 dark:bg-darkbg-card/50 border-t border-blush-200 dark:border-darkbg-border relative overflow-hidden font-sans transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blush-100 dark:bg-darkbg-paper text-deeprose dark:text-blush-300 text-xs font-bold uppercase tracking-wider mb-2">
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram Community</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-charcoal dark:text-darkbg-text tracking-tight">
              Follow Us For Daily Inspiration
            </h2>
            <p className="text-sm sm:text-base text-rosegold-dark dark:text-rosegold-light font-semibold mt-0.5">
              Join our gifting community on Instagram
            </p>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>@handmade.__.treasures</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Instagram Visual Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-blush-100 dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border shadow-xs block"
            >
              <img
                src={post.image}
                alt="Instagram post from Handmade Treasures"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Hover overlay with Instagram icon & likes */}
              <div className="absolute inset-0 bg-charcoal/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-3 text-white text-center">
                <InstagramIcon className="w-6 h-6 mb-1 text-blush-200 animate-bounce" />
                <div className="flex items-center gap-1 text-xs font-bold">
                  <Heart className="w-3.5 h-3.5 fill-deeprose text-deeprose" />
                  <span>{post.likes}</span>
                </div>
                <p className="text-[9px] text-blush-100 line-clamp-2 mt-1 px-1 font-normal">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
