// Rebuild assets/tailwind.css after you change classes in index.html:
//   npx tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/input.css -o assets/tailwind.css --minify
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: { white: '#f3efed', black: '#0d0a0b', psychedelicPurple: '#a855f7', gothicRed: '#e11d48', mysticCyan: '#06b6d4', darkBg: '#09090d', cardBg: 'rgba(12, 12, 18, 0.85)' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], brand: ['"New Rocker"', 'Georgia', 'serif'] }
    }
  }
};
