'use client'
import { CSSProperties } from 'react'
import { useInView } from '@/hooks/useInView'

interface AnimBlockProps {
  children: React.ReactNode
  delay?: number
  style?: CSSProperties
  className?: string
}

export default function AnimBlock({ children, delay = 0, style = {}, className = '' }: AnimBlockProps) {
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
