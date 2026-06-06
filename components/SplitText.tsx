'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

export default function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  once = true,
  as: Tag = 'h2',
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once, margin: '-80px' })
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Split into words, preserving italic spans
  const words = text.split(' ')

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={`overflow-hidden ${className}`} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="flex flex-wrap gap-x-[0.28em]">
        {words.map((word, wi) => (
          <span key={wi} className="overflow-hidden inline-block">
            <motion.span
              className="inline-block"
              initial={mounted ? { y: '105%', opacity: 0 } : false}
              animate={isInView ? { y: '0%', opacity: 1 } : mounted ? { y: '105%', opacity: 0 } : {}}
              transition={{
                duration: 0.75,
                delay: delay + wi * stagger,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}
