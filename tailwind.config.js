/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: '#0C0C0C',
        marine: { DEFAULT: '#0D2B4E', clair: '#1A4A7A' },
        ciel: { DEFAULT: '#2D7DD2', clair: '#4A95E8' },
        jaune: { DEFAULT: '#F5C518', dark: '#D4A800' },
        blanc: '#FAFAFA',
        gris: { clair: '#F4F6F8', moyen: '#E8ECF0' },
        texte: {
          fonce: '#0C1A2E',
          moyen: '#3A4A5C',
          clair: '#7A8A9A',
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.5s ease forwards',
        'pulse-dot': 'pulseDot 2s infinite',
        'marquee': 'marquee 25s linear infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.5rem',
      }
    },
  },
}
