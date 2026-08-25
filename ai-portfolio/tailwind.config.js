/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'var(--accent)',
        'base-100': 'var(--bg-primary)',
        'base-200': 'var(--bg-secondary)',
        'base-content': {
          DEFAULT: 'var(--text-primary)',
          60: 'var(--text-secondary)',
        },
      },
    },
  },
  plugins: [],
};