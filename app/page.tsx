'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import ServiceCard from '@/components/ServiceCard'
import TestimonialCard from '@/components/TestimonialCard'
import SplitText from '@/components/SplitText'
import CountUp from '@/components/CountUp'
import PremiumButton from '@/components/PremiumButton'

const stats = [
  { value: 200, suffix: '+', label: 'Clients Coached', decimals: 0 },
  { value: 94, suffix: '%', label: 'Reach Their Goal', decimals: 0 },
  { value: 5, suffix: ' yrs', label: 'Experience', decimals: 0 },
  { value: 4.9, suffix: '★', label: 'Average Rating', decimals: 1 },
]

const previewServices = [
  {
    title: '1:1 Coaching',
    description: 'Fully personalized programming, nutrition guidance, and weekly check-ins tailored to your unique goals and lifestyle.',
    price: '$350',
    priceLabel: 'per month',
    features: ['Custom training plan', 'Nutrition framework', 'Weekly video check-in', 'Unlimited messaging'],
  },
  {
    title: 'Group Program',
    description: 'Train alongside a curated cohort with live sessions, shared accountability, and community-powered momentum.',
    price: '$120',
    priceLabel: 'per month',
    features: ['Live group sessions 3x/week', 'Shared workout library', 'Community Slack channel', 'Monthly group call'],
    featured: true,
  },
  {
    title: 'Audit & Plan',
    description: 'A one-time deep-dive into your current habits with a comprehensive action plan you can execute independently.',
    price: '$199',
    priceLabel: 'one time',
    features: ['90-min strategy session', 'Full written assessment', '12-week training plan', '2-week follow-up call'],
  },
]

const previewTestimonials = [
  {
    name: 'Sarah M.',
    result: 'Lost 28 lbs',
    quote: 'I had tried every program out there. This was different — it treated me like an individual, not a template.',
    duration: '6 months',
  },
  {
    name: 'Daniel R.',
    result: 'PR in marathon',
    quote: 'My performance improved dramatically within just 8 weeks. The programming is surgical.',
    duration: '4 months',
  },
  {
    name: 'Priya K.',
    result: 'Built muscle + confidence',
    quote: 'Beyond the physical results, I finally understand my body. That knowledge is priceless.',
    duration: '9 months',
  },
]

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* ── STATS BAR ── */}
      <section className="bg-[#111] py-14 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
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

      {/* ── INTRO SECTION ── */}
      <section className="py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9 }}
            >
              <img
                src="https://placehold.co/600x700/e5e0d8/9e8f7d?text=Coach+Photo"
                alt="Coach portrait"
                className="w-full object-cover grayscale"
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
                  The Approach
                </span>
              </motion.div>

              <SplitText
                text="No fads. No shortcuts."
                className="font-display text-5xl md:text-6xl font-light text-[#1a1a1a] leading-tight mb-2"
                delay={0.1}
                stagger={0.07}
              />
              <SplitText
                text="Just results."
                className="font-display text-5xl md:text-6xl font-light italic text-stone-400 leading-tight mb-10"
                delay={0.45}
                stagger={0.09}
              />

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-stone-500 leading-relaxed mb-6 font-light"
              >
                Meridian Coaching was built on a simple belief: every person deserves a plan built
                around their life, not the other way around. I combine evidence-based training with
                deep behavioral coaching to create lasting change.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-stone-500 leading-relaxed mb-10 font-light"
              >
                Whether you are brand new to fitness or a seasoned athlete hitting a plateau — there
                is a path forward, and I will help you find it.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 text-sm tracking-wider border-b border-[#1a1a1a] pb-0.5 hover:border-stone-400 hover:text-stone-500 transition-all duration-300"
                >
                  My full story
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-28 md:py-40 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="w-8 h-px bg-stone-400" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">
                  What&apos;s Offered
                </span>
              </motion.div>
              <SplitText
                text="Services built"
                className="font-display text-5xl md:text-6xl font-light leading-tight"
                delay={0}
                stagger={0.1}
              />
              <SplitText
                text="around you."
                className="font-display text-5xl md:text-6xl font-light italic text-stone-400 leading-tight"
                delay={0.2}
                stagger={0.1}
              />
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-sm tracking-wider text-stone-500 hover:text-[#1a1a1a] transition-colors duration-200"
              >
                See all services
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewServices.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── MANIFESTO BAND ── */}
      <section className="bg-[#0d0d0d] py-28 md:py-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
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
        </div>
      </section>

      {/* ── TESTIMONIALS PREVIEW ── */}
      <section className="py-28 md:py-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16 text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-4 mb-6"
            >
              <div className="w-8 h-px bg-stone-400" />
              <span className="text-[10px] tracking-[0.4em] uppercase text-stone-400 font-light">
                Client Results
              </span>
              <div className="w-8 h-px bg-stone-400" />
            </motion.div>
            <SplitText
              text="Real people. Real results."
              className="font-display text-5xl md:text-6xl font-light"
              delay={0}
              stagger={0.06}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {previewTestimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              href="/testimonials"
              className="group inline-flex items-center gap-2 text-sm tracking-wider text-stone-500 hover:text-[#1a1a1a] transition-colors duration-300 border-b border-stone-300 pb-0.5"
            >
              Read all testimonials
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-[#0d0d0d] py-32 relative overflow-hidden">
        {/* Subtle radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,255,255,0.04) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-600 mb-8 font-light"
          >
            Ready to Begin?
          </motion.p>
          <SplitText
            text="Your transformation starts with one call."
            className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-stone-100 leading-tight mb-12"
            delay={0.05}
            stagger={0.05}
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <PremiumButton href="/contact#calendly" variant="light" className="text-base px-10 py-5">
              Book Your Free Discovery Call
            </PremiumButton>
          </motion.div>
        </div>
      </section>
    </>
  )
}
