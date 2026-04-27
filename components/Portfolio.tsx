'use client'
import { useState } from 'react'
import AnimBlock from './AnimBlock'

const PROJECTS = [
  {
    tag: 'Web App', title: 'FlowSync', color: 'oklch(0.52 0.12 250)',
    desc: 'Enterprise workflow automation platform',
    problem: 'Manual approval chains caused 3-day average delays across teams.',
    solution: 'Built a visual workflow builder with real-time notifications and audit logs.',
    result: '72% faster approvals, adopted by 400+ users in first month.',
  },
  {
    tag: 'Mobile', title: 'Orbita', color: 'oklch(0.45 0.12 160)',
    desc: 'Logistics tracking app for fleet managers',
    problem: 'Dispatchers had no real-time visibility into driver location and delivery status.',
    solution: 'GPS-integrated mobile app with live dashboards and automated ETA alerts.',
    result: 'Reduced missed deliveries by 40%, NPS score 4.8/5.',
  },
  {
    tag: 'Dashboard', title: 'Sentry Panel', color: 'oklch(0.55 0.12 30)',
    desc: 'Security operations center command interface',
    problem: 'SOC teams juggled 6 separate tools — critical alerts buried in noise.',
    solution: 'Unified admin panel aggregating all data streams with AI-priority queuing.',
    result: 'Alert response time cut from 18 min to under 4 min.',
  },
  {
    tag: 'Web App', title: 'Levra', color: 'oklch(0.52 0.12 310)',
    desc: 'B2B CRM built for high-frequency sales teams',
    problem: 'Generic CRM tools felt clunky for outbound-heavy teams doing 200+ touches/day.',
    solution: 'Custom CRM with keyboard-first UX, bulk actions, and deep email integration.',
    result: 'Sales team productivity up 55% in 60 days post-launch.',
  },
]

function ProjectCard({ p, active, onClick }: { p: typeof PROJECTS[0]; active: boolean; onClick: () => void }) {
  const [hov, setHov] = useState(false)
  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: 'var(--bg2)', borderRadius: '12px',
      border: `1px solid ${active ? p.color + '80' : 'var(--border)'}`,
      overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s',
      transform: hov ? 'translateY(-3px)' : 'translateY(0)',
      boxShadow: hov ? `0 16px 40px ${p.color}20` : 'none',
    }}>
      <div style={{ height: '6px', background: `linear-gradient(90deg, ${p.color}, ${p.color}60)` }} />
      <div style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div>
            <span style={{
              display: 'inline-block', borderRadius: '4px', padding: '0.2rem 0.6rem',
              background: `${p.color}18`, color: p.color,
              fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.06em',
              textTransform: 'uppercase', marginBottom: '0.5rem',
            }}>{p.tag}</span>
            <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.4rem', letterSpacing: '-0.02em' }}>{p.title}</h3>
          </div>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color: 'var(--muted)', flexShrink: 0, marginTop: '4px', transform: active ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }}>
            <path d="M5 10h10M10 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{p.desc}</p>
        <div style={{ overflow: 'hidden', maxHeight: active ? '300px' : '0', transition: 'max-height 0.4s ease' }}>
          <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {([['Problem', p.problem], ['Solution', p.solution], ['Result →', p.result]] as [string, string][]).map(([label, text]) => (
              <div key={label}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>{label}</div>
                <div style={{ fontSize: '0.875rem', lineHeight: 1.6, color: label.includes('Result') ? 'var(--amber)' : 'var(--text)' }}>{text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <section id="work" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <AnimBlock style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>Case Studies</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Work that speaks<br />for itself.
          </h2>
        </AnimBlock>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,480px), 1fr))', gap: '1.25rem' }}>
          {PROJECTS.map((p, i) => (
            <AnimBlock key={p.title} delay={i * 0.08}>
              <ProjectCard p={p} active={active === i} onClick={() => setActive(active === i ? null : i)} />
            </AnimBlock>
          ))}
        </div>
      </div>
    </section>
  )
}
