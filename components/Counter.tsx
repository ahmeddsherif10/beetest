'use client'
import { useEffect, useRef, useState } from 'react'
import { useInView } from '@/hooks/useInView'

interface CounterProps {
  to: number
  suffix?: string
}

export default function Counter({ to, suffix = '' }: CounterProps) {
  const [val, setVal] = useState(0)
  const { ref, inView } = useInView<HTMLSpanElement>(0.5)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    let s = 0
    const inc = to / (1200 / 16)
    const t = setInterval(() => {
      s += inc
      if (s >= to) { setVal(to); clearInterval(t) }
      else setVal(Math.floor(s))
    }, 16)
    return () => clearInterval(t)
  }, [inView, to])

  return <span ref={ref}>{val}{suffix}</span>
}
