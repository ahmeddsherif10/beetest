'use client'
import { useEffect, useState } from 'react'

const TYPE_PHRASES = [
  'Web Apps', 'Mobile Apps', 'Dashboards', 'Admin Panels',
  'Enterprise Software', 'Websites', 'APIs & Backends',
  'E-commerce', 'Automation Tools',
]

export default function Typewriter() {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [del, setDel] = useState(false)

  useEffect(() => {
    const target = TYPE_PHRASES[idx]
    if (!del && text.length < target.length) {
      const t = setTimeout(() => setText(target.slice(0, text.length + 1)), 95)
      return () => clearTimeout(t)
    } else if (!del && text.length === target.length) {
      const t = setTimeout(() => setDel(true), 2400)
      return () => clearTimeout(t)
    } else if (del && text.length > 0) {
      const t = setTimeout(() => setText(text.slice(0, -1)), 52)
      return () => clearTimeout(t)
    } else if (del && text.length === 0) {
      setDel(false)
      setIdx((idx + 1) % TYPE_PHRASES.length)
    }
  }, [text, del, idx])

  return (
    <span style={{
      color: 'var(--amber)',
      display: 'block',
      position: 'relative',
      height: '1.1em',
      overflow: 'visible',
    }}>
      <span style={{ position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap' }}>
        {text}
        <span style={{
          animation: 'blink 1s step-end infinite',
          borderRight: '2px solid var(--amber)',
          marginLeft: '1px',
        }}>&nbsp;</span>
      </span>
    </span>
  )
}
