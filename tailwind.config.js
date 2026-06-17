/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
      },
    },
    extend: {
      colors: {
        primary: {
          50: '#f0f5ff',
          100: '#dce8ff',
          200: '#b8d0ff',
          300: '#8ab2ff',
          400: '#5688ff',
          500: '#2e5fff',
          600: '#1e3a5f',
          700: '#162c4a',
          800: '#0f1f36',
          900: '#0a1425',
        },
        accent: {
          50: '#fdf9e7',
          100: '#faf0c3',
          200: '#f5df85',
          300: '#eec94b',
          400: '#d4af37',
          500: '#b8942a',
          600: '#937124',
          700: '#755722',
          800: '#5e4522',
          900: '#4e3a1e',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
