import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ocean: { dark: '#020d1a', deep: '#031525', mid: '#0a2d4d' },
        river: { DEFAULT: '#0ea5e9', light: '#38bdf8', soft: '#7dd3fc' },
        flood: { safe: '#22c55e', moderate: '#f59e0b', high: '#ef4444', severe: '#dc2626' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      minHeight: { touch: '44px', screen: '100dvh' },
      height: { screen: '100dvh' },
    },
  },
  plugins: [],
}
export default config
