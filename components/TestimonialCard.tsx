'use client'

import { motion } from 'framer-motion'

interface TestimonialCardProps {
  name: string
  result: string
  quote: string
  duration: string
  index?: number
}

export default function TestimonialCard({
  name,
  result,
  quote,
  duration,
  index = 0,
}: TestimonialCardProps) {
  const initial = name.charAt(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white border border-stone-100 p-8 hover:border-stone-300 transition-all duration-300"
    >
      <div className="font-display text-7xl text-stone-100 leading-none mb-2 select-none">&ldquo;</div>

      <blockquote className="text-stone-600 text-sm leading-relaxed mb-8 font-light">
        {quote}
      </blockquote>

      <div className="pt-6 border-t border-stone-100 flex items-center gap-4">
        <img
          src={`https://placehold.co/56x56/e5e0d8/9e8f7d?text=${initial}`}
          alt={name}
          className="w-12 h-12 rounded-full object-cover shrink-0 grayscale group-hover:grayscale-0 transition-all duration-500"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#1a1a1a] tracking-wide">{name}</p>
          <p className="text-xs text-stone-400 tracking-wide mt-0.5">{duration} with Meridian</p>
        </div>
        <div className="ml-auto shrink-0">
          <div className="text-right">
            <p className="text-xs text-stone-400 tracking-wide uppercase mb-0.5">Result</p>
            <p className="text-sm font-medium text-[#1a1a1a]">{result}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
