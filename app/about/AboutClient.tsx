'use client'

import { motion } from 'framer-motion'
import PageHero from '@/components/PageHero'
import PremiumButton from '@/components/PremiumButton'

const values = [
  {
    number: '01',
    title: 'Results Take Time',
    body: "It's going to take effort, patience, and consistency. I build programs around that reality, not quick fixes.",
  },
  {
    number: '02',
    title: 'Structure Changes Everything',
    body: "Most people know what to do. What they're missing is a plan built around their life and someone to keep them accountable.",
  },
  {
    number: '03',
    title: 'Confidence Is the Goal',
    body: "Beyond the physical, I want you to feel strong, energized, and proud. That's the real result.",
  },
  {
    number: '04',
    title: 'Education Empowers',
    body: 'I teach you to understand your nutrition and training so these habits stick long after we work together.',
  },
]

export default function AboutClient() {
  return (
    <div>
      <PageHero
        eyebrow="About the Coach"
        title="Built on the belief that you've always had it in you."
        subtitle="I started coaching because I saw how many people were held back not by lack of ability, but by self-doubt and no clear structure."
      />

      {/* Story */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-8 font-light">
                My Approach
              </p>
              <div className="space-y-6 text-stone-600 font-light leading-relaxed text-base md:text-lg">
                <p>
                  I started coaching because I saw how many people were capable of so much more, but were held back not by lack of ability, but by self-doubt, no clear structure, or simply not knowing where to begin.
                </p>
                <p>
                  I&apos;ve been in that place too. I know what it&apos;s like to want to change and not know how to make it stick. That&apos;s why I build programs that are realistic, sustainable, and designed around your actual life, not some ideal version of it.
                </p>
                <p>
                  My job isn&apos;t just to give you a plan. It&apos;s to help you become someone who follows through on one.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <p className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-8 font-light">
                What I Believe
              </p>
              {values.map((v, i) => (
                <motion.div
                  key={v.number}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="py-6 border-b border-stone-100 flex gap-6"
                >
                  <span className="text-[10px] tracking-widest text-stone-300 font-light pt-1 shrink-0">
                    {v.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-light tracking-wide text-[#1C1C1E] mb-1.5">
                      {v.title}
                    </h3>
                    <p className="text-stone-500 font-light text-sm leading-relaxed">{v.body}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#1C1C1E]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-light text-stone-100 mb-6"
          >
            Ready to get started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 font-light leading-relaxed mb-12 max-w-2xl mx-auto"
          >
            Maybe you&apos;ve tried on your own. You know what to do, but consistency has been the challenge. Life gets busy. Work takes over. Before you know it, months go by without progress. You don&apos;t need another crash diet. You need a plan built around your lifestyle.
          </motion.p>
          <PremiumButton href="/contact" variant="light">
            Let&apos;s Talk
          </PremiumButton>
        </div>
      </section>
    </div>
  )
}