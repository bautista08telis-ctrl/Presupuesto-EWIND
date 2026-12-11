/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'system-ui', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#07090F',
          surface: '#0E131F',
          glass: '#151C2C',
          elevated: '#1B2438',
        },
        alice: {
          DEFAULT: '#89B6E8',
          soft: '#B5D2F3',
          deep: '#4E82BF',
        },
        plasma: {
          DEFAULT: '#38BDF8',
          bright: '#7DD3FC',
          deep: '#0284C7',
        },
        ink: {
          DEFAULT: '#F4F6FA',
          muted: '#9AA8C1',
          faint: '#64748B',
        },
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
      },
      boxShadow: {
        'glow-alice': '0 0 28px -6px rgba(137, 182, 232, 0.42)',
        'glow-plasma': '0 0 32px -6px rgba(56, 189, 248, 0.48)',
        'obsidian-card': '0 20px 48px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
      },
    },
  },
  plugins: [],
};
