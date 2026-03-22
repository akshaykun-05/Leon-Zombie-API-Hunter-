/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050a15',
          panel: 'rgba(10, 20, 35, 0.7)',
          border: 'rgba(0, 255, 255, 0.2)',
          highlight: 'rgba(0, 255, 255, 0.1)',
        },
        neon: {
          blue: '#00f7ff',
          red: '#ff003c',
          green: '#00ff88',
          purple: '#b742ff',
        }
      },
      boxShadow: {
        'neon-blue': '0 0 10px rgba(0, 247, 255, 0.5), 0 0 20px rgba(0, 247, 255, 0.3)',
        'neon-red': '0 0 10px rgba(255, 0, 60, 0.5), 0 0 20px rgba(255, 0, 60, 0.3)',
        'neon-green': '0 0 10px rgba(0, 255, 136, 0.5), 0 0 20px rgba(0, 255, 136, 0.3)',
        'neon-purple': '0 0 10px rgba(183, 66, 255, 0.5), 0 0 20px rgba(183, 66, 255, 0.3)',
        'panel': '0 4px 30px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 247, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 247, 255, 0.6), 0 0 30px rgba(0, 247, 255, 0.4)' }
        }
      }
    },
  },
  plugins: [],
}
