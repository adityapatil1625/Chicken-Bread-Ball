/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        colors: {
          'dark-bg': '#0f0f0f',
          'card-bg': '#1a1a1a',
          'darker': '#0a0a0a',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}
