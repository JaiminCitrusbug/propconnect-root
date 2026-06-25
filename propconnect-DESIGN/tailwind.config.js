import { theme } from './theme/tailwind.theme.js'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme,
  plugins: [],
}
