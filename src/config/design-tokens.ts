export const designTokens = {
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
    sans: ['Inter', 'sans-serif'],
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
} as const
