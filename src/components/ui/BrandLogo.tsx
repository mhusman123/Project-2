import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
  showGlow = true,
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11 sm:w-12 sm:h-12',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
    xl: 'w-20 h-20 sm:w-24 sm:h-24',
  };

  return (
    <div className={`relative flex items-center justify-center shrink-0 ${sizeClasses[size]} ${className}`}>
      {/* Subtle glowing halo */}
      {showGlow && (
        <div className="absolute -inset-1 bg-gradient-to-tr from-deeprose/40 via-blush-400/40 to-rosegold/50 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}

      {/* Main Circular Seal / Vector Emblem */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
      >
        <defs>
          {/* Radial & Linear Gradients for Luxury Rose Gold & Deep Rose */}
          <linearGradient id="logoRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EAB5BC" />
            <stop offset="30%" stopColor="#D98BA0" />
            <stop offset="70%" stopColor="#C2185B" />
            <stop offset="100%" stopColor="#C9A27E" />
          </linearGradient>

          <linearGradient id="logoBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF8F3" />
            <stop offset="100%" stopColor="#F5D6D9" />
          </linearGradient>

          <linearGradient id="logoGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E5C9AE" />
            <stop offset="50%" stopColor="#C9A27E" />
            <stop offset="100%" stopColor="#B76E79" />
          </linearGradient>

          <linearGradient id="logoRoseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E91E63" />
            <stop offset="50%" stopColor="#C2185B" />
            <stop offset="100%" stopColor="#880E4F" />
          </linearGradient>

          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#C2185B" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Outer Ring with Rose Gold / Blush border */}
        <circle cx="50" cy="50" r="47" stroke="url(#logoRingGrad)" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="43.5" stroke="url(#logoGoldGrad)" strokeWidth="1" strokeDasharray="3 2" opacity="0.8" />

        {/* Inner Background Circle */}
        <circle cx="50" cy="50" r="41" fill="url(#logoBgGrad)" />

        {/* Handcrafted Rose & Ribbon Heart Motif */}
        {/* Outer Heart Silhouette */}
        <path
          d="M50 74 C28 58, 20 44, 25 33 C29 24, 40 24, 48 31 L50 33 L52 31 C60 24, 71 24, 75 33 C80 44, 72 58, 50 74 Z"
          fill="none"
          stroke="url(#logoGoldGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />

        {/* Blooming Center Rose Petals (Handmade Flower) */}
        <path
          d="M50 38 C44 38, 41 42, 42 47 C43 51, 47 54, 50 56 C53 54, 57 51, 58 47 C59 42, 56 38, 50 38 Z"
          fill="url(#logoRoseGrad)"
          filter="url(#logoShadow)"
        />
        
        {/* Layered Inner Petals */}
        <path
          d="M46 44 C48 40, 52 40, 54 44 C53 47, 47 47, 46 44 Z"
          fill="#F5D6D9"
          opacity="0.9"
        />
        
        {/* Left Satin Ribbon Loop */}
        <path
          d="M42 49 C35 52, 31 58, 33 63 C35 67, 41 66, 46 60 L48 57"
          fill="none"
          stroke="url(#logoRoseGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Right Satin Ribbon Loop */}
        <path
          d="M58 49 C65 52, 69 58, 67 63 C65 67, 59 66, 54 60 L52 57"
          fill="none"
          stroke="url(#logoRoseGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Floating Sparkle Stars */}
        <path
          d="M50 21 L51 24 L54 25 L51 26 L50 29 L49 26 L46 25 L49 24 Z"
          fill="#D4AF37"
        />
        <path
          d="M26 42 L26.8 44 L29 44.8 L26.8 45.6 L26 48 L25.2 45.6 L23 44.8 L25.2 44 Z"
          fill="#D4AF37"
          opacity="0.8"
        />
        <path
          d="M74 42 L74.8 44 L77 44.8 L74.8 45.6 L74 48 L73.2 45.6 L71 44.8 L73.2 44 Z"
          fill="#D4AF37"
          opacity="0.8"
        />
      </svg>
    </div>
  );
};
