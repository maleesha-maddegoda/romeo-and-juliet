/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        palette: {
          pink: '#FF1493',
          black: '#000000',
          charcoal: '#222222',
          grey: '#666666',
          lightGrey: '#D9D9D9',
          white: '#FFFFFF',
        },
        dark: {
          bg: '#050505',
          secondary: '#101010',
          card: '#151515',
          border: 'rgba(255, 20, 147, 0.15)',
        },
        light: {
          bg: '#FFFFFF',
          secondary: '#FFFFFF',
          card: '#FFFFFF',
          border: '#D9D9D9',
        },
        primary: {
          DEFAULT: '#FF1493', // Hot luminous glowing pink
          hover: '#FF2A9D',
          light: '#FF69B4',
          dark: '#D10074',
        },
        secondary: {
          DEFAULT: '#FF4FA3', // Neon pink
          soft: '#FF85C0',
        },
        accent: {
          romeo: '#1A1A24',
          juliet: '#FF1493',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Cormorant Garamond', 'Georgia', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'Poppins', 'Manrope', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        'neon-pink': '0 0 25px rgba(255, 20, 147, 0.45), 0 0 50px rgba(255, 79, 163, 0.25)',
        'neon-pink-sm': '0 0 15px rgba(255, 20, 147, 0.35)',
        'neon-pink-lg': '0 0 40px rgba(255, 20, 147, 0.6), 0 0 80px rgba(255, 79, 163, 0.3)',
        'romeo-glow': '0 0 25px rgba(255, 20, 147, 0.25), inset 0 0 15px rgba(255, 20, 147, 0.15)',
        'juliet-glow': '0 0 35px rgba(255, 79, 163, 0.5), inset 0 0 20px rgba(255, 20, 147, 0.2)',
        'light-glow': '0 0 20px rgba(255, 20, 147, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 10px rgba(255, 20, 147, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 25px rgba(255, 79, 163, 0.8))' },
        }
      }
    },
  },
  plugins: [
    function({ addVariant }) {
      addVariant('light', '.light &');
    },
  ],
}
