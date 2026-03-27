/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark mode modernes
        'dark-bg': '#0f172a',
        'dark-surface': '#1e293b',
        'dark-surface-2': '#334155',
        'dark-border': '#475569',
        // Couleurs accent
        'gold': '#c9a84c',
        'gold-light': '#e8c97a',
        'teal': '#2dd4bf',
        'accent-blue': '#3b82f6',
        'accent-purple': '#a78bfa',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['DM Sans', 'sans-serif'],
        'mono': ['DM Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #c9a84c 0%, #e8c97a 100%)',
        'gradient-accent': 'linear-gradient(135deg, #3b82f6 0%, #a78bfa 100%)',
        'gradient-dark': 'linear-gradient(180deg, rgba(15,23,42,1) 0%, rgba(30,41,59,1) 100%)',
      },
      boxShadow: {
        'glow-gold': '0 0 24px rgba(201, 168, 76, 0.2)',
        'glow-blue': '0 0 24px rgba(59, 130, 246, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-subtle': 'pulseSubtle 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
