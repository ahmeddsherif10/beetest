'use client'

const LINKS = ['Services', 'Work', 'About', 'Process', 'Contact']

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '3rem clamp(1.5rem,5vw,5rem)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
        >
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <polygon points="16,1 29,8.5 29,23.5 16,31 3,23.5 3,8.5" fill="oklch(0.78 0.14 78)" opacity="0.9" />
            <polygon points="16,7 24,11.5 24,20.5 16,25 8,20.5 8,11.5" style={{ fill: 'var(--bg)' }} />
            <polygon points="16,12 20,14.5 20,19.5 16,22 12,19.5 12,14.5" fill="oklch(0.78 0.14 78)" opacity="0.6" />
          </svg>
          <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>
            Bee<span style={{ color: 'var(--amber)' }}>labs</span>
          </span>
        </div>

        <nav style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--muted)', fontSize: '0.85rem', fontFamily: 'var(--font-dm-sans)',
              fontWeight: 500, transition: 'color 0.2s', padding: 0,
            }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--amber)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
            >{l}</button>
          ))}
        </nav>

        <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Beelabs. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
