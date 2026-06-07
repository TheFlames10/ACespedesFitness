'use client'

import { motion } from 'framer-motion'
import PageHero from '@/components/PageHero'
import PremiumButton from '@/components/PremiumButton'

const testimonials = [
  {
    name: 'Client Testimonial',
    result: 'Coming Soon',
    duration: '',
    quote: "Real client testimonials will appear here. If you've worked with Coach Cespedes and want to share your story, reach out!",
  },
]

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
    <div>
      <PageHero
        eyebrow="Client Results"
        title="Real people. Real results."
        subtitle="Every transformation starts with a decision to show up. Here's what happens when people do."
      />

      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#1C1C1E]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-light text-stone-100 mb-6"
          >
            Your results could be next.
          </motion.h2>
          <p className="text-stone-400 font-light mb-10 text-sm max-w-md mx-auto">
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