'use client'
import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number; vx: number; vy: number; r: number
}

class BeeParticleField {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  particles: Particle[] = []
  mouse = { x: null as number | null, y: null as number | null }

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')!
    this.resize()
    this.init()
    window.addEventListener('resize', () => { this.resize(); this.init() })
    window.addEventListener('mousemove', (e) => { this.mouse.x = e.clientX; this.mouse.y = e.clientY })
  }

  resize() {
    this.canvas.width = window.innerWidth
    this.canvas.height = window.innerHeight
  }

  init() {
    this.particles = []
    const n = Math.min(75, Math.floor(window.innerWidth / 18))
    for (let i = 0; i < n; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.4,
      })
    }
  }

  draw() {
    const ctx = this.ctx
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    const { x: mx, y: my } = this.mouse

    this.particles.forEach((p) => {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = 'oklch(0.78 0.14 78 / 0.5)'
      ctx.fill()
    })

    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const a = this.particles[i], b = this.particles[j]
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(201,163,74,${(1 - d / 120) * 0.1})`
          ctx.lineWidth = 0.7; ctx.stroke()
        }
      }
      if (mx !== null && my !== null) {
        const p = this.particles[i]
        const d = Math.hypot(p.x - mx, p.y - my)
        if (d < 170) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my)
          ctx.strokeStyle = `rgba(201,163,74,${(1 - d / 170) * 0.2})`
          ctx.lineWidth = 0.8; ctx.stroke()
        }
      }
    }
    requestAnimationFrame(() => this.draw())
  }
}

export default function ParticleCanvas({ fixed }: { fixed?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const pf = new BeeParticleField(ref.current)
    pf.draw()
  }, [])

  return (
    <canvas
      ref={ref}
      style={fixed
        ? { position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }
        : { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }
      }
    />
  )
}
