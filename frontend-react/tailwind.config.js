/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'background': 'var(--background)',
        'foreground': 'var(--foreground)',
        'surface': 'var(--surface)',
        'surface-hover': 'var(--surface-hover)',
        'surface-elevated': 'var(--surface-elevated)',
        'border-default': 'var(--border-color)',
        'border-subtle': 'var(--border-subtle)',
        'primary': 'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        'primary-muted': 'var(--primary-muted)',
        'success': 'var(--success)',
        'success-muted': 'var(--success-muted)',
        'warning': 'var(--warning)',
        'warning-muted': 'var(--warning-muted)',
        'danger': 'var(--danger)',
        'danger-muted': 'var(--danger-muted)',
        'info': 'var(--info)',
        'info-muted': 'var(--info-muted)',
        'bookmark': 'var(--bookmark)',
        'bookmark-muted': 'var(--bookmark-muted)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'progress': 'progress-fill 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'progress-fill': {
          'from': { width: '0%' },
        },
      },
    },
  },
  plugins: [],
}
