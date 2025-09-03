/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(214, 4.7%, 97%)',
        accent: 'hsl(217, 91.2%, 60%)',
        primary: 'hsl(220, 8.7%, 40%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(222, 47%, 11%)',
          surface: 'hsl(223, 23%, 15%)',
          accent: 'hsl(217, 91.2%, 60%)',
          primary: 'hsl(220, 8.7%, 80%)',
        }
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
      },
      spacing: {
        lg: '20px',
        md: '12px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 14px hsla(220, 8%, 40%, 0.12)',
        'dark-card': '0 4px 14px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
