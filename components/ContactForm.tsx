'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
    'w-full bg-transparent border-b border-stone-300 py-3 text-sm text-[#1C1C1E] placeholder-stone-400 focus:outline-none focus:border-[#bd0039] transition-colors duration-200'

  return (
    <AnimatePresence mode="wait">
      {status === 'success' ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-16 text-center"
        >
          <div className="font-display text-5xl font-light text-[#1C1C1E] mb-4">
            Message received.
          </div>
          <p className="text-stone-500 text-sm leading-relaxed max-w-sm mx-auto">
            I&apos;ll be in touch within 24–48 hours. Talk soon.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-8 text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors border-b border-stone-300"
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
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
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
              className={`${inputClass} cursor-pointer`}
            >
              <option value="" disabled>Select your main goal...</option>
              <option value="fat-loss">Fat Loss</option>
              <option value="muscle-gain">Muscle Gain</option>
              <option value="nutrition">Nutrition Coaching Only</option>
              <option value="in-person">In-Person Training</option>
              <option value="general-fitness">General Fitness & Health</option>
              <option value="other">Other / Not Sure Yet</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 mb-3 font-light">
              Question / Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your goals, where you're at, or anything you'd like to know..."
              required
              rows={5}
              className={`${inputClass} resize-none`}
            />
          </div>

          {status === 'error' && (
            <p className="text-sm text-[#bd0039]">
              Something went wrong. Please try again or reach out directly on Instagram.
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="text-sm tracking-widest uppercase px-8 py-4 bg-[#1C1C1E] text-white hover:bg-[#bd0039] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}