'use client'

import { motion } from 'framer-motion'
import CalendlyEmbed from '@/components/CalendlyEmbed'
import ContactForm from '@/components/ContactForm'

const socialLinks = [
  { label: 'Instagram', handle: '@angel_cespedesfit', href: 'https://www.instagram.com/angel_cespedesfit' },
  { label: 'TikTok', handle: '@angel_cespedesfitness', href: 'https://www.tiktok.com/@angel_cespedesfitness' },
  { label: 'YouTube', handle: '@angelc_fitnesss', href: 'https://www.youtube.com/@angelc_fitnesss' },
]

export default function ContactClient() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>

      {/* ── Choice Gate Hero ───────────────────────────────────────────── */}
      <section className="min-h-screen flex flex-col justify-center bg-[#1C1C1E] px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full py-32 md:py-40">

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] tracking-[0.45em] uppercase text-stone-500 mb-6 font-light"
          >
            Get in Touch
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl font-light text-stone-100 leading-[1.05] mb-6 max-w-3xl"
          >
            Let&apos;s start a conversation.
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-stone-400 font-light text-base leading-relaxed mb-16 max-w-xl"
          >
            No pressure. Just a conversation about where you are and where you want to be.
          </motion.p>

          {/* ── Two-option cards ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl"
          >

            {/* Option 1 — Book a call */}
            <button
              onClick={() => scrollTo('book-a-call')}
              className="group relative text-left border border-stone-700 p-8 hover:border-[#bd0039] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd0039]"
            >
              <p className="font-display text-2xl font-light text-stone-100 mb-3 group-hover:text-white transition-colors duration-200">
                Book a free call
              </p>
              <p className="text-sm text-stone-500 font-light leading-relaxed group-hover:text-stone-400 transition-colors duration-200">
                20 minutes. Pick a time that works for you and let&apos;s talk.
              </p>

              {/* Arrow */}
              <span className="absolute bottom-8 right-8 text-stone-600 group-hover:text-[#bd0039] transition-colors duration-200 text-lg leading-none">
                ↓
              </span>
            </button>

            {/* Option 2 — Send a message */}
            <button
              onClick={() => scrollTo('send-a-message')}
              className="group relative text-left border border-stone-700 p-8 hover:border-stone-400 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
            >
              <p className="font-display text-2xl font-light text-stone-100 mb-3 group-hover:text-white transition-colors duration-200">
                Send a message
              </p>
              <p className="text-sm text-stone-500 font-light leading-relaxed group-hover:text-stone-400 transition-colors duration-200">
                Have a question? I read everything personally and reply within 24–48 hrs.
              </p>

              <span className="absolute bottom-8 right-8 text-stone-600 group-hover:text-stone-400 transition-colors duration-200 text-lg leading-none">
                ↓
              </span>
            </button>

          </motion.div>

          {/* Scroll hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 text-[10px] tracking-[0.3em] uppercase text-stone-600 font-light"
          >
            Scroll to see both options below
          </motion.p>

        </div>
      </section>

      {/* ── Book a Call ─────────────────────────────────────────────────── */}
      <section id="book-a-call" className="py-28 md:py-36 bg-[#1C1C1E] border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl font-light text-stone-100">
              Book a free 20-minute call.
            </h2>
            <p className="mt-4 text-stone-500 font-light text-sm max-w-md leading-relaxed">
              Pick a time that works for you. We&apos;ll talk through your goals, answer any questions, and figure out if we&apos;re a good fit — no commitment required.
            </p>
          </motion.div>

          <CalendlyEmbed url="https://calendly.com/angelcespedesfitness/20min" />

        </div>
      </section>

      {/* ── Send a Message ──────────────────────────────────────────────── */}
      <section id="send-a-message" className="py-28 md:py-36 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              <h2 className="font-display text-4xl md:text-5xl font-light text-[#1C1C1E] mb-4">
                Send a message.
              </h2>
              <p className="text-stone-500 font-light text-sm leading-relaxed mb-10">
                Have a question or ready to get started? Fill this out and I&apos;ll get back to you personally within 24–48 hours.
              </p>
              <ContactForm />
            </motion.div>

            {/* Info sidebar */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h3 className="font-display text-3xl font-light text-[#1C1C1E] mb-10">Find me here</h3>

              <div className="space-y-0 border-t border-stone-200">
                {socialLinks.map((s) => (
                  <div
                    key={s.label}
                    className="py-5 border-b border-stone-200 flex justify-between items-center gap-4"
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase text-stone-400 font-light">
                      {s.label}
                    </span>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-[#1C1C1E] font-light hover:text-[#bd0039] transition-colors duration-200"
                    >
                      {s.handle}
                    </a>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-stone-100">
                <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                  Response Time
                </p>
                <p className="font-display text-3xl font-light text-[#1C1C1E] mb-3">24 to 48 hrs</p>
                <p className="text-sm text-stone-500 font-light leading-relaxed">
                  All messages are read personally. For a faster response, book a call above.
                </p>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

    </div>
  )
}