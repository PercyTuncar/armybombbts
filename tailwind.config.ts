import type { Config } from 'tailwindcss'
export default {
  content: ['./app/**/*.{ts,tsx,js,jsx}', './components/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0A0F',
        'bg-card': '#12121A',
        'bg-elevated': '#1A1A26',
        'accent-gold': '#C9A96E',
        'accent-purple': '#7B3FE4',
        'accent-pink': '#FF6B9D',
        'text-primary': '#F0EEF8',
        'text-secondary': '#8A88A0'
      }
    }
  },
  plugins: []
} as Config
