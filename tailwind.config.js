/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        coal: '#171717',
        blood: '#5B080D',
        crimson: '#8F1018',
        ember: '#C21B24',
        bone: '#F2F0ED',
        ash: '#8A847E',
        smoke: '#D8D3CC',
      },
      fontFamily: {
        display: ['"Anton"', '"Barlow Condensed"', 'system-ui', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        jp: ['"Noto Serif JP"', 'serif'],
      },
      letterSpacing: {
        editorial: '0.24em',
        widest: '0.32em',
      },
      boxShadow: {
        'red-glow': '0 0 90px rgba(143, 16, 24, 0.45)',
        'card-dark': '0 30px 70px -24px rgba(10, 10, 10, 0.6)',
        'card-light': '0 30px 70px -28px rgba(10, 10, 10, 0.45)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        'slow-spin': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'marquee-fast': 'marquee 22s linear infinite',
        'slow-spin': 'slow-spin 32s linear infinite',
        'soft-pulse': 'soft-pulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
