/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cozy: {
          bg:      '#0d0a07',
          surface: '#1a1208',
          card:    '#221a0f',
          border:  '#3d2e1a',
          amber:   '#f59e0b',
          gold:    '#d97706',
          cream:   '#fef3c7',
          muted:   '#92400e',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
    }
  },
  plugins: []
}