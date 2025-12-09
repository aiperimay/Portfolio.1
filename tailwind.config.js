export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: 'rgb(80, 40, 50)',
        brandGold: 'rgb(101, 67, 33)',
      },
      fontFamily: {
        display: ['"Poppins"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 10px 35px rgba(80, 40, 50, 0.35)',
      },
    },
  },
  plugins: [],
}

