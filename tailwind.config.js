/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury black & gold palette
        ink: {
          950: '#080705',
          900: '#0d0b08',
          800: '#14110d',
          700: '#1c1813',
        },
        gold: {
          50:  '#fbf6e7',
          100: '#f4e8b8',
          200: '#ead78a',
          300: '#dcc063',
          400: '#cda945',
          500: '#b8923a',
          600: '#94722d',
          700: '#6e5522',
        },
        champagne: '#e8d9a8',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'gold-sm': '0 0 20px rgba(220, 192, 99, 0.15)',
        'gold':    '0 0 40px rgba(220, 192, 99, 0.25)',
        'gold-lg': '0 0 60px rgba(220, 192, 99, 0.35)',
        'inset':   'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #ead78a 0%, #cda945 45%, #94722d 100%)',
        'gold-shine':   'linear-gradient(120deg, #94722d 0%, #ead78a 50%, #cda945 100%)',
        'noise':        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='0.9' numOctaves='2' /><feColorMatrix values='0 0 0 0 0.85 0 0 0 0 0.7 0 0 0 0 0.4 0 0 0 0.08 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'marquee': {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-gold': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(220, 192, 99, 0.4)' },
          '50%':      { boxShadow: '0 0 0 12px rgba(220, 192, 99, 0)' },
        },
        'reveal': {
          '0%':   { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'tilt-in': {
          '0%':   { opacity: '0', transform: 'perspective(1200px) rotateX(20deg) translateY(40px)' },
          '100%': { opacity: '1', transform: 'perspective(1200px) rotateX(0deg) translateY(0)' },
        },
        'cursor-pulse': {
          '0%, 100%': { transform: 'scale(1)',   opacity: '0.8' },
          '50%':      { transform: 'scale(1.15)', opacity: '1' },
        },
        'gold-sweep': {
          '0%':   { transform: 'translateX(-100%) skewX(-12deg)' },
          '100%': { transform: 'translateX(200%) skewX(-12deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%':      { transform: 'translate(20px, -10px) scale(1.05)' },
          '66%':      { transform: 'translate(-15px, 15px) scale(0.97)' },
        },
        'underline-draw': {
          '0%':   { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        'check-punch': {
          '0%':   { transform: 'scale(0) rotate(-45deg)', opacity: '0' },
          '60%':  { transform: 'scale(1.2) rotate(0deg)',  opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0deg)',    opacity: '1' },
        },
        'chevron-pulse': {
          '0%, 100%': { transform: 'translateY(0)',   opacity: '0.6' },
          '50%':      { transform: 'translateY(6px)', opacity: '1' },
        },
        'gold-grain-drift': {
          '0%':   { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(-200px, -200px)' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'shimmer':    'shimmer 3s linear infinite',
        'marquee':    'marquee 40s linear infinite',
        'marquee-fast': 'marquee 25s linear infinite',
        'pulse-gold': 'pulse-gold 2.5s ease-in-out infinite',
        'reveal':     'reveal 1.2s cubic-bezier(0.77, 0, 0.18, 1) forwards',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'tilt-in':    'tilt-in 1s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'cursor-pulse': 'cursor-pulse 2s ease-in-out infinite',
        'gold-sweep': 'gold-sweep 1.4s ease-out forwards',
        'drift':      'drift 18s ease-in-out infinite',
        'underline-draw': 'underline-draw 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'check-punch': 'check-punch 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'chevron-pulse': 'chevron-pulse 1.8s ease-in-out infinite',
        'gold-grain-drift': 'gold-grain-drift 8s linear infinite',
      },
    },
  },
  plugins: [],
}
