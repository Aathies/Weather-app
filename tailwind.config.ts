import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'drift-slow': 'drift 8s ease-in-out infinite',
        'drift-reverse': 'drift-rev 10s ease-in-out infinite',
        'pulse-star': 'pulse-star 2s ease-in-out infinite',
        'rain-drop': 'rain-drop 0.8s linear infinite',
        'flash': 'flash 2s ease-in-out infinite',
        'fade-pulse': 'fade-pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(4px)' },
        },
        'drift-rev': {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(-4px)' },
        },
        'pulse-star': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'rain-drop': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '50%': { opacity: '0.8' },
          '100%': { transform: 'translateY(15px)', opacity: '0' },
        },
        flash: {
          '0%, 10%, 12%, 20%, 22%, 100%': { opacity: '0' },
          '11%, 21%': { opacity: '1' },
        },
        'fade-pulse': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
