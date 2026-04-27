'use client'
import AnimBlock from './AnimBlock'

const STEPS = [
  { num: '01', title: 'Discovery', desc: 'We map your goals, users, and constraints. No guesswork — just a clear understanding of what success looks like.' },
  { num: '02', title: 'Architecture', desc: 'We design the system before writing a line of code. Tech stack, data model, API contracts — all documented upfront.' },
  { num: '03', title: 'Build', desc: 'Iterative sprints with weekly demos. You see progress every step of the way and stay in control of priorities.' },
  { num: '04', title: 'QA & Polish', desc: 'Thorough testing — unit, integration, and user acceptance. Performance tuning and cross-device verification.' },
  { num: '05', title: 'Launch & Grow', desc: 'Deployment, monitoring, and handoff. We stay available post-launch for iterations, bugs, and feature additions.' },
]

export default function Process() {
  return (
    <section id="process" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <AnimBlock style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>How We Work</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            A process built<br />for clarity.
          </h2>
        </AnimBlock>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,200px), 1fr))', gap: '0', position: 'relative' }}>
          {STEPS.map((s, i) => (
            <AnimBlock key={s.num} delay={i * 0.1}>
              <div style={{ padding: '2rem 1.5rem', position: 'relative' }}>
                {i < STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute', top: '2.75rem', right: 0,
                    width: '1px', height: 'calc(100% - 5.5rem)',
                    background: 'var(--border)',
                    display: 'none',
                  }} className="process-divider" />
                )}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '1.25rem',
                  background: 'var(--bg2)',
                }}>
                  <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '0.75rem', color: 'var(--amber)' }}>{s.num}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            </AnimBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
