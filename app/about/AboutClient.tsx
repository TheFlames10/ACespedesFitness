'use client'

import { motion } from 'framer-motion'
import SplitText from '@/components/SplitText'
import CountUp from '@/components/CountUp'
import PremiumButton from '@/components/PremiumButton'

const credentials = [
  { credential: 'NASM Certified Personal Trainer (CPT)', year: '2019' },
  { credential: 'Precision Nutrition Level 2 Coach', year: '2020' },
  { credential: 'Functional Movement Screen (FMS) Certified', year: '2020' },
  { credential: 'NSCA Certified Strength & Conditioning Specialist', year: '2021' },
  { credential: 'Mental Toughness Certification — MTI', year: '2022' },
  { credential: 'B.S. Kinesiology, UC San Diego', year: '2018' },
]

const values = [
  {
    number: '01',
    title: 'Individuality First',
    body: 'No two bodies are the same. Every plan I build starts with who you are, not a template.',
  },
  {
    number: '02',
    title: 'Sustainable Over Fast',
    body: 'Quick fixes are debt paid with interest. I build habits that compound over decades.',
  },
  {
    number: '03',
    title: 'Education as Empowerment',
    body: 'My goal is to make myself unnecessary. You leave knowing your body better than when you arrived.',
  },
  {
    number: '04',
    title: 'Science, Not Trends',
    body: 'Every recommendation is grounded in evidence — not influencer culture or viral advice.',
  },
]

const coachStats = [
  { value: 200, suffix: '+', label: 'Clients Coached', decimals: 0 },
  { value: 5, suffix: ' yrs', label: 'Experience', decimals: 0 },
  { value: 6, suffix: '', label: 'Certifications', decimals: 0 },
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
          {/* text-[2.75rem] on mobile keeps multi-line headings from overflowing at 375px */}
          <SplitText
            as="h1"
            text="Movement has always"
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none"
            delay={0.15}
            stagger={0.07}
          />
          <SplitText
            as="h1"
            text="been my language."
            className="font-display text-[2.75rem] md:text-8xl font-light italic leading-none text-stone-400"
            delay={0.3}
            stagger={0.07}
          />
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#111] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-3 gap-8">
            {coachStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl font-light text-stone-100 mb-2">
                  <CountUp
                    to={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    duration={2200}
                  />
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-stone-500 font-light">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              {/* aspect-[4/5] prevents giant portrait on mobile */}
              <img
                src="https://placehold.co/600x700/e5e0d8/9e8f7d?text=Coach+Photo"
                alt="Coach portrait"
                className="w-full aspect-[4/5] object-cover grayscale"
              />
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="w-8 h-px bg-stone-400" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">
                  The Story
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-5 text-stone-600 font-light leading-relaxed text-sm md:text-base"
              >
                <p>
                  At 21, I was overweight, exhausted, and had no idea what I was doing in the gym.
                  What changed everything wasn&apos;t a program. It was a coach who actually
                  listened.
                </p>
                <p>
                  That experience drove me to study kinesiology at UC San Diego, stack certifications
                  that actually matter, and spend the last five years working with everyone from
                  complete beginners to competitive athletes.
                </p>
                <p>
                  What I&apos;ve learned: the body is remarkably responsive when you treat it with
                  intelligence. Most people don&apos;t need more motivation — they need a better
                  system and someone in their corner who refuses to let them settle.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-10"
              >
                <PremiumButton href="/contact#calendly" variant="dark">
                  Work With Me
                </PremiumButton>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 md:py-36 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-600 font-light mb-4">
              The Philosophy
            </p>
            <SplitText
              text="What I stand for."
              className="font-display text-5xl md:text-6xl font-light text-stone-100 leading-tight max-w-2xl"
              delay={0.1}
              stagger={0.06}
            />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-900">
            {values.map((val, i) => (
              <motion.div
                key={val.number}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#0d0d0d] p-10 md:p-12"
              >
                <span className="font-display text-7xl font-light text-stone-900 block leading-none mb-6">
                  {val.number}
                </span>
                <h3 className="font-display text-2xl font-light text-stone-100 mb-4">
                  {val.title}
                </h3>
                <p className="text-stone-500 leading-relaxed font-light text-sm">{val.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="w-8 h-px bg-stone-400" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">
                Education & Certifications
              </span>
            </motion.div>
            <SplitText
              text="Built on a foundation of real expertise."
              className="font-display text-4xl md:text-6xl font-light leading-tight max-w-2xl"
              delay={0.1}
              stagger={0.05}
            />
          </div>
          <div className="border-t border-stone-200">
            {credentials.map((cred, i) => (
              <motion.div
                key={cred.credential}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start sm:items-center justify-between py-6 border-b border-stone-200 hover:bg-stone-50 px-2 transition-colors duration-200 gap-4"
              >
                <span className="text-[#1a1a1a] font-light tracking-wide text-sm md:text-base leading-snug">
                  {cred.credential}
                </span>
                <span className="text-stone-400 text-sm font-light shrink-0">{cred.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <SplitText
            text="Ready to work together?"
            className="font-display text-4xl md:text-6xl font-light leading-tight mb-8"
            delay={0.1}
            stagger={0.06}
          />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <PremiumButton
              href="/contact#calendly"
              variant="dark"
              className="w-full sm:w-auto justify-center"
            >
              Book a Free Call
            </PremiumButton>
            <PremiumButton
              href="/services"
              variant="outline"
              className="w-full sm:w-auto justify-center"
            >
              View Services
            </PremiumButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}