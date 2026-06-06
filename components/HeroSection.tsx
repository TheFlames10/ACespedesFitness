'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SplitText from './SplitText'
import PremiumButton from './PremiumButton'

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [shouldPlayVideo, setShouldPlayVideo] = useState(false)

  useEffect(() => {
    // Don't autoplay video if user prefers reduced motion or is on a slow connection
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // @ts-ignore – navigator.connection is non-standard but widely supported on mobile
    const conn = (navigator as any).connection?.effectiveType
    const isSlowConnection = conn === '2g' || conn === 'slow-2g'
    setShouldPlayVideo(!prefersReduced && !isSlowConnection)
  }, [])

  useEffect(() => {
    if (!shouldPlayVideo) return
    const v = videoRef.current
    if (!v) return
    v.play().catch(() => {})
  }, [shouldPlayVideo])

  return (
    <section className="relative min-h-screen flex flex-col justify-end bg-[#0d0d0d] overflow-hidden">

      {/* ── VIDEO / STATIC BACKGROUND ── */}
      <div className="absolute inset-0">
        {/* Fallback gradient — always visible until video loads (or if video skipped) */}
        <div
          className={`absolute inset-0 bg-gradient-to-br from-stone-900 via-[#0d0d0d] to-stone-950 transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {shouldPlayVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => setVideoLoaded(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              videoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ filter: 'grayscale(30%) contrast(1.1)' }}
          >
            {/* Pexels gym video – free to use */}
            <source
              src="https://videos.pexels.com/video-files/7991579/7991579-uhd_2560_1440_25fps.mp4"
              type="video/mp4"
            />
          </video>
        )}

        {/* Multi-layer cinematic grade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/55 to-[#0d0d0d]/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/60 via-transparent to-transparent" />
        {/* Subtle vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)',
          }}
        />
      </div>

      {/* ── GRAIN TEXTURE ── */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* ── VERTICAL LABEL ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-5 z-20"
      >
        <div className="w-px h-16 bg-stone-700" />
        <span
          className="text-[9px] tracking-[0.45em] uppercase text-stone-600 font-light"
          style={{ writingMode: 'vertical-rl' }}
        >
          Est. 2019
        </span>
        <div className="w-px h-16 bg-stone-700" />
      </motion.div>

      {/* ── HERO CONTENT ── */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 pb-28 md:pb-36 w-full">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-8 h-px bg-stone-500" />
          <span className="text-[10px] tracking-[0.45em] uppercase text-stone-400 font-light">
            Elite Performance Coaching
          </span>
        </motion.div>

        {/* Headline — min clamp reduced from 3.5rem → 2.8rem for 375px safety */}
        <div className="mb-10">
          <SplitText
            as="h1"
            text="Build the body"
            className="font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light text-stone-50 leading-none block"
            delay={0.35}
            stagger={0.08}
          />
          <SplitText
            as="h1"
            text="you were meant"
            className="font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light text-stone-300 leading-none block italic"
            delay={0.55}
            stagger={0.08}
          />
          <SplitText
            as="h1"
            text="to carry."
            className="font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light text-stone-50 leading-none block"
            delay={0.72}
            stagger={0.09}
          />
        </div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="text-stone-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-12"
        >
          A results-driven approach that meets you where you are —
          then takes you further than you imagined possible.
        </motion.p>

        {/* CTAs — stack on mobile, row on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <PremiumButton
            href="/contact#calendly"
            variant="light"
            className="w-full sm:w-auto justify-center"
          >
            Book a Free Call
          </PremiumButton>
          <PremiumButton
            href="/services"
            variant="outline"
            className="w-full sm:w-auto justify-center"
          >
            View Services
          </PremiumButton>
        </motion.div>
      </div>

      {/* ── SCROLL INDICATOR ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase text-stone-600">Scroll</span>
        <motion.div
          animate={{ scaleY: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-px h-8 bg-stone-600 origin-top"
        />
      </motion.div>
    </section>
  )
}