'use client'
import { useState } from 'react'
import AnimBlock from './AnimBlock'

const CONTACT_INFO = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2.5 5.5A1.5 1.5 0 014 4h12a1.5 1.5 0 011.5 1.5v9A1.5 1.5 0 0116 16H4a1.5 1.5 0 01-1.5-1.5v-9z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M2.5 6l7.5 5 7.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    label: 'Email', value: 'hello@beelabs.io',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 2.5c0 0-3 3-3 7.5s3 7.5 3 7.5M10 2.5c0 0 3 3 3 7.5s-3 7.5-3 7.5M2.5 10h15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
    label: 'Location', value: 'Remote-first, worldwide',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="8" r="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 1C6.13 1 3 4.13 3 8c0 5.25 7 11 7 11s7-5.75 7-11c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
    label: 'Response time', value: 'Within 24 hours',
  },
]

type FormState = { name: string; email: string; company: string; message: string; budget: string }
type FormErrors = Partial<Record<keyof FormState, string>>

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', company: '', message: '', budget: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const validate = (): boolean => {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setStatus('sending')
    await new Promise(r => setTimeout(r, 1200))
    setStatus('sent')
  }

  const field = (key: keyof FormState, label: string, type = 'text', rows?: number) => (
    <div>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>{label}</label>
      {rows ? (
        <textarea
          value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: undefined })) }}
          rows={rows}
          style={{
            width: '100%', background: 'var(--bg3)', border: `1px solid ${errors[key] ? 'oklch(0.65 0.18 25)' : 'var(--border)'}`,
            borderRadius: '8px', padding: '0.75rem 1rem', color: 'var(--text)', fontSize: '0.9rem',
            fontFamily: 'var(--font-dm-sans)', resize: 'vertical', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'oklch(0.78 0.14 78 / 0.6)' }}
          onBlur={e => { e.currentTarget.style.borderColor = errors[key] ? 'oklch(0.65 0.18 25)' : 'var(--border)' }}
        />
      ) : (
        <input
          type={type}
          value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: undefined })) }}
          style={{
            width: '100%', background: 'var(--bg3)', border: `1px solid ${errors[key] ? 'oklch(0.65 0.18 25)' : 'var(--border)'}`,
            borderRadius: '8px', padding: '0.75rem 1rem', color: 'var(--text)', fontSize: '0.9rem',
            fontFamily: 'var(--font-dm-sans)', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = 'oklch(0.78 0.14 78 / 0.6)' }}
          onBlur={e => { e.currentTarget.style.borderColor = errors[key] ? 'oklch(0.65 0.18 25)' : 'var(--border)' }}
        />
      )}
      {errors[key] && <div style={{ fontSize: '0.75rem', color: 'oklch(0.65 0.18 25)', marginTop: '4px' }}>{errors[key]}</div>}
    </div>
  )

  return (
    <section id="contact" style={{ padding: 'clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,5rem)', borderTop: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,420px), 1fr))', gap: '4rem', alignItems: 'start' }}>
        <AnimBlock>
          <div style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--amber)', marginBottom: '1rem' }}>Get In Touch</div>
          <h2 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: 'clamp(2rem,4vw,3rem)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            Let's build<br />something great.
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '3rem' }}>
            Tell us about your project. We'll review your message and get back to you within 24 hours with initial thoughts.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {CONTACT_INFO.map((c) => (
              <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '8px', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--amber)', flexShrink: 0, background: 'var(--bg2)',
                }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '2px' }}>{c.label}</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </AnimBlock>

        <AnimBlock delay={0.15}>
          {status === 'sent' ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'oklch(0.78 0.14 78 / 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'var(--amber)' }}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M5 14l7 7 11-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.4rem', marginBottom: '0.75rem' }}>Message received!</h3>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>We'll be in touch within 24 hours. Looking forward to connecting.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {field('name', 'Name')}
                {field('email', 'Email', 'email')}
              </div>
              {field('company', 'Company (optional)')}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '0.5rem' }}>Budget Range</label>
                <select
                  value={form.budget}
                  onChange={e => setForm(f => ({ ...f, budget: e.target.value }))}
                  style={{
                    width: '100%', background: 'var(--bg3)', border: '1px solid var(--border)',
                    borderRadius: '8px', padding: '0.75rem 1rem', color: form.budget ? 'var(--text)' : 'var(--muted)',
                    fontSize: '0.9rem', fontFamily: 'var(--font-dm-sans)', outline: 'none', cursor: 'pointer', boxSizing: 'border-box',
                  }}
                >
                  <option value="">Select range…</option>
                  <option value="<10k">Under $10k</option>
                  <option value="10-25k">$10k – $25k</option>
                  <option value="25-50k">$25k – $50k</option>
                  <option value="50k+">$50k+</option>
                </select>
              </div>
              {field('message', 'Tell us about your project', 'text', 4)}
              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  background: status === 'sending' ? 'oklch(0.78 0.14 78 / 0.7)' : 'var(--amber)',
                  color: 'oklch(0.11 0.015 250)',
                  border: 'none', borderRadius: '8px', padding: '0.9rem 2rem',
                  fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '1rem',
                  cursor: status === 'sending' ? 'wait' : 'pointer',
                  transition: 'all 0.25s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
                onMouseEnter={(e) => { if (status !== 'sending') { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px oklch(0.78 0.14 78 / 0.35)' } }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                {status === 'sending' ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin 0.8s linear infinite' }}>
                      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="28" strokeDashoffset="10" />
                    </svg>
                    Sending…
                  </>
                ) : 'Send Message →'}
              </button>
            </form>
          )}
        </AnimBlock>
      </div>
    </section>
  )
}
