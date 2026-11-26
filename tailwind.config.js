/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: '#FAFAFC',        // Main clean background
          surface: '#F4F1FF',   // Secondary lavender background
          violet: '#7655E8',    // Primary accent violet
          blue: '#5799EF',      // Secondary accent soft blue
          dark: '#17172B',      // Main navy text
          muted: '#686879',     // Secondary muted text
          card: '#FFFFFF',      // Pure white cards
          border: '#EAE8F0',    // Light grey border
          borderLight: '#F0EEF6',
          violetLight: '#F4F1FF',
          violetHover: '#6543D7',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'soft': '0 2px 10px -2px rgba(23, 23, 43, 0.04)',
        'card': '0 4px 20px -2px rgba(23, 23, 43, 0.05)',
        'card-hover': '0 12px 32px -4px rgba(118, 85, 232, 0.12), 0 4px 12px -2px rgba(23, 23, 43, 0.03)',
        'btn-violet': '0 4px 14px -1px rgba(118, 85, 232, 0.35)',
      },
      backgroundImage: {
        'violet-gradient': 'linear-gradient(135deg, #7655E8 0%, #5799EF 100%)',
        'soft-glow': 'radial-gradient(circle at 50% 50%, rgba(244, 241, 255, 0.8) 0%, transparent 70%)',
      }
    },
  },
  plugins: [],
}
