/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'tg-bg': '#0f1113',
        'tg-elev': '#161a1e',
        'tg-muted': '#9aa5b1',
        'tg-text': '#e6e9ee',
        'tg-accent': '#20c997',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
      },
      boxShadow: {
        soft: '0 6px 20px -8px rgba(0,0,0,0.4)'
      },
      keyframes: {
        fade: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(12px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        pop: { '0%': { transform: 'scale(0.96)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } },
      },
      animation: {
        fade: 'fade .25s ease-out',
        'slide-up': 'slideUp .28s cubic-bezier(.22,.61,.36,1)',
        pop: 'pop .2s ease-out',
      }
    },
  },
  plugins: [],
}
