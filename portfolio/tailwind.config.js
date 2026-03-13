/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: '#FFFFFF',
        'bg-section': '#F7F7F8',
        'line-soft': '#E4E4E7',
        'text-main': '#1F2937',
        'text-secondary': '#6B7280',
        accent: '#3B82F6',
      }
    },
  },
  plugins: [],
}
