/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#007BFF", /* Bleu principal */
        accent: "#FFC107", /* Jaune (pour rappeler le sac de livraison et contraster) */
        background: "#FFFFFF", /* Blanc */
        foreground: "#1A202C", /* Texte sombre */
        blueLight: "#E6F2FF", /* Bleu très clair pour les fonds de cartes */
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-50px)' },
          '100%': { transform: 'translateY(50px)' },
        },
        dash: {
          to: { strokeDashoffset: 0 }
        }
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
