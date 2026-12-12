/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        paper: '#F4F1EB',
        bone: '#EAE5DC',
        ink: '#161513',
        muted: '#77716A',
        line: '#DCD6CC',
        rust: '#8C3F23',
        night: '#121311',
      },
      letterSpacing: {
        label: '0.2em',
      },
    },
  },
  plugins: [],
};
