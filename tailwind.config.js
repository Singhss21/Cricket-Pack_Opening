/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 30px rgba(255,255,255,0.35)',
      },
      dropShadow: {
        card: '0 12px 30px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
}
