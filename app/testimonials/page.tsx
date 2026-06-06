'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import TestimonialCard from '@/components/TestimonialCard'

const testimonials = [
  {
    name: 'Sarah M.',
    result: 'Lost 28 lbs',
    duration: '6 months',
    quote:
      'I had tried every program out there — apps, YouTube workouts, a big-box gym trainer. This was genuinely different. It treated me like an individual, not a template. The weekly calls alone were worth it.',
  },
  {
    name: 'Daniel R.',
    result: 'Marathon PR by 14 min',
    duration: '4 months',
    quote:
      'My performance improved dramatically within the first 8 weeks. The programming felt surgical — nothing wasted, everything purposeful. I finally understand what periodization actually means for my body.',
  },
  {
    name: 'Priya K.',
    result: '+12 lbs lean muscle',
    duration: '9 months',
    quote:
      'Beyond the physical results, I finally understand how my body actually works. I used to be afraid of the gym. Now it is one of my favorite parts of the day.',
  },
  {
    name: 'Marcus T.',
    result: 'Deadlift 2x bodyweight',
    duration: '5 months',
    quote:
      'After years of training on my own and plateauing, this coaching unlocked a completely new level. The technical cues I received were things no YouTube video had ever explained clearly.',
  },
  {
    name: 'Lena F.',
    result: 'Off blood pressure meds',
    duration: '7 months',
    quote:
      'My doctor was stunned at my 6-month follow-up. She asked what I had changed. I said everything — but in the most sustainable, non-overwhelming way. I feel like I got my thirties back.',
  },
  {
    name: 'James O.',
    result: '35 lbs lost, kept off',
    duration: '11 months',
    quote:
      'I have done this before and gained it all back. What was different here was that nothing felt like a diet — it felt like building a lifestyle. A year later I am still at my goal weight.',
  },
  {
    name: 'Amara S.',
    result: 'First pull-up at 44',
    duration: '3 months',
    quote:
      'I told myself I was too old, too out of shape, too busy. Every one of those excuses was dismantled gently but completely. Achieving my first pull-up was genuinely one of the best moments of my adult life.',
  },
  {
    name: 'Tyler W.',
    result: 'Reduced chronic back pain',
    duration: '6 months',
    quote:
      'I had been told by two different PTs that my pain was just something I had to manage. Within 8 weeks of working together my pain was virtually gone. Movement corrected what rest could not.',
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

export default function TestimonialsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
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
            className="font-display text-6xl md:text-8xl font-light text-stone-100 leading-none max-w-3xl"
          >
            The proof is in
            <br />
            the <em className="italic">people.</em>
          </motion.h1>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-12 border-t border-stone-800 pt-12">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <p className="font-display text-6xl font-light text-stone-100 mb-2">{s.value}</p>
                <p className="text-sm text-stone-500 font-light leading-relaxed">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t, i) => (
              <div key={t.name} className="break-inside-avoid">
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
            Every transformation above started with a single call. Book yours — it is free, low-pressure, and genuinely useful regardless of whether we work together.
          </p>
          <Link
            href="/contact#calendly"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-[#1a1a1a] text-stone-50 text-sm tracking-wider hover:bg-stone-800 transition-colors duration-200"
          >
            Book Your Free Discovery Call
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
