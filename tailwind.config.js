/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0b1120',
        darkbg: '#080d18',
        accent: '#67e8f9',
      },
      boxShadow: {
        glow: '0 0 40px rgba(103, 232, 249, 0.12)',
      },
    },
  },
  plugins: [],
}