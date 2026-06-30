/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // אקסנט אש "Plum Sunset" — זהב → אש → ורוד
        brand: {
          DEFAULT: '#ff6a2e',
          dark: '#e2521f',
          light: '#ff8a4d',
        },
        flame: {
          DEFAULT: '#ff6a2e',
          gold: '#ffc24d',
          pink: '#ff5a8a',
        },
        // רקע שזיף עמוק (מוגדר גם כ-ink לתאימות לאחור)
        plum: {
          950: '#160d1d',
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
          600: '#4d2f54',
        },
        ink: {
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
        },
        // אפורים "מחוממים" כדי שטקסט עמום ישב יפה על שזיף
        slate: {
          100: '#f7eef4',
          200: '#e7dced',
          300: '#cdbcd2',
          400: '#a594ad',
          500: '#86768e',
          600: '#6b5d72',
        },
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'float-in': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,90,138,.5), 0 0 18px rgba(255,90,138,.4)' },
          '50%': { boxShadow: '0 0 0 5px rgba(255,90,138,0), 0 0 28px rgba(255,90,138,.65)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.25s ease-out',
        'float-in': 'float-in 0.4s ease-out both',
        'pulse-ring': 'pulse-ring 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

