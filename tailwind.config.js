/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        'xs': '475px',   // Extra-small phones (Galaxy Fold, iPhone SE)
      },
      fontFamily: {
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif']
      },
      colors: {
        dark: {
          bg: '#09090b', // Zinc 950
          surface: '#18181b', // Zinc 900
          card: '#27272a' // Zinc 800
        },
        primary: {
          DEFAULT: '#6366f1', // Indigo 500 (Clean, professional accent)
          glow: '#818cf8' // Indigo 400
        },
        secondary: {
          DEFAULT: '#3b82f6', // Clean Blue
          glow: '#60a5fa'
        },
        accent: {
          DEFAULT: '#10b981', // Clean Emerald
          glow: '#34d399'
        }
      },
      boxShadow: {
        'neon': '0 0 20px rgba(99, 102, 241, 0.15)',
        'neon-strong': '0 0 30px rgba(99, 102, 241, 0.25)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #6366f1 0deg, #3b82f6 180deg, #10b981 360deg)'
      }
    }
  },
  plugins: []
}