/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        matcha: {
          50: '#F3F6E6',
          100: '#E4ECC6',
          200: '#CFDF9C',
          300: '#B6CC6C',
          400: '#98B34A',
          500: '#7B9638',
          600: '#5F782B',
          700: '#485B23',
          800: '#35431C',
          900: '#242D14',
        },
        cocoa: {
          50: '#F6EFE9',
          100: '#EADCCF',
          200: '#D4B8A1',
          300: '#B88E6E',
          400: '#96683F',
          500: '#764C2D',
          600: '#5B3A24',
          700: '#432A1B',
          800: '#2F1D13',
          900: '#1F130C',
        },
        foam: '#EFF1DF',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        body: ['var(--font-bricolage)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(calc(var(--r, 0deg) + 4deg))' },
        },
        bump: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        bump: 'bump 0.35s ease-out',
      },
    },
  },
  plugins: [],
}
