import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const variableScale = (name: string) =>
  Object.fromEntries(
    shades.map((shade) => [shade, `rgb(var(--${name}-${shade}) / <alpha-value>)`]),
  );

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        accent: variableScale('accent'),
        brand: {
          ...variableScale('brand'),
          950: '#160f3a',
        },
        ink: {
          DEFAULT: token('ink'),
          muted: token('ink-muted'),
          subtle: token('ink-subtle'),
        },
        night: '#101828',
        canvas: token('canvas'),
        surface: token('surface'),
        lavender: token('lavender'),
        cream: token('cream'),
        line: token('line'),
      },
      fontFamily: {
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
        display: ['Lexend', 'Inter', ...defaultTheme.fontFamily.sans],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,0.04), 0 8px 24px -8px rgba(16,24,40,0.10)',
        card: '0 1px 2px rgba(16,24,40,0.04), 0 18px 40px -18px rgba(16,24,40,0.18)',
        lift: '0 24px 48px -16px rgba(16,24,40,0.22)',
        orange: '0 12px 28px -10px rgb(var(--accent-500) / 0.6)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        ring: {
          '0%, 60%, 100%': { transform: 'rotate(0deg)' },
          '10%, 30%': { transform: 'rotate(-14deg)' },
          '20%, 40%': { transform: 'rotate(14deg)' },
        },
        tilt: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '35%': { transform: 'translateY(-3px) rotate(-8deg)' },
          '70%': { transform: 'translateY(1px) rotate(6deg)' },
        },
        hop: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '30%': { transform: 'translateY(-5px) scale(1.06)' },
          '55%': { transform: 'translateY(0) scale(0.97)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '80%, 100%': { transform: 'scale(1.55)', opacity: '0' },
        },
        shine: {
          from: { transform: 'translateX(-150%) skewX(-20deg)' },
          to: { transform: 'translateX(350%) skewX(-20deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(24px, -18px)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-150%) skewX(-20deg)' },
          '45%, 100%': { transform: 'translateX(350%) skewX(-20deg)' },
        },
        nudge: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'spin-slow': 'spin-slow 18s linear infinite',
        ring: 'ring 1.1s ease-in-out infinite',
        tilt: 'tilt 1.2s ease-in-out infinite',
        hop: 'hop 1s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite',
        shine: 'shine 0.9s ease-out',
        drift: 'drift 12s ease-in-out infinite',
        sheen: 'sheen 3.2s ease-in-out infinite',
        nudge: 'nudge 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
