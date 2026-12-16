/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#080808',
        surface: '#111111',
        'surface-2': '#181818',
        border: 'rgba(255,255,255,0.10)',
        'border-light': 'rgba(255,255,255,0.20)',
        accent: {
          blue: '#3B82F6',
          'blue-glow': '#60A5FA',
          'blue-dim': 'rgba(59,130,246,0.12)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'DM Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
