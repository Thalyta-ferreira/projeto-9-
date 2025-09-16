// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'pastel-lilas': '#E6E6FA',
        'pastel-coral': '#ff7f50ff',
        'pastel-verde': '#BDB76B',
        'pastel-azul': '#AFEEEE',
        'pastel-rosa': '#FFB6C1',
        'pastel-amarelo': '#FFFACD',
        'pastel-azul-escuro': '#434b72ff',
      },
    },
  },
  plugins: [],
};