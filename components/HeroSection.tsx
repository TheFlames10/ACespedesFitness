'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const stats = [
  { value: '100+', label: 'Clients Coached' },
  { value: '3', label: 'Service Options' },
  { value: '1:1', label: 'Personalized Approach' },
]

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#0f0f10] flex flex-col overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-40 right-0 w-[55%] h-[70%] bg-[#bd0039]/8 blur-[120px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative z-20 flex items-center justify-between px-6 lg:px-12 pt-28"
      >
        <div className="flex items-center gap-3">
          <span className="block w-5 h-px bg-[#bd0039]" />
          <span className="text-[9px] tracking-[0.45em] uppercase text-stone-500 font-light">
            Online &amp; In-Person Coaching
          </span>
        </div>
        <span className="text-[9px] tracking-[0.35em] uppercase text-stone-600 font-light hidden md:block">
          Santa Clarita, CA
        </span>
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 flex-1 flex flex-col justify-center px-6 lg:px-12 pt-8 pb-10"
      >
        <div className="mb-10">

          {/* NAME — big, white, dominant */}
          <motion.span
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="block font-display text-[clamp(3.5rem,10vw,9rem)] font-light text-stone-50 leading-[0.92] tracking-tight"
          >
            Angel Cespedes
          </motion.span>

          {/* TAGLINE — smaller, all red, italic */}
          <motion.span
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="block font-display text-[clamp(1.5rem,3.5vw,3rem)] font-light text-[#bd0039] leading-[1.2] tracking-tight italic mt-8"
          >
            Train with the best.
          </motion.span>

        </div>

        {/* Body + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end gap-10 md:gap-20"
        >
          <div className="max-w-sm">
            <p className="text-stone-400 text-base md:text-lg font-light leading-relaxed mb-8">
              Online and in-person coaching built around your life — with the structure,
              accountability, and expertise to get you results that actually last.
            </p>
            <div className="flex flex-row gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-stone-50 text-[#0f0f10] px-6 py-3.5 text-sm tracking-wide font-medium hover:bg-[#bd0039] hover:text-white transition-colors duration-300"
              >
                Book a Free Call
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 border border-stone-600 text-stone-300 px-6 py-3.5 text-sm tracking-wide font-light hover:border-stone-400 hover:text-stone-100 transition-colors duration-300"
              >
                View Services
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>

          {/* Divider + method (desktop) */}
          <div className="hidden md:flex items-center gap-8 pb-1">
            <div className="w-px h-20 bg-stone-800" />
            <div className="space-y-1.5">
              <p className="text-[10px] tracking-[0.4em] uppercase text-stone-600 font-light">The Method</p>
              <p className="text-stone-400 font-light text-sm leading-relaxed">
                Accountability · Consistency
                <br />
                Education · Structure
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 border-t border-stone-800/80"
      >
        <div className="px-6 lg:px-12 py-6 grid grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="font-display text-2xl md:text-3xl font-light text-stone-100">
                {s.value}
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-stone-600 font-light">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}