import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { ink: '#0a0a0a', paper: '#f1eee8', signal: '#e53935' }, fontFamily: { sans: ['var(--font-inter)', 'Arial', 'sans-serif'], display: ['var(--font-space)', 'Arial', 'sans-serif'] } } },
  plugins: []
};
export default config;
