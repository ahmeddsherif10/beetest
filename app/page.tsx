'use client'
import { useEffect, useState } from 'react'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import About from '@/components/About'
import Process from '@/components/Process'
import CaseStudies from '@/components/CaseStudies'
import CTABanner from '@/components/CTABanner'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import CursorGlow from '@/components/CursorGlow'
import ParticleCanvas from '@/components/ParticleCanvas'

export default function Page() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    applyTheme('dark')
  }, [])

  const applyTheme = (t: 'dark' | 'light') => {
    const r = document.documentElement
    if (t === 'dark') {
      r.style.setProperty('--bg', 'oklch(0.11 0.015 250)')
      r.style.setProperty('--bg2', 'oklch(0.14 0.015 250)')
      r.style.setProperty('--bg3', 'oklch(0.17 0.015 250)')
      r.style.setProperty('--text', 'oklch(0.95 0.01 250)')
      r.style.setProperty('--muted', 'oklch(0.58 0.02 250)')
      r.style.setProperty('--border', 'oklch(0.26 0.02 250 / 0.5)')
      r.style.setProperty('--amber', 'oklch(0.78 0.14 78)')
    } else {
      r.style.setProperty('--bg', 'oklch(0.98 0.005 250)')
      r.style.setProperty('--bg2', 'oklch(0.95 0.007 250)')
      r.style.setProperty('--bg3', 'oklch(0.92 0.007 250)')
      r.style.setProperty('--text', 'oklch(0.15 0.02 250)')
      r.style.setProperty('--muted', 'oklch(0.48 0.03 250)')
      r.style.setProperty('--border', 'oklch(0.82 0.01 250 / 0.8)')
      r.style.setProperty('--amber', 'oklch(0.62 0.16 60)')
    }
  }

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    applyTheme(next)
  }

  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
      {theme === 'dark' && <ParticleCanvas fixed />}
      <CursorGlow />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Process />
        <CaseStudies />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
