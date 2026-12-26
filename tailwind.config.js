/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        kanit: ['Kanit', 'sans-serif'],
      },
      colors: {
        darkBg: '#0C0C0C',
        accentCyan: '#BBCCD7',
        accentGray: '#646973',
        textLight: '#D7E2EA',
      },
    },
  },
  plugins: [],
}
