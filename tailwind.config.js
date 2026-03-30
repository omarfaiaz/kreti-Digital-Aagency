/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C63FF',
          hover: '#5A52E0',
        },
        background: {
          DEFAULT: '#F5F3FF',
          secondary: '#FAFAFA'
        },
        card: '#FFFFFF',
        main: '#111827',
        secondary: '#6B7280',
        line: '#E6E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '24px',
        '5xl': '32px',
        'pill': '9999px',
      }
    },
  },
  plugins: [],
}
