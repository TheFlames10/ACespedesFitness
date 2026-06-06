import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/config'
import TestimonialsClient from './TestimonialsClient'

export const metadata: Metadata = {
  title: 'Client Results & Testimonials',
  description:
    '94% of Meridian clients reach their primary goal. Read real stories from real people — weight loss, performance gains, marathons, and life-changing habits built to last.',
  alternates: { canonical: `${SITE_URL}/testimonials` },
  openGraph: {
    title: 'Client Results & Testimonials | Meridian Coaching',
    description:
      '94% of clients reach their primary goal. Real results, real people — weight loss, performance, and lasting habits.',
    url: `${SITE_URL}/testimonials`,
  },
}

export default function TestimonialsPage() {
  return <TestimonialsClient />
}