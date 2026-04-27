'use client'
import AnimBlock from './AnimBlock'

export default function CTABanner() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: '800px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, oklch(0.78 0.14 78 / 0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <AnimBlock>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>Ready to Build?</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,5vw,3.5rem)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Your next product starts<br />with one conversation.
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 'clamp(0.95rem,2vw,1.1rem)', lineHeight: 1.7, maxWidth: '520px', margin: '0 auto 2.5rem' }}>
            Tell us what you're building. We'll tell you how we'd approach it — no commitment required.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => scrollTo('contact')}
              style={{
                background: 'var(--amber)', color: 'oklch(0.11 0.015 250)',
                border: 'none', borderRadius: '8px', padding: '0.9rem 2.25rem',
                fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '1rem',
                cursor: 'pointer', letterSpacing: '0.01em', transition: 'all 0.25s',
                boxShadow: '0 0 40px oklch(0.78 0.14 78 / 0.3)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 48px oklch(0.78 0.14 78 / 0.4)' }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 40px oklch(0.78 0.14 78 / 0.3)' }}
            >
              Start a Project
            </button>
            <button
              onClick={() => scrollTo('work')}
              style={{
                background: 'transparent', color: 'var(--text)',
                border: '1px solid var(--border)', borderRadius: '8px', padding: '0.9rem 2.25rem',
                fontFamily: 'var(--font-dm-sans)', fontWeight: 500, fontSize: '1rem',
                cursor: 'pointer', transition: 'all 0.25s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'oklch(0.78 0.14 78 / 0.6)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              See Our Work
            </button>
          </div>
        </div>
      </AnimBlock>
    </section>
  )
}
