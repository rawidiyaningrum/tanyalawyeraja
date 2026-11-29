/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        legal: {
          950: '#060B14',
          900: '#0B132B',
          850: '#111D3E',
          800: '#1C2541',
          700: '#2A3B66',
          600: '#3A506B',
          500: '#4F6D7A',
          200: '#C8D6E5',
          100: '#E7ECF3',
          50: '#F5F7FB',
        },
        gold: {
          900: '#5A4317',
          800: '#7A5B20',
          700: '#9B7428',
          600: '#BD8E32',
          500: '#C5A880',
          400: '#D5BC98',
          300: '#E5D3B7',
          200: '#F0E5D4',
          100: '#F8F3EB',
          50: '#FDFBF7',
        },
        sand: {
          50: '#FAF9F6',
          100: '#F4F2EB',
          200: '#E8E5DA',
          300: '#D6D1C1',
        }
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'legal': '0 4px 20px -2px rgba(11, 19, 43, 0.08), 0 2px 6px -1px rgba(11, 19, 43, 0.04)',
        'legal-lg': '0 10px 30px -4px rgba(11, 19, 43, 0.12), 0 4px 10px -2px rgba(11, 19, 43, 0.06)',
      }
    },
  },
  plugins: [],
};
