/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        title: '#23395d',
        headline: '#173f72',
        ink: '#203c5a',
        link: '#34597f',
        skyward: '#607ea5',
        secondary: '#475975',
        divider: '#d8d6ea',
        muted: '#5d5f75',
        accent: '#845e99',
        'accent-soft': '#f4f2fa',
      },
      fontSize: {
        lead: '1.0625rem',
        body: '1rem',
        supporting: '0.9375rem',
        caption: '0.875rem',
        small: '0.8125rem',
        label: '0.6875rem',
      },
      fontFamily: {
        body: ['Geist', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Instrument Serif', 'Times New Roman', 'serif'],
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease both',
      },
      borderRadius: {
        md: '10px',
      },
    },
  },
  plugins: [],
}
