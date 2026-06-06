import Link from 'next/link'

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'LinkedIn' },
  { href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-stone-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pb-16 border-b border-stone-800">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex flex-col leading-none mb-6 group">
              <span className="font-display text-3xl font-light tracking-wide text-stone-100 group-hover:opacity-70 transition-opacity duration-300">
                Meridian
              </span>
              <span className="text-[9px] tracking-[0.35em] uppercase text-stone-500 font-light">
                Coaching
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-stone-500 max-w-xs">
              Transforming lives through intentional movement, mindset work, and sustainable habit building.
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

          {/* Contact */}
          <div>
            <h3 className="text-[10px] tracking-[0.3em] uppercase text-stone-600 mb-6 font-light">
              Get in Touch
            </h3>
            <div className="space-y-3 mb-8">
              <p className="text-sm text-stone-400">hello@meridiancoaching.com</p>
              <p className="text-sm text-stone-400">+1 (555) 000-0000</p>
              <p className="text-sm text-stone-400">Los Angeles, California</p>
            </div>
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-stone-600 mb-4 font-light">
                Follow
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs tracking-widest uppercase text-stone-500 hover:text-stone-200 transition-colors duration-200 border-b border-stone-700 hover:border-stone-400 pb-0.5"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-stone-600 tracking-wide">
            © {new Date().getFullYear()} Meridian Coaching. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400 transition-colors tracking-wide">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-stone-600 hover:text-stone-400 transition-colors tracking-wide">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
