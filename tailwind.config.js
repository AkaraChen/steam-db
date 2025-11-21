/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./web/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-body': '#121212',
        'bg-card': '#1e1e1e',
        'bg-card-hover': '#252525',
        'text-primary': '#e0e0e0',
        'text-secondary': '#a0a0a0',
        'accent': '#66c0f4',
        'accent-hover': '#4192c0',
        'border': '#333',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        'DEFAULT': '8px',
      },
      boxShadow: {
        'card': '0 4px 6px rgba(0, 0, 0, 0.3)',
      },
      maxWidth: {
        'app': '1400px',
        'form': '500px',
      },
      screens: {
        'tablet': '768px',
        'desktop': '1024px',
        'wide': '1200px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'pulse': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin': 'spin 1s linear infinite',
      },
      backdropBlur: {
        'header': '12px',
      },
    },
  },
  plugins: [],
}
