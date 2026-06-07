'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative bg-[#fafaf9] border-b border-stone-200 pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-end">

          {/* Left: eyebrow + title + subtitle */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="block w-4 h-px bg-[#bd0039]" />
              <span className="text-[9px] tracking-[0.5em] uppercase text-stone-400 font-light">
                {eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.6rem,6.5vw,6rem)] font-light text-[#1C1C1E] leading-[0.95] tracking-tight"
            >
              {title}
            </motion.h1>

            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 text-stone-500 font-light text-base leading-relaxed max-w-lg"
              >
                {subtitle}
              </motion.p>
            )}
          </div>

          {/* Right: large faded page label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="hidden md:flex flex-col items-end gap-1 pb-2 shrink-0"
          >
            <span className="font-display text-[7rem] font-light leading-none text-stone-300 select-none">
              AC
            </span>
            <span className="text-[9px] tracking-[0.4em] uppercase text-stone-400 font-light">
              Coach Cespedes
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  )
}