'use client'
import Typewriter from './Typewriter'
import Counter from './Counter'

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center',
      padding: 'clamp(6rem,10vw,10rem) clamp(1.5rem,5vw,5rem) 5rem',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '600px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(circle, oklch(0.78 0.14 78 / 0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '900px', width: '100%', textAlign: 'left', margin: '0px 0.5px 0px -25px' }}>
        <h1 style={{
          fontFamily: 'var(--font-syne)', fontWeight: 800,
          fontSize: 'clamp(3rem, 7vw, 6.5rem)',
          lineHeight: 1.1, letterSpacing: '-0.03em',
          marginBottom: '1.5rem',
          animation: 'fadeUp 0.6s ease 0.1s both',
        }}>
          <span style={{ display: 'block' }}>We build</span>
          <Typewriter />
          <span style={{ display: 'block', opacity: 0.9 }}>that grow with you.</span>
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'oklch(0.65 0.02 250)',
          maxWidth: '520px', lineHeight: 1.7, marginBottom: '3rem', fontWeight: 300,
          animation: 'fadeUp 0.6s ease 0.2s both',
        }}>
          Beelabs partners with startups, SMEs, and enterprises to design and build web apps,
          mobile products, and data dashboards — with precision.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', animation: 'fadeUp 0.6s ease 0.3s both' }}>
          <button onClick={() => scrollTo('contact')} style={{
            background: 'var(--amber)', color: 'oklch(0.11 0.015 250)',
            border: 'none', borderRadius: '8px', padding: '0.875rem 2rem',
            fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '1rem',
            cursor: 'pointer', letterSpacing: '0.01em', transition: 'all 0.25s',
            boxShadow: '0 0 32px oklch(0.78 0.14 78 / 0.25)',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 40px oklch(0.78 0.14 78 / 0.35)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 32px oklch(0.78 0.14 78 / 0.25)' }}
          >Contact Us</button>

          <button onClick={() => scrollTo('work')} style={{
            background: 'transparent', color: 'var(--text)',
            border: '1px solid var(--border)', borderRadius: '8px', padding: '0.875rem 2rem',
            fontFamily: 'var(--font-dm-sans)', fontWeight: 500, fontSize: '1rem',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'all 0.25s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'oklch(0.78 0.14 78 / 0.6)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            View Our Work
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div style={{ display: 'flex', gap: '3rem', marginTop: '4.5rem', flexWrap: 'wrap', animation: 'fadeUp 0.6s ease 0.4s both' }}>
          {([
            [50, '+', 'Projects delivered'],
            [98, '%', 'Client satisfaction'],
            [3, 'yr', 'Track record'],
          ] as [number, string, string][]).map(([n, s, l]) => (
            <div key={l}>
              <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.75rem', letterSpacing: '-0.03em', color: 'var(--amber)' }}>
                <Counter to={n} suffix={s} />
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 400, marginTop: '2px' }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        animation: 'fadeUp 0.6s ease 0.7s both',
      }}>
        <div style={{ width: '1px', height: '48px', background: 'linear-gradient(to bottom, oklch(0.78 0.14 78 / 0.6), transparent)' }} />
      </div>
    </section>
  )
}
