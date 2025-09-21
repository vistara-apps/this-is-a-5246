/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(225, 15%, 95%)',
        accent: 'hsl(170, 70%, 50%)',
        danger: 'hsl(0, 80%, 50%)',
        primary: 'hsl(220, 100%, 50%)',
        success: 'hsl(140, 60%, 45%)',
        surface: 'hsl(225, 15%, 100%)',
        warning: 'hsl(35, 90%, 50%)',
        'text-primary': 'hsl(220, 15%, 20%)',
        'text-secondary': 'hsl(220, 15%, 50%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 20%, 0.1)',
        'modal': '0 16px 40px hsla(220, 15%, 20%, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}