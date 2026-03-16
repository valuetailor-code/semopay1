/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kakao: {
          yellow: '#FEE500',
          brown: '#3C1E1E',
        },
        primary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        gray: {
          50: '#F9F9F9',
          100: '#F5F5F5',
          200: '#EAE5D9', // Reference: border-[\#EAE5D9]
          300: '#E5E7EB', // Reference: border-gray-200 / border-[\#E5E7EB]
          400: '#D1D5DB', // text-gray-300 in ref
          500: '#9CA3AF', // text-gray-400 in ref
          600: '#6B7280', // text-gray-500 in ref
          700: '#555555', // .text-[\#555555]
          800: '#333333', // text-sub
          900: '#191919', // text-main
        },
        bg: {
          base: '#FFFFFF',
          section: '#FAFAFA',
          gray: '#F9F9F9',
        }
      },
      fontFamily: {
        sans: [
          'Pretendard',
          '-apple-system',
          'BlinkMacSystemFont',
          'system-ui',
          'Roboto',
          'sans-serif',
        ],
        body1: ['Pretendard', 'sans-serif'],
        h1: ['Pretendard', 'sans-serif'],
      },
      boxShadow: {
        'hero-btn': '0 4px 12px rgba(60, 30, 30, 0.3)',
        'card-hover': '0 12px 30px -10px rgba(0, 0, 0, 0.1)',
        'best-card': '0 8px 20px -5px rgba(254, 229, 0, 0.15)',
        'best-card-hover': '0 15px 35px -5px rgba(254, 229, 0, 0.25)',
        'glow': '0 10px 40px -10px rgba(254, 229, 0, 0.5), 0 0 0 2px #FEE500',
        'soft': '0 4px 15px rgba(0, 0, 0, 0.03)',
      },
      animation: {
        'fade-up': 'fadeInUp 0.8s cubic-bezier(0.25, 1, 0.5, 1) forwards',
        'fade-up-custom': 'fadeInUpCustom 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'blob': 'blob 7s infinite',
        'float': 'float 5s ease-in-out infinite',
        'light-up': 'lightUpEffect 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'icon-float': 'iconFloat 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s infinite',
        'shimmer': 'shimmer 1.5s infinite',
        'blink-pulse': 'blink-pulse 1.5s infinite',
        'progress': 'progress 1.5s cubic-bezier(0.2, 1, 0.4, 1) forwards',
        'scrollCompactV2': 'scrollCompactV2 35s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUpCustom: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        lightUpEffect: {
          '0%': { opacity: '0', transform: 'translateY(30px) scale(0.95)', filter: 'grayscale(100%)' },
          '60%': { opacity: '1', transform: 'translateY(-5px) scale(1.02)', filter: 'grayscale(0%)', boxShadow: '0 0 0 rgba(254, 229, 0, 0)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)', filter: 'grayscale(0%)', boxShadow: '0 10px 40px -10px rgba(254, 229, 0, 0.5), 0 0 0 2px #FEE500', borderColor: '#FEE500' },
        },
        iconFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'pulse-soft': {
          '0%': { boxShadow: '0 0 0 0 rgba(254, 229, 0, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(254, 229, 0, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(254, 229, 0, 0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(300%) skewX(-20deg)' },
        },
        'blink-pulse': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.8)', opacity: '0.3' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        progress: {
          'to': { strokeDasharray: 'var(--percent), 100' },
        },
        scrollCompactV2: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
    },
  },
  plugins: [],
}
