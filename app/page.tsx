'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import PremiumButton from '@/components/PremiumButton'

const pillars = [
  { label: 'Nutrition' },
  { label: 'Training' },
  { label: 'Accountability' },
  { label: 'Education' },
]

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      {/* What I Do simple intro */}
      <section className="py-24 md:py-32 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-6 font-light"
          >
            The ACES Method
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-3xl font-light leading-relaxed text-[#1C1C1E] mb-12"
          >
            Most people are capable of far more than they think. It&apos;s not ability that holds them back. It&apos;s self-doubt, lack of structure, and not knowing where to start.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            {pillars.map((p) => (
              <span
                key={p.label}
                className="text-xs tracking-widest uppercase px-5 py-2.5 border border-stone-300 text-stone-500"
              >
                {p.label}
              </span>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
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

      {/* Simple CTA bar */}
      <section className="py-20 bg-[#bd0039]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-4xl font-light text-white leading-tight"
          >
            Ready to stop starting over?
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href="/contact"
              className="inline-block text-sm tracking-widest uppercase px-8 py-4 bg-white text-[#bd0039] hover:bg-[#fafafa] transition-colors duration-200 font-medium whitespace-nowrap"
            >
              Book a Free Call
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}