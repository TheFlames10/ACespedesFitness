import Link from 'next/link'
import Image from 'next/image'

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
      <div className="w-full px-6 lg:px-12 py-10">

        {/* Mobile: stacked center | Desktop: single row */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">

          {/* Logo */}
          <Link href="/" className="group shrink-0">
            <Image
              src="/logo.png"
              alt="ACES Method — Coach Cespedes"
              width={100}
              height={40}
              className="h-16 w-auto object-contain transition-opacity duration-300 group-hover:opacity-70"
            />
          </Link>

          {/* Nav links */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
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

          {/* Social links */}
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
          </div>

          {/* CTA */}
          <Link
            href="/contact"
            className="text-[10px] tracking-widest uppercase px-5 py-2.5 bg-[#bd0039] text-white hover:bg-[#a00030] transition-colors duration-200 whitespace-nowrap"
          >
            Book a Call
          </Link>

        </div>

        {/* Bottom line */}
        <div className="mt-8 pt-6 border-t border-stone-800/60 flex flex-col items-center md:items-start">
          <p className="text-[10px] text-stone-700 tracking-wide text-center md:text-left">
            © {new Date().getFullYear()} Coach Cespedes / ACES Method. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}