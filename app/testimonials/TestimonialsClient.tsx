'use client'

import { useState } from 'react'
import Image from 'next/image'
import { testimonials, type Testimonial } from '@/data/testimonials'

const WORD_COUNT_THRESHOLD = 60

function countWords(text: string): number {
  return text.trim().split(/\s+/).length
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ClientMeta({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-[#bd0039] text-white text-xs font-medium flex items-center justify-center flex-shrink-0 select-none">
        {testimonial.name[0]}
      </div>
      <div>
        <p className="text-sm font-medium text-neutral-900">{testimonial.name}</p>
        {testimonial.location && (
          <p className="text-xs text-neutral-400">{testimonial.location}</p>
        )}
      </div>
    </div>
  )
}

function YoutubeEmbed({
  youtubeId,
  solo = false,
}: {
  youtubeId: string
  /**
   * These are all YouTube Shorts (9:16 portrait), so the box always uses the
   * 9:16 ratio with width derived from the fixed row height — this matches
   * the actual video content, eliminating the grey letterbox bars that
   * appeared when the box was forced into a 16:9 frame.
   * solo=true: no photos beside this video, so it's centered in the row.
   * solo=false: video sits beside photos; it takes only the width its own
   * 9:16 ratio needs, leaving the rest of the row for photos.
   */
  solo?: boolean
}) {
  // controls=0       hides the bottom bar and reduces YouTube chrome
  // rel=0            no related videos at end
  // modestbranding=1 suppresses the YouTube logo watermark
  // playsinline=1    plays inline on iOS instead of going fullscreen
  const params = 'controls=0&rel=0&modestbranding=1&playsinline=1'

  const sizeClass = `aspect-[9/16] w-full md:w-auto md:h-full${
    solo ? ' md:mx-auto' : ''
  }`

  if (!youtubeId) {
    return (
      <div
        className={`relative ${sizeClass} rounded-md bg-neutral-100 flex items-center justify-center`}
      >
        <p className="text-[10px] tracking-widest uppercase text-neutral-400">
          Video coming soon
        </p>
      </div>
    )
  }

  return (
    <div className={`relative ${sizeClass} rounded-md overflow-hidden`}>
      <iframe
        src={`https://www.youtube.com/embed/${youtubeId}?${params}`}
        title="Testimonial video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  )
}

/**
 * Renders one or more photos at the row's fixed height. Each photo's width
 * is derived purely from its own aspect ratio at that height (never
 * stretched, never cropped) — they sit side by side at their natural size,
 * and the group as a whole is centered in the row by the parent.
 */
function VideoPhotoGrid({ photos, name }: { photos: string[]; name: string }) {
  return (
    <div className="flex flex-col items-center md:flex-row md:items-stretch gap-2 h-full">
      {photos.map((src, i) => (
        <div key={src} className="relative h-[200px] md:h-full w-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${name} photo ${i + 1}`}
            className="h-full w-auto object-contain rounded-md"
          />
        </div>
      ))}
    </div>
  )
}

function TextPhotoGrid({ photos, name }: { photos: string[]; name: string }) {
  return (
    <div
      className={`grid gap-2 ${
        photos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
      }`}
    >
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={`${name} photo ${i + 1}`}
          width={0}
          height={0}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="w-full h-auto rounded-md"
        />
      ))}
    </div>
  )
}

/**
 * Before/after pair at the row's fixed height, each photo's width derived
 * from its own aspect ratio (no stretching, no cropping). The pair sits
 * together and the whole group is centered in the row by the parent.
 */
function BeforeAfterGrid({
  beforePhoto,
  afterPhoto,
  name,
}: {
  beforePhoto: string
  afterPhoto: string
  name: string
}) {
  return (
    <div className="flex flex-col items-center md:flex-row md:items-stretch gap-2 h-full">
      <div className="flex flex-col h-[200px] md:h-full w-auto">
        <div className="relative flex-1 min-h-0 w-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforePhoto}
            alt={`${name} before`}
            className="h-full w-auto object-contain rounded-md mx-auto"
          />
        </div>
        <p className="text-[10px] tracking-widest uppercase text-neutral-400 text-center mt-2">
          Before
        </p>
      </div>
      <div className="flex flex-col h-[200px] md:h-full w-auto">
        <div className="relative flex-1 min-h-0 w-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={afterPhoto}
            alt={`${name} after`}
            className="h-full w-auto object-contain rounded-md mx-auto"
          />
        </div>
        <p className="text-[10px] tracking-widest uppercase text-neutral-400 text-center mt-2">
          After
        </p>
      </div>
    </div>
  )
}

// ─── Entry layouts ────────────────────────────────────────────────────────────

function VideoEntry({
  testimonial,
  index,
}: {
  testimonial: Testimonial
  index: number
}) {
  const hasPhotos = !!(testimonial.photos && testimonial.photos.length > 0)
  const hasBeforeAfter = !!(testimonial.beforePhoto && testimonial.afterPhoto)
  const hasRightColumn = hasPhotos || hasBeforeAfter

  return (
    <article className="py-14 border-t border-neutral-200 first:border-t-0 first:pt-0">
      <p className="text-xs tracking-widest text-neutral-400 uppercase mb-3">
        {String(index + 1).padStart(2, '0')}
      </p>

      <div className="mb-4">
        <ClientMeta testimonial={testimonial} />
      </div>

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

      {/* Desktop: capped at 360px tall, single row, never wraps.
          Video is a Shorts clip (9:16) — intrinsic width at this height, no
          letterbox filler. Photos take only their own natural width too
          (no forced stretch) and the whole group is centered together in
          the row, so there's no dead space pushing them apart. When there's
          no photo, the video centers itself alone. */}
      <div className="flex flex-col gap-6 md:flex-row md:justify-center md:h-[360px]">
        <div className="md:h-full">
          <YoutubeEmbed
            youtubeId={testimonial.youtubeId!}
            solo={!hasRightColumn}
          />
        </div>

        {hasRightColumn && (
          <div className="md:h-full">
            {hasBeforeAfter && (
              <BeforeAfterGrid
                beforePhoto={testimonial.beforePhoto!}
                afterPhoto={testimonial.afterPhoto!}
                name={testimonial.name}
              />
            )}
            {hasPhotos && (
              <VideoPhotoGrid
                photos={testimonial.photos!}
                name={testimonial.name}
              />
            )}
          </div>
        )}
      </div>

      {testimonial.quote && (
        <QuoteBlock testimonial={testimonial} className="mt-6" />
      )}
    </article>
  )
}

function QuoteBlock({
  testimonial,
  className = '',
}: {
  testimonial: Testimonial
  className?: string
}) {
  const [expanded, setExpanded] = useState(false)
  const isLong = countWords(testimonial.quote!) > WORD_COUNT_THRESHOLD
  const paragraphs = testimonial.quote!.split('\n\n').filter(Boolean)

  return (
    <div className={className}>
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

        {isLong && !expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        )}
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 mb-5 text-[10px] tracking-widest uppercase text-[#bd0039] font-medium hover:opacity-70 transition-opacity"
        >
          {expanded ? 'Read less \u2191' : 'Read more \u2193'}
        </button>
      )}

      {!isLong && <div className="mb-5" />}
    </div>
  )
}

function TextEntry({
  testimonial,
  index,
}: {
  testimonial: Testimonial
  index: number
}) {
  const hasPhotos = !!(testimonial.photos && testimonial.photos.length > 0)
  const hasBeforeAfter = !!(testimonial.beforePhoto && testimonial.afterPhoto)
  const hasRightColumn = hasPhotos || hasBeforeAfter

  return (
    <article className="py-14 border-t border-neutral-200 first:border-t-0 first:pt-0">
      <p className="text-xs tracking-widest text-neutral-400 uppercase mb-3">
        {String(index + 1).padStart(2, '0')}
      </p>

      <div
        className={`grid gap-8 items-start ${
          hasRightColumn ? 'md:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        <div>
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

          <QuoteBlock testimonial={testimonial} />
          <ClientMeta testimonial={testimonial} />
        </div>

        {hasRightColumn && (
          <div className="space-y-2">
            {hasBeforeAfter && (
              <BeforeAfterGrid
                beforePhoto={testimonial.beforePhoto!}
                afterPhoto={testimonial.afterPhoto!}
                name={testimonial.name}
              />
            )}
            {hasPhotos && (
              <TextPhotoGrid
                photos={testimonial.photos!}
                name={testimonial.name}
              />
            )}
          </div>
        )}
      </div>
    </article>
  )
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function TestimonialsClient() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <div>
        {testimonials.map((t, i) =>
          t.youtubeId !== undefined ? (
            <VideoEntry key={t.id} testimonial={t} index={i} />
          ) : (
            <TextEntry key={t.id} testimonial={t} index={i} />
          )
        )}
      </div>
    </section>
  )
}