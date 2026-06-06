import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          50: '#faf9f7',
          100: '#f3f1ed',
          200: '#e5e0d8',
          300: '#d3cbc0',
          400: '#b8ad9e',
          500: '#9e8f7d',
          600: '#867460',
          700: '#6e5e4d',
          800: '#5a4e41',
          900: '#4a4038',
          950: '#28211c',
        },
        charcoal: {
          900: '#1a1a1a',
          800: '#2a2a2a',
          700: '#3a3a3a',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      fontSize: {
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.4em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
