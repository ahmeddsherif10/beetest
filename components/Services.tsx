'use client'
import { useState } from 'react'
import AnimBlock from './AnimBlock'

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  web: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="2" y="5" width="24" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2 10h24" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="7.5" r="1" fill="currentColor" />
      <circle cx="9.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="13" cy="7.5" r="1" fill="currentColor" />
      <path d="M8 16l3 3 7-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  mobile: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="8" y="2" width="12" height="24" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 5.5h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="22.5" r="1.2" fill="currentColor" />
    </svg>
  ),
  dashboard: (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="2" y="3" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="3" width="10" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="14" width="10" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="21" width="10" height="4" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
}

const SERVICES = [
  { icon: 'web', title: 'Web App Development', desc: 'Scalable, performant web applications built with modern stacks. From SaaS platforms to customer portals — architected to grow with you.' },
  { icon: 'mobile', title: 'Mobile App Development', desc: 'Native and cross-platform mobile apps for iOS and Android. Smooth UX, offline support, and the performance your users expect.' },
  { icon: 'dashboard', title: 'Dashboards & Admin Panels', desc: 'Data-rich interfaces that make complexity manageable. Custom analytics, real-time data, and role-based access for your team.' },
]

function ServiceCard({ s }: { s: typeof SERVICES[0] }) {
  const [hov, setHov] = useState(false)
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? 'var(--bg3)' : 'var(--bg2)', padding: '2.5rem', transition: 'background 0.25s', cursor: 'default' }}>
      <div style={{
        width: '52px', height: '52px', borderRadius: '10px',
        background: hov ? 'oklch(0.78 0.14 78 / 0.15)' : 'oklch(0.22 0.02 250)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: hov ? 'var(--amber)' : 'oklch(0.65 0.02 250)',
        marginBottom: '1.5rem', transition: 'all 0.25s',
      }}>
        {SERVICE_ICONS[s.icon]}
      </div>
      <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>{s.title}</h3>
      <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '0.9rem' }}>{s.desc}</p>
      <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--amber)', fontSize: '0.8rem', fontWeight: 500, opacity: hov ? 1 : 0, transition: 'opacity 0.25s' }}>
        <span>Learn more</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <AnimBlock>
          <div style={{ marginBottom: '3.5rem' }}>
            <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>What We Build</div>
            <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Full-stack expertise,<br />end to end.
            </h2>
          </div>
        </AnimBlock>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5px', background: 'var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
          {SERVICES.map((s, i) => (
            <AnimBlock key={s.title} delay={i * 0.1}>
              <ServiceCard s={s} />
            </AnimBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
