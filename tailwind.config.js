/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8EF',
        blush: '#F9C6D4',
        blushDark: '#F2A3B8',
        peach: '#FBD3A9',
        skyLight: '#CFEBFF',
        skyDeep: '#9FD3F5',
        leaf: '#A8D8A0',
        leafDeep: '#7BB876',
        gold: '#F6C453',
        goldDeep: '#E8A93C',
        lavender: '#D9C6F2',
        cocoa: '#5B4438',
        cocoaLight: '#8A6F5E',
        nightSky: '#2B2350',
        nightSkyDeep: '#1B1638',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        body: ['Quicksand', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 24px rgba(91, 68, 56, 0.18)',
        button: '0 4px 0 rgba(0,0,0,0.15)',
      },
      borderRadius: {
        blob: '42% 58% 65% 35% / 45% 40% 60% 55%',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        blink: {
          '0%, 92%, 100%': { transform: 'scaleY(1)' },
          '96%': { transform: 'scaleY(0.1)' },
        },
        sparkle: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(0.8)' },
          '50%': { opacity: 1, transform: 'scale(1.15)' },
        },
        drift: {
          '0%': { transform: 'translateX(-10vw)' },
          '100%': { transform: 'translateX(110vw)' },
        },
        fall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: 0 },
          '10%': { opacity: 1 },
          '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: 0.9 },
        },
      },
      animation: {
        floaty: 'floaty 3.2s ease-in-out infinite',
        sway: 'sway 4s ease-in-out infinite',
        blink: 'blink 4.5s ease-in-out infinite',
        sparkle: 'sparkle 1.8s ease-in-out infinite',
        drift: 'drift 40s linear infinite',
        fall: 'fall 6s linear infinite',
      },
    },
  },
  plugins: [],
};
