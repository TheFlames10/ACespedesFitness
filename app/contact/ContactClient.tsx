'use client'

import TypeformEmbed from '@/components/TypeformEmbed'
import { TYPEFORM_ID } from '@/lib/config'

const socialLinks = [
  { label: 'Instagram', handle: '@angel_cespedesfit', href: 'https://www.instagram.com/angel_cespedesfit' },
  { label: 'TikTok', handle: '@angel_cespedesfitness', href: 'https://www.tiktok.com/@angel_cespedesfitness' },
  { label: 'YouTube', handle: '@angelc_fitnesss', href: 'https://www.youtube.com/@angelc_fitnesss' },
]

export default function ContactClient() {
  return (
    <div>

      {/* ── Form ───────────────────────────────────────────────────────── */}
      <section className="pt-20">
        <TypeformEmbed formId={TYPEFORM_ID} height={800} />
      </section>

      {/* ── Socials ────────────────────────────────────────────────────── */}
      <section className="pt-12 pb-24 md:pt-16 md:pb-32 border-t border-stone-200">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">

          <h2 className="font-display text-3xl md:text-4xl font-light text-[#1C1C1E] mb-12">
            Find me here.
          </h2>

          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="group">
                <span className="block text-[10px] tracking-[0.3em] uppercase text-stone-400 font-light mb-2">
                  {s.label}
                </span>
                <span className="block text-lg text-[#1C1C1E] font-light group-hover:text-[#bd0039] transition-colors duration-200">
                  {s.handle}
                </span>
              </a>
            ))}
          </div>

        </div>
      </section>

    </div>
  )
}