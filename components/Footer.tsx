import Link from 'next/link'

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { href: 'https://www.instagram.com/CoachACES', label: 'Instagram' },
  { href: 'https://www.tiktok.com/@CoachACES', label: 'TikTok' },
  { href: 'https://www.youtube.com/@CoachACES', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-[#141414] text-stone-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-16 border-b border-stone-800">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col leading-none mb-6 group">
              <span className="font-display text-3xl font-light tracking-wide text-stone-100 group-hover:opacity-70 transition-opacity duration-300">
                ACES Method
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-stone-500 font-light">
                Coach Cespedes
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-stone-500 max-w-xs">
              Building discipline, consistency, and confidence, one client at a time.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-stone-600 mb-6 font-light">
              Navigation
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-stone-400 hover:text-stone-100 transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-stone-600 mb-6 font-light">
              Follow Along
            </h3>
            <div className="flex flex-col gap-3 mb-8">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-stone-400 hover:text-stone-100 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-block text-xs tracking-widest uppercase px-6 py-3 bg-[#bd0039] text-white hover:bg-[#a00030] transition-colors duration-200"
            >
              Book a Free Call
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-stone-600 tracking-wide">
            © {new Date().getFullYear()} Coach Cespedes / ACES Method. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}