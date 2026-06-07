'use client'

import { motion } from 'framer-motion'
import CalendlyEmbed from '@/components/CalendlyEmbed'

const socialLinks = [
  { label: 'Instagram', handle: '@CoachACES', href: 'https://www.instagram.com/CoachACES' },
  { label: 'TikTok', handle: '@CoachACES', href: 'https://www.tiktok.com/@CoachACES' },
  { label: 'YouTube', handle: '@CoachACES', href: 'https://www.youtube.com/@CoachACES' },
]

function ContactForm() {
  return (
    <form
      action="https://formspree.io/f/YOUR_FORM_ID"
      method="POST"
      className="space-y-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className="w-full bg-transparent border-b border-stone-300 pb-3 text-sm text-[#1C1C1E] placeholder:text-stone-300 focus:outline-none focus:border-[#bd0039] transition-colors duration-200"
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            className="w-full bg-transparent border-b border-stone-300 pb-3 text-sm text-[#1C1C1E] placeholder:text-stone-300 focus:outline-none focus:border-[#bd0039] transition-colors duration-200"
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
          Question / Message
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell me about your goals or ask anything you'd like..."
          className="w-full bg-transparent border-b border-stone-300 pb-3 text-sm text-[#1C1C1E] placeholder:text-stone-300 focus:outline-none focus:border-[#bd0039] transition-colors duration-200 resize-none"
        />
      </div>
      <button
        type="submit"
        className="text-sm tracking-widest uppercase px-8 py-4 bg-[#1C1C1E] text-white hover:bg-[#bd0039] transition-colors duration-300"
      >
        Send Message
      </button>
    </form>
  )
}

export default function ContactClient() {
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
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[2.75rem] md:text-8xl font-light leading-none max-w-3xl"
          >
            Let&apos;s start a
            <br />
            <em className="italic text-[#bd0039]">conversation.</em>
          </motion.h1>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-3"
            >
              <h2 className="font-display text-4xl font-light mb-4">Send a message</h2>
              <p className="text-stone-500 font-light text-sm leading-relaxed mb-10">
                Have a question or ready to get started? Fill this out and I&apos;ll get back to you personally.
              </p>
              <ContactForm />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="font-display text-4xl font-light mb-10">Find me here</h2>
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
                <p className="font-display text-3xl font-light text-[#1C1C1E] mb-3">24–48 hrs</p>
                <p className="text-sm text-stone-500 font-light leading-relaxed">
                  All messages are read personally. For faster response, book a call directly below.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendly */}
      <section id="calendly" className="py-28 md:py-36 bg-[#1C1C1E]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-4 font-light">
              Skip the form
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-stone-100">
              Book a free 20-minute call.
            </h2>
          </motion.div>
          <CalendlyEmbed url="https://calendly.com/angelcespedesfitness/20min" />
        </div>
      </section>
    </div>
  )
}