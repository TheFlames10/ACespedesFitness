import Link from 'next/link'

const footerLinks = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { href: 'https://www.instagram.com/angel_cespedesfit', label: 'Instagram' },
  { href: 'https://www.tiktok.com/@angel_cespedesfitness', label: 'TikTok' },
  { href: 'https://www.youtube.com/@angelc_fitnesss', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        {/* Main row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Brand */}
          <Link href="/" className="flex flex-col leading-none group shrink-0">
            <span className="font-display text-xl font-light tracking-wide text-stone-100 group-hover:opacity-60 transition-opacity duration-300">
              ACES Method
            </span>
            <span className="text-[8px] tracking-[0.35em] uppercase text-stone-600 font-light mt-0.5">
              Coach Cespedes
            </span>
          </Link>

          {/* Nav links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-stone-500 hover:text-stone-200 transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social + CTA */}
          <div className="flex items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-stone-500 hover:text-stone-200 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/contact"
              className="ml-2 text-[10px] tracking-widest uppercase px-5 py-2.5 bg-[#bd0039] text-white hover:bg-[#a00030] transition-colors duration-200 whitespace-nowrap"
            >
              Book a Call
            </Link>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-stone-800/60">
          <p className="text-[10px] text-stone-700 tracking-wide">
            © {new Date().getFullYear()} Coach Cespedes / ACES Method. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}