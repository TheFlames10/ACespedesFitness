'use client'

import Link from 'next/link'

interface PremiumButtonProps {
  href: string
  children: React.ReactNode
  variant?: 'light' | 'dark' | 'outline'
  className?: string
  arrow?: boolean
}

export default function PremiumButton({
  href,
  children,
  variant = 'light',
  className = '',
  arrow = true,
}: PremiumButtonProps) {
  const base =
    'relative overflow-hidden group inline-flex items-center gap-3 px-8 py-4 text-sm tracking-wider font-medium transition-colors duration-300'

  const variants = {
    light: 'bg-stone-50 text-[#1a1a1a]',
    dark: 'bg-[#1a1a1a] text-stone-50',
    outline: 'border border-stone-600 text-stone-300',
  }

  const fills = {
    light: 'bg-stone-200',
    dark: 'bg-stone-700',
    outline: 'bg-stone-800',
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {/* Clip-path fill that slides up on hover */}
      <span
        className={`absolute inset-0 ${fills[variant]} translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
        aria-hidden
      />

      {/* Text — slides up, replaced by clone sliding in */}
      <span className="relative flex items-center gap-3 overflow-hidden h-5">
        {/* Original text — slides up on hover */}
        <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full absolute inset-0">
          {children}
          {arrow && <span>→</span>}
        </span>
        {/* Clone — slides in from below on hover */}
        <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-full group-hover:translate-y-0">
          {children}
          {arrow && <span>→</span>}
        </span>
      </span>
    </Link>
  )
}
