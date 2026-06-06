'use client'

import { motion } from 'framer-motion'
import TestimonialCard from '@/components/TestimonialCard'
import PremiumButton from '@/components/PremiumButton'

const testimonials = [
  {
    name: 'Sarah M.',
    result: 'Lost 28 lbs',
    duration: '6 months',
    quote:
      'I had tried every program out there. This was different — it treated me like an individual, not a template. For the first time, I actually understood why I was doing what I was doing.',
  },
  {
    name: 'Daniel R.',
    result: 'PR in marathon',
    duration: '4 months',
    quote:
      'My performance improved dramatically within just 8 weeks. The programming is surgical. I shaved 18 minutes off my marathon time and felt stronger at mile 24 than I ever had.',
  },
  {
    name: 'Priya K.',
    result: 'Built muscle + confidence',
    duration: '9 months',
    quote:
      'Beyond the physical results, I finally understand my body. That knowledge is priceless. I went from dreading the gym to looking forward to every session.',
  },
  {
    name: 'James T.',
    result: 'Lost 40 lbs, kept it off',
    duration: '12 months',
    quote:
      'I have tried everything over the years. The difference here is that nothing felt unsustainable. A year later I am still living the same way — it just became who I am.',
  },
  {
    name: 'Lauren W.',
    result: 'Postpartum recovery',
    duration: '5 months',
    quote:
      'After having my second child I felt completely lost in my own body. The patience, the structure, and the genuine care made all the difference. I feel like myself again.',
  },
  {
    name: 'Marcus A.',
    result: 'Eliminated chronic back pain',
    duration: '3 months',
    quote:
      'I came in skeptical — I had seen three physios and nothing stuck. Within 8 weeks of working together my pain was virtually gone. Movement corrected what rest could not.',
  },
  {
    name: 'Chloe B.',
    result: 'Competed in first triathlon',
    duration: '8 months',
    quote:
      'Starting from basically zero fitness, the idea of a triathlon felt absurd. The structured, patient approach turned it into a reality. I crossed the finish line crying — completely worth it.',
  },
]

const stats = [
  { value: '94%', label: 'of clients reach their primary goal' },
  { value: '4.9', label: 'average satisfaction rating' },
  { value: '200+', label: 'transformations completed' },
]

export default function TestimonialsClient() {
  return (
    <div className="pt-20">
      {/* Hero — text-[2.75rem] on mobile keeps multi-line heading from overflowing at 375px */}
      <section className="py-24 md:py-36 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-6 font-light"
          >
            Client Results
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.75rem] md:text-8xl font-light text-stone-100 leading-none max-w-3xl"
          >
            The proof is in
            <br />
            the <em className="italic">people.</em>
          </motion.h1>

          {/* Stats — stack to 1 col on very small mobile, 3 on sm+ */}
          <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 border-t border-stone-800 pt-10 md:pt-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <p className="font-display text-5xl md:text-6xl font-light text-stone-100 mb-2">
                  {s.value}
                </p>
                <p className="text-sm text-stone-500 font-light leading-relaxed">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid
          - On mobile: plain flex column so space-y works correctly without masonry quirks
          - On md+: CSS columns (masonry-style)
          - Each card is wrapped in mb-6 so gap is consistent in both layouts
      */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Mobile: single column flex stack */}
          <div className="flex flex-col gap-6 md:hidden">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>

          {/* md+: CSS multi-column masonry */}
          <div className="hidden md:block columns-2 lg:columns-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="break-inside-avoid mb-6">
                <TestimonialCard {...t} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-100 py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-6xl font-light leading-tight mb-6"
          >
            Your story could be
            <br />
            <em className="italic">the next one.</em>
          </motion.h2>
          <p className="text-stone-500 font-light mb-10 text-lg max-w-xl mx-auto">
            Every transformation above started with a single call.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PremiumButton
              href="/contact#calendly"
              variant="dark"
              className="w-full sm:w-auto justify-center"
            >
              Book a Free Call
            </PremiumButton>
          </div>
        </div>
      </section>
    </div>
  )
}