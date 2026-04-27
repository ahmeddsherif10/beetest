'use client'
import AnimBlock from './AnimBlock'

const CASES = [
  {
    name: 'Marcus T.', role: 'CEO, FlowSync', color: 'oklch(0.52 0.12 250)',
    needed: 'A workflow tool their ops team would actually use — not another enterprise bloatware.',
    built: 'Visual drag-and-drop workflow builder with Slack/email integration and an approval audit trail.',
    result: 'Cut approval cycles from 3 days to 4 hours. 400 users onboarded in 30 days.',
    quote: '"Beelabs built exactly what we asked for — and then made it better than we imagined."',
  },
  {
    name: 'Priya K.', role: 'COO, Orbita Logistics', color: 'oklch(0.45 0.12 160)',
    needed: 'Real-time fleet visibility without replacing their existing dispatch software.',
    built: 'GPS-integrated overlay layer with live ETA tracking, driver status, and alerts — API-connected to legacy system.',
    result: '40% drop in missed deliveries. Dispatchers now manage 30% more routes per shift.',
    quote: '"We went from flying blind to having a control tower. The ROI was immediate."',
  },
  {
    name: 'James R.', role: 'Head of Security Ops, Netcore', color: 'oklch(0.55 0.12 30)',
    needed: 'One interface to rule all security tools — SIEM, ticketing, and threat intel in one view.',
    built: 'Unified SOC dashboard with AI-prioritized alert queuing and single-click incident escalation.',
    result: 'Mean time to respond dropped from 18 minutes to under 4. Zero critical misses in 6 months.',
    quote: '"The team said it felt like going from a flip phone to a smartphone overnight."',
  },
  {
    name: 'Sofia L.', role: 'VP Sales, Levra', color: 'oklch(0.52 0.12 310)',
    needed: 'A CRM that matched how their outbound team actually worked — fast, keyboard-driven, bulk-action friendly.',
    built: 'Custom CRM with command palette, bulk email sequencing, and deep HubSpot/Gmail sync.',
    result: '55% productivity increase in 60 days. Rep NPS jumped from 3.1 to 4.7.',
    quote: '"Salespeople hate CRMs. Our team is actually fighting over who gets to use it more."',
  },
]

export default function CaseStudies() {
  return (
    <section id="case-studies" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <AnimBlock style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>Client Stories</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Results our clients<br />remember.
          </h2>
        </AnimBlock>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,520px), 1fr))', gap: '1.25rem' }}>
          {CASES.map((c, i) => (
            <AnimBlock key={c.name} delay={i * 0.08}>
              <div style={{ background: 'var(--bg2)', borderRadius: '12px', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div style={{ height: '4px', background: `linear-gradient(90deg, ${c.color}, ${c.color}60)` }} />
                <div style={{ padding: '2rem' }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <div style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1rem' }}>{c.name}</div>
                    <div style={{ fontSize: '0.8rem', color: c.color, marginTop: '2px' }}>{c.role}</div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    {([['They needed', c.needed], ['We built', c.built], ['The result', c.result]] as [string, string][]).map(([label, text]) => (
                      <div key={label}>
                        <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>{label}</div>
                        <div style={{ fontSize: '0.875rem', lineHeight: 1.6, color: label === 'The result' ? 'var(--amber)' : 'var(--text)' }}>{text}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
                    <p style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'var(--muted)', lineHeight: 1.6 }}>{c.quote}</p>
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
