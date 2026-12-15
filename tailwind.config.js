/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      ivory: 'rgb(var(--warm-ivory) / <alpha-value>)',
      white: 'rgb(var(--pure-white) / <alpha-value>)',
      blush: 'rgb(var(--soft-blush) / <alpha-value>)',
      rose: 'rgb(var(--dusty-rose) / <alpha-value>)',
      champagne: 'rgb(var(--champagne-beige) / <alpha-value>)',
      mocha: 'rgb(var(--mocha-brown) / <alpha-value>)',
      espresso: 'rgb(var(--deep-espresso) / <alpha-value>)',
      rosewood: 'rgb(var(--rosewood-cta) / <alpha-value>)',
      charcoal: 'rgb(var(--deep-espresso) / <alpha-value>)',
      warm: 'rgb(var(--mocha-brown) / <alpha-value>)',
      line: 'rgb(var(--champagne-beige) / <alpha-value>)',
    },
    fontFamily: { serif: ['"Cormorant Garamond"', 'serif'], sans: ['"DM Sans"', 'sans-serif'] },
  } },
  plugins: [],
}
