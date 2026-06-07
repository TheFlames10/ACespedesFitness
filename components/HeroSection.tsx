'use client'

import { motion } from 'framer-motion'
import PremiumButton from '@/components/PremiumButton'
import SplitText from '@/components/SplitText'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#1C1C1E] flex flex-col justify-end overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#141414] via-[#1C1C1E] to-[#1C1C1E]" />

      {/* Subtle accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#bd0039]/5 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 pb-28 md:pb-36 w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-8 h-px bg-[#bd0039]" />
          <span className="text-[10px] tracking-[0.45em] uppercase text-stone-400 font-light">
            The ACES Method
          </span>
        </motion.div>

        <div className="mb-10">
          <SplitText
            as="h1"
            text="You&apos;ve always"
            className="font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light text-stone-50 leading-none block"
            delay={0.35}
            stagger={0.08}
          />
          <SplitText
            as="h1"
            text="had it in you."
            className="font-display text-[clamp(2.8rem,9vw,8.5rem)] font-light text-[#F07040] leading-none block italic"
            delay={0.55}
            stagger={0.08}
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-stone-400 text-lg md:text-xl font-light leading-relaxed max-w-lg mb-12"
        >
          Structure, accountability, and guidance to help you get back to the version of yourself you know you can be.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <PremiumButton href="/contact" variant="light" className="w-full sm:w-auto justify-center">
            Book a Free Call
          </PremiumButton>
          <PremiumButton href="/services" variant="outline" className="w-full sm:w-auto justify-center">
            View Services
          </PremiumButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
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