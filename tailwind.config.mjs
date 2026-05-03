/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'geo-dark': '#0a0e14',
        'geo-darker': '#060910',
        'geo-panel': '#111827',
        'geo-border': '#1f2937',
        'geo-accent': '#f59e0b',
        'geo-accent2': '#10b981',
        'geo-text': '#e5e7eb',
        'geo-muted': '#6b7280',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
