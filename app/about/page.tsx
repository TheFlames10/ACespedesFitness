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
  { number: '01', title: 'Individuality First', body: 'No two bodies are the same. Every plan I build starts with who you are, not a template.' },
  { number: '02', title: 'Sustainable Over Fast', body: 'Quick fixes are debt paid with interest. I build habits that compound over decades.' },
  { number: '03', title: 'Education as Empowerment', body: 'My goal is to make myself unnecessary. You leave knowing your body better than when you arrived.' },
  { number: '04', title: 'Science, Not Trends', body: 'Every recommendation is grounded in evidence — not influencer culture or viral advice.' },
]

const coachStats = [
  { value: 200, suffix: '+', label: 'Clients Coached', decimals: 0 },
  { value: 5, suffix: ' yrs', label: 'Experience', decimals: 0 },
  { value: 6, suffix: '', label: 'Certifications', decimals: 0 },
]

export default function AboutPage() {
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
            text="Movement has always"
            className="font-display text-6xl md:text-8xl font-light leading-none"
            delay={0.15}
            stagger={0.07}
          />
          <SplitText
            as="h1"
            text="been my language."
            className="font-display text-6xl md:text-8xl font-light italic text-stone-400 leading-none"
            delay={0.45}
            stagger={0.07}
          />
        </div>
      </section>

      {/* Story */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="sticky top-28"
            >
              <img
                src="https://placehold.co/600x750/d3cbc0/9e8f7d?text=Alex+Mercer"
                alt="Coach Alex Mercer"
                className="w-full object-cover grayscale"
              />
              <div className="mt-8 grid grid-cols-3 gap-6">
                {coachStats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <p className="font-display text-4xl font-light">
                      <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} duration={1800} />
                    </p>
                    <p className="text-xs tracking-widest uppercase text-stone-400 mt-1">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="font-display text-4xl font-light mb-6 leading-tight">
                  From struggling athlete<br />to intentional coach.
                </h2>
                <p className="text-stone-500 leading-loose font-light">
                  I spent my early twenties doing what most people do: jumping between workout programs,
                  obsessing over calories, and wondering why nothing was sticking. I was always training hard,
                  but never training smart.
                </p>
              </motion.div>
              {[
                `A back injury in 2017 forced me to stop entirely. During recovery, I devoured everything I could find on biomechanics, rehabilitation, and behavioral psychology. I earned my Kinesiology degree while simultaneously getting certified as a trainer — and coaching my first client from my apartment living room.`,
                `Today, Meridian Coaching serves over 200 clients across 14 countries. The approach has never changed: deep personalization, relentless education, and the patience to build something that lasts.`,
                `My clients range from complete beginners to professional athletes. What they share is a willingness to commit — and the wisdom to seek a guide rather than going it alone.`,
              ].map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="text-stone-500 leading-loose font-light"
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-28 md:py-36 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-stone-700" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-stone-600 font-light">Coaching Philosophy</span>
            </motion.div>
            <SplitText
              text="Four principles I never compromise."
              className="font-display text-5xl md:text-6xl font-light text-stone-100 leading-tight max-w-2xl"
              delay={0.1}
              stagger={0.06}
            />
          </div>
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
                <h3 className="font-display text-2xl font-light text-stone-100 mb-4">{val.title}</h3>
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
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-stone-400" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">Education & Certifications</span>
            </motion.div>
            <SplitText
              text="Built on a foundation of real expertise."
              className="font-display text-5xl md:text-6xl font-light leading-tight max-w-2xl"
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
                className="flex items-center justify-between py-6 border-b border-stone-200 hover:bg-stone-50 px-2 transition-colors duration-200"
              >
                <span className="text-[#1a1a1a] font-light tracking-wide">{cred.credential}</span>
                <span className="text-stone-400 text-sm font-light shrink-0 ml-4">{cred.year}</span>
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
            className="font-display text-4xl md:text-5xl font-light mb-10"
            delay={0.1}
            stagger={0.07}
          />
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <PremiumButton href="/contact#calendly" variant="dark">
              Book a Discovery Call
            </PremiumButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
