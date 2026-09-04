/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./assets/js/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: {
          DEFAULT: '#004ac6',
          container: '#2563eb',
          dark: '#1d4ed8',
          fixed: '#dbe1ff',
          'fixed-dim': '#b4c5ff',
        },
        secondary: {
          DEFAULT: '#712ae2',
          container: '#8a4cfc',
          dark: '#6d28d9',
          fixed: '#eaddff',
        },
        surface: {
          DEFAULT: 'var(--color-surface, #f8f9ff)',
          lowest: 'var(--color-surface-lowest, #ffffff)',
          low: 'var(--color-surface-low, #eff4ff)',
          container: 'var(--color-surface-container, #e5eeff)',
          high: 'var(--color-surface-high, #dce9ff)',
          highest: 'var(--color-surface-highest, #d3e4fe)',
        },
        'on-surface': 'var(--color-on-surface, #0b1c30)',
        'on-surface-variant': 'var(--color-on-surface-variant, #434655)',
        'on-primary': '#ffffff',
        outline: 'var(--color-outline, #737686)',
        'outline-variant': 'var(--color-outline-variant, #c3c6d7)',
        tertiary: 'var(--color-tertiary, #4d556b)',
        error: '#ba1a1a',
      }
    }
  },
  plugins: []
};
