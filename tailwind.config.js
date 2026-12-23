/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#F8E7EA',
        'blush-pink': '#E9BFCB',
        'dusty-rose': '#D99AAE',
        'cream': '#FFF8F2',
        'deep-rose': '#A76C7B',
        'deep-rose-dark': '#8B5564',
        'dark-text': '#46343B',
        'muted-text': '#725B63',
        'warm-paper': '#FCF3EB',
        'champagne': '#E6CFA8',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Poppins"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        handwriting: ['"Dancing Script"', '"Great Vibes"', 'cursive'],
      },
      boxShadow: {
        'soft': '0 10px 40px -12px rgba(167, 108, 123, 0.16)',
        'soft-lg': '0 22px 60px -18px rgba(167, 108, 123, 0.22)',
        'polaroid': '0 16px 36px -14px rgba(70, 52, 59, 0.18), 0 4px 12px -4px rgba(167, 108, 123, 0.10)',
        'polaroid-hover': '0 26px 52px -16px rgba(70, 52, 59, 0.24), 0 8px 20px -6px rgba(167, 108, 123, 0.16)',
        'wax': '0 6px 16px -4px rgba(114, 52, 68, 0.45), inset 0 2px 4px rgba(255, 240, 243, 0.35)',
        'glow': '0 0 40px rgba(233, 191, 203, 0.55)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        'flame-flicker': {
          '0%, 100%': { transform: 'scaleY(1) scaleX(1) rotate(-1deg)', opacity: '1' },
          '25%': { transform: 'scaleY(1.08) scaleX(0.94) rotate(2deg)', opacity: '0.94' },
          '50%': { transform: 'scaleY(0.95) scaleX(1.04) rotate(-2deg)', opacity: '1' },
          '75%': { transform: 'scaleY(1.06) scaleX(0.97) rotate(1deg)', opacity: '0.92' },
        },
        'smoke-rise': {
          '0%': { transform: 'translateY(0) translateX(0) scale(0.6)', opacity: '0' },
          '25%': { opacity: '0.55' },
          '100%': { transform: 'translateY(-64px) translateX(12px) scale(2.1)', opacity: '0' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'flame': 'flame-flicker 1.4s ease-in-out infinite',
        'smoke': 'smoke-rise 2s ease-out forwards',
        'spin-slow': 'spin-slow 16s linear infinite',
        'shimmer': 'shimmer 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
