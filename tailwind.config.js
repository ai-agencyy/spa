/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#e8e4dd',
          300: '#d9d3c8',
          400: '#c4baab',
          500: '#b09f8a',
        },
        brown: {
          50: '#faf8f6',
          100: '#f0ebe5',
          200: '#dccfc0',
          300: '#c4b19a',
          400: '#a68b6f',
          500: '#8b6f47',
          600: '#6d5638',
          700: '#52422a',
        },
        gold: {
          300: '#f4d03f',
          400: '#f1c40f',
          500: '#d4af37',
          600: '#b8941f',
        }
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'spa-gradient': 'linear-gradient(135deg, #faf9f7 0%, #f0ebe5 100%)',
        'hero-overlay': 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4))',
      },
    },
  },
  plugins: [],
}
