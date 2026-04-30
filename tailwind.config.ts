import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#12355B',
        accent: '#3FA7D6',
        soft: '#F4F8FB'
      }
    }
  },
  plugins: []
};

export default config;
