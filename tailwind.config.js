/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FDF7F8',
          100: '#FBF0F2',
          200: '#F5D6D9',
          300: '#EAB5BC',
          400: '#D98BA0',
          500: '#C76A84',
          600: '#B04C6A',
          700: '#913852',
          800: '#752D42',
          900: '#602838',
        },
        rosegold: {
          DEFAULT: '#C9A27E',
          light: '#E5C9AE',
          dark: '#B76E79',
          metallic: '#D4AF37',
        },
        cream: {
          DEFAULT: '#FFF8F3',
          soft: '#FAF3EE',
          dark: '#F5EBE1',
          surface: '#FFFFFF',
        },
        charcoal: {
          DEFAULT: '#3A2E2E',
          muted: '#6E5D5D',
          light: '#9E8D8D',
        },
        darkbg: {
          DEFAULT: '#140E12',
          paper: '#1C151A',
          card: '#241B21',
          border: '#3A2A35',
          text: '#FDF7F8',
          muted: '#C4B5BC',
        },
        deeprose: {
          DEFAULT: '#C2185B',
          hover: '#A9134D',
          light: '#E91E63',
        },
        wagreen: {
          DEFAULT: '#25D366',
          dark: '#128C7E',
          light: '#DCF8C6',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
        script: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(217, 139, 160, 0.12)',
        'soft-lg': '0 14px 40px rgba(183, 110, 121, 0.18)',
        'dark-soft': '0 8px 30px rgba(0, 0, 0, 0.45)',
        'rose-glow': '0 0 25px rgba(217, 139, 160, 0.35)',
        'gold-glow': '0 0 20px rgba(201, 162, 126, 0.35)',
        'wa-pulse': '0 0 0 0 rgba(37, 211, 102, 0.7)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-3deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.03)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
