/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'terminal-green': '#39FF14',
        'terminal-cyan': '#00FFFF',
        'terminal-red': '#FF003F',
        'terminal-yellow': '#FFFF00',
        'terminal-blue': '#00BFFF',
        'terminal-gray': {
          DEFAULT: '#808080',
          dark: '#333333',
          light: '#CCCCCC',
          darker: '#1A1A1A',
          panel: '#1E232B'
        },
      },
      fontFamily: {
        mono: ['"Courier New"', 'monospace'],
      },
      boxShadow: {
        'glow-green': '0 0 3px #39FF14, 0 0 6px #39FF14',
        'glow-cyan': '0 0 3px #00FFFF, 0 0 6px #00FFFF',
        'glow-red': '0 0 3px #FF003F, 0 0 6px #FF003F',
      }
    },
  },
  plugins: [],
}
