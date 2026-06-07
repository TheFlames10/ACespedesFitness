'use client'

import { motion } from 'framer-motion'
import PremiumButton from '@/components/PremiumButton'

const testimonials = [
  {
    name: 'Client Testimonial',
    result: 'Coming Soon',
    duration: '',
    quote: 'Real client testimonials will appear here. If you\'ve worked with Coach Cespedes and want to share your story, reach out!',
  },
]

// If you already have real testimonials, paste them in below this format:
// { name: 'First L.', result: 'Lost X lbs', duration: 'X months', quote: '...' }

function TestimonialCard({ name, result, duration, quote, index }: {
  name: string; result: string; duration: string; quote: string; index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="bg-white border border-stone-200 p-8 flex flex-col"
    >
      <div className="flex gap-3 mb-6">
        <span className="text-[9px] tracking-[0.35em] uppercase px-3 py-1 bg-stone-100 text-stone-500">
          {result}
        </span>
        {duration && (
          <span className="text-[9px] tracking-[0.35em] uppercase px-3 py-1 bg-stone-100 text-stone-400">
            {duration}
          </span>
        )}
      </div>
      <p className="font-display text-xl font-light leading-relaxed text-[#1C1C1E] mb-8 flex-1">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="text-xs tracking-widest uppercase text-stone-400 font-light">{name}</p>
    </motion.div>
  )
}

export default function TestimonialsClient() {
  return (
    <div className="pt-20">
      <section className="py-24 md:py-36 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-6 font-light"
          >
            Client Results
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none max-w-3xl"
          >
            Real people.
            <br />
            <em className="italic text-[#bd0039]">Real results.</em>
          </motion.h1>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#bd0039]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-light text-white mb-6"
          >
            Your results could be next.
          </motion.h2>
          <p className="text-white/70 font-light mb-10 text-sm max-w-md mx-auto">
            Book a free 20-minute call and let&apos;s talk about what&apos;s possible for you.
          </p>
          <PremiumButton href="/contact" variant="light">
            Book a Free Call
          </PremiumButton>
        </div>
      </section>
    </div>
  )
}