/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#08090B',
          secondary: '#101216',
          card: '#15171C',
          elevated: '#1B1E24',
        },
        accent: {
          primary: '#E50914',
          hover: '#F6121D',
        },
        text: {
          primary: '#F5F5F5',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        border: {
          subtle: '#272A30',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        card: '12px',
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(0, 0, 0, 0.4)',
        card: '0 8px 32px -8px rgba(0, 0, 0, 0.5)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [],
}
