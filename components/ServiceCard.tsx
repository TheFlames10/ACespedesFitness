'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import PremiumButton from './PremiumButton'

interface ServiceCardProps {
  title: string
  description: string
  price: string
  priceLabel?: string
  features: string[]
  index?: number
  featured?: boolean
}

export default function ServiceCard({
  title,
  description,
  price,
  priceLabel = 'per month',
  features,
  index = 0,
  featured = false,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotateX = ((y - cy) / cy) * -8
    const rotateY = ((x - cx) / cx) * 8
    setTilt({ x: rotateX, y: rotateY })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      style={{ perspective: '1000px' }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.x,
          rotateY: tilt.y,
          scale: isHovered ? 1.02 : 1,
          boxShadow: isHovered
            ? featured
              ? '0 30px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)'
              : '0 30px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.06)'
            : '0 0px 0px rgba(0,0,0,0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={`relative flex flex-col p-8 md:p-10 border h-full ${
          featured
            ? 'bg-[#1a1a1a] text-stone-100 border-stone-800'
            : 'bg-white border-stone-200'
        }`}
        // Only promote to its own compositor layer while actively hovered — avoids
        // unnecessary GPU layers on mobile where every layer costs memory.
        style={{ transformStyle: 'preserve-3d', willChange: isHovered ? 'transform' : 'auto' }}
      >
        {/* Subtle glare that follows tilt */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${
                50 + tilt.y * 3
              }% ${50 - tilt.x * 3}%, ${
                featured ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)'
              } 0%, transparent 70%)`,
            }}
          />
        )}

        {featured && (
          <div className="absolute top-0 right-0 px-4 py-1.5 bg-stone-100">
            <span className="text-[9px] tracking-[0.3em] uppercase font-medium text-[#1a1a1a]">
              Most Popular
            </span>
          </div>
        )}

        <div className="mb-8">
          <span className="text-[9px] tracking-[0.35em] uppercase font-light mb-3 block text-stone-400">
            Service
          </span>
          <h3
            className={`font-display text-3xl md:text-4xl font-light mb-4 leading-tight ${
              featured ? 'text-stone-100' : 'text-[#1a1a1a]'
            }`}
          >
            {title}
          </h3>
          <p className={`text-sm leading-relaxed ${featured ? 'text-stone-400' : 'text-stone-500'}`}>
            {description}
          </p>
        </div>

        <div className={`mb-8 pb-8 border-b ${featured ? 'border-stone-800' : 'border-stone-100'}`}>
          <div className="flex items-baseline gap-2">
            <span
              className={`font-display text-5xl font-light ${
                featured ? 'text-stone-100' : 'text-[#1a1a1a]'
              }`}
            >
              {price}
            </span>
            <span className={`text-sm ${featured ? 'text-stone-500' : 'text-stone-400'}`}>
              {priceLabel}
            </span>
          </div>
        </div>

        <ul className="space-y-3 flex-grow mb-10">
          {features.map((feature, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 text-sm ${
                featured ? 'text-stone-300' : 'text-stone-600'
              }`}
            >
              <span
                className={`mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
                  featured ? 'bg-stone-800 text-stone-400' : 'bg-stone-100 text-stone-500'
                }`}
              >
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <PremiumButton
          href="/contact#calendly"
          variant={featured ? 'light' : 'dark'}
          className="w-full justify-center"
        >
          Get Started
        </PremiumButton>
      </motion.div>
    </motion.div>
  )
}