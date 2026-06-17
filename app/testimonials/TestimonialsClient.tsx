'use client'

import { useState } from 'react'
import Image from 'next/image'
import { testimonials, type Testimonial } from '@/data/testimonials'

const WORD_COUNT_THRESHOLD = 60

function countWords(text: string): number {
  return text.trim().split(/\s+/).length
}

function TestimonialEntry({
  testimonial,
  index,
}: {
  testimonial: Testimonial
  index: number
}) {
  const [expanded, setExpanded] = useState(false)
  const hasPhotos = !!(testimonial.beforePhoto && testimonial.afterPhoto)
  const isLong = countWords(testimonial.quote) > WORD_COUNT_THRESHOLD

  // Render newlines as paragraph breaks
  const paragraphs = testimonial.quote.split('\n\n').filter(Boolean)

  return (
    <article className="py-10 border-t border-neutral-200 first:border-t-0 first:pt-0">
      {/* Index */}
      <p className="text-xs tracking-widest text-neutral-400 uppercase mb-3">
        {String(index + 1).padStart(2, '0')}
      </p>

      <div
        className={`grid gap-8 items-start ${
          hasPhotos ? 'md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {/* Left — quote + meta */}
        <div>
          {/* Tags */}
          {testimonial.tags && testimonial.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {testimonial.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] tracking-widest uppercase px-3 py-1 border border-neutral-200 text-neutral-500 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Quote */}
          <div className="relative">
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isLong && !expanded ? 'max-h-[7.5em]' : 'max-h-[2000px]'
              }`}
            >
              <div className="font-serif italic text-[15px] leading-relaxed text-neutral-800 space-y-3">
                {paragraphs.map((p, i) => (
                  <p key={i}>
                    {i === 0 && '\u201C'}
                    {p}
                    {i === paragraphs.length - 1 && '\u201D'}
                  </p>
                ))}
              </div>
            </div>

            {/* Fade — only when long and collapsed */}
            {isLong && !expanded && (
              <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
            )}
          </div>

          {/* Toggle — only rendered when quote is long enough */}
          {isLong && (
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-3 mb-5 text-[10px] tracking-widest uppercase text-[#bd0039] font-medium hover:opacity-70 transition-opacity"
            >
              {expanded ? 'Read less ↑' : 'Read more ↓'}
            </button>
          )}

          {/* Spacer when no toggle button to keep spacing consistent */}
          {!isLong && <div className="mb-5" />}

          {/* Client */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#bd0039] text-white text-xs font-medium flex items-center justify-center flex-shrink-0 select-none">
              {testimonial.name[0]}
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900">
                {testimonial.name}
              </p>
              {testimonial.location && (
                <p className="text-xs text-neutral-400">{testimonial.location}</p>
              )}
            </div>
          </div>
        </div>

        {/* Right — before/after photos */}
        {hasPhotos && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="relative w-full aspect-[3/4] rounded-md overflow-hidden">
                <Image
                  src={testimonial.beforePhoto!}
                  alt={`${testimonial.name} before`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 text-center mt-2">
                Before
              </p>
            </div>
            <div>
              <div className="relative w-full aspect-[3/4] rounded-md overflow-hidden">
                <Image
                  src={testimonial.afterPhoto!}
                  alt={`${testimonial.name} after`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <p className="text-[10px] tracking-widest uppercase text-neutral-400 text-center mt-2">
                After
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function TestimonialsClient() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div>
        {testimonials.map((t, i) => (
          <TestimonialEntry key={t.id} testimonial={t} index={i} />
        ))}
      </div>
    </section>
  )
}