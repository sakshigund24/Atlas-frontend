/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          950: '#050810',
          900: '#0a0e1a',
          850: '#0d1220',
          800: '#111827',
          700: '#1a2235',
        },
        neon: {
          blue: '#3ba7ff',
          cyan: '#22d3ee',
          green: '#34e89e',
          amber: '#fbbf24',
          red: '#fb5b5b',
          violet: '#8b5cf6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 24px -4px rgba(34, 211, 238, 0.35)',
        'glow-green': '0 0 24px -4px rgba(52, 232, 158, 0.35)',
        'glow-red': '0 0 24px -2px rgba(251, 91, 91, 0.45)',
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: '36px 36px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        scan: 'scan 3s linear infinite',
      },
      keyframes: {
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
    },
  },
  plugins: [],
}
