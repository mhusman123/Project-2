import React from 'react';
import { MapPin, Truck } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blush-400 via-rosegold-dark to-deeprose text-white text-xs py-2 px-4 shadow-sm relative z-30 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Desktop View with multiple highlights */}
        <div className="hidden md:flex items-center gap-6 w-full justify-between font-medium tracking-wide">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-blush-200" />
            <span>Studio in <strong>Sukkur, Pakistan</strong></span>
          </div>

          <div className="flex items-center gap-2">
            <span>Handmade with love, just for you — Custom gifts tailored to your story</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-blush-200" />
            <span><strong>Nationwide Delivery</strong> Across All Pakistan Cities</span>
          </div>
        </div>

        {/* Mobile View with clean text */}
        <div className="md:hidden w-full flex items-center justify-center gap-2 text-center text-[11px] font-medium">
          <span className="truncate">
            Handcrafted in Sukkur | Nationwide Delivery | Custom Orders on WhatsApp
          </span>
        </div>
      </div>
    </div>
  );
};
