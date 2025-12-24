/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'trading-green': '#00ff88',
        'trading-red': '#ff4444',
        'trading-gold': '#ffd700',
        'dark-bg': '#0a0e17',
        'dark-card': '#131722',
        'dark-border': '#1e2530',
      },
      animation: {
        'pulse-green': 'pulse-green 2s infinite',
        'pulse-red': 'pulse-red 2s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 255, 136, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(0, 255, 136, 0)' },
        },
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255, 68, 68, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(255, 68, 68, 0)' },
        },
        'glow': {
          'from': { textShadow: '0 0 10px #ffd700, 0 0 20px #ffd700' },
          'to': { textShadow: '0 0 20px #ffd700, 0 0 30px #ffd700' },
        },
      },
    },
  },
  plugins: [],
}
