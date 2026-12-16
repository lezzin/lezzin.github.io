/** @type {import('tailwindcss').Config} */

// Os valores ficam em src/assets/index.css (:root e .dark).
// <alpha-value> mantém os modificadores de opacidade, como bg-accent/90.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        subtle: token('subtle'),
        line: { DEFAULT: token('line'), strong: token('line-strong') },
        fg: { DEFAULT: token('fg'), muted: token('fg-muted'), subtle: token('fg-subtle') },
        accent: {
          DEFAULT: token('accent'),
          fg: token('accent-fg'),
          soft: token('accent-soft'),
          strong: token('accent-strong'),
          ink: token('accent-ink'),
        },
      },
      keyframes: {
        enter: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        enter: 'enter 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
      fontFamily: {
        sans: [
          '"Epilogue Variable"',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          '"Liberation Mono"',
          'monospace',
        ],
        handwritten: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}
