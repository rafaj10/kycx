/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Sistema de cores premium para whitelabel
      colors: {
        brand: {
          // Roxo escuro principal - inspirado no brandbook
          primary: '#180432',
          // Roxo médio
          secondary: '#430468', 
          // Roxo claro/accent
          accent: '#9533b5',
          // Coral/salmão
          light: '#f7c4ac',
          // Branco premium
          white: '#ffffff',
          // Sistema de cinzas sofisticado
          gray: {
            25: '#fcfcfd',
            50: '#f9fafb',
            100: '#f2f4f7',
            200: '#eaecf0',
            300: '#d0d5dd',
            400: '#98a2b3',
            500: '#667085',
            600: '#475467',
            700: '#344054',
            800: '#1d2939',
            900: '#101828',
          },
          // Estados de sucesso, erro, etc.
          success: {
            50: '#ecfdf3',
            500: '#10b981',
            600: '#059669',
          },
          error: {
            50: '#fef2f2',
            500: '#ef4444',
            600: '#dc2626',
          },
          warning: {
            50: '#fffbeb',
            500: '#f59e0b',
            600: '#d97706',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #180432 0%, #430468 50%, #9533b5 100%)',
        'brand-gradient-light': 'linear-gradient(135deg, #9533b5 0%, #f7c4ac 100%)',
        'premium-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}