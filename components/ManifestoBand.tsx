'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SplitText from './SplitText'

const beliefs = [
  {
    number: '01',
    headline: 'Discipline is a design problem.',
    body: "Willpower runs out. Systems don't. The reason most people quit isn't weakness — it's that nobody helped them build an environment where showing up is the path of least resistance.",
  },
  {
    number: '02',
    headline: 'Your body is not the enemy.',
    body: "It's the most sophisticated instrument you will ever own. Treat it like one. Learn its signals, respect its limits, and push its edges with intelligence — not punishment.",
  },
  {
    number: '03',
    headline: 'Fast results are a debt you pay twice.',
    body: "Crash diets. 75-day challenges. Six-week shreds. They work — until they don't. Every shortcut is a loan with compounding interest. We build the kind of progress that doesn't ask for a refund.",
  },
  {
    number: '04',
    headline: 'Knowledge is the real transformation.',
    body: "The goal is never dependency. You should leave this process understanding your body better than when you arrived — so that one day, you simply don't need me anymore.",
  },
]

const marqueeItems = [
  'Show up.',
  'Built different.',
  'No shortcuts.',
  'Stay the course.',
  'Earn it daily.',
  'Progress compounds.',
  'One more rep.',
  'It starts today.',
]

function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]

  return (
    <div className="overflow-hidden border-y border-stone-800 py-5 select-none">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-[11px] tracking-[0.45em] uppercase text-stone-600 font-light"
          >
            {item}
            <span className="w-1 h-1 rounded-full bg-stone-700 shrink-0" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}

export default function ManifestoBand() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <section ref={sectionRef} className="bg-[#0d0d0d] overflow-hidden">

      {/* ── MAIN MANIFESTO HEADLINE ── */}
      <div className="py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-14"
          >
            <div className="w-8 h-px bg-stone-700" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-stone-600 font-light">
              The Standard
            </span>
          </motion.div>

          <SplitText
            text="Excuses don't build muscle."
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-stone-100 leading-tight block"
            delay={0}
            stagger={0.06}
          />
          <SplitText
            text="Consistency does."
            className="font-display text-5xl md:text-7xl lg:text-8xl font-light italic text-stone-500 leading-tight block mt-2"
            delay={0.35}
            stagger={0.07}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 max-w-xl text-stone-500 font-light text-lg leading-relaxed"
          >
            This is not about perfection. It&apos;s about showing up with intention —
            every session, every meal, every choice — until the person you&apos;re becoming
            is simply who you are.
          </motion.p>
        </div>
      </div>

      {/* ── SCROLLING MARQUEE ── */}
      <Marquee />

      {/* ── BELIEF STATEMENTS ── */}
      <div className="py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-600 font-light mb-4">
              What We Believe
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-stone-100 max-w-xl leading-tight">
              The philosophy behind{' '}
              <em className="italic text-stone-400">every decision.</em>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-800">
            {beliefs.map((belief, i) => (
              <motion.div
                key={belief.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="bg-[#0d0d0d] p-10 md:p-14 group hover:bg-[#111] transition-colors duration-500"
              >
                <span className="text-[10px] tracking-[0.4em] uppercase text-stone-700 font-light block mb-6 group-hover:text-stone-600 transition-colors duration-300">
                  {belief.number}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-light text-stone-100 mb-5 leading-snug">
                  {belief.headline}
                </h3>
                <p className="text-sm text-stone-500 font-light leading-relaxed group-hover:text-stone-400 transition-colors duration-300">
                  {belief.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CLOSING STATEMENT ── */}
      <motion.div
        style={{ y: bgY }}
        className="border-t border-stone-800"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 md:py-28 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-3xl md:text-4xl font-light italic text-stone-400 max-w-lg leading-relaxed"
          >
            &ldquo;The work is the point.
            The results are just proof.&rdquo;
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="shrink-0"
          >
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 text-sm tracking-widest uppercase text-stone-500 hover:text-stone-200 transition-colors duration-300 border-b border-stone-700 hover:border-stone-400 pb-1"
            >
              Start the conversation
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </a>
          </motion.div>
        </div>
      </motion.div>

    </section>
  )
}