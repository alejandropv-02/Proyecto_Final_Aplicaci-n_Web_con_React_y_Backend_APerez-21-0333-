/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#EAF0E9',
          100: '#D3E2D1',
          600: '#2F6F5E',
          700: '#245A4B',
          900: '#1B4332',
        },
        gold: {
          400: '#D9B65B',
          500: '#C9A227',
          600: '#B08D1F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
