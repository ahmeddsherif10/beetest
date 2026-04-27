'use client'
import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + 'px'
        ref.current.style.top = e.clientY + 'px'
      }
    }
    document.addEventListener('mousemove', handler)
    return () => document.removeEventListener('mousemove', handler)
  }, [])

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed',
        pointerEvents: 'none',
        zIndex: 9998,
        width: '280px',
        height: '280px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, oklch(0.78 0.14 78 / 0.10) 0%, transparent 70%)',
        transform: 'translate(-50%,-50%)',
        transition: 'left 0.1s ease, top 0.1s ease',
      }}
    />
  )
}
