/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#0E3B2E', 700: '#154B3B', 100: '#DCE8E1' }, // brand
        chalk: '#F2F4EF',                                                // page background
        ink: { DEFAULT: '#1D2B26', soft: '#4B5A54' },                    // text
        marigold: '#F0B429',                                             // highlight, deadlines
        signal: '#C93A27',                                               // urgency, warnings
        mist: '#E1E8E2',                                                 // quiet surfaces
        line: '#CBD5CD',                                                 // borders
      },
      fontFamily: {
        display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: { sm: '2px', DEFAULT: '4px', md: '6px' },
      boxShadow: { lift: '0 8px 24px -12px rgba(14,59,46,.35)' },
      maxWidth: { wrap: '76rem' },
    },
  },
  plugins: [],
};
