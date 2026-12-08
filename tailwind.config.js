/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        agro: {
          50: '#eefbee', 100: '#d6f5d6', 200: '#adecad', 300: '#76db76', 400: '#26c426',
          500: '#00af00', 600: '#009600', 700: '#007a00', 800: '#005e00', 900: '#0a4410', 950: '#052e16',
        },
        earth: {
          50: '#fdfbf7', 100: '#f7f2ea', 200: '#ece2d1', 300: '#dbc7ae', 400: '#c5a786',
          500: '#b38d66', 600: '#9d7553', 700: '#7e5c43', 800: '#674c3a', 900: '#543f32',
        },
        harvest: { 50: '#fefce8', 200: '#fef08a', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207' },
      },
      fontFamily: {
        sans: ['KoHo', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['KoHo', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        progress: { '0%': { width: '0%' }, '100%': { width: '100%' } },
        slideInUp: { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
        imgCounter: { '0%': { transform: 'translateY(-16%)' }, '100%': { transform: 'translateY(0)' } },
        slideAway: { '0%': { transform: 'translateY(0)', filter: 'brightness(1)' }, '100%': { transform: 'translateY(-14%)', filter: 'brightness(0.45)' } },
        riseUp: { '0%': { opacity: 0, transform: 'translateY(140px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(48px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        kenburns: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.08)' } },
      },
      animation: {
        fadeIn: 'fadeIn 0.35s ease-out',
        progress: 'progress 6s linear forwards',
        kenburns: 'kenburns 8s ease-out forwards',
        slideInUp: 'slideInUp 1.2s cubic-bezier(0.76, 0, 0.24, 1) both',
        imgCounter: 'imgCounter 1.2s cubic-bezier(0.76, 0, 0.24, 1) both',
        slideAway: 'slideAway 1.2s cubic-bezier(0.76, 0, 0.24, 1) both',
        riseUp: 'riseUp 1.1s cubic-bezier(0.16, 1, 0.3, 1) both',
        slideUp: 'slideUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
}
