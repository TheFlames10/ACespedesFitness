'use client'

import { motion } from 'framer-motion'
import HeroSection from '@/components/HeroSection'
import PremiumButton from '@/components/PremiumButton'

const pillars = [
  {
    letter: 'A',
    word: 'Accountability',
    body: 'Weekly check-ins, real feedback, and someone in your corner when it gets hard.',
  },
  {
    letter: 'C',
    word: 'Consistency',
    body: 'Not perfection — consistency. We build habits that hold up in real life.',
  },
  {
    letter: 'E',
    word: 'Education',
    body: "You'll understand your nutrition and training so these results last long after we work together.",
  },
  {
    letter: 'S',
    word: 'Structure',
    body: 'A clear, personalized plan built around your schedule, goals, and lifestyle.',
  },
]

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* ACES Method section */}
      <section className="py-28 md:py-40 bg-[#fafaf9]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div>
              <span className="text-[10px] tracking-[0.45em] uppercase text-stone-400 font-light block mb-4">
                The Framework
              </span>
              <h2 className="font-display text-4xl md:text-6xl font-light text-[#1C1C1E] leading-none">
                The ACES Method
              </h2>
            </div>
            <p className="text-stone-500 font-light text-base leading-relaxed max-w-sm md:text-right">
              Four pillars that form the foundation of every coaching program I run.
            </p>
          </motion.div>

          {/* Pillars grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-l border-stone-200">
            {pillars.map((p, i) => (
              <motion.div
                key={p.letter}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-r border-stone-200 px-8 py-10 group hover:bg-[#1C1C1E] transition-colors duration-500"
              >
                <span className="font-display text-[4.5rem] font-light text-[#bd0039]/20 group-hover:text-[#bd0039]/30 leading-none block mb-4 transition-colors duration-500">
                  {p.letter}
                </span>
                <h3 className="text-xs tracking-[0.3em] uppercase font-light text-[#1C1C1E] group-hover:text-stone-100 mb-3 transition-colors duration-500">
                  {p.word}
                </h3>
                <p className="text-stone-500 group-hover:text-stone-400 font-light text-sm leading-relaxed transition-colors duration-500">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <PremiumButton href="/about" variant="dark">
              Learn More About Me
            </PremiumButton>
            <PremiumButton href="/services" variant="outline">
              View Services
            </PremiumButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}