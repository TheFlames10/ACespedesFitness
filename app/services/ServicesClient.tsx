'use client'

import { motion } from 'framer-motion'
import PremiumButton from '@/components/PremiumButton'

const services = [
  {
    title: 'Nutrition Coaching',
    tag: 'Online',
    description:
      'Custom nutrition coaching designed around your goals, lifestyle, schedule, and food preferences.',
    includes: [
      'Personalized meal plan',
      'Custom macros',
      'Weekly accountability check-ins',
      'Ongoing adjustments',
      'Direct communication & support',
    ],
    bestFor: 'Fat loss, muscle gain, improving eating habits, and building long-term consistency.',
  },
  {
    title: '1-on-1 Coaching',
    tag: 'Most Popular',
    featured: true,
    description:
      'My highest level of online coaching. A fully customized training program paired with complete nutrition support and accountability.',
    includes: [
      'Everything in Nutrition Coaching',
      'Fully customized training program',
      'Exercise guidance & technique',
      'Progress tracking',
      'Weekly check-ins',
      'Ongoing accountability',
    ],
    bestFor: 'Individuals who want a complete plan and support system for both training and nutrition.',
  },
  {
    title: 'Personal Training + Nutrition',
    tag: 'In-Person',
    description:
      'The highest level of coaching, in-person training sessions combined with full nutrition coaching and accountability.',
    includes: [
      'Everything in 1-on-1 Coaching',
      'In-person training sessions',
      'Hands-on coaching',
      'Exercise technique & form correction',
      'Personalized workout programming',
      'Custom meal plan & macros',
    ],
    sessionOptions: ['1x Per Week', '2x Per Week', '3x Per Week'],
    bestFor: 'Individuals who want hands-on guidance and expert coaching every step of the way.',
  },
]

const faqs = [
  {
    q: 'How do I know which plan is right for me?',
    a: "That's exactly what the free discovery call is for. We'll talk through your goals, schedule, and lifestyle, and find the right fit together. No pressure.",
  },
  {
    q: 'Do I need to have a gym membership?',
    a: "Programs are built around whatever you have access to, commercial gym, home gym, or minimal equipment. We'll figure it out during onboarding.",
  },
  {
    q: "Can I work with you if I'm a complete beginner?",
    a: "Absolutely. Many of my clients start with zero experience. All you need is a willingness to put in the work, and I'll handle the rest.",
  },
  {
    q: 'How do I get started?',
    a: "Book a free 20-minute call through the contact page. We'll talk, see if it's a good fit, and go from there.",
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-col p-8 border ${
        service.featured
          ? 'bg-[#1C1C1E] border-[#bd0039] text-stone-100'
          : 'bg-white border-stone-200 text-[#1C1C1E]'
      }`}
    >
      <div className="flex items-start justify-between mb-6">
        <span
          className={`text-[9px] tracking-[0.35em] uppercase font-light px-3 py-1 ${
            service.featured
              ? 'bg-[#bd0039] text-white'
              : 'bg-stone-100 text-stone-500'
          }`}
        >
          {service.tag}
        </span>
      </div>
      <h3 className="font-display text-2xl md:text-3xl font-light mb-4">{service.title}</h3>
      <p className={`text-sm font-light leading-relaxed mb-8 ${service.featured ? 'text-stone-400' : 'text-stone-500'}`}>
        {service.description}
      </p>

      <div className="mb-6">
        <p className={`text-[9px] tracking-[0.35em] uppercase mb-4 font-light ${service.featured ? 'text-stone-500' : 'text-stone-400'}`}>
          Includes
        </p>
        <ul className="space-y-2.5">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="text-[#bd0039] mt-0.5 text-xs">✓</span>
              <span className={`text-sm font-light ${service.featured ? 'text-stone-300' : 'text-stone-600'}`}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {service.sessionOptions && (
        <div className="mb-6">
          <p className={`text-[9px] tracking-[0.35em] uppercase mb-3 font-light ${service.featured ? 'text-stone-500' : 'text-stone-400'}`}>
            Session Options
          </p>
          <div className="flex flex-wrap gap-2">
            {service.sessionOptions.map((opt) => (
              <span key={opt} className={`text-xs px-3 py-1 border ${service.featured ? 'border-stone-700 text-stone-400' : 'border-stone-200 text-stone-500'}`}>
                {opt}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={`mt-auto pt-6 border-t ${service.featured ? 'border-stone-800' : 'border-stone-100'}`}>
        <p className={`text-[9px] tracking-[0.3em] uppercase mb-2 font-light ${service.featured ? 'text-stone-500' : 'text-stone-400'}`}>
          Best For
        </p>
        <p className={`text-xs font-light leading-relaxed ${service.featured ? 'text-stone-400' : 'text-stone-500'}`}>
          {service.bestFor}
        </p>
      </div>
    </motion.div>
  )
}

export default function ServicesClient() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 md:py-36 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-6 font-light"
          >
            Services & Pricing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none max-w-3xl"
          >
            Find the level
            <br />
            that fits
            <br />
            <em className="italic text-[#bd0039]">your life.</em>
          </motion.h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-stone-500 font-light mb-6 text-sm">
              Not sure which is right for you? The discovery call will answer that.
            </p>
            <PremiumButton href="/contact" variant="dark">
              Book Your Free 20-Min Call
            </PremiumButton>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 md:py-36 bg-stone-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-6 font-light"
          >
            FAQ
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-light mb-16"
          >
            Common questions.
          </motion.h2>
          <div className="space-y-0 border-t border-stone-300">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="py-8 border-b border-stone-300"
              >
                <h3 className="font-display text-xl font-light mb-3">{faq.q}</h3>
                <p className="text-sm text-stone-500 font-light leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}