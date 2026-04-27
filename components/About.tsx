'use client'
import AnimBlock from './AnimBlock'

const STRENGTHS = [
  { label: 'Precision Engineering', desc: 'We obsess over details — from pixel-perfect UI to optimized database queries.' },
  { label: 'Speed Without Shortcuts', desc: 'Rapid delivery cycles without sacrificing code quality or scalability.' },
  { label: 'Domain Fluency', desc: 'We speak your industry language — fintech, logistics, SaaS, healthcare.' },
  { label: 'Long-term Partnership', desc: 'We stay involved post-launch. Iteration, support, and growth — all covered.' },
]

export default function About() {
  return (
    <section id="about" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,500px), 1fr))', gap: '4rem', alignItems: 'start' }}>
        <AnimBlock>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>Who We Are</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            A studio obsessed<br />with outcomes.
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
            Beelabs is a product engineering studio. We work with startups, scale-ups, and enterprise teams to turn complex problems into clean, high-performing digital products.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '2.5rem' }}>
            Our team brings together product thinking, design systems expertise, and engineering rigor — with a bias toward shipping things that actually work in the real world.
          </p>
          <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
            {[['10+', 'Engineers'], ['4', 'Countries served'], ['$2M+', 'In client revenue enabled']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.03em', color: 'var(--amber)' }}>{n}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '2px' }}>{l}</div>
              </div>
            ))}
          </div>
        </AnimBlock>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {STRENGTHS.map((s, i) => (
            <AnimBlock key={s.label} delay={i * 0.08}>
              <div style={{ background: 'var(--bg2)', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--amber)', flexShrink: 0, marginTop: '6px' }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.4rem' }}>{s.label}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                </div>
              </div>
            </AnimBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
