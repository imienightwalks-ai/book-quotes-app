/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans:  ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      colors: {
        parchment: { 50:'#fdfcf8', 100:'#f8f5ed', 200:'#f0e9d8', 300:'#e4d5bc', 400:'#cdb896', 500:'#b89a72' },
        charcoal:  { 50:'#f5f4f2', 100:'#e8e5e0', 200:'#cdc8c0', 300:'#a8a095', 400:'#7d746a', 500:'#5a5248', 600:'#3d3730', 700:'#2a2420', 800:'#1a1612', 900:'#0f0c09' },
        amber:     { 400:'#d4903a', 500:'#c07a20', 600:'#a8661a' },
      },
      animation: {
        'fade-in':   'fadeIn 0.4s ease forwards',
        'slide-up':  'slideUp 0.4s ease forwards',
        'scale-in':  'scaleIn 0.3s ease forwards',
        'spin-slow': 'spin 1.5s linear infinite',
      },
      keyframes: {
        fadeIn:  { from:{ opacity:0 }, to:{ opacity:1 } },
        slideUp: { from:{ opacity:0, transform:'translateY(16px)' }, to:{ opacity:1, transform:'translateY(0)' } },
        scaleIn: { from:{ opacity:0, transform:'scale(0.94)' }, to:{ opacity:1, transform:'scale(1)' } },
      },
    },
  },
  plugins: [],
}
