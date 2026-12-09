/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#121612',
          900: '#171c16',
          850: '#1d231c',
          800: '#242b22',
          700: '#2f382c',
        },
        silver: {
          50: '#faf6ee',
          100: '#f5efe4',
          200: '#e5dbc8',
          300: '#cfc3ab',
          400: '#a89f8b',
          500: '#857d6c',
          600: '#645e50',
        },
        gold: {
          200: '#f2dba8',
          300: '#e9c884',
          400: '#dfb468',
          500: '#c99846',
          600: '#a57930',
        },
        jade: {
          300: '#7ad1ab',
          400: '#4aa37e',
          500: '#358565',
          600: '#245c47',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        chrome: '0 0 40px -10px rgba(223, 180, 104, 0.16)',
        'chrome-strong': '0 0 60px -12px rgba(74, 163, 126, 0.25)',
      },
    },
  },
  plugins: [],
};
