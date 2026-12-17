module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { brand: '#D52720', link: '#2490EB', ink: '#18100F', head: '#28303C', body: '#666666', muted: '#7A7A7A', footer: '#DEDCDE', band: '#FEEFF1', soft: '#F8F9FA', slate: '#424858' },
      fontFamily: { heading: ['var(--font-quicksand)', 'sans-serif'], body: ['var(--font-montserrat)', 'sans-serif'], footer: ['var(--font-lato)', 'sans-serif'] },
      boxShadow: { card: '0 0 15px rgba(0,20,9,0.1)' },
      maxWidth: { wrap: '1140px', wide: '1302px' },
    },
  },
  plugins: [],
};
