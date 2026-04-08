/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#11332f',
        moss: '#4f7f6e',
        sage: '#dfeee6',
        linen: '#f7f3ed',
        sand: '#efe6db',
        blush: '#efe1da',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(17, 51, 47, 0.10)',
        card: '0 14px 30px rgba(17, 51, 47, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-pattern':
          'radial-gradient(circle at top left, rgba(223, 238, 230, 0.95), transparent 30%), radial-gradient(circle at top right, rgba(239, 225, 218, 0.9), transparent 28%), linear-gradient(180deg, #fbfaf7 0%, #f7f3ed 100%)',
      },
    },
  },
  plugins: [],
};
