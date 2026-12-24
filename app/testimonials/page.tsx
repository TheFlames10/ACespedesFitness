import type { Metadata } from 'next'
import { SITE_URL, OG_IMAGE } from '@/lib/config'
import TestimonialsClient from './TestimonialsClient'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Testimonials | ACES Method',
  description:
    'Real results from real clients. See what people are saying about training with Coach Angel Cespedes.',
  alternates: { canonical: `${SITE_URL}/testimonials` },
  openGraph: {
    title: 'Testimonials | ACES Method',
    description:
      'Real results from real clients. See what people are saying about training with Coach Angel Cespedes.',
    url: `${SITE_URL}/testimonials`,
    images: [OG_IMAGE],
  },
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Client Results"
        title="Real people. Real results."
        subtitle="Hear directly from the people who've gone through the ACES Method."
      />
      <TestimonialsClient />
    </>
  )
}