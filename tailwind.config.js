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
        navy: {
          950: '#040d1a',
          900: '#071426', // Requested Dark Navy Background
          850: '#0b1e38', // Surface card
          800: '#0f284c', // Surface hover
          700: '#173664',
        },
        cyan: {
          accent: '#00B8D9', // Requested Cyan Accent
          glow: 'rgba(0, 184, 217, 0.35)',
          light: '#33c9e3',
          dark: '#0091ab',
        },
        emerald: {
          cyber: '#10B981',
          glow: 'rgba(16, 185, 129, 0.3)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 25px rgba(0, 184, 217, 0.35)',
        'cyan-glow-lg': '0 0 45px rgba(0, 184, 217, 0.55)',
        'cyber-card': '0 10px 30px -10px rgba(0, 0, 0, 0.65)',
      }
    },
  },
  plugins: [],
}
