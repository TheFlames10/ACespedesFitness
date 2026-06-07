'use client'

import { motion } from 'framer-motion'
import SplitText from '@/components/SplitText'
import PremiumButton from '@/components/PremiumButton'

const values = [
  {
    number: '01',
    title: 'Results Take Time',
    body: 'It\'s going to take effort, patience, and consistency. I build programs around that reality, not quick fixes.',
  },
  {
    number: '02',
    title: 'Structure Changes Everything',
    body: 'Most people know what to do. What they\'re missing is a plan built around their life and someone to keep them accountable.',
  },
  {
    number: '03',
    title: 'Confidence Is the Goal',
    body: 'Beyond the physical, I want you to feel strong, energized, and proud. That\'s the real result.',
  },
  {
    number: '04',
    title: 'Education Empowers',
    body: 'I teach you to understand your nutrition and training so these habits stick long after we work together.',
  },
]

export default function AboutClient() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 md:py-36 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-8 h-px bg-stone-400" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">
              About the Coach
            </span>
          </motion.div>
          <SplitText
            as="h1"
            text="I believe you&apos;ve"
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none"
            delay={0.15}
            stagger={0.07}
          />
          <SplitText
            as="h1"
            text="always had it in you."
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none italic text-[#bd0039]"
            delay={0.35}
            stagger={0.07}
          />
        </div>
      </section>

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
                  A lot of my clients have been in great shape before, in high school, college, or another season of life. My goal is to help them get back to that version of themselves, and even better.
                </p>
                <p>
                  Through the ACES Method, I work with clients on nutrition, training, accountability, and education. But it goes deeper than that. I want to help you build discipline, consistency, and confidence that lasts.
                </p>
                <p>
                  Results are a process. It takes effort, patience, and time. But if you&apos;re willing to put in the work, you can get back to feeling strong, confident, energized, and proud of who you are.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-0 border-t border-stone-200"
            >
              {values.map((v, i) => (
                <motion.div
                  key={v.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="py-8 border-b border-stone-200"
                >
                  <div className="flex gap-6 items-start">
                    <span className="text-[10px] tracking-[0.3em] text-stone-300 font-light pt-1 shrink-0">
                      {v.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-light text-[#1C1C1E] mb-2">
                        {v.title}
                      </h3>
                      <p className="text-sm text-stone-500 font-light leading-relaxed">{v.body}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="py-28 md:py-36 bg-[#1C1C1E]">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-6 font-light"
          >
            Who I Work With
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-3xl md:text-5xl font-light text-stone-100 leading-snug mb-10"
          >
            Driven individuals who are ready to take control of their health, and finally stop starting over.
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