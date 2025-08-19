import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Premium fintech palette
        ink: '#0A1D3A',
        muted: '#6B7A90',
        primary: '#0B5DDD',
        accent: '#12B886', // Teal accent
        bg: '#F6F8FC',
        surface: '#FFFFFF',
        tint: '#EEF4FF',
        border: '#E5EAF2',
        // Legacy colors for compatibility
        'primary-ink': '#0A1D3A',
        bgsoft: '#F6F8FC',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft-lg': '0 10px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.06)',
        'soft-xl': '0 20px 40px -5px rgba(11,93,221,0.1), 0 10px 20px -5px rgba(0,0,0,0.04)',
        premium: '0 10px 30px rgba(11,93,221,0.12), 0 4px 6px rgba(0,0,0,0.06)',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '2rem',
          lg: '2.5rem',
        },
        screens: {
          '2xl': '80rem',
        },
      },
      fontSize: {
        'display-lg': ['4.5rem', { lineHeight: '5rem', fontWeight: '900' }],
        'display': ['3rem', { lineHeight: '3.5rem', fontWeight: '900' }],
        'display-sm': ['2.25rem', { lineHeight: '2.75rem', fontWeight: '900' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
    },
  },
  plugins: [],
};

export default config;