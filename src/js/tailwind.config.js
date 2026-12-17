tailwind.config = {
  theme: {
    extend: {
      colors: {
        page: 'var(--page)', surface: 'var(--surface)', ink: 'var(--ink)', mute: 'var(--mute)',
        line: 'var(--line)', head: 'var(--head)', soft: 'var(--soft)',
        navy: '#0F172A', royal: '#1E3A8A', gold: '#F59E0B', amberdk: '#B45309', wa: '#25D366'
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif']
      }
    }
  }
};
