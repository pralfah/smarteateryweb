/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:    '#1a2744',
        primary: '#2261b4',
        cyan:    '#00b8c8',
        teal:    '#41d3c4',
        amber:   '#ff9500',
        line:    '#06C755',
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'cursive'],
        body:    ['Sarabun', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2261b4, #00b8c8, #41d3c4)',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.08)',
        'card-hover': '0 12px 40px rgba(0,0,0,0.14)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
