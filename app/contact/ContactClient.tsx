'use client'

import { motion } from 'framer-motion'
import ContactForm from '@/components/ContactForm'
import CalendlyEmbed from '@/components/CalendlyEmbed'
import PremiumButton from '@/components/PremiumButton'

const contactDetails = [
  { label: 'Email', value: 'hello@meridiancoaching.com', href: 'mailto:hello@meridiancoaching.com' },
  { label: 'Phone', value: '+1 (555) 000-0000', href: 'tel:+15550000000' },
  { label: 'Location', value: 'Los Angeles, California', href: null },
  { label: 'Hours', value: 'Mon – Fri, 8am – 6pm PT', href: null },
]

export default function ContactClient() {
  return (
    <div className="pt-20">
      {/* Header — text-[2.75rem] on mobile prevents overflow at 375px */}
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
            <em className="italic">conversation.</em>
          </motion.h1>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* On mobile: form stacks above contact details naturally via grid-cols-1 */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3"
            >
              <div className="mb-10">
                <h2 className="font-display text-4xl font-light mb-4">Send a message</h2>
                <p className="text-stone-500 font-light text-sm leading-relaxed">
                  Have a question, want to learn more, or ready to get started? Fill out the form
                  and you'll hear back within 24 to 48 hours.
                </p>
              </div>
              <ContactForm />
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <h2 className="font-display text-4xl font-light mb-10">Contact info</h2>

              <div className="space-y-0 border-t border-stone-200">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="py-5 border-b border-stone-200 flex justify-between items-start gap-4"
                  >
                    <span className="text-[10px] tracking-[0.3em] uppercase text-stone-400 font-light pt-0.5 shrink-0">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-sm text-[#1a1a1a] font-light hover:text-stone-500 transition-colors duration-200 text-right"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-sm text-[#1a1a1a] font-light text-right">
                        {detail.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 p-8 bg-stone-100">
                <p className="text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                  Response Time
                </p>
                <p className="font-display text-3xl font-light text-[#1a1a1a] mb-3">24–48 hours</p>
                <p className="text-sm text-stone-500 font-light leading-relaxed">
                  All messages are read personally. If you prefer a faster response, use the booking
                  calendar below to schedule directly.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendly Section */}
      <section id="calendly" className="py-28 md:py-36 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-stone-500 mb-4 font-light">
              Prefer to Skip the Form?
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-stone-100">
              Book directly.
            </h2>
          </motion.div>
          <CalendlyEmbed url="https://calendly.com/YOUR_HANDLE/30min" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-light leading-tight mb-6"
          >
            Still have questions?
          </motion.h2>
          <p className="text-stone-500 font-light mb-10 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Check the services page for FAQs, or just send a message — there are no bad questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PremiumButton
              href="/services"
              variant="dark"
              className="w-full sm:w-auto justify-center"
            >
              View Services & FAQ
            </PremiumButton>
          </div>
        </div>
      </section>
    </div>
  )
}