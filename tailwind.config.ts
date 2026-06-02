import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Cascadia Code"', 'Consolas', 'monospace'],
      },
      animation: {
        'slide-in': 'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-up': 'fadeInUp 0.5s ease both',
      },
      keyframes: {
        slideIn: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  safelist: [
    { pattern: /^from-(indigo|purple|cyan|emerald|amber|rose|blue|violet|orange|teal|sky)-(300|400|500|600)$/ },
    { pattern: /^via-(indigo|purple|cyan|emerald|amber|rose|blue|violet|orange|teal|sky)-(300|400|500|600)$/ },
    { pattern: /^to-(indigo|purple|cyan|emerald|amber|rose|blue|violet|orange|teal|sky)-(300|400|500|600)$/ },
    { pattern: /^border-(indigo|purple|cyan|emerald|amber|rose|blue|violet|orange|teal|sky)-500\/\d+$/ },
  ],
  plugins: [],
} satisfies Config;
