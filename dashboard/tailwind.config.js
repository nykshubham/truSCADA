/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#0F172A', // Slate 900
        'brand-secondary': '#1E293B', // Slate 800
        'brand-accent': '#38BDF8', // Sky 400
        'status-critical': '#EF4444', // Red 500
        'status-high': '#F97316', // Orange 500
        'status-medium': '#EAB308', // Yellow 500
        'status-low': '#22C55E', // Green 500
      }
    },
  },
  plugins: [],
}
