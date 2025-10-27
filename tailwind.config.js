/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        'dot-pattern-indigo-100': `radial-gradient(ellipse at top, #e0e7ff 1px, transparent 0), radial-gradient(ellipse at bottom, #e0e7ff 1px, transparent 0)`,
      },
      backgroundSize: {
        'dot-pattern-size': '20px 20px', 
      },
      
      // Keyframes for our new animations
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(.95) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      // Makes the 'animate-pop-in' and 'animate-fade-in-up' classes available
      animation: {
        'pop-in': 'pop-in 0.4s ease-out forwards',
        'fade-in-up': 'fade-in-up 0.5s ease-out forwards',
      }
    },
  },
  plugins: [],
}

