/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F26522',
          'orange-dark': '#D94F0F',
          'orange-light': '#FF8A50',
          'orange-aa': '#C44B08',
        },
        graphite: {
          900: '#1A1A1A',
          800: '#2D2D2D',
          700: '#3D3D3D',
          600: '#4A4A4A',
          500: '#5C5C5C',
          400: '#7A7A7A',
          300: '#9E9E9E',
          200: '#CFCFCF',
          100: '#EBEBEB',
          50: '#F5F5F5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'premium-sm': '0 1px 2px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.02)',
        'premium': '0 1px 3px rgba(0,0,0,0.05), 0 4px 16px rgba(0,0,0,0.03)',
        'premium-lg': '0 2px 6px rgba(0,0,0,0.05), 0 8px 32px rgba(0,0,0,0.04)',
        'premium-xl': '0 4px 12px rgba(0,0,0,0.06), 0 16px 48px rgba(0,0,0,0.05)',
        'orange-glow': '0 4px 14px rgba(242,101,34,0.15), 0 1px 3px rgba(242,101,34,0.08)',
        'orange-glow-lg': '0 8px 24px rgba(242,101,34,0.2), 0 2px 6px rgba(242,101,34,0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
