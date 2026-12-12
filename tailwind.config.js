/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        silk: {
          50: '#FCFBF8',
          100: '#F8F4EE',
          200: '#EFE7DC',
          300: '#E2D5C5',
        },
        charcoal: {
          800: '#2A2521',
          900: '#171412',
        },
        ember: {
          500: '#B85D3B',
          600: '#9A482A',
          700: '#7D381F',
        },
        saffron: {
          400: '#D9AE68',
          500: '#C99449',
        },
        canopy: {
          800: '#1F2A24',
          900: '#18221D',
        },
      },
    },
  },
  plugins: [],
};
