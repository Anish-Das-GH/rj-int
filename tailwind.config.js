/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          light: '#132D52',
          dark: '#071528',
        },
        gold: {
          DEFAULT: '#F4B740',
          hover: '#E2A329',
          soft: '#FEF7E6',
        },
        sky: {
          accent: '#4DA3FF',
        },
        surface: {
          DEFAULT: '#F7F8FB',
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 20px 50px rgba(11, 31, 58, 0.28)',
        'soft': '0 10px 35px -5px rgba(11, 31, 58, 0.08), 0 4px 12px -4px rgba(11, 31, 58, 0.04)',
        'card-hover': '0 22px 45px -10px rgba(11, 31, 58, 0.14), 0 8px 20px -6px rgba(11, 31, 58, 0.06)',
      },
    },
  },
  plugins: [],
};
