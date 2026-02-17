/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: '#1a1a1a',
          gray: '#2a2a2a',
          lightgray: '#3a3a3a',
          gold: '#d4af37',
          softgold: '#e8c547',
        },
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        luxury: '0 20px 60px rgba(0, 0, 0, 0.8)',
      },
      backdropBlur: {
        glass: '4px',
      },
    },
  },
  plugins: [],
}

