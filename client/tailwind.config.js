/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#060D1F',
          obsidian: '#0A1633',
          carbon: '#0F2557',
          indigoDeep: '#060D1F',
          indigo: '#0B1D45',
          indigoMid: '#112B66',
          indigoLight: '#17408B',
          indigoSoft: '#2563EB',
          charcoal: '#555454',
          navy: '#0B1D45',
          darkNavy: '#060D1F',
          deepBlue: '#112B66',
          primary: '#2563EB',
          primaryHover: '#1D4ED8',
          accent: '#3B82F6',
          sky: '#38BDF8',
          lightBlue: '#EFF6FF',
          white: '#FFFFFF',
          offWhite: '#F8FAFC',
          lightGrey: '#E2E8F0',
          darkText: '#081226',
          slate: '#475569',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
