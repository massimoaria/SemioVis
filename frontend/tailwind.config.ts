import type { Config } from 'tailwindcss'

// "Darkroom" palette. Each metafunction keeps one colour everywhere
// (layers, chips, headings, report): amber, sky, violet.
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0A0B', // image well
          900: '#0F1012', // app ground
          850: '#141518', // panels
          800: '#18191C', // cards
          700: '#24262B', // hover, active rail item
          600: '#26282D', // borders
          500: '#3A3C42', // strong borders
        },
        fg: { DEFAULT: '#ECECEE', 2: '#B4B6BC', 3: '#9A9CA3' },
        rep: { DEFAULT: '#F0A84B', soft: '#3A2D17', text: '#F6C27E' },
        int: { DEFAULT: '#6CB6FF', soft: '#17283A', text: '#9CCDFF' },
        comp: { DEFAULT: '#B89CFF', soft: '#2A2340', text: '#CDBBFF' },
        ok: '#5FD39A',
        bad: '#FF8A7A',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
