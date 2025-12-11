// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: '#1f2937',
            a: {
              color: '#4f46e5',
              '&:hover': {
                color: '#4338ca',
                textDecoration: 'underline',
              },
              fontWeight: '500',
            },
            h1: {
              color: '#111827',
              fontWeight: '800',
              fontSize: '2.5rem',
              marginTop: '2rem',
              marginBottom: '1rem',
              lineHeight: '1.2',
            },
            h2: {
              color: '#111827',
              fontWeight: '700',
              fontSize: '2rem',
              marginTop: '2.5rem',
              marginBottom: '1rem',
              paddingBottom: '0.5rem',
              borderBottom: '1px solid #e5e7eb',
            },
            h3: {
              color: '#111827',
              fontWeight: '700',
              fontSize: '1.5rem',
              marginTop: '2rem',
              marginBottom: '0.75rem',
            },
            strong: {
              color: '#111827',
              fontWeight: '600',
            },
            blockquote: {
              color: '#4b5563',
              borderLeftColor: '#6366f1',
              backgroundColor: '#eef2ff',
              borderLeftWidth: '6px',
              borderRadius: '0 8px 8px 0',
              padding: '1.5rem 2rem',
              fontStyle: 'italic',
              margin: '2rem 0',
              quotes: 'none',
            },
            code: {
              backgroundColor: '#f3f4f6',
              padding: '0.2em 0.4em',
              borderRadius: '6px',
              fontSize: '90%',
              color: '#7c3aed',
            },
            pre: {
              backgroundColor: '#1e293b',
              padding: '1.5rem',
              borderRadius: '12px',
              overflowX: 'auto',
              margin: '2rem 0',
            },
            img: {
              borderRadius: '16px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
              margin: '2.5rem auto',
              display: 'block',
            },
            ul: {
              marginTop: '1.5rem',
              marginBottom: '1.5rem',
            },
            li: {
              marginTop: '0.75rem',
              marginBottom: '0.75rem',
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}