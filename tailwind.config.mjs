/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        background: 'rgb(10 10 12)',
        surface: 'rgb(18 18 22)',
        surface2: 'rgb(24 24 30)',
        border: 'rgb(45 45 55)'
      }
    }
  },
  plugins: []
};

export default config;
