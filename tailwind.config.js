/** @type {import('tailwindcss').Config} */

// Bleu BAMS (tiré du logo) : 600 = bleu du cercle, 900/950 = bleu nuit pour les grandes surfaces sombres
const brandBlue = {
  50: '#EFF3FE', 100: '#DDE6FC', 200: '#BDCDF8', 300: '#92ABF1', 400: '#5F82E6',
  500: '#3B62DA', 600: '#1B4BD1', 700: '#1639A6', 800: '#14307F', 900: '#14224F', 950: '#0D1636',
};

// Neutres chauds (remplacent le gris froid de Tailwind sur tout le site) : 50 = ivoire, 900 = brun encre
const warmNeutral = {
  50: '#FBF7F1', 100: '#F4EEE4', 200: '#E8DFD0', 300: '#D4C8B4', 400: '#A89C87',
  500: '#7B705F', 600: '#5C5346', 700: '#443C32', 800: '#2E2822', 900: '#231D17', 950: '#15110D',
};

module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blue: brandBlue,
        bams: brandBlue,
        slate: warmNeutral,
        bamsRed: {
          50: '#FEF2F1', 100: '#FDE2E0', 400: '#EF6B67', 500: '#E24340',
          600: '#CF2E2E', // Rouge du faucon
          700: '#AD2323', 800: '#8C1D1D',
        },
        sand: { 100: '#F4EEE4', 200: '#E8DFD0', 300: '#D9CBB3' },
        gold: { 400: '#D9A441', 500: '#C8923A', 600: '#A8761F' },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 18px 40px -20px rgba(20, 34, 79, 0.28)',
        'card-hover': '0 24px 48px -24px rgba(20, 34, 79, 0.35)',
      },
    },
  },
  plugins: [],
}
