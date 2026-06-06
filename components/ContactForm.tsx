'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    goal: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', goal: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-transparent border-b border-stone-300 py-3 text-sm text-[#1a1a1a] placeholder-stone-400 focus:outline-none focus:border-[#1a1a1a] transition-colors duration-200'

  return (
    <div>
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-16 text-center"
          >
            <div className="font-display text-5xl font-light text-[#1a1a1a] mb-4">
              Thank you.
            </div>
            <p className="text-stone-500 text-sm leading-relaxed max-w-sm mx-auto">
              Your message has been received. Expect a response within 24–48 hours.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-8 text-xs tracking-widest uppercase text-stone-400 hover:text-[#1a1a1a] transition-colors border-b border-stone-300"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Smith"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                Primary Goal
              </label>
              <select
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                required
                className={`${inputClass} cursor-pointer appearance-none`}
              >
                <option value="" disabled>
                  Select your goal...
                </option>
                <option value="weight-loss">Weight Loss</option>
                <option value="muscle-gain">Muscle & Strength Gain</option>
                <option value="athletic-performance">Athletic Performance</option>
                <option value="general-fitness">General Fitness & Health</option>
                <option value="lifestyle">Lifestyle & Habit Change</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                Tell Me About Yourself
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share where you are now, where you want to be, and any relevant history..."
                rows={5}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === 'error' && (
              <p className="text-sm text-red-500">
                Something went wrong. Please try again or email us directly.
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group px-10 py-4 bg-[#1a1a1a] text-stone-50 text-sm tracking-wider hover:bg-stone-700 transition-all duration-200 disabled:opacity-50 flex items-center gap-3"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="inline-block w-4 h-4 border border-stone-500 border-t-stone-200 rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
