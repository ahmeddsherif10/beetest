'use client'
import { useEffect, useState } from 'react'

const NAV_LINKS = ['Services', 'Work', 'About', 'Process', 'Contact']

interface NavProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export default function Nav({ theme, onToggleTheme }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 clamp(1.5rem,5vw,5rem)',
      height: '68px',
      background: scrolled ? 'var(--bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid oklch(0.26 0.02 250 / 0.5)' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      {/* Logo */}
      <div
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <polygon points="16,1 29,8.5 29,23.5 16,31 3,23.5 3,8.5" fill="oklch(0.78 0.14 78)" opacity="0.9" />
          <polygon points="16,7 24,11.5 24,20.5 16,25 8,20.5 8,11.5" style={{ fill: 'var(--bg)' }} />
          <polygon points="16,12 20,14.5 20,19.5 16,22 12,19.5 12,14.5" fill="oklch(0.78 0.14 78)" opacity="0.6" />
        </svg>
        <span style={{ fontFamily: 'var(--font-syne)', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.01em', color: 'var(--text)' }}>
          Bee<span style={{ color: 'var(--amber)' }}>labs</span>
        </span>
      </div>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="desktop-nav">
        {NAV_LINKS.map((l) => (
          <button key={l} onClick={() => scrollTo(l)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'oklch(0.72 0.02 250)', fontSize: '0.875rem',
            fontFamily: 'var(--font-dm-sans)', fontWeight: 500, letterSpacing: '0.02em',
            transition: 'color 0.2s', padding: '0',
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--amber)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'oklch(0.72 0.02 250)')}
          >{l}</button>
        ))}

        <button onClick={() => scrollTo('Contact')} style={{
          background: 'var(--amber)', color: 'oklch(0.11 0.015 250)',
          border: 'none', borderRadius: '6px', padding: '0.5rem 1.25rem',
          fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.875rem',
          cursor: 'pointer', letterSpacing: '0.01em', transition: 'all 0.2s',
        }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'oklch(0.88 0.14 78)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--amber)'; e.currentTarget.style.transform = 'translateY(0)' }}
        >Contact Us</button>

        <button onClick={onToggleTheme} title="Toggle theme" style={{
          background: 'none', border: '1px solid var(--border)', borderRadius: '6px',
          width: '34px', height: '34px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--muted)', transition: 'all 0.2s', flexShrink: 0,
        }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'oklch(0.78 0.14 78 / 0.6)'; e.currentTarget.style.color = 'var(--amber)' }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)' }}
        >
          {theme === 'dark' ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.4" />
              <line x1="8" y1="1" x2="8" y2="2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="8" y1="13.5" x2="8" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="1" y1="8" x2="2.5" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="13.5" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="3.05" y1="3.05" x2="4.1" y2="4.1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="11.9" y1="11.9" x2="12.95" y2="12.95" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="3.05" y1="12.95" x2="4.1" y2="11.9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="11.9" y1="4.1" x2="12.95" y2="3.05" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13.5 10A6 6 0 0 1 6 2.5a6 6 0 1 0 7.5 7.5z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)} style={{
        display: 'none', background: 'none', border: 'none', cursor: 'pointer',
        color: 'var(--text)', padding: '4px',
      }} className="mobile-menu-btn">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {menuOpen
            ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
            : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
          }
        </svg>
      </button>

      {menuOpen && (
        <div style={{
          position: 'fixed', top: '68px', left: 0, right: 0,
          background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
          padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem',
        }}>
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text)', fontSize: '1rem', fontFamily: 'var(--font-dm-sans)',
              fontWeight: 500, textAlign: 'left',
            }}>{l}</button>
          ))}
          <button onClick={() => scrollTo('Contact')} style={{
            background: 'var(--amber)', color: 'oklch(0.11 0.015 250)',
            border: 'none', borderRadius: '6px', padding: '0.75rem 1.25rem',
            fontFamily: 'var(--font-dm-sans)', fontWeight: 600, fontSize: '0.875rem',
            cursor: 'pointer', marginTop: '0.5rem',
          }}>Contact Us</button>
        </div>
      )}
    </nav>
  )
}
