/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        plasma: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
          950: '#2E1065',
        },
        journal: {
          obsidian: '#090910',
          void: '#120E1F',
          nav: '#0B0A14',
          paper: '#FAF9FC',
          rule: '#E5E3EC',
          ink: '#111118',
          body: '#373545',
          muted: '#6B687A',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 17, 24, 0.04), 0 4px 16px -4px rgba(17, 17, 24, 0.06)',
        'card-hover':
          '0 1px 3px rgba(17, 17, 24, 0.05), 0 12px 28px -8px rgba(109, 40, 217, 0.12)',
        highlight:
          '0 24px 64px -20px rgba(9, 9, 16, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      maxWidth: {
        editorial: '76rem',
      },
    },
  },
  plugins: [],
};
