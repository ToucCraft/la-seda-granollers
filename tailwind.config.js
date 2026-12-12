/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        linen: '#F6F4EF',
        stonebg: '#EDEAE2',
        obsidian: '#12110F',
        ink: '#161412',
        muted: '#6B645C',
        clay: '#7C4A33',
      },
    },
  },
  plugins: [],
};
