import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(230, 80%, 60%)',
        accent: 'hsl(190, 70%, 50%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
