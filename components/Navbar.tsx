'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const isHome = pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const lightBar = scrolled || !isHome

  const linkColor = (active: boolean) =>
    lightBar
      ? active ? 'text-[#1C1C1E]' : 'text-stone-400 hover:text-[#1C1C1E]'
      : active ? 'text-stone-100' : 'text-stone-500 hover:text-stone-100'
  const ctaBorder = lightBar
    ? 'border-[#1C1C1E] text-[#1C1C1E] hover:bg-[#bd0039] hover:border-[#bd0039] hover:text-white'
    : 'border-stone-600 text-stone-300 hover:bg-[#bd0039] hover:border-[#bd0039] hover:text-white'
  const ctaActive = 'bg-[#bd0039] text-white border-[#bd0039]'
  const hamburgerColor = lightBar ? 'bg-[#1C1C1E]' : 'bg-stone-300'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          lightBar
            ? 'bg-[#fafafa]/95 backdrop-blur-md border-b border-stone-200'
            : 'bg-transparent'
        }`}
      >
        <nav className="w-full px-6 lg:px-12 h-20 flex items-center justify-between">
          {/* Logo — hard left */}
          <Link href="/" className="flex items-center group shrink-0">
            <Image
              src={isHome ? '/logo.png' : '/logo-dark.png'}
              alt="ACES Method — Coach Cespedes"
              width={120}
              height={48}
              className="h-16 w-auto object-contain transition-opacity duration-300 group-hover:opacity-70"
              priority
            />
          </Link>

          {/* Desktop links — hard right */}
          <div className="hidden md:flex items-center gap-8 shrink-0">
            {['about', 'services', 'testimonials'].map((slug) => {
              const link = navLinks.find((l) => l.href === `/${slug}`)!
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-200 ${linkColor(pathname === link.href)}`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              className={`text-sm px-5 py-2 border transition-all duration-200 tracking-wide ${
                pathname === '/contact' ? ctaActive : ctaBorder
              }`}
            >
              Work With Me
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px transition-all duration-300 ${hamburgerColor} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${hamburgerColor} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${hamburgerColor} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#fafafa] flex flex-col pt-24 px-8"
          >
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-display text-4xl font-light transition-colors duration-200 ${
                    pathname === link.href ? 'text-[#bd0039]' : 'text-[#1C1C1E]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-12 flex gap-6">
              <a href="https://www.instagram.com/angel_cespedesfit" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">IG</a>
              <a href="https://www.tiktok.com/@angel_cespedesfitness" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">TikTok</a>
              <a href="https://www.youtube.com/@angelc_fitnesss" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">YouTube</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}