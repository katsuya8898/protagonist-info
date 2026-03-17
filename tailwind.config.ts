
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#5B8A72',
        secondary: '#F5E6D3',
        accent: '#D4956A',
        sand: {
          50: '#FAF7F2',
          100: '#F5EDE3',
          200: '#EBD9C7',
          300: '#E0C5AB',
          400: '#D6B18F',
          500: '#C89D73',
        },
        beige: {
          50: '#F9F6F1',
          100: '#F3EDE3',
          200: '#E8D5C4',
          300: '#DCBDA5',
          400: '#D1A586',
          500: '#C58D67',
        },
        sage: {
          50: '#F4F7F5',
          100: '#E8EFE9',
          200: '#D1DFD4',
          300: '#A8C4AE',
          400: '#7FA988',
          500: '#5B8A72',
          600: '#4A7260',
        },
        terracotta: {
          50: '#FBF6F3',
          100: '#F7EDE6',
          200: '#EEDACC',
          300: '#E5C7B3',
          400: '#D4956A',
          500: '#C4845A',
          600: '#A66D48',
        },
        slate: {
          350: '#94A3B8',
          450: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
