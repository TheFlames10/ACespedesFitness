'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#fafafa]/95 backdrop-blur-md border-b border-stone-200'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-2xl font-light tracking-wide text-[#1C1C1E] group-hover:opacity-60 transition-opacity duration-300">
              ACES Method
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-stone-400 font-light">
              Coach Cespedes
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['about', 'services', 'testimonials'].map((slug) => {
              const link = navLinks.find((l) => l.href === `/${slug}`)!
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors duration-200 ${
                    pathname === link.href
                      ? 'text-[#1C1C1E]'
                      : 'text-stone-400 hover:text-[#1C1C1E]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              className={`text-sm px-5 py-2 border transition-all duration-200 tracking-wide ${
                pathname === '/contact'
                  ? 'bg-[#bd0039] text-white border-[#bd0039]'
                  : 'border-[#1C1C1E] text-[#1C1C1E] hover:bg-[#bd0039] hover:border-[#bd0039] hover:text-white'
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
            <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-[#1C1C1E] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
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
              <a href="https://www.instagram.com/CoachACES" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">IG</a>
              <a href="https://www.tiktok.com/@CoachACES" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">TikTok</a>
              <a href="https://www.youtube.com/@CoachACES" target="_blank" rel="noreferrer" className="text-xs tracking-widest uppercase text-stone-400 hover:text-[#1C1C1E] transition-colors">YouTube</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}