'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import ServiceCard from '@/components/ServiceCard'

const services = [
  {
    title: '1:1 Elite Coaching',
    description:
      'The most comprehensive, personalized coaching experience available. Every variable — training, nutrition, recovery, mindset — is addressed and monitored weekly.',
    price: '$350',
    priceLabel: 'per month',
    features: [
      'Custom periodized training program',
      'Full nutrition framework & macro targets',
      'Weekly 30-min video check-in call',
      'Unlimited messaging support (M–F)',
      'Body composition assessments',
      'Monthly program reviews & adjustments',
      'Access to private client app',
      'Bonus: sleep & recovery protocol',
    ],
  },
  {
    title: 'Group Accelerator',
    description:
      'High-accountability group coaching with live sessions, shared programming, and a community of driven individuals pushing alongside you.',
    price: '$120',
    priceLabel: 'per month',
    featured: true,
    features: [
      'Live group sessions 3x per week',
      'Shared progressive workout library',
      'Nutrition fundamentals workshop',
      'Private Slack community access',
      'Monthly group strategy call',
      'Bi-weekly movement tutorials',
      'Guest expert sessions quarterly',
      'Early access to new programs',
    ],
  },
  {
    title: 'Fitness Audit & Blueprint',
    description:
      'A single, intensive engagement designed to diagnose exactly where you are and map precisely where you need to go — then hand you the keys.',
    price: '$199',
    priceLabel: 'one-time',
    features: [
      '90-minute deep-dive strategy session',
      'Full lifestyle & movement assessment',
      'Personalized 12-week training blueprint',
      'Nutrition baseline & education guide',
      'Supplement review & recommendations',
      'Follow-up call at 2 weeks',
      'Access to resources library',
    ],
  },
]

const addOns = [
  { name: 'Extra Check-In Call', price: '$45', desc: 'Add a 30-min call to any monthly plan.' },
  { name: 'Meal Plan Overhaul', price: '$79', desc: 'A full 4-week meal plan built to your macros.' },
  { name: 'Movement Screen', price: '$99', desc: 'FMS-based video assessment with corrective protocol.' },
  { name: 'Race / Event Prep', price: '$149', desc: '6-week peaking block for a specific goal event.' },
]

const faqs = [
  {
    q: 'How do I know which plan is right for me?',
    a: 'The discovery call exists precisely for this reason. We will discuss your goals, schedule, and budget and identify the right fit together — no pressure.',
  },
  {
    q: 'Do you offer payment plans?',
    a: 'Yes. All monthly coaching plans can be paid monthly. For the Blueprint package, payment plans are available on request.',
  },
  {
    q: 'Can I work with you if I am a complete beginner?',
    a: 'Absolutely. Some of my most rewarding work has been with complete beginners. There is no prerequisite other than a genuine desire to improve.',
  },
  {
    q: 'What equipment do I need?',
    a: 'Programs are adapted to whatever you have access to — home gym, commercial gym, or minimal equipment. We discuss this during onboarding.',
  },
]

export default function ServicesClient() {
  return (
    <div className="pt-20">
      {/* Hero */}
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
            className="font-display text-6xl md:text-8xl font-light leading-none max-w-3xl"
          >
            Choose the
            <br />
            level that
            <br />
            <em className="italic">fits your life.</em>
          </motion.h1>
        </div>
      </section>

      {/* Main Plans */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-28 md:py-36 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4 font-light">
              Enhancements
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light">
              Add-on services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-stone-200">
            {addOns.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-stone-100 p-8 flex justify-between items-start gap-6 hover:bg-white transition-colors duration-300"
              >
                <div>
                  <h3 className="font-medium text-[#1a1a1a] mb-2 tracking-wide">{item.name}</h3>
                  <p className="text-sm text-stone-500 font-light leading-relaxed">{item.desc}</p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="font-display text-3xl font-light">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 md:py-36">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-400 mb-4 font-light">
              Common Questions
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light">
              Before you reach out.
            </h2>
          </motion.div>

          <div className="space-y-0 border-t border-stone-200">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="py-8 border-b border-stone-200"
              >
                <h3 className="font-medium text-[#1a1a1a] mb-3 tracking-wide">{faq.q}</h3>
                <p className="text-stone-500 font-light text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a1a1a] py-28">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-6xl font-light text-stone-100 leading-tight mb-6"
          >
            Not sure where to start?
          </motion.h2>
          <p className="text-stone-500 font-light mb-10 text-lg max-w-xl mx-auto">
            Book a free discovery call and we&apos;ll figure it out together.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact#calendly"
              className="inline-flex items-center gap-3 px-10 py-4 bg-stone-100 text-[#1a1a1a] text-sm tracking-wider hover:bg-white transition-colors duration-200 group"
            >
              Book a Free Call
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}