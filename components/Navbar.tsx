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

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#faf9f7]/95 backdrop-blur-md border-b border-stone-200'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display text-2xl font-light tracking-wide text-[#1a1a1a] group-hover:opacity-60 transition-opacity duration-300">
              Meridian
            </span>
            <span className="text-[9px] tracking-[0.35em] uppercase text-stone-400 font-light">
              Coaching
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
                      ? 'text-[#1a1a1a]'
                      : 'text-stone-400 hover:text-[#1a1a1a]'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/contact"
              className={`text-sm tracking-wide transition-colors duration-200 ${
                pathname === '/contact'
                  ? 'text-[#1a1a1a]'
                  : 'text-stone-400 hover:text-[#1a1a1a]'
              }`}
            >
              Contact
            </Link>
            <Link
              href="/contact#calendly"
              className="ml-2 px-6 py-2.5 bg-[#1a1a1a] text-[#faf9f7] text-sm tracking-wider hover:bg-stone-700 transition-colors duration-200"
            >
              Book a Call
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2 z-50 relative"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-px bg-[#1a1a1a] transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#faf9f7] flex flex-col pt-28 px-8 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.3 }}
                className="border-b border-stone-200"
              >
                <Link
                  href={link.href}
                  className={`block py-5 font-display text-4xl font-light tracking-wide ${
                    pathname === link.href ? 'text-[#1a1a1a]' : 'text-stone-400'
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="mt-10"
            >
              <Link
                href="/contact#calendly"
                className="inline-block px-8 py-4 bg-[#1a1a1a] text-[#faf9f7] tracking-wider text-sm"
              >
                Book a Call
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
