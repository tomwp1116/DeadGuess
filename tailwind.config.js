/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './index.tsx',
    './App.tsx',
    './components/**/*.{tsx,ts}',
    './services/**/*.{tsx,ts}',
    './constants.ts',
    './types.ts',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg:       'rgb(var(--bg-rgb) / <alpha-value>)',
        'bg-2':   'rgb(var(--bg-2-rgb) / <alpha-value>)',
        'bg-3':   'rgb(var(--bg-3-rgb) / <alpha-value>)',
        fg:       'rgb(var(--fg-rgb) / <alpha-value>)',
        muted:    'rgb(var(--muted-rgb) / <alpha-value>)',
        'muted-2':'rgb(var(--muted-2-rgb) / <alpha-value>)',
        'muted-3':'rgb(var(--muted-3-rgb) / <alpha-value>)',
        border:   'rgb(var(--border-rgb) / <alpha-value>)',
        cta:      'rgb(var(--cta-bg-rgb) / <alpha-value>)',
        'cta-fg': 'rgb(var(--cta-fg-rgb) / <alpha-value>)',
      },
      fontFamily: {
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
