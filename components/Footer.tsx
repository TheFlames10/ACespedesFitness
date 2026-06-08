import Link from 'next/link'
import Image from 'next/image'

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
    <footer className="bg-[#141414] border-t border-stone-800">
      <div className="w-full px-6 lg:px-12 py-10">
        {/* Main row */}
        <div className="flex items-center justify-between gap-6">
          {/* Logo — hard left */}
          <Link href="/" className="group shrink-0">
            <Image
              src="/logo.png"
              alt="ACES Method — Coach Cespedes"
              width={100}
              height={40}
              className="h-20 w-auto object-contain transition-opacity duration-300 group-hover:opacity-70"
            />
          </Link>

          {/* Nav links — center */}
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

          {/* Social + CTA — hard right */}
          <div className="flex items-center gap-5 shrink-0">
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