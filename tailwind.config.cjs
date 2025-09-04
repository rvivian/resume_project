/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        earth: {
          bg: '#F7F3EE',        // paper
          surface: '#EFE9E1',   // card
          ink: '#1F2937',       // text
          muted: '#6B7280',     // muted text
          pine: '#355E3B',      // deep green
          moss: '#4F7C5B',      // mid green
          clay: '#A47149',      // brown accent
          sky: '#9FBED6',       // desaturated sky blue
          stone: '#D6C9B8'      // stone border
        }
      },
      container: { center: true, padding: '1rem', screens: { '2xl': '1200px' } },
      boxShadow: {
        soft: '0 2px 20px rgba(17,24,39,0.04)'
      }
    }
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
};
